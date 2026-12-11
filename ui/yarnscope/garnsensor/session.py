"""P1Session - one Garnsensor P1 at a time: connect, tara, start, live view, (auto) stop, finish the file, evaluate.

Threads (Auftrag 4.1 - nothing heavy in the thread that answers the page):
    reader thread (device.py)  port -> frames -> on_data -> queue (never blocks)
    run thread (here)          queue -> HDF5Recorder.append + SpeedEstimator.feed + live values;
                               stop (auto at stop_m, by hand, time limit, overrun, cable pulled) -> device STOP ->
                               drain -> checks -> finish file -> on_finished(result) (evaluation + database, caller's job)
    page / API                 view(): small, condensed values only (signal ~2'000 points, speed history)

States: disconnected -> connected (tara required) -> ready -> measuring -> stopping -> evaluating -> done | error.
"""
from __future__ import annotations

import datetime as _dt
import queue
import threading
import time
from typing import Any, Callable, Dict, List, Optional

import numpy as np

from ui.yarnscope.garnsensor import heads as heads_mod
from ui.yarnscope.garnsensor import protocol as p
from ui.yarnscope.garnsensor.calibration import Calibration
from ui.yarnscope.garnsensor.device import DeviceError, GarnsensorDevice
from ui.yarnscope.garnsensor.live_speed import STOP_M, SpeedEstimator, for_head
from ui.yarnscope.garnsensor.recorder import HDF5Recorder

TARA_OLD_S = 600.0              # hint when the tara is older than 10 min
MAX_RUN_S = 900.0               # safety stop ("time") - 101.5 m at 30 m/min take 203 s
OVER_HI, OVER_LO = 64000, 500   # channel saturated / dark
EMPTY_MIN_SPAN = 2000           # empty - dark below this: head missing or LED off
DISPLAY_POINTS = 2000           # signal shown: last 0.5 s at 4 kHz (mean of 50 samples)
DISPLAY_DECIM = 50
BACKLOG_WARN = 400              # frames in the queue (~1 s of data)

STOP_REASONS = ("length", "manual", "time", "error", "overrun")


class _NoFile:
    """Recorder stand-in for a run without a file (YarnScope Live with "save" off)."""
    n = 0

    def append(self, a, b) -> None:
        self.n += len(a)

    def finish(self, attrs=None, speed=None):
        return None


class P1Session:
    def __init__(self) -> None:
        self.dev: Optional[GarnsensorDevice] = None
        self.simulated = False
        self.lock = threading.RLock()
        self.state = "disconnected"
        self.error: Optional[str] = None
        self.tara: Optional[Dict[str, Any]] = None
        self.events: List[Dict[str, Any]] = []
        self.calibration = Calibration()
        self.head = heads_mod.get(None)           # sensor head mounted (heads.py) - chosen on the page
        self.run: Optional[Dict[str, Any]] = None
        self.result: Optional[Dict[str, Any]] = None
        self._q: "queue.Queue[Any]" = queue.Queue()
        self._thread: Optional[threading.Thread] = None
        self._stop_reason: Optional[str] = None
        self._est: Optional[SpeedEstimator] = None
        self._sig_a: List[np.ndarray] = []
        self._sig_b: List[np.ndarray] = []
        self._rest_a = np.zeros(0, np.uint16)
        self._rest_b = np.zeros(0, np.uint16)
        self._over = 0
        self._tara_busy = False
        self._tap: Optional[Callable[[np.ndarray, np.ndarray, Any], None]] = None
        self._rec_off = False

    # ------------------------------------------------------------------------------------------ connection
    def connect(self, port: Optional[str] = None, serial_obj: Any = None, wanted_serial: Optional[str] = None,
                simulated: bool = False) -> Dict[str, str]:
        with self.lock:
            if self.state in ("measuring", "stopping", "evaluating"):
                raise DeviceError("busy", "A measurement is running.")
            if self.dev is not None:
                self._close_dev()
            dev = GarnsensorDevice(port=port, serial_obj=serial_obj, wanted_serial=wanted_serial,
                                   on_data=self._on_data, on_event=self._on_event, on_lost=self._on_lost)
            ident = dev.connect()
            self.dev, self.simulated = dev, simulated
            self.tara, self.error, self.result = None, None, None
            self.state = "connected"
            self._event("connected", ident.get("text", ""))
            return ident

    def disconnect(self) -> None:
        with self.lock:
            if self.state in ("measuring", "stopping"):
                raise DeviceError("busy", "A measurement is running.")
            self._close_dev()
            self.state = "disconnected"
            self.tara = None

    def _close_dev(self) -> None:
        dev, self.dev = self.dev, None
        if dev is not None:
            dev.on_lost = None
            dev.close()

    def _event(self, kind: str, text: str = "") -> None:
        self.events.append({"at": _dt.datetime.now().isoformat(timespec="seconds"), "kind": kind, "text": text})
        del self.events[:-30]

    def _on_event(self, text: str) -> None:
        self._event("device", text)
        if text == "TARA_BUTTON":                 # button on the device = the Tara button on the page
            if self.state in ("connected", "ready") and not self._tara_busy:
                threading.Thread(target=self._button_tara, daemon=True).start()

    def _button_tara(self) -> None:
        try:
            self.do_tara()
        except DeviceError as e:
            self.error = e.detail

    def _on_lost(self, reason: str) -> None:
        self._event("lost", reason)
        if self.state in ("measuring", "stopping"):
            self._stop_reason = self._stop_reason or "error"
            self._q.put(None)
        else:
            self.state = "disconnected"
        self.error = f"Connection lost: {reason}"

    def set_head(self, key: str, calibration: Optional[Calibration] = None) -> None:
        """Another sensor head is mounted: its calibration (spacing, diameter curve) applies from the next run on.
        The tara stays (it is taken again anyway after a head change - the page says so)."""
        with self.lock:
            if self.state in ("measuring", "stopping", "evaluating", "calibrating"):
                raise DeviceError("busy", "A measurement is running.")
            if not heads_mod.is_known(key):
                raise DeviceError("bad_head", "Unknown sensor head.", head=str(key))
            self.head = heads_mod.get(key)
            self.calibration = calibration or Calibration(spacing_mm=self.head.spacing_mm, head=self.head.key)
            self._event("head", self.head.key)

    # ------------------------------------------------------------------------------------------ tara
    def do_tara(self) -> Dict[str, Any]:
        with self.lock:
            if self.dev is None or self.state == "disconnected":
                raise DeviceError("not_connected", "Not connected.")
            if self.state in ("measuring", "stopping", "evaluating"):
                raise DeviceError("busy", "A measurement is running.")
            self._tara_busy = True
        try:
            t = self.dev.tara()
        finally:
            self._tara_busy = False
        t["at"] = _dt.datetime.now().isoformat(timespec="seconds")
        t["at_ts"] = time.time()
        t["span_a"] = t["leer_a"] - t["dark_a"]
        t["span_b"] = t["leer_b"] - t["dark_b"]
        with self.lock:
            self.tara = t
            if self.state in ("connected", "done", "error", "ready"):
                self.state = "ready"
            self._event("tara", f"A {t['dark_a']:.0f}/{t['leer_a']:.0f}  B {t['dark_b']:.0f}/{t['leer_b']:.0f}")
        return t

    def tara_warnings(self) -> List[str]:
        out = []
        t = self.tara
        if t:
            if min(t["span_a"], t["span_b"]) < EMPTY_MIN_SPAN:
                out.append("empty_close")
            if time.time() - t["at_ts"] > TARA_OLD_S:
                out.append("tara_old")
        return out

    # ------------------------------------------------------------------------------------------ static capture
    def capture(self, seconds: float = 1.0) -> Dict[str, np.ndarray]:
        """Short recording without a file (calibration: wire / drill shank lying still in the slit)."""
        with self.lock:
            if self.dev is None or not self.dev.connected:
                raise DeviceError("not_connected", "Not connected.")
            if self.state not in ("connected", "ready", "done"):
                raise DeviceError("busy", "A measurement is running.")
            prev, self.state = self.state, "calibrating"
        parts: List[Any] = []
        old = self.dev.on_data
        self.dev.on_data = lambda i, a, b: parts.append((a, b))
        try:
            self.dev.start()
            time.sleep(max(0.2, min(float(seconds), 5.0)))
            self.dev.stop()
        finally:
            self.dev.on_data = old
            self.state = prev
        if not parts:
            raise DeviceError("no_answer", "No data received.")
        return {"a": np.concatenate([x[0] for x in parts]), "b": np.concatenate([x[1] for x in parts])}

    # ------------------------------------------------------------------------------------------ measuring
    def start(self, path, attrs: Dict[str, Any], context: Dict[str, Any], stop_m: float = STOP_M,
              on_finished: Optional[Callable[[Dict[str, Any]], Dict[str, Any]]] = None,
              calibration: Optional[Calibration] = None, max_s: float = MAX_RUN_S,
              fixed_speed: Optional[float] = None, tap: Optional[Callable[[np.ndarray, np.ndarray, Any], None]] = None
              ) -> None:
        """context = what the page shows (series, trial, user ...). on_finished(result) runs in the run thread after the
        file is closed (evaluation + database) and returns what is added to the result.
        fixed_speed (m/min): length = this speed x time instead of the measured speed (live_speed, fixed mode).
        YarnScope Live (2026-12-11): path None = no file, stop_m None = no length stop, tap(a, b, estimator) gets every
        chunk after the estimator (in the run thread - must be fast)."""
        with self.lock:
            if self.dev is None or not self.dev.connected:
                raise DeviceError("not_connected", "Not connected.")
            if self.state in ("measuring", "stopping", "evaluating"):
                raise DeviceError("busy", "A measurement is running.")
            if not self.tara:
                raise DeviceError("no_tara", "Tara first (no yarn, lid closed).")
            cal = calibration or self.calibration
            t, ident = self.tara, self.dev.ident
            all_attrs = {
                "device": ident.get("model") or "P1", "device_id": ident.get("text"), "serial": ident.get("serial"),
                "fw_version": ident.get("fw"), "protocol_version": p.VERSION, "simulated": self.simulated,
                "fs_hz": p.FS_HZ, "vref_v": p.VREF_V,
                "started_at": _dt.datetime.now().isoformat(timespec="seconds"),
                "tara_dark_a": t["dark_a"], "tara_dark_b": t["dark_b"], "tara_leer_a": t["leer_a"],
                "tara_leer_b": t["leer_b"], "tara_at": t["at"],
                "channel_spacing_mm": cal.spacing_mm, "field_mm": cal.field_mm, "diameter_calib": cal.to_json(),
                **heads_mod.as_attrs(self.head),
                "stop_length_m": stop_m, "speed_mode": "fixed" if fixed_speed else "auto",
                **({"fixed_speed_m_min": float(fixed_speed)} if fixed_speed else {}), **attrs}
            rec = HDF5Recorder(path, all_attrs) if path else _NoFile()
            self._tap, self._rec_off = tap, False
            self._est = for_head(self.head, spacing_mm=cal.spacing_mm, stop_m=stop_m, fixed_m_min=fixed_speed)
            self._q = queue.Queue()
            self._sig_a, self._sig_b = [], []
            self._rest_a, self._rest_b = np.zeros(0, np.uint16), np.zeros(0, np.uint16)
            self._over = 0
            self._stop_reason = None
            self.result, self.error = None, None
            self.run = {"context": context, "path": str(path) if path else None, "stop_m": stop_m, "t0": time.time(),
                        "started_at": all_attrs["started_at"], "max_s": max_s, "backlog": 0, "received": 0}
            self.state = "measuring"
            try:
                self.dev.start()
            except DeviceError:
                rec.finish({"stop_reason": "error"})
                self.state = "ready"
                raise
            self._thread = threading.Thread(target=self._run, args=(rec, on_finished), daemon=True,
                                            name="garnsensor-run")
            self._thread.start()
            self._event("start", str(path))

    def stop(self, reason: str = "manual") -> None:
        if self.state == "measuring":
            self._stop_reason = self._stop_reason or reason
            self._q.put(None)

    def stop_recording(self) -> None:
        """YarnScope Live: the file ends here (save limit); measuring and the live values go on."""
        self._rec_off = True

    def _on_data(self, idx: int, a: np.ndarray, b: np.ndarray) -> None:
        self._q.put((idx, a, b))

    def _consume(self, item, rec: HDF5Recorder) -> None:
        _idx, a, b = item
        if not self._rec_off:
            rec.append(a, b)
        self._est.feed(a, b)
        if self._tap is not None:
            try:
                self._tap(a, b, self._est)
            except Exception as e:  # noqa: BLE001 - the recording goes on; the live view says why it stopped
                self._tap = None
                self._event("tap_error", f"{type(e).__name__}: {e}"[:200])
        self.run["received"] += len(a)
        if (a.max() > OVER_HI or a.min() < OVER_LO or b.max() > OVER_HI or b.min() < OVER_LO):
            self._over += 1
        # display: mean of 50 samples, last 2'000 points
        ca = np.concatenate([self._rest_a, a])
        cb = np.concatenate([self._rest_b, b])
        k = len(ca) // DISPLAY_DECIM * DISPLAY_DECIM
        if k:
            self._sig_a.append(ca[:k].reshape(-1, DISPLAY_DECIM).mean(axis=1))
            self._sig_b.append(cb[:k].reshape(-1, DISPLAY_DECIM).mean(axis=1))
            if sum(len(x) for x in self._sig_a) > 2 * DISPLAY_POINTS:
                self._sig_a = [np.concatenate(self._sig_a)[-DISPLAY_POINTS:]]
                self._sig_b = [np.concatenate(self._sig_b)[-DISPLAY_POINTS:]]
        self._rest_a, self._rest_b = ca[k:], cb[k:]

    def _run(self, rec: HDF5Recorder, on_finished) -> None:
        dev = self.dev
        run = self.run
        try:
            while True:
                try:
                    item = self._q.get(timeout=0.2)
                except queue.Empty:
                    item = False
                run["backlog"] = self._q.qsize()
                if item is None:
                    break
                if item is not False:
                    self._consume(item, rec)
                if self._est.stop_reached and not self._stop_reason:
                    self._stop_reason = "length"
                    break
                if time.time() - run["t0"] > run["max_s"] and not self._stop_reason:
                    self._stop_reason = "time"
                    break
                if dev is not None and not dev.streaming and dev.end_info is not None:   # stopped by itself
                    self._stop_reason = self._stop_reason or ("overrun" if dev.overrun is not None else "error")
                    break
                if self._stop_reason:
                    break
            self.state = "stopping"
            stats: Dict[str, Any] = {}
            if dev is not None and dev.connected:
                try:
                    stats = dev.stop()
                except DeviceError as e:
                    self._stop_reason = "error"
                    self.error = e.detail
            elif dev is not None:
                stats = dev.run_stats()
            while True:                                   # what came before the END frame
                try:
                    item = self._q.get_nowait()
                except queue.Empty:
                    break
                if item:
                    self._consume(item, rec)
            reason = self._stop_reason or "manual"
            if dev is not None and dev.overrun is not None:
                reason = "overrun"
            checks = self._checks(stats, reason)
            est = self._est
            attrs = {"stop_reason": reason, "duration_s": round(time.time() - run["t0"], 3),
                     "length_m_live": round(est.length_m, 3), "mean_speed_m_min": est.mean_speed_m_min(),
                     "valid_speed_ratio": est.valid_ratio(), "direction": est.direction,
                     "lost_samples": checks["lost"], "crc_errors": checks["crc_errors"],
                     "counter_gaps": checks["counter_gaps"], "index_gaps": checks["index_gaps"],
                     "rate_hz_device": checks["rate_hz"], "quality_flags": checks["flags"],
                     "ended_at": _dt.datetime.now().isoformat(timespec="seconds")}
            path = rec.finish(attrs, est.as_dict())
            result = {"path": str(path) if path else None, "file": path.name if path else None,
                      "stop_reason": reason, "checks": checks,
                      "length_m_live": attrs["length_m_live"], "mean_speed_m_min": attrs["mean_speed_m_min"],
                      "valid_speed_ratio": attrs["valid_speed_ratio"], "samples": rec.n,
                      "fixed_speed_m_min": est.fixed_m_min, "measured_speed_m_min": est.measured_m_min(True),
                      "measured_ratio": est.measured_ratio(),
                      "duration_s": attrs["duration_s"], "context": run["context"],
                      "valid": reason in ("length", "manual", "time") and not checks["flags"]}
            self.result = result
            self.state = "evaluating"
            if on_finished:
                try:
                    result.update(on_finished(result) or {})
                except Exception as e:  # noqa: BLE001 - shown on the page, the file is there
                    result["evaluation_error"] = str(e)[:300]
            self.state = "done" if (self.dev is not None and self.dev.connected) else "disconnected"
            if self.state == "done" and self.tara:
                self.state = "ready"
            self._event("done", f"{result['file'] or '-'} ({reason})")
        except Exception as e:  # noqa: BLE001
            self.error = f"{type(e).__name__}: {e}"
            self.state = "error"
            try:
                rec.finish({"stop_reason": "error"})
            except Exception:  # noqa: BLE001
                pass

    def _checks(self, stats: Dict[str, Any], reason: str) -> Dict[str, Any]:
        """Protocol checks at the stop (Auftrag 4.2) -> numbers + quality flags."""
        end = stats.get("end") or {}
        stop = stats.get("stop") or {}
        received = int(stats.get("received") or 0)
        lost = int(end.get("lost") or stop.get("lost") or 0)
        rate = stop.get("rate_hz")
        flags = []
        if stats.get("counter_gaps"):
            flags.append("frame_gaps")
        if stats.get("index_gaps"):
            flags.append("index_gaps")
        if stats.get("crc_errors"):
            flags.append("crc_errors")
        if lost:
            flags.append("lost_samples")
        if end and int(end.get("sent") or 0) != received:
            flags.append("count_mismatch")
        if not end:
            flags.append("no_end")
        if rate is not None and not p.rate_ok(rate):
            flags.append("rate")
        if self._over:
            flags.append("overrange")
        if reason in ("error", "overrun"):
            flags.append(reason)
        est = self._est
        if est is not None and est.reversed:
            flags.append("direction_reversed")
        if est is not None and est.first_valid_index is None:
            flags.append("no_speed")
        return {"received": received, "lost": lost, "rate_hz": rate, "crc_errors": int(stats.get("crc_errors") or 0),
                "counter_gaps": int(stats.get("counter_gaps") or 0), "index_gaps": int(stats.get("index_gaps") or 0),
                "sent": end.get("sent"), "flags": flags}

    # ------------------------------------------------------------------------------------------ view
    def view(self) -> Dict[str, Any]:
        """Everything the page shows - small (condensed signal, speed history)."""
        dev = self.dev
        out: Dict[str, Any] = {"state": self.state, "error": self.error, "simulated": self.simulated,
                               "device": dict(dev.ident) if dev is not None else None,
                               "tara": {k: v for k, v in (self.tara or {}).items() if k != "at_ts"} or None,
                               "tara_age_s": round(time.time() - self.tara["at_ts"]) if self.tara else None,
                               "warnings": self.tara_warnings(), "events": self.events[-8:],
                               "result": _public(self.result), "head": self.head.key,
                               "heads": heads_mod.listing(), "calibration": {
                                   "spacing_mm": self.calibration.spacing_mm, "field_mm": self.calibration.field_mm,
                                   "source": self.calibration.source, "placeholder": self.calibration.placeholder,
                                   "head": self.calibration.head}}
        run, est = self.run, self._est
        if run and est is not None and self.state in ("measuring", "stopping", "evaluating", "done", "ready", "error"):
            warn = list(out["warnings"])
            if self.state == "measuring":
                if est.no_yarn():
                    warn.append("no_yarn")
                if run["backlog"] > BACKLOG_WARN:
                    warn.append("backlog")
                if self._over:
                    warn.append("overrange")
                if dev is not None and (dev.index_gaps or dev.overrun is not None):
                    warn.append("data_lost")
            sa = np.concatenate(self._sig_a)[-DISPLAY_POINTS:] if self._sig_a else np.zeros(0)
            sb = np.concatenate(self._sig_b)[-DISPLAY_POINTS:] if self._sig_b else np.zeros(0)
            k = max(1, int(round(0.5 / est.block_s)))
            q_recent = [q for q in est.quality[-k:] if q == q]
            out.update({
                "warnings": warn,
                "run": {"context": run["context"], "started_at": run["started_at"],
                        "elapsed_s": round(time.time() - run["t0"], 1), "length_m": round(est.length_m, 2),
                        "stop_m": run["stop_m"], "progress": min(1.0, est.length_m / run["stop_m"]) if run["stop_m"] else None,
                        "speed_m_min": est.speed_m_min(), "quality": float(np.mean(q_recent)) if q_recent else None,
                        "valid_recent": est.valid_ratio_recent(), "started": est.first_valid_index is not None,
                        "direction": est.direction, "samples": run["received"],
                        "fixed_m_min": est.fixed_m_min, "measured_m_min": est.measured_m_min()},
                "signal": {"a": np.round(p.to_volt(sa), 4).tolist(), "b": np.round(p.to_volt(sb), 4).tolist(),
                           "dt_ms": DISPLAY_DECIM / p.FS_HZ * 1000.0},
                "speed": [[round(t / 1000.0, 2), round(v * 60.0, 1) if v == v else None, bool(ok)]
                          for t, v, ok in list(zip(est.t_ms, est.v_m_s, est.valid))[-600:]]})
        return out


def _public(res: Optional[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    """Result without server paths."""
    if not res:
        return None
    return {k: v for k, v in res.items() if k != "path"}


_SESSION: Optional[P1Session] = None
_SESSION_LOCK = threading.Lock()


def session() -> P1Session:
    """The one session of this process (one device per server/laptop)."""
    global _SESSION
    with _SESSION_LOCK:
        if _SESSION is None:
            _SESSION = P1Session()
        return _SESSION


def reset_session() -> None:
    """Tests: close and forget the session."""
    global _SESSION
    with _SESSION_LOCK:
        if _SESSION is not None:
            try:
                _SESSION._close_dev()
            except Exception:  # noqa: BLE001
                pass
        _SESSION = None
