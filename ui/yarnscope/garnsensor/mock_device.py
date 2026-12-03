"""Simulated Garnsensor P1 - development and tests without the head and without yarn (Auftrag section 7).

MockSerial behaves like the serial port of the Teensy with firmware v1: it understands the same commands and answers with
the same binary frames (protocol.build_frame), so device.py, the session, the recorder, the speed and the evaluation run
exactly as with hardware.

Signal: 200 kHz, dark 300, empty 40000, noise +-40 LSB, a synthetic yarn (SyntheticYarn: base diameter, thin places =
knots 60-120 per metre, 2-8 mm long, 10-40 % thinner) running at an adjustable speed (optional start-up ramp and
+-x % wobble). Channel A sees yarn position s(t), channel B - 10 mm further along - sees s(t) - spacing.
Second mode: playback of the raw data of an HDF5 file (/raw/kanal_a, /raw/kanal_b).

realtime=True paces the samples by the clock (like the device); False hands out as fast as they are read (tests).
"""
from __future__ import annotations

import threading
import time
from typing import Any, Dict, List, Optional, Tuple

import numpy as np

from ui.yarnscope.garnsensor import protocol as p

DARK = 300.0
EMPTY = 40000.0
FIELD_MM = 2.0


class SyntheticYarn:
    """Diameter (mm) along the yarn, generated metre by metre with fixed knots per metre (known for the tests)."""

    GRID_MM = 0.02

    def __init__(self, seed: int = 1, base_mm: float = 0.20, knots_per_m: Tuple[int, int] = (60, 120),
                 knot_len_mm: Tuple[float, float] = (2.0, 8.0), depth: Tuple[float, float] = (0.10, 0.40),
                 roughness: float = 0.02):
        self.rng = np.random.default_rng(seed)
        self.base_mm, self.knots_per_m, self.knot_len_mm, self.depth = base_mm, knots_per_m, knot_len_mm, depth
        self.roughness = roughness
        self._metres: List[np.ndarray] = []
        self.knots: List[Tuple[float, float]] = []          # (start mm, length mm), for tests

    def _make_metre(self, m: int) -> np.ndarray:
        n_grid = int(round(1000.0 / self.GRID_MM))
        d = np.full(n_grid, self.base_mm, dtype=np.float32)
        if self.roughness:                                    # slow, smooth thickness variation of the bulk
            r = self.rng.normal(0.0, 1.0, 50)
            d *= 1.0 + self.roughness * np.interp(np.arange(n_grid), np.linspace(0, n_grid - 1, 50), r)
        k = int(self.rng.integers(self.knots_per_m[0], self.knots_per_m[1] + 1))
        seg = 1000.0 / k
        for i in range(k):                                    # one knot per segment: never overlapping
            length = float(self.rng.uniform(*self.knot_len_mm))
            length = min(length, seg - 2.0)
            start = i * seg + float(self.rng.uniform(1.0, seg - length - 1.0))
            dep = float(self.rng.uniform(*self.depth))
            a, b = int(start / self.GRID_MM), int((start + length) / self.GRID_MM)
            d[a:b] *= 1.0 - dep
            self.knots.append((m * 1000.0 + start, length))
        return d

    def knots_between(self, a_mm: float, b_mm: float) -> int:
        return sum(1 for s, _ in self.knots if a_mm <= s < b_mm)

    def diameter_mm(self, pos_mm: np.ndarray) -> np.ndarray:
        pos = np.asarray(pos_mm, dtype=float)
        out = np.full(pos.shape, self.base_mm)
        ok = pos >= 0
        if not ok.any():
            return out
        need = int(pos[ok].max() // 1000.0) + 1
        while len(self._metres) < need:
            self._metres.append(self._make_metre(len(self._metres)))
        per = len(self._metres[0])
        idx = (pos[ok] / self.GRID_MM).astype(np.int64)
        m, i = idx // per, np.minimum(idx % per, per - 1)
        vals = np.empty(idx.shape)
        for mm in np.unique(m):                     # a chunk spans one or two metres
            sel = m == mm
            vals[sel] = self._metres[int(mm)][i[sel]]
        out[ok] = vals
        return out


class MockSerial:
    """Serial-port stand-in with the firmware v1 behaviour."""

    def __init__(self, serial: str = "99999901", fw: str = "1.0-sim", yarn: Optional[SyntheticYarn] = None,
                 speed_m_min: float = 300.0, ramp_s: float = 0.0, wobble_pct: float = 0.0, spacing_mm: float = 10.0,
                 noise_lsb: float = 40.0, yarn_in: bool = True, realtime: bool = True,
                 playback: Optional[Tuple[np.ndarray, np.ndarray]] = None, seed: int = 7,
                 overrun_after: Optional[int] = None, unplug_after: Optional[int] = None):
        self.serial, self.fw = serial, fw
        self.yarn = yarn or SyntheticYarn()
        self.speed, self.ramp_s, self.wobble = float(speed_m_min), float(ramp_s), float(wobble_pct)
        self.spacing_mm, self.noise = float(spacing_mm), float(noise_lsb)
        self.yarn_in, self.realtime, self.playback = yarn_in, realtime, playback
        self.overrun_after, self.unplug_after = overrun_after, unplug_after
        self.rng = np.random.default_rng(seed)
        self.is_open = True
        self._out = bytearray()
        self._line = bytearray()
        self._lock = threading.Lock()
        self._fw = threading.RLock()       # the firmware does one thing at a time (commands vs. sampling)
        self._counter = 0
        self._streaming = False
        self._dark = False
        self._tara_valid = False
        self._t0 = 0.0
        self._produced = 0
        self._pos_mm = 0.0                  # yarn position at channel A
        self._t_s = 0.0                     # simulated time of the next sample
        self._unplugged = False

    # ------------------------------------------------------------------------------------------ serial API
    @property
    def in_waiting(self) -> int:
        self._generate()
        with self._lock:
            return len(self._out)

    def read(self, n: int = 1) -> bytes:
        if self._unplugged or not self.is_open:
            raise OSError("device disconnected")
        self._generate()
        with self._lock:
            if not self._out:
                pass
            else:
                n = max(1, n)
                data = bytes(self._out[:n])
                del self._out[:n]
                return data
        time.sleep(0.002)
        return b""

    def write(self, data: bytes) -> int:
        if self._unplugged or not self.is_open:
            raise OSError("device disconnected")
        for ch in data:
            if ch in (10, 13):
                if self._line:
                    with self._fw:
                        self._command(self._line.decode("ascii", errors="replace").strip().upper())
                self._line.clear()
            else:
                self._line.append(ch)
        return len(data)

    def reset_input_buffer(self) -> None:
        with self._lock:
            self._out.clear()

    def close(self) -> None:                # closing the port = DTR drops -> the firmware stops by itself
        self._streaming = False
        self.is_open = False

    # ------------------------------------------------------------------------------------------ test helpers
    def press_button(self) -> None:
        if not self._streaming:
            self._send(p.T_EVENT, 0, b"TARA_BUTTON")

    def unplug(self) -> None:
        self._unplugged = True

    # ------------------------------------------------------------------------------------------ firmware
    def _send(self, typ: int, idx: int, payload: bytes) -> None:
        with self._lock:
            self._out += p.build_frame(typ, self._counter, idx, payload)
            self._counter += 1

    def _text(self, text: str) -> None:
        self._send(p.T_TEXT, 0, text.encode("ascii"))

    def _empty_values(self) -> Tuple[float, float]:
        return EMPTY, EMPTY * 0.97          # the two channels are never exactly alike

    def _command(self, c: str) -> None:
        if c == "ID?":
            self._text(f"ID,GARNSENSOR,P1,{self.serial},{self.fw}")
        elif c == "STATUS?":
            self._text(f"STATUS,{'streaming' if self._streaming else 'idle'},{int(self._dark)},0,{int(self._tara_valid)}")
        elif c == "STOP":
            if self._streaming:
                self._stop(overrun=False)
            else:
                self._text("ERR NOT_STREAMING")
        elif self._streaming:
            self._text("ERR BUSY")
        elif c == "TARA":
            if self.realtime:
                time.sleep(0.9)
            la, lb = self._empty_values()
            self._tara_valid = True
            self._text(f"TARA,{DARK + 0.4:.2f},{DARK - 0.3:.2f},{la:.2f},{lb:.2f}")
        elif c in ("DARK 1", "DARK 0"):
            self._dark = c.endswith("1")
            self._text(f"OK DARK {int(self._dark)}")
        elif c == "START":
            self._text("OK START")
            self._streaming = True
            self._t0 = time.monotonic()
            self._produced = 0
            self._pos_mm = 0.0
            self._t_s = 0.0
        elif c:
            self._text(f"ERR UNKNOWN,{c}")

    def _stop(self, overrun: bool, lost: int = 0) -> None:
        self._streaming = False
        if overrun:
            self._send(p.T_EVENT, 0, f"OVERRUN,{lost}".encode())
        self._text(f"OK STOP,{self._produced},{lost},{p.FS_HZ:.0f}")
        self._send(p.T_END, 0, p.END.pack(self._produced, lost))

    def _speed_at(self, t: float) -> float:
        v = self.speed
        if self.ramp_s > 0 and t < self.ramp_s:
            v *= max(0.0, t / self.ramp_s)
        if self.wobble:
            v *= 1.0 + self.wobble / 100.0 * np.sin(2 * np.pi * 0.7 * t)
        return v

    def _signal(self, n: int) -> Tuple[np.ndarray, np.ndarray]:
        if self.playback is not None:
            a_all, b_all = self.playback
            i = self._produced % len(a_all)
            idx = (i + np.arange(n)) % len(a_all)
            return np.asarray(a_all)[idx].astype(np.uint16), np.asarray(b_all)[idx].astype(np.uint16)
        v = self._speed_at(self._t_s) / 60.0 * 1000.0          # mm/s, constant within the chunk (<= 20 ms)
        pos = self._pos_mm + np.arange(n) * (v / p.FS_HZ)
        self._pos_mm = float(pos[-1] + v / p.FS_HZ)
        self._t_s += n / p.FS_HZ
        la, lb = self._empty_values()
        out = []
        for shift, empty in ((0.0, la), (self.spacing_mm, lb)):
            if self.yarn_in and not self._dark:
                tau = np.clip(1.0 - self.yarn.diameter_mm(pos - shift) / FIELD_MM, 0.0, 1.0)
            else:
                tau = np.ones(n)
            s = DARK + (0.0 if self._dark else tau * (empty - DARK)) + self.rng.normal(0.0, self.noise, n)
            out.append(np.clip(np.rint(s), 0, 65535).astype(np.uint16))
        return out[0], out[1]

    def _generate(self) -> None:
        if not self._streaming:
            return
        with self._fw:
            self._generate_locked()

    def _generate_locked(self) -> None:
        if self.realtime:
            due = int((time.monotonic() - self._t0) * p.FS_HZ) - self._produced
        else:
            with self._lock:
                due = 0 if len(self._out) > 64 * 1024 else 8 * p.PAIRS_PER_FRAME
        while due > 0 and self._streaming:
            n = min(due, p.PAIRS_PER_FRAME)
            if self.unplug_after is not None and self._produced >= self.unplug_after:
                self._unplugged = True
                return
            if self.overrun_after is not None and self._produced >= self.overrun_after:
                self._stop(overrun=True, lost=1)
                return
            a, b = self._signal(n)
            pairs = np.empty(2 * n, dtype="<u2")
            pairs[0::2], pairs[1::2] = a, b
            self._send(p.T_DATA, self._produced, pairs.tobytes())
            self._produced += n
            due -= n


def playback_from_h5(path) -> Tuple[np.ndarray, np.ndarray]:
    """Raw channels of an HDF5 file (garnsensor_test.py or recorder.py) for MockSerial(playback=...)."""
    import h5py
    with h5py.File(str(path), "r") as f:
        return f["raw/kanal_a"][:], f["raw/kanal_b"][:]


def mock_info() -> Dict[str, Any]:
    return {"port": "SIM", "serial": "99999901", "description": "Simulated Garnsensor P1"}
