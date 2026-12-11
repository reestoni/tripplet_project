"""sensor_live.py - "YarnScope Live": continuous measurement with a small dashboard (Nutzerwunsch 2026-11-23).

Start / stop by hand, no fixed length. Every WINDOW_M metres (default 30 m) one row:
  - knots/m and CV (start-to-start spacing) of that window per sensor - the YarnScope detection itself
    (dty_analysis.analyze_series, ~0.3 s for 30 m; the full analysis with all values is not needed here),
  - with a second sensor on the other connector: delay, match and - with the distance - the measured speed
    (sensor_pair.find_delay; both sensors are read in ONE task, so the delay is real).
Optionally saved while measuring ("save" ticked): the TDMS is written piece by piece (one segment per chunk, no
2 GB in memory for half an hour) to <DTY|ATY folder>/_manual/<name>[_C1|_C2]_<DDMMYY_HHMM>.tdms(.part while running),
same layout as Sensoft/measure_free; the parameter table comes as the last segment at stop. Saving ends by itself
after SAVE_LIMIT_M (the display goes on).

AUTO SPEED (Nutzerwunsch 2026-11-23: "TrippleT soll den Speed selbst berechnen"): with two sensors and their distance no
speed is typed. The box then reads at a FIXED rate (AUTO_RATE_MAX per channel, less with 4 channels); every BLOCK_S
second the delay between the sensors gives the real speed, and with it each sensor's samples are resampled to exactly
0.25 mm (np.interp, position carried over from block to block) - so the analysis and the saved TDMS look like any
YarnScope file, even if the machine speed drifts. A block without a reliable match takes the last speed (none yet:
skipped). The saved file states the mean measured speed; "TrippleT.AutoSpeed" = 1, "SampleRateHz" = the fixed rate.

BOOKMARKS ("Merken", Nutzerwunsch 2026-11-24): while tuning a jet the user clicks "Merken" - no input - and the last
bookmark length (default 100 m, BOOKMARK_RANGE) of every sensor is copied out of a rolling buffer (BUFFER_M, already at
0.25 mm in auto-speed mode, at the box rate otherwise) into memory with knots/m + CV of that stretch. Nothing is written.
ui/yarnscope/live_trial.py later turns a bookmark into a new trial (copy of a template trial + the user's jet / pressure /
OF / speed) and, only if asked, writes the bookmark as that trial's TDMS. Bookmarks stay until the next live start.

YARN THICKNESS (Nutzerwunsch 2026-11-24): with the empty value checked before the start (self.zero), every window also gets
the thickness in um = signal - empty value (per sensor the mean of its axes' empty values; the raw calibration has an axis
offset - PXL 3-121 empty X -53 / Y +522 um - which this removes: 466_12 X 183.5 / Y 174.6 um after it). Three values:
d_um (whole window), d_bulk (open, bulky parts) and d_knot (knots), split with dty_analysis.knot_runs (the YarnScope
detection itself). Not validated against a known diameter yet; without an empty value: None.

LOADING A SAVED RUN (Nutzerwunsch 2026-11-24: "eine Live-Messung nochmal laden und genau die Kurven sehen"): at the end of a
saved run a side file <main TDMS>.live.json holds every row (knots/m, CV, thickness, speed, match), the sensors and the
bookmarks -> load_saved() shows exactly the curves of that day at once. An older run without it is analysed again from the
TDMS (same windows, same analysis, empty value from the file's properties; the per-window speed of an auto-speed run cannot
be rebuilt - the signal was saved already resampled - so only its mean is known) and gets the side file afterwards.

PAUSE AND CHANGE LOG (Nutzerwunsch 2026-11-25, "wie eine kleine Doku"): pause() stops recording - no metres, no windows,
nothing into the file or the bookmark buffer, the window begun before is dropped - and resume() goes on in the same run and
file. A pause sits at one metre position (the metres stand still) and is drawn as a marker. The change log
(ui/yarnscope/live_log.py: machine, its Machine Data fields + free ones, note) is entered at any time, does not pause, and
goes with pauses and rows into the side file, so "load" shows the same documentation again.

SENSOPTIC + GARNSENSOR P1 (Nutzerwunsch 2026-12-11: "live stats von zwei Sensoren gleichzeitig, OBD 5.192 und P1"): with
p1_session one NI sensor and the P1 run side by side. The P1 measures its own speed (live_speed.py) and its raw data become
a 0.2 mm diameter profile while it runs (garnsensor/live_profile.py, the same steps as the file evaluation); it is cut into
windows of the same length and analysed the same way (knots/m + CV, thickness = diameter). Rows hold both sensors; a row
is made by whichever source reaches its window first and completed by the other one (row["v"] = version, view(ver=) hands
out the completed rows again). Speed of the NI sensor (speed_source): "fixed" (typed, as before) or "p1" - the box reads at
a fixed rate (P1_SYNC_RATE = 200 kHz like the P1 when the box allows it, i.e. a 1-axis sensor) and every sample is placed
with the P1 speed OF ITS TIME (per 0.1 s P1 block, both clocks on the PC's monotonic time via sample index; a box block waits
up to P1_SPEED_WAIT_S for the P1) - both sources follow the same speed curve, a wrong speed hits both alike. The
windows of the two sources count their own metres; after a pause both continue at the higher row number. The P1 file
(raw data, /speed) goes next to the TDMS as <name>_p1_<YYYYmmdd_HHMMSS>.h5 (p1_folder: the API passes the local folder for the
simulated device). P1 values are not calibrated yet (wire missing) - view()["p1"]["uncalibrated"].

One live session per process (the box can do one thing at a time; sensor_measure._measuring is held while it
runs). Qt-free: the desktop window (ui/widgets/sensor_live_window.py) and tripplet_web app/sensor_live_api.py poll
state(). Tests: tests/test_sensor_live.py with a fake streaming box.
"""
from __future__ import annotations

import datetime as _dt
import os
import queue
import threading
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import numpy as np

from ui.yarnscope import sensor_measure as sm

WINDOW_M = 30.0
WINDOW_RANGE = (5.0, 500.0)
AUTO_RATE_MAX = 80_000.0             # per channel in auto-speed mode: >= 1 point / 0.25 mm up to ~1'200 m/min
BLOCK_S = 1.0                         # auto speed: one speed value (and resampling step) per second
SAVE_LIMIT_M = 5000.0                 # = the longest normal measurement (sensor_measure.LENGTH_RANGE)
SIDE_SUFFIX = ".live.json"            # all rows of a saved run, next to its main TDMS (load_saved)
CHUNK_S = 0.25                        # read from the box in quarter seconds
MAX_ROWS = 2000                       # dashboard history kept in memory
BOOKMARK_M = 100.0                    # default length of a bookmark
BOOKMARK_RANGE = (5.0, 300.0)
BUFFER_M = BOOKMARK_RANGE[1]          # rolling buffer per sensor (float32, ~5 MB per axis at 300 m)
MAX_BOOKMARKS = 20
P1_MAX_S = 8 * 3600.0                 # safety stop of the P1 run in a live session
P1_STEP_MM = 0.2                      # grid of the P1 profile (garnsensor/evaluation.STEP_MM)
P1_SYNC_RATE = 200_000.0              # speed from the P1: the box sensor at the P1's own rate when the box allows it
P1_SPEED_WAIT_S = 3.0                 # how long a box block waits for the P1 speeds of its time before it extrapolates

_lock = threading.Lock()
_current: Optional["LiveSession"] = None
_RESET = object()                     # queue marker: a pause began - the analysis drops its unfinished window


class _Writer:
    """One TrippleT .h5 written while the run goes on (measure_file.Writer, 2026-12-11): the raw data at the box rate
    + the speed curve; the 0.25 mm profile is built when it is closed. Before 2026-12-11 a TDMS of the 0.25 mm signal."""

    def __init__(self, path: Path, label: str, n_axes: int, rate: float, kind: str, mode: str,
                 speed: Optional[float] = None):
        from ui.yarnscope import measure_file as mf
        self.path, self.label, self.n_axes, self.rate = Path(path), label, n_axes, float(rate)
        curve = mf.SpeedCurve.constant(speed, mode) if speed else mf.SpeedCurve(mode=mode)
        self.fixed = bool(speed)
        self._w = mf.Writer(self.path, label, self.rate, n_axes, {}, kind, curve=curve)
        self.points = 0

    def write(self, axes_um: List[np.ndarray], speed: Any = None) -> None:
        """Raw samples; speed (auto modes) = one value for the block or one per sample (m/min)."""
        n = len(axes_um[0])
        t0 = self.points / self.rate
        self._w.append(axes_um)
        if not self.fixed and speed is not None:
            if np.ndim(speed) == 0:
                self._w.add_speed([t0 + n / 2.0 / self.rate], [float(speed)])
            else:
                step = max(1, int(self.rate * 0.1))               # the speed curve every 0.1 s
                idx = np.arange(step // 2, n, step)
                self._w.add_speed(t0 + idx / self.rate, np.asarray(speed)[idx])
        self.points += n

    def close(self, extra: Dict[str, Any]) -> Path:
        return self._w.finish(attrs={k: v for k, v in extra.items() if v is not None})

    def abort(self) -> None:
        self._w.abort()


class LiveSession:
    def __init__(self, *, box: str, head_name: str, connector: str, speed_m_min: Any = None, second: Any = None,
                 distance_mm: Any = None, window_m: Any = WINDOW_M, save: bool = True, name: Any = "live",
                 kind: str = "dty", user: Optional[Dict[str, Any]] = None, auto_speed: bool = False,
                 machine_id: Any = None, p1_session: Any = None, p1_folder: Any = None, speed_source: str = ""):
        self.sensors = sm._sensors(head_name, connector, second)
        n_ch = sum(h.n_axes for h, _c in self.sensors)
        self.p1 = p1_session
        self.p1_folder = Path(p1_folder) if p1_folder else None
        self.speed_source = "pair" if auto_speed else ("p1" if speed_source == "p1" else "fixed")
        if self.p1 is not None:
            if len(self.sensors) != 1:
                raise sm.MeasureError("p1_one_sensor", "with the P1 only one sensor on the box")
            if self.p1.state not in ("ready", "done") or not self.p1.tara:
                raise sm.MeasureError("p1_not_ready", "P1 not connected, no tara or busy", state=str(self.p1.state))
        elif self.speed_source == "p1":
            raise sm.MeasureError("p1_needed", "speed from the P1 without the P1")
        try:
            w = float(window_m)
        except (TypeError, ValueError):
            w = WINDOW_M
        self.window_m = min(max(w, WINDOW_RANGE[0]), WINDOW_RANGE[1])
        self.distance_mm = float(distance_mm) if distance_mm not in (None, "") and float(distance_mm) > 0 else None
        self.auto_speed = bool(auto_speed) or self.speed_source == "p1"     # resampled to 0.25 mm in the analysis
        self._speeds: List[float] = []
        self._meters_auto = 0.0
        if self.auto_speed:
            if self.speed_source == "pair" and (len(self.sensors) < 2 or not self.distance_mm):
                raise sm.MeasureError("auto_needs_two", "auto speed needs a second sensor and the distance")
            self.rate = min(AUTO_RATE_MAX, 0.95 * sm.MAX_AGGREGATE_RATE / n_ch)
            if self.speed_source == "p1" and n_ch * P1_SYNC_RATE <= 0.95 * sm.MAX_AGGREGATE_RATE:
                self.rate = P1_SYNC_RATE      # 1-axis sensor: the same 200 kHz as the P1 (2026-12-11)
            self.speed = 0.0                  # = the last measured speed while running
        else:
            self.speed, _len, self.rate = sm.check_plan(speed_m_min, self.window_m, n_ch)
        self.box, self.kind, self.user = box, kind, user or {}
        # empty value checked before the start (sensor_measure.remembered_zero, same as the measure window) -> TDMS props
        self.zero = sm.remembered_zero(box, head_name, connector, second)
        self._offsets = [zero_offset(self.zero, c, h.n_axes) for h, c in self.sensors]
        self.save = bool(save)
        self.name = sm.check_name(name) if self.save else str(name or "live")
        self.started_at: Optional[float] = None
        self.actual_rate: Optional[float] = None
        self.samples = 0
        self.rows: List[Dict[str, Any]] = []
        self.state = "new"                    # new / running / stopping / done / error
        self.error: Optional[Dict[str, Any]] = None
        self.files: List[str] = []
        self.save_stopped = False
        self._stop = threading.Event()
        self._q: "queue.Queue" = queue.Queue()
        self._threads: List[threading.Thread] = []
        self._writers: List[_Writer] = []
        # rolling buffer for bookmarks: [(axes per sensor (float32), points, speed m/min)], newest last
        self._tail: List[tuple] = []
        self._tail_pts = 0
        self._tail_lock = threading.Lock()
        self.bookmarks: List[Dict[str, Any]] = []      # meta + "_axes" (not in view())
        self._bm_seq = 0
        # pause / change log (2026-11-25)
        from ui.yarnscope.live_log import LiveLog
        self.paused = False
        self.pauses: List[Dict[str, Any]] = []
        self.log = LiveLog()
        if machine_id not in (None, "", 0):
            self.log.set_machine(machine_id)
        # rows of two sources (2026-12-11): merged by window number, version per change
        self._rows_lock = threading.Lock()
        self._by_i: Dict[int, Dict[str, Any]] = {}
        self._ver = 0
        self._ni_next = 0
        self._p1_next = 0
        self._p1q: "queue.Queue" = queue.Queue()
        self._p1_prof = None
        self._p1_restart = False
        self._p1_rec_stopped = False
        self._p1_tail: List[np.ndarray] = []
        self._p1_tail_pts = 0
        self.p1_file: Optional[str] = None
        self.p1_error: Optional[str] = None
        # speed of the P1 with time stamps (monotonic s, block middle) for the box sensor in mode "p1"
        self._p1v_lock = threading.Lock()
        self._p1v_t: List[float] = []
        self._p1v_v: List[float] = []
        self._p1_t0: Optional[float] = None
        self._p1_k = 0
        self._ni_t0: Optional[float] = None
        self._ni_idx = 0

    # ------------------------------------------------------------------------------------------- public
    def start(self) -> None:
        if sm.tdms_folder(self.kind) and self.save and not sm.tdms_folder(self.kind).is_dir():
            folder = sm.tdms_folder(self.kind)
            raise sm.MeasureError("folder_missing", f"{folder} not reachable", folder=str(folder))
        self.box_info = sm._check_box(self.box)
        if self.p1 is not None:
            self._start_p1()
        self.state = "running"
        self.started_at = time.time()
        t1 = threading.Thread(target=self._acquire, name="yarnscope-live-daq", daemon=True)
        t2 = threading.Thread(target=self._analyse, name="yarnscope-live-analysis", daemon=True)
        self._threads = [t1, t2]
        if self.p1 is not None:
            t3 = threading.Thread(target=self._analyse_p1, name="yarnscope-live-p1", daemon=True)
            self._threads.append(t3)
            t3.start()
        t2.start()
        t1.start()

    def stop(self, wait: float = 20.0) -> None:
        self._stop.set()
        if self.p1 is not None and self.p1.state == "measuring":
            self.p1.stop("manual")
        if self.state == "running":
            self.state = "stopping"
        for t in self._threads:
            t.join(wait)

    def meters(self) -> float:
        if self.auto_speed:
            return self._meters_auto
        r = self.actual_rate or self.rate
        return self.samples / r * self.speed / 60.0 if r else 0.0

    def sensor_list(self) -> List[Dict[str, Any]]:
        out = [{"head": h.name, "connector": c, "axes": h.n_axes} for h, c in self.sensors]
        if self.p1 is not None:
            out.append({"head": "P1", "connector": "USB", "axes": 1, "source": "p1", "p1_head": self.p1.head.key,
                        "step_mm": P1_STEP_MM})
        return out

    def view(self, since: int = 0, ver: Optional[int] = None) -> Dict[str, Any]:
        """Rows from window `since` on; with ver also every row changed after that version (a row of two sources is
        completed later by the slower one)."""
        with self._rows_lock:
            rows = [dict(r) for r in self.rows if r["i"] >= since or (ver is not None and r.get("v", 0) > ver)]
            cur_ver = self._ver
        return {"state": self.state, "error": self.error, "rows": rows, "n_rows": len(self.rows), "ver": cur_ver,
                "speed_source": self.speed_source, "p1": self._p1_view(),
                "meters": round(self.meters(), 1), "seconds": round(time.time() - self.started_at, 1) if self.started_at else 0,
                "speed": self.speed, "auto_speed": self.auto_speed, "window_m": self.window_m,
                "rate": round(self.actual_rate or 0, 1),
                "sensors": self.sensor_list(),
                "distance_mm": self.distance_mm, "save": self.save, "save_stopped": self.save_stopped,
                "files": list(self.files), "name": self.name, "kind": self.kind,
                "user": self.user.get("username") or self.user.get("id"),
                "bookmarks": [self.bookmark_meta(b) for b in self.bookmarks],
                "bookmark_range": list(BOOKMARK_RANGE), "bookmark_m": BOOKMARK_M,
                "paused": self.paused, "pauses": list(self.pauses), "machine": self.log.machine,
                "changes": list(self.log.changes)}

    # ---------------------------------------------------------------------------------- pause / change log
    def pause(self) -> Dict[str, Any]:
        """Stops recording (no metres, no windows, nothing saved) until resume(); the window begun is dropped."""
        if self.state != "running":
            raise sm.MeasureError("not_running", "no live measurement running")
        if not self.paused:
            self.paused = True
            self.pauses.append({"at": _dt.datetime.now().isoformat(timespec="seconds"), "at_m": round(self.meters(), 1),
                                "until": None})
            with self._tail_lock:                       # bookmarks never span a pause
                self._tail, self._tail_pts = [], 0
                self._p1_tail, self._p1_tail_pts = [], 0
            self._q.put(_RESET)
        return self.view(len(self.rows))

    def resume(self) -> Dict[str, Any]:
        if self.paused:
            if self.p1 is not None:                     # both sources go on at the same row number
                nxt = max(self._ni_next, self._p1_next)
                self._ni_next = self._p1_next = nxt
            self.paused = False
            if self.pauses:
                self.pauses[-1]["until"] = _dt.datetime.now().isoformat(timespec="seconds")
        return self.view(len(self.rows))

    def set_machine(self, machine_id: Any) -> Dict[str, Any]:
        out = self.log.set_machine(machine_id)
        self._resave()
        return out

    def add_change(self, items=None, free=None, note: Any = "") -> Dict[str, Any]:
        """One entry of the change log at the current metre position (does not pause)."""
        e = self.log.add(items, free, note, at_m=self.meters())
        self._resave()
        return e

    def delete_change(self, cid: Any) -> None:
        self.log.delete(cid)
        self._resave()

    def _resave(self) -> None:
        """A finished, saved run: its side file gets the corrected log too."""
        if self.state in ("done", "error") and self.files:
            self._write_side_file()

    # ------------------------------------------------------------------------------------------ bookmarks
    def _pts_per_m(self) -> float:
        """Points per metre of the buffered signal: 4000 in auto-speed mode (resampled to 0.25 mm), else rate / speed."""
        if self.auto_speed:
            return 1000.0 / sm.SPACING_MM
        r = self.actual_rate or self.rate
        return r / (self.speed / 60.0) if self.speed else 1000.0 / sm.SPACING_MM

    def _buffer(self, axes_per_sensor: List[List[np.ndarray]], speed: float) -> None:
        """Appends one piece (already in um) to the rolling buffer and drops the oldest beyond BUFFER_M."""
        n = len(axes_per_sensor[0][0])
        if not n:
            return
        piece = [[np.asarray(a, dtype=np.float32) for a in axes] for axes in axes_per_sensor]
        limit = int(BUFFER_M * self._pts_per_m()) + 1
        with self._tail_lock:
            self._tail.append((piece, n, float(speed or 0.0)))
            self._tail_pts += n
            while self._tail and self._tail_pts - self._tail[0][1] >= limit:
                self._tail_pts -= self._tail.pop(0)[1]

    def _sensor_values(self, y, j: int) -> Dict[str, Any]:
        return sensor_values(y, self._offsets[j] if j < len(self._offsets) else None)

    def _merge_row(self, i: int, first: int, values: List[Optional[Dict[str, Any]]], extra: Dict[str, Any]) -> None:
        """Puts the values of one source (sensors first .. first+len-1) into row i; makes the row if it is the first."""
        n = len(self.sensors) + (1 if self.p1 is not None else 0)
        with self._rows_lock:
            self._ver += 1
            r = self._by_i.get(i)
            if r is None:
                r = {"i": i, "from_m": round(i * self.window_m, 1), "to_m": round((i + 1) * self.window_m, 1),
                     "t": round(time.time() - (self.started_at or time.time()), 1), "sensors": [None] * n}
                self.rows.append(r)
                self._by_i[i] = r
                if len(self.rows) > MAX_ROWS:
                    for old in self.rows[: len(self.rows) - MAX_ROWS]:
                        self._by_i.pop(old["i"], None)
                    del self.rows[: len(self.rows) - MAX_ROWS]
            for k, v in enumerate(values):
                r["sensors"][first + k] = v
            r.update(extra)
            r["v"] = self._ver

    def _add_row(self, row: Dict[str, Any]) -> None:
        """A row of the NI sensors (window self._ni_next)."""
        extra = {k: v for k, v in row.items() if k not in ("i", "from_m", "to_m", "t", "sensors")}
        self._merge_row(row["i"], 0, row["sensors"], extra)

    # ------------------------------------------------------------------------------------------- P1 source
    def _start_p1(self) -> None:
        path = None
        if self.save:
            folder = (self.p1_folder or sm.tdms_folder(self.kind)) / sm.MANUAL_DIR
            folder.mkdir(parents=True, exist_ok=True)
            stem = f"{self.name}_p1_{_dt.datetime.now():%Y%m%d_%H%M%S}"
            path, k = folder / f"{stem}.h5", 2
            while path.exists():
                path, k = folder / f"{stem}_{k}.h5", k + 1
        try:
            self.p1.start(path, {"live": 1, "live_name": self.name}, {"live": self.name,
                          "user": self.user.get("username")}, stop_m=None, max_s=P1_MAX_S, tap=self._p1_tap)
        except Exception as e:  # noqa: BLE001 - DeviceError: not connected, busy, no tara
            raise sm.MeasureError("p1_failed", str(getattr(e, "detail", e))[:300],
                                  detail=str(getattr(e, "detail", e))[:300])

    def _p1_tap(self, a: np.ndarray, b: np.ndarray, est: Any) -> None:
        """In the P1 run thread: raw chunk -> finished 0.2 mm bins -> analysis queue (fast, numpy only)."""
        from ui.yarnscope.garnsensor.live_profile import LiveProfile
        if self._p1_prof is None:
            self._p1_prof = LiveProfile(self.p1.tara, self.p1.calibration, self.p1.head)
        prof = self._p1_prof
        if self._p1_t0 is None:                     # monotonic time of P1 sample 0
            self._p1_t0 = time.monotonic() - len(a) / est.fs
        if self._p1_k < len(est.v_m_s):             # the speed of every new 0.1 s block, with its time
            ts, vs = [], []
            for k in range(self._p1_k, len(est.v_m_s)):
                v = est.v_m_s[k]
                if est.direction and v is not None and np.isfinite(v):
                    ts.append(self._p1_t0 + (k + 0.5) * est.block / est.fs)
                    vs.append(float(v) * 60.0)
            self._p1_k = len(est.v_m_s)
            if ts:
                with self._p1v_lock:
                    self._p1v_t += ts
                    self._p1v_v += vs
                    if len(self._p1v_t) > 20000:
                        del self._p1v_t[:10000], self._p1v_v[:10000]
        if self.paused or self._stop.is_set():
            prof.skip(est)
            self._p1_restart = True
            return
        if self._p1_restart:
            prof.restart()
            self._p1_restart = False
            self._p1q.put(_RESET)
        out = prof.feed(a, b, est)
        if out:
            self._p1q.put((out, prof.take_speeds()))
        if self.save and not self._p1_rec_stopped and prof.meters > SAVE_LIMIT_M:
            self._p1_rec_stopped = True
            self.p1.stop_recording()

    def _p1_speeds_at(self, t: np.ndarray) -> Optional[np.ndarray]:
        """P1 speed (m/min) at the monotonic times t of box samples; waits up to P1_SPEED_WAIT_S for the P1 to reach the
        last one (its data come over USB a little later), then holds its last value. None = the P1 has no speed yet."""
        t_end = time.monotonic() + P1_SPEED_WAIT_S
        while True:
            with self._p1v_lock:
                ts, vs = list(self._p1v_t[-2000:]), list(self._p1v_v[-2000:])
            if ts and (ts[-1] >= t[-1] or time.monotonic() > t_end or self._stop.is_set()
                       or self.p1.state not in ("measuring",)):
                break
            if not ts and (time.monotonic() > t_end or self._stop.is_set()):
                return None
            time.sleep(0.02)
        if not ts or ts[0] > t[-1] + 1.0:
            return None
        return np.interp(t, np.asarray(ts), np.asarray(vs))

    def _p1_speed_now(self) -> Optional[float]:
        """Current speed of the P1 (mean of its valid blocks of the last 0.5 s) - the NI sensor's speed in mode "p1"."""
        est = getattr(self.p1, "_est", None)
        if est is None or not est.direction:
            return None
        return est.speed_m_min()

    def _analyse_p1(self) -> None:
        win = int(round(self.window_m * 1000.0 / P1_STEP_MM))
        buf: List[np.ndarray] = []
        have = 0
        speeds: List[float] = []
        j = len(self.sensors)
        limit = int(BUFFER_M * 1000.0 / P1_STEP_MM) + 1
        while True:
            item = self._p1q.get()
            if item is None:
                return
            if item is _RESET:
                buf, have, speeds = [], 0, []
                continue
            bins, sp = item
            piece = np.concatenate(bins)
            speeds += sp
            buf.append(piece)
            have += len(piece)
            with self._tail_lock:
                self._p1_tail.append(piece.astype(np.float32))
                self._p1_tail_pts += len(piece)
                while self._p1_tail and self._p1_tail_pts - len(self._p1_tail[0]) >= limit:
                    self._p1_tail_pts -= len(self._p1_tail.pop(0))
            while have >= win:
                cat = np.concatenate(buf)
                y, buf = cat[:win], [cat[win:]]
                have -= win
                vals = sensor_values(y, 0.0, P1_STEP_MM)
                v = float(np.mean(speeds)) if speeds else None
                speeds = []
                i = self._p1_next
                self._p1_next += 1
                self._merge_row(i, j, [vals], {"p1_speed": _num(v, 1)})

    def _finish_p1(self) -> None:
        """End of the run: stop the P1, wait for its file, end the P1 analysis."""
        if self.p1 is None:
            return
        if self.p1.state == "measuring":
            self.p1.stop("manual")
        t0 = time.time()
        while self.p1.state in ("measuring", "stopping", "evaluating") and time.time() - t0 < 30:
            time.sleep(0.05)
        res = self.p1.result or {}
        self.p1_file = res.get("file")
        if self.p1.error:
            self.p1_error = str(self.p1.error)[:300]
        self._p1q.put(None)

    def _p1_view(self) -> Optional[Dict[str, Any]]:
        if self.p1 is None:
            return None
        est = getattr(self.p1, "_est", None)
        cal = self.p1.calibration
        prof = self._p1_prof
        out = {"state": self.p1.state, "simulated": bool(self.p1.simulated), "head": self.p1.head.key,
               "meters": round(prof.meters, 1) if prof else 0.0, "speed": None, "valid": None, "started": False,
               "no_yarn": False, "uncalibrated": bool(cal.placeholder or cal.source == "ideal"),
               "error": self.p1_error or self.p1.error, "file": self.p1_file, "save_stopped": self._p1_rec_stopped}
        if est is not None and self.p1.state in ("measuring", "stopping"):
            out.update(speed=_num(est.speed_m_min(), 1), valid=_num(est.valid_ratio_recent(), 2),
                       started=bool(est.direction), no_yarn=bool(est.no_yarn()))
        return out

    def _write_side_file(self) -> None:
        """All rows of the run next to its main TDMS (load_saved shows exactly these curves later)."""
        if not self.files:
            return
        try:
            import json
            folder = sm.tdms_folder(self.kind) / sm.MANUAL_DIR
            data = {"v": 1, "name": self.name, "files": list(self.files), "kind": self.kind, "window_m": self.window_m,
                    "sensors": self.sensor_list(), "speed_source": self.speed_source, "p1": self._p1_view(),
                    "distance_mm": self.distance_mm, "auto_speed": self.auto_speed, "speed": self.speed,
                    "rate": round(self.actual_rate or 0, 1), "meters": round(self.meters(), 1),
                    "started_at": _dt.datetime.fromtimestamp(self.started_at).isoformat(timespec="seconds") if self.started_at else None,
                    "user": self.user.get("username") or self.user.get("id"), "zero": self.zero,
                    "rows": self.rows, "bookmarks": [self.bookmark_meta(b) for b in self.bookmarks],
                    "pauses": self.pauses, "machine": self.log.machine, "changes": self.log.changes}
            (folder / (self.files[0] + SIDE_SUFFIX)).write_text(json.dumps(data, default=str), encoding="utf-8")
        except Exception:  # noqa: BLE001 - the TDMS is saved; loading it later just analyses it again
            pass

    @staticmethod
    def bookmark_meta(b: Dict[str, Any]) -> Dict[str, Any]:
        return {k: v for k, v in b.items() if not k.startswith("_")}

    def bookmark(self, length_m: Any = None, label: Any = None) -> Dict[str, Any]:
        """Merken: copies the last length_m metres of every sensor (default BOOKMARK_M) with knots/m + CV of that
        stretch. Takes what is there if less was measured (at least BOOKMARK_RANGE[0])."""
        from ui.yarnscope import sensor_pair
        from ui.yarnscope.dty_analysis import analyze_series
        try:
            want = float(length_m) if length_m not in (None, "") else BOOKMARK_M
        except (TypeError, ValueError):
            raise sm.MeasureError("bad_length", f"length {length_m!r}", lo=BOOKMARK_RANGE[0], hi=BOOKMARK_RANGE[1])
        if not (BOOKMARK_RANGE[0] <= want <= BOOKMARK_RANGE[1]):
            raise sm.MeasureError("bad_length", f"length {want}", lo=BOOKMARK_RANGE[0], hi=BOOKMARK_RANGE[1])
        if len(self.bookmarks) >= MAX_BOOKMARKS:
            raise sm.MeasureError("too_many_bookmarks", "too many bookmarks", n=MAX_BOOKMARKS)
        ppm = self._pts_per_m()
        need = int(round(want * ppm))
        with self._tail_lock:
            pieces = list(self._tail)
        have = sum(n for _p, n, _v in pieces)
        if have < BOOKMARK_RANGE[0] * ppm:
            raise sm.MeasureError("too_short", "not enough measured yet", m=BOOKMARK_RANGE[0])
        take, got, speeds = [], 0, []
        for piece, n, v in reversed(pieces):
            take.append(piece)
            speeds.append((n, v))
            got += n
            if got >= need:
                break
        take.reverse()
        axes = []
        for j in range(len(self.sensors)):
            cat = [np.concatenate([p[j][a] for p in take]) for a in range(len(take[0][j]))]
            axes.append([x[-need:] if len(x) > need else x for x in cat])
        pts = len(axes[0][0])
        wv = [(n, v) for n, v in speeds if v]
        speed = sum(n * v for n, v in wv) / sum(n for n, _v in wv) if wv else self.speed
        sens = [self._sensor_values(sensor_pair.combined([np.asarray(a, dtype=float) for a in ax]), j)
                for j, ax in enumerate(axes)]
        if self.p1 is not None:                         # the same length of the P1 (its own metres)
            with self._tail_lock:
                tail = list(self._p1_tail)
            y = np.concatenate(tail)[-int(round(want * 1000.0 / P1_STEP_MM)):] if tail else np.zeros(0)
            sens.append(sensor_values(y, 0.0, P1_STEP_MM) if len(y) >= BOOKMARK_RANGE[0] * 1000.0 / P1_STEP_MM else None)
        self._bm_seq += 1
        b = {"id": self._bm_seq, "at": _dt.datetime.now().isoformat(timespec="seconds"),
             "at_m": round(self.meters(), 1), "length_m": round(pts / ppm, 1), "speed": _num(speed, 1),
             "sensors": sens, "label": str(label or "")[:60], "trial": None, "file": None,
             "_axes": axes, "_ppm": ppm}
        self.bookmarks.append(b)
        return self.bookmark_meta(b)

    def find_bookmark(self, bid: Any) -> Dict[str, Any]:
        b = next((x for x in self.bookmarks if str(x["id"]) == str(bid)), None)
        if b is None:
            raise sm.MeasureError("no_bookmark", f"bookmark {bid!r}", id=str(bid))
        return b

    def label_bookmark(self, bid: Any, label: Any) -> Dict[str, Any]:
        b = self.find_bookmark(bid)
        b["label"] = str(label or "")[:60]
        return self.bookmark_meta(b)

    def delete_bookmark(self, bid: Any) -> None:
        self.bookmarks.remove(self.find_bookmark(bid))

    def bookmark_tdms(self, b: Dict[str, Any], paths: List[Path], label: Any, **more: Any) -> None:
        """Writes the bookmark's signals as TrippleT .h5 (one file per sensor; measure_file, 2026-12-11 - before: TDMS).
        The live buffer holds the 0.25 mm signal only, so a bookmark file has the profile and no raw data. label = one
        name for all files (a trial: same name in the sub-folder) or a list, one per file."""
        from ui.yarnscope import measure_file as mf
        labels = list(label) if isinstance(label, (list, tuple)) else [label] * len(paths)
        axes, ppm = b["_axes"], b["_ppm"]
        speed = float(b["speed"] or self.speed or 0.0)
        length = len(axes[0][0]) / ppm
        rate = speed / 60.0 * ppm if speed else (self.actual_rate or self.rate)
        for i, ((h, c), p) in enumerate(zip(self.sensors, paths)):
            pair = {}
            if len(paths) > 1:
                pair = dict(PairFile=paths[1 - i].name, PairConnector=self.sensors[1 - i][1],
                            PairRole="main" if i == 0 else "second", PairDistanceMm=self.distance_mm)
            extra = sm._extra(self.box_info, self.actual_rate or self.rate, h, c, self.box, self.kind, self.user, self.zero,
                              Live=1, Bookmark=b["id"], BookmarkAt=b["at"], AutoSpeed=1 if self.auto_speed else None,
                              **pair, **more)
            mf.write(p, labels[i], None, rate, mf.SpeedCurve.constant(round(speed, 1), "bookmark"),
                     {**extra, "MeasuredLengthM": round(length, 1)}, self.kind,
                     profile=[np.asarray(a, dtype=np.float32) for a in axes[i]])

    # ------------------------------------------------------------------------------------------ threads
    def _open_writers(self, actual: float) -> None:
        folder = sm.tdms_folder(self.kind) / sm.MANUAL_DIR
        folder.mkdir(exist_ok=True)
        when = _dt.datetime.now()
        labels = [self.name] if len(self.sensors) == 1 else [f"{self.name}_{c}" for _h, c in self.sensors]
        for (h, c), lb in zip(self.sensors, labels):
            path = sm._free_path(folder, lb, when)
            mode = "fixed" if not self.auto_speed else self.speed_source
            self._writers.append(_Writer(path, lb, h.n_axes, actual, self.kind, mode,
                                         None if self.auto_speed else self.speed))

    def _close_writers(self) -> None:
        if not self._writers:
            return
        last = next((r for r in reversed(self.rows) if r.get("speed")), None)
        names = [w.path.name for w in self._writers]
        auto = {}
        if self.auto_speed:
            mean_v = float(np.mean(self._speeds)) if self._speeds else 0.0
            auto = dict(AutoSpeed=1, SampleRateHz=round(self.actual_rate or self.rate, 3),
                        MeasuredSpeedMean=round(mean_v, 2))
        for i, (w, (h, c)) in enumerate(zip(self._writers, self.sensors)):
            extra = sm._extra(self.box_info, self.actual_rate or self.rate, h, c, self.box, self.kind, self.user,
                              self.zero, Manual=1, Live=1, LiveWindowM=self.window_m, **auto)
            if len(self._writers) > 1:
                extra.update(PairFile=names[1 - i], PairConnector=self.sensors[1 - i][1],
                             PairRole="main" if i == 0 else "second", PairDistanceMm=self.distance_mm,
                             PairSpeed=(last or {}).get("speed"))
            try:
                self.files.append(w.close(extra).name)
            except Exception as e:  # noqa: BLE001
                self.error = {"code": "save_failed", "detail": str(e)[:300], "vars": {"detail": str(e)[:300]}}
        self._writers = []

    def _acquire(self) -> None:
        chans, split = [], []
        for h, c in self.sensors:
            cs = sm.channels_for(h, c)
            split.append((len(chans), len(cs)))
            chans += cs
        buf: List[List[np.ndarray]] = [[] for _ in self.sensors]
        have = 0
        win = None
        try:
            with sm._measuring():
                def on_chunk(volts: np.ndarray, actual: float) -> None:
                    nonlocal have, win
                    if self.auto_speed:              # resampling + windows + files: in the analysis thread
                        idx = self._ni_idx           # sample index on the box clock (also counts paused chunks)
                        if self._ni_t0 is None:
                            self._ni_t0 = time.monotonic() - volts.shape[1] / actual
                        self._ni_idx += volts.shape[1]
                        if self.paused:
                            return
                        if self.actual_rate is None:
                            self.actual_rate = actual
                        self.samples += volts.shape[1]
                        self._q.put((idx, [[h.to_um(volts[s + i], i) for i in range(k)]
                                           for (h, _c), (s, k) in zip(self.sensors, split)]))
                        return
                    if self.paused:                       # nothing recorded; the window begun is dropped
                        if have:
                            for j in range(len(buf)):
                                buf[j] = []
                            have = 0
                        return
                    if self.actual_rate is None:
                        self.actual_rate = actual
                        win = int(round(self.window_m / (self.speed / 60.0) * actual))
                        if self.save:
                            self._open_writers(actual)
                    axes = [[h.to_um(volts[s + i], i) for i in range(k)] for (h, _c), (s, k) in zip(self.sensors, split)]
                    self.samples += volts.shape[1]
                    self._buffer(axes, self.speed)
                    if self._writers:
                        if self.meters() > SAVE_LIMIT_M:
                            self.save_stopped = True
                            self._close_writers()
                        else:
                            for w, ax in zip(self._writers, axes):
                                w.write(ax)
                    for j, ax in enumerate(axes):
                        buf[j].append(ax)
                    have += volts.shape[1]
                    while win and have >= win:
                        out = []
                        for j in range(len(self.sensors)):
                            cat = [np.concatenate([c[i] for c in buf[j]]) for i in range(len(buf[j][0]))]
                            out.append([a[:win] for a in cat])
                            buf[j] = [[a[win:] for a in cat]]
                        have -= win
                        self._q.put(out)

                sm._daq.stream(self.box, chans, self.rate, on_chunk, self._stop.is_set, CHUNK_S)
        except Exception as e:  # noqa: BLE001 - shown on the dashboard
            self.error = {"code": getattr(e, "code", "daq_error"), "detail": getattr(e, "detail", str(e))[:300],
                          "vars": getattr(e, "vars", {"detail": str(e)[:300]})}
            for w in self._writers:
                w.abort()
            self._writers = []
        finally:
            self._q.put(None)
            self._finish_p1()
            for t in self._threads[1:]:
                t.join(30)
            if self._writers:
                self._close_writers()
            if self.p1_file:
                self.files.append(self.p1_file)
            self._write_side_file()
            self.state = "error" if self.error and self.state != "stopping" else "done"

    def _analyse(self) -> None:
        if self.auto_speed:
            self._analyse_auto()
            return
        from ui.yarnscope import sensor_pair
        while True:
            item = self._q.get()
            if item is None:
                return
            if item is _RESET:
                continue
            i = self._ni_next
            rate = self.actual_rate or self.rate
            row: Dict[str, Any] = {"i": i, "from_m": round(i * self.window_m, 1), "to_m": round((i + 1) * self.window_m, 1),
                                   "t": round(time.time() - (self.started_at or time.time()), 1), "sensors": []}
            sigs = []
            for j, axes in enumerate(item):
                y = sensor_pair.combined(axes)
                sigs.append(y)
                row["sensors"].append(self._sensor_values(y, j))
            if len(sigs) == 2:
                r = sensor_pair.find_delay(sigs[0], sigs[1], sm.SPACING_MM,
                                           max_lag=int(sensor_pair.DEFAULT_MAX_DELAY_S * rate))
                ok = bool(r["ok"])
                d = r["lag"] / rate if ok and r["lag"] else None
                row.update(corr=_num(r["corr"], 3), delay_ms=_num(d * 1000.0 if d else None, 3),
                           speed=_num(sensor_pair.speed_m_min(self.distance_mm, d) if d and self.distance_mm else None, 1),
                           distance_from_speed_mm=_num(self.speed / 60.0 * abs(d) * 1000.0 if d else None, 1))
            self._add_row(row)
            self._ni_next = i + 1


    # ------------------------------------------------------------------------------------- auto speed
    def _analyse_auto(self) -> None:
        """Raw chunks at the fixed rate -> per BLOCK_S: delay -> speed -> resample to 0.25 mm -> windows + files."""
        from ui.yarnscope import sensor_pair
        ns = len(self.sensors)
        raw: List[List[List[np.ndarray]]] = [[] for _ in range(ns)]          # per sensor: chunks (list of axes)
        have = 0
        pos = [0.0] * ns                    # position (mm) of the next raw sample, per sensor
        nxt = [0.0] * ns                    # next 0.25 mm grid point not yet produced
        win_pts = int(round(self.window_m * 1000.0 / sm.SPACING_MM))
        out: List[List[List[np.ndarray]]] = [[] for _ in range(ns)]          # resampled, not yet in a window
        out_n = 0
        block_v: List[tuple] = []                                            # (speed, corr) of the window's blocks
        last_v: Optional[float] = None
        raw_idx = 0                         # box sample index of the first sample in raw
        while True:
            item = self._q.get()
            if item is _RESET:                          # pause: drop what is not a whole window yet
                raw = [[] for _ in range(ns)]
                out = [[] for _ in range(ns)]
                have = out_n = 0
                block_v = []
                pos, nxt = [0.0] * ns, [0.0] * ns
                continue
            done = item is None
            if not done:
                idx, item = item
                if not have:
                    raw_idx = idx
                for j in range(ns):
                    raw[j].append(item[j])
                have += len(item[0][0])
            rate = self.actual_rate or self.rate
            block = int(BLOCK_S * rate)
            while have >= block or (done and have >= max(256, block // 4)):
                n = min(block, have)
                blk = []
                for j in range(ns):
                    cat = [np.concatenate([c[a] for c in raw[j]]) for a in range(len(raw[j][0]))]
                    blk.append([x[:n] for x in cat])
                    raw[j] = [[x[n:] for x in cat]]
                have -= n
                b_idx, raw_idx = raw_idx, raw_idx + n
                v_per = None                            # speed per sample (mode "p1")
                if self.speed_source == "p1":           # the P1 speed of exactly this time (2026-12-11)
                    r = {"corr": None}
                    t = self._ni_t0 + (b_idx + np.arange(n)) / rate
                    v_per = self._p1_speeds_at(t)
                    v = float(np.mean(v_per)) if v_per is not None else None
                else:
                    r = sensor_pair.find_delay(sensor_pair.combined(blk[0]), sensor_pair.combined(blk[1]), sm.SPACING_MM,
                                               max_lag=int(sensor_pair.DEFAULT_MAX_DELAY_S * rate))
                    ok = bool(r["ok"]) and bool(r["lag"])   # either direction
                    v = sensor_pair.speed_m_min(self.distance_mm, r["lag"] / rate) if ok else None
                if v is not None and not (sm.SPEED_RANGE[0] <= v <= sm.SPEED_RANGE[1]):
                    v, v_per = None, None
                if v is not None:
                    last_v = v
                    self._speeds.append(v)
                    self.speed = round(v, 1)
                use_v = v if v is not None else last_v
                if use_v is None:                       # no speed yet: these samples cannot be placed in metres
                    continue
                step = use_v / 60.0 / rate * 1000.0     # mm per raw sample
                if v_per is not None:                   # position from the speed of every sample
                    steps = v_per / 60.0 / rate * 1000.0
                    rel = np.concatenate([[0.0], np.cumsum(steps[:-1])])
                    adv = float(np.sum(steps))
                else:
                    rel = np.arange(n) * step
                    adv = n * step
                self._meters_auto += adv / 1000.0
                block_v.append((v if v is not None else float("nan"),
                                r["corr"] if r["corr"] is not None else float("nan")))
                res = []
                for j in range(ns):
                    p = pos[j] + rel
                    g = np.arange(nxt[j], p[-1] + 1e-9, sm.SPACING_MM)
                    res.append([np.interp(g, p, x) for x in blk[j]])
                    pos[j] = pos[j] + adv
                    if len(g):
                        nxt[j] = g[-1] + sm.SPACING_MM
                k = min(len(res[j][0]) for j in range(ns))
                res = [[x[:k] for x in res[j]] for j in range(ns)]
                self._buffer(res, use_v)
                if self.save and not self._writers and not self.save_stopped:
                    self._open_writers(rate)
                if self._writers:
                    if self.meters() > SAVE_LIMIT_M:
                        self.save_stopped = True
                        self._close_writers()
                    else:
                        for w, ax in zip(self._writers, blk):       # the RAW block + its speed (2026-12-11)
                            w.write(ax, v_per if v_per is not None else use_v)
                for j in range(ns):
                    out[j].append(res[j])
                out_n += k
                while out_n >= win_pts:
                    wins = []
                    for j in range(ns):
                        cat = [np.concatenate([c[a] for c in out[j]]) for a in range(len(out[j][0]))]
                        wins.append([x[:win_pts] for x in cat])
                        out[j] = [[x[win_pts:] for x in cat]]
                    out_n -= win_pts
                    i_row = self._ni_next
                    self._row_auto(i_row, wins, block_v)
                    self._ni_next = i_row + 1
                    block_v = []
            if done:
                return

    def _row_auto(self, i: int, wins, block_v) -> None:
        from ui.yarnscope import sensor_pair
        from ui.yarnscope.dty_analysis import analyze_series
        row: Dict[str, Any] = {"i": i, "from_m": round(i * self.window_m, 1), "to_m": round((i + 1) * self.window_m, 1),
                               "t": round(time.time() - (self.started_at or time.time()), 1), "sensors": []}
        for j, axes in enumerate(wins):
            row["sensors"].append(self._sensor_values(sensor_pair.combined(axes), j))
        vs = [v for v, _c in block_v if np.isfinite(v)]
        cs = [c for _v, c in block_v if np.isfinite(c)]
        mv = float(np.mean(vs)) if vs else None
        row.update(speed=_num(mv, 1), corr=_num(float(np.mean(cs)) if cs else None, 3),
                   speed_min=_num(min(vs) if vs else None, 1), speed_max=_num(max(vs) if vs else None, 1),
                   delay_ms=_num(self.distance_mm / 1000.0 / (mv / 60.0) * 1000.0 if mv and self.distance_mm else None, 3))
        self._add_row(row)


def sensor_values(y, offset: Optional[float], step_mm: float = sm.SPACING_MM) -> Dict[str, Any]:
    """One sensor's window: knots/m + CV (YarnScope detection) and, with an empty value, the thickness.
    step_mm: grid of the signal (Sensoptic 0.25 mm, P1 0.2 mm - the detection works in mm, dty_analysis.min_seg_pts_for).
    P1: offset 0.0 - its signal is already the diameter."""
    from ui.yarnscope.dty_analysis import analyze_series, min_seg_pts_for
    y = np.asarray(y, dtype=float)
    out: Dict[str, Any] = {"fpm": None, "cv": None, "mean_um": _num(float(np.mean(y)), 1) if len(y) else None}
    try:
        r = analyze_series(y, step_mm, min_seg_pts_for(step_mm))
        out.update(fpm=_num(r.get("knots_per_m"), 1), cv=_num((r.get("ol_period_mm_stats") or {}).get("cv"), 1))
    except Exception:  # noqa: BLE001 - e.g. no yarn in the sensor
        pass
    out.update(thickness(y, offset, step_mm))
    return out


# ------------------------------------------------------------------------------------------- saved runs
def _manual_dir(kind: str) -> Path:
    return sm.tdms_folder(kind) / sm.MANUAL_DIR


def _check_file(name: Any) -> str:
    n = str(name or "")
    if not n.lower().endswith((".tdms", ".h5")) or "/" in n or "\\" in n or ".." in n or n != Path(n).name:
        raise sm.MeasureError("bad_file", f"file {n!r}", file=n)
    return n


def saved_runs(kind: str = "dty", limit: int = 60) -> List[Dict[str, Any]]:
    """Saved live runs in <kind>/_manual, newest first: {file, at, meters, sensors, window_m, exact} - exact = side file
    with all rows (instant, the same curves); otherwise the TDMS is analysed again when loaded."""
    import json
    folder = _manual_dir(kind)
    if not folder.is_dir():
        return []
    out, seen = [], set()
    for side in sorted(folder.glob("*" + SIDE_SUFFIX), key=lambda p: p.stat().st_mtime, reverse=True):
        try:
            d = json.loads(side.read_text(encoding="utf-8"))
            f = d["files"][0]
        except Exception:  # noqa: BLE001
            continue
        seen.update(d.get("files") or [])
        out.append({"file": f, "at": d.get("started_at"), "meters": d.get("meters"), "sensors": d.get("sensors"),
                    "window_m": d.get("window_m"), "exact": True, "n_rows": len(d.get("rows") or [])})
    files = sorted((p for p in list(folder.glob("*.tdms")) + list(folder.glob("*.h5")) if p.name not in seen),
                   key=lambda p: p.stat().st_mtime, reverse=True)
    for p in files[: limit * 2]:
        try:
            props = _file_props(p)
        except Exception:  # noqa: BLE001 - also Garnsensor P1 files: not a live run
            continue
        if not props.get("TrippleT.Live") or props.get("TrippleT.PairRole") == "second" or props.get("TrippleT.Bookmark"):
            continue
        out.append({"file": p.name, "at": props.get("TrippleT.MeasuredAt"), "meters": None,
                    "sensors": [{"head": props.get("TrippleT.Head"), "connector": props.get("TrippleT.Connector")}],
                    "window_m": props.get("TrippleT.LiveWindowM"), "exact": False, "n_rows": None})
    out.sort(key=lambda e: str(e.get("at") or ""), reverse=True)
    return out[:limit]


def _file_props(p: Path) -> Dict[str, Any]:
    """Properties of a measurement file, TDMS (before 2026-12-11) or TrippleT .h5 - keys "TrippleT.<name>" for both."""
    if str(p).lower().endswith(".h5"):
        from ui.yarnscope import measure_file as mf
        if not mf.is_measure_file(p):
            raise ValueError("not a TrippleT measurement file")
        return mf.props(p)
    from nptdms import TdmsFile
    return dict(TdmsFile.read_metadata(str(p)).properties)


def _file_axes(p: Path) -> Tuple[List[np.ndarray], Dict[str, Any]]:
    """(axes on the 0.25 mm grid, properties) of a TDMS or a TrippleT .h5."""
    if str(p).lower().endswith(".h5"):
        from ui.yarnscope import measure_file as mf
        x, y, _step = mf.read_axes(p)
        return [a for a in (x, y) if a is not None], mf.props(p)
    from nptdms import TdmsFile
    t = TdmsFile.read(str(p))
    return [c[:] for g in t.groups() for c in g.channels() if "Achse" in c.name], dict(t.properties)


def _loaded_view(d: Dict[str, Any], file: str, exact: bool) -> Dict[str, Any]:
    rows = d.get("rows") or []
    return {"state": "loaded", "error": None, "rows": rows, "n_rows": len(rows), "meters": d.get("meters"),
            "seconds": 0, "speed": d.get("speed"), "auto_speed": d.get("auto_speed"), "window_m": d.get("window_m"),
            "rate": d.get("rate"), "sensors": d.get("sensors") or [], "distance_mm": d.get("distance_mm"), "save": True,
            "save_stopped": False, "files": d.get("files") or [file], "name": d.get("name"), "kind": d.get("kind"),
            "user": d.get("user"), "bookmarks": d.get("bookmarks") or [], "bookmark_range": list(BOOKMARK_RANGE),
            "bookmark_m": BOOKMARK_M, "loaded": file, "loaded_at": d.get("started_at"), "exact": exact,
            "paused": False, "pauses": d.get("pauses") or [], "machine": d.get("machine"),
            "changes": d.get("changes") or [], "speed_source": d.get("speed_source"), "p1": d.get("p1"), "ver": 0}


def load_saved(file: Any, kind: str = "dty", progress=None, cancel=None) -> Dict[str, Any]:
    """A saved live run as a dashboard view (state "loaded"): from its side file at once, else analysed again from the
    TDMS - the same windows and analysis; the side file is written afterwards."""
    import json
    from ui.yarnscope import sensor_pair
    name = _check_file(file)
    folder = _manual_dir(kind)
    path = folder / name
    side = folder / (name + SIDE_SUFFIX)
    if side.is_file():
        return _loaded_view(json.loads(side.read_text(encoding="utf-8")), name, True)
    if not path.is_file():
        raise sm.MeasureError("no_file", f"{name} not found", file=name)
    main_axes, props = _file_axes(path)
    files = [path]
    pair = props.get("TrippleT.PairFile")
    if pair and (folder / str(pair)).is_file():
        files.append(folder / str(pair))
    sigs, sensors, offsets = [], [], []
    for k, f in enumerate(files):
        axes, pr = (main_axes, props) if k == 0 else _file_axes(f)
        sigs.append(sensor_pair.combined(axes))
        sensors.append({"head": pr.get("TrippleT.Head"), "connector": pr.get("TrippleT.Connector"), "axes": len(axes)})
        empties = [pr.get(f"TrippleT.Empty{a}_um") for a in ("X", "Y")[:len(axes)]]
        offsets.append(float(np.mean(empties)) if all(e is not None for e in empties) else None)
    window = float(props.get("TrippleT.LiveWindowM") or WINDOW_M)
    win = int(round(window * 1000.0 / sm.SPACING_MM))
    n = min(len(x) for x in sigs)
    auto = bool(props.get("TrippleT.AutoSpeed"))
    rate = float(props.get("TrippleT.ActualRateHz") or 0) or None
    if str(path).lower().endswith(".h5") and props.get("speed_m_min"):
        rate = float(props["speed_m_min"]) / 60.0 / (sm.SPACING_MM / 1000.0)      # the profile is on 0.25 mm
        auto = auto or props.get("speed_mode") not in (None, "fixed")
    dist = props.get("TrippleT.PairDistanceMm")
    rows: List[Dict[str, Any]] = []
    total = max(1, n // win)
    for i in range(total):
        if cancel and cancel():
            raise sm.MeasureError("cancelled", "cancelled")
        a, b = i * win, (i + 1) * win
        if b > n:
            break
        row: Dict[str, Any] = {"i": i, "from_m": round(i * window, 1), "to_m": round((i + 1) * window, 1), "t": None,
                               "sensors": [sensor_values(x[a:b], offsets[k]) for k, x in enumerate(sigs)]}
        if len(sigs) == 2:
            r = sensor_pair.find_delay(sigs[0][a:b], sigs[1][a:b], sm.SPACING_MM, max_lag=int(sensor_pair.DEFAULT_MAX_DELAY_S * (rate or 50000)))
            row["corr"] = _num(r["corr"], 3)
            if r["ok"] and r["lag"] and not auto and rate:
                d = abs(r["lag"]) / rate
                row["delay_ms"] = _num(d * 1000.0, 3)
                row["speed"] = _num(sensor_pair.speed_m_min(dist, d), 1) if dist else None
            else:
                row["speed"] = None
        rows.append(row)
        if progress:
            progress(i + 1, total)
    mean_speed = props.get("TrippleT.MeasuredSpeedMean")
    d = {"name": path.stem, "files": [f.name for f in files], "kind": kind, "window_m": window, "sensors": sensors,
         "distance_mm": dist, "auto_speed": auto, "speed": mean_speed if auto else None, "rate": rate,
         "meters": round(n * sm.SPACING_MM / 1000.0, 1), "started_at": props.get("TrippleT.MeasuredAt"),
         "user": props.get("TrippleT.User"), "rows": rows, "bookmarks": [], "rebuilt": True}
    try:
        side.write_text(json.dumps(d, default=str), encoding="utf-8")
    except Exception:  # noqa: BLE001 - next time it is analysed again
        pass
    return _loaded_view(d, name, False)


def zero_offset(zero: Optional[Dict[str, Any]], connector: str, n_axes: int) -> Optional[float]:
    """Empty value of one sensor as one number (mean of its axes, like sensor_pair.combined); None if not checked."""
    vals = [a.get("mean_um") for a in (zero or {}).get("axes") or []
            if a.get("connector") in (None, connector) and a.get("mean_um") is not None]
    return float(np.mean(vals[:n_axes])) if len(vals) >= n_axes else None


def thickness(y, offset: Optional[float], step_mm: float = sm.SPACING_MM) -> Dict[str, Optional[float]]:
    """{d_um, d_bulk, d_knot}: mean thickness of the window, of its open (bulky) parts and of its knots, minus the empty
    value; knots = dty_analysis.knot_runs (the YarnScope detection). All None without an empty value."""
    none = {"d_um": None, "d_bulk": None, "d_knot": None}
    y = np.asarray(y, dtype=float)
    if offset is None or not len(y):
        return none
    from ui.yarnscope.dty_analysis import knot_runs, min_seg_pts_for
    mask = np.zeros(len(y), dtype=bool)
    try:
        for a, b in knot_runs(y, min_seg_pts_for(step_mm))[0]:
            mask[a:b] = True
    except Exception:  # noqa: BLE001 - no structure: only the mean
        mask[:] = False
    return {"d_um": _num(float(np.mean(y)) - offset, 1),
            "d_bulk": _num(float(np.mean(y[~mask])) - offset, 1) if (~mask).any() else None,
            "d_knot": _num(float(np.mean(y[mask])) - offset, 1) if mask.any() else None}


def _num(v: Any, digits: int) -> Optional[float]:
    try:
        f = float(v)
        return round(f, digits) if np.isfinite(f) else None
    except (TypeError, ValueError):
        return None


def start(**kw: Any) -> LiveSession:
    """Starts THE live session of this process. busy while one runs (or any other measurement)."""
    global _current
    with _lock:
        if _current is not None and _current.state in ("running", "stopping"):
            raise sm.MeasureError("busy", "a live measurement is running")
        s = LiveSession(**kw)
        s.start()
        _current = s
        return s


def current() -> Optional[LiveSession]:
    return _current


def stop() -> Optional[LiveSession]:
    s = _current
    if s is not None and s.state in ("running", "stopping"):
        s.stop()
    return s
