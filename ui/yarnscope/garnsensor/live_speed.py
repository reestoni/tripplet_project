"""SpeedEstimator - yarn speed and length of a Garnsensor P1 run while it is measured.

Same method as YarnScope Live with two sensors ("auto speed", sensor_live.py, Nutzerwunsch 2026-12-03: "wie wir es
bereits gemacht haben"): the device reads at a FIXED rate (200 kHz); per block the delay of channel B behind channel A
is found with sensor_pair.find_delay (normalised cross-correlation by FFT, running mean removed, parabola between the
samples), and
    v = channel spacing (10 mm) / delay.
P1 differs only in the numbers: blocks of 0.1 s (10 values per second instead of 1, the run is only ~10 s long at
600 m/min), correlated at 50 kHz (mean of 4 samples), band-pass filtered per block (BAND_MM: wavelengths 0.6-12 mm of the
yarn at the expected speed, at most 1 kHz high-pass; machine test 09.12.2026: a slow movement of the yarn (~13 Hz) shows on
BOTH channels at the same time and hid the delay - 0 of 82 blocks valid at 744 m/min, with the filter 73 of 82, median
753 m/min), trusted from a correlation of 0.35 (MIN_QUALITY; 0.5 before the filter; the empty device stays below 0.2), the search
limited to the delays of 30-1200 m/min, and both signs searched until the first valid value fixes the running
direction (A before B = +1); a later reversal sets a flag.

The run counts as started after 3 valid blocks in a row with the same direction and speeds within 15 % (a single high
peak while the yarn still stands must not fix direction and length); from the first of them on: length = sum of
v x block time, an invalid block keeps the last valid speed (flag 1), a block in the other direction is not used.
Auto stop when the length reaches stop_m (101.5 m = 100 m + 1.5 m reserve). "No yarn / no correlation" while less than
half of the blocks of the last 2 s were valid - also before the yarn is in and while starting up.

Sensor heads (heads.py, Nutzerwunsch 2026-12-09): the defaults above are the first head ("inline", both channels see
the same view). A head with two views 90 degrees apart ("cross90") passes its own band (knot band), block length, quality
limit and track_tol: after the start only delays within +- track_tol of the last valid one are searched, in the running
direction only (for_head()).

Fixed speed (Nutzerwunsch 2026-12-09, TDMS Inspector): fixed_m_min given -> the run starts with the first block,
length = fixed speed x time, every block counts as valid (nothing "held"). The correlation still runs and is kept as
v_measured_m_s (comparison on the page and in the file); its first valid sign fixes the direction (else A before B).
"""
from __future__ import annotations

from typing import Any, Dict, List, Optional

import numpy as np

from ui.yarnscope import sensor_pair
from ui.yarnscope.garnsensor import protocol as p

BLOCK_S = 0.1
V_RANGE = (30.0, 1200.0)            # m/min
STOP_M = 101.5
ASSUMED_SPEED = 600.0               # m/min, only for the detrend length before the first valid value
VALID_WINDOW_S = 2.0
VALID_MIN = 0.5
AVG_S = 0.5

MIN_QUALITY = 0.35                  # after the band-pass (09.12.2026: p1_3/p1_4 at the machine median 0.44-0.56; 0.3 let
                                    # single wrong blocks through, the empty device and a hand pull stay below)
BAND_MM = (12.0, 0.6)               # band-pass per block: yarn wavelengths 12 mm ... 0.6 mm at the expected speed
BAND_LO_HZ = (50.0, 1000.0)         # high-pass limits (slow speeds: lower edge, never above 1 kHz)
DECIMATE = 4                        # 200 kHz -> 50 kHz (mean of 4): less noise, and the electronic interference the
                                    # empty device shows on both channels (~58 kHz, test 03.12.2026: corr 0.27-0.31
                                    # at lags of 100-124 samples) is averaged away

START_BLOCKS = 3                    # valid blocks in a row, same direction ...
START_TOL = 0.15                    # ... speeds within 15 % of their median -> the run has started

F_HELD = 1                          # no valid correlation: last valid speed used
F_REVERSED = 2                      # direction other than at the first valid block
F_RANGE = 4                         # a peak was found but outside 30-1200 m/min
F_JUMP = 8                          # only set by the P2 firmware: valid speed jumped > 15 % ("shaking"), a hint only


def _band(x: np.ndarray, fs: float, v_m_min: float, band_mm=BAND_MM) -> np.ndarray:
    """Band-pass by FFT: keeps the yarn structure (knots, wavelengths band_mm at v_m_min), removes slow common movement
    of the yarn (both channels at once) and fast noise. The lower edge is capped at 1 kHz only for the wide default band
    (a narrower band of another head, heads.py, keeps its own edges)."""
    v_mm_s = float(v_m_min) / 60.0 * 1000.0
    lo = v_mm_s / band_mm[0]
    lo = min(BAND_LO_HZ[1], max(BAND_LO_HZ[0], lo)) if tuple(band_mm) == BAND_MM else max(BAND_LO_HZ[0], lo)
    hi = min(0.45 * fs, v_mm_s / band_mm[1])
    X = np.fft.rfft(x - x.mean())
    fr = np.fft.rfftfreq(len(x), 1.0 / fs)
    X[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(X, len(x))


class SpeedEstimator:
    def __init__(self, spacing_mm: float = 10.0, fs: float = p.FS_HZ, block_s: float = BLOCK_S,
                 v_range=V_RANGE, stop_m: Optional[float] = STOP_M, fixed_m_min: Optional[float] = None,
                 band_mm=BAND_MM, min_quality: float = MIN_QUALITY, track_tol: Optional[float] = None):
        """band_mm / min_quality / track_tol: the sensor head (heads.py) - defaults = the first head (inline).
        track_tol: after the start only delays within +- this share of the last valid one are searched."""
        self.band_mm = (float(band_mm[0]), float(band_mm[1]))
        self.track_tol = float(track_tol) if track_tol else None
        self.fixed_m_min = float(fixed_m_min) if fixed_m_min else None
        self.v_measured: List[float] = []                 # m/s per block from the correlation (NaN = none)
        self.spacing_mm, self.fs, self.block = float(spacing_mm), float(fs), int(round(block_s * fs))
        self.block_s = self.block / self.fs
        self.v_range = (float(v_range[0]), float(v_range[1]))
        self.stop_m = stop_m
        self.min_quality = float(min_quality)
        self.fs_c = self.fs / DECIMATE                    # rate the correlation works at
        # delay in (decimated) samples for the speed limits
        # searched 15 % beyond the limits, so a speed right at a limit is not cut at the edge of the search
        self.lag_min = self.spacing_mm / (self.v_range[1] / 60.0 * 1000.0) * self.fs_c / 1.15
        self.lag_max = self.spacing_mm / (self.v_range[0] / 60.0 * 1000.0) * self.fs_c * 1.15
        self._a: List[np.ndarray] = []
        self._b: List[np.ndarray] = []
        self._have = 0
        self._start = 0                                   # sample index of the next block
        self.t_ms: List[float] = []
        self.v_m_s: List[float] = []
        self.quality: List[float] = []
        self.flags: List[int] = []
        self.valid: List[bool] = []
        self.direction = 0
        self.reversed = False
        self._sign: List[int] = []
        self._rev_run = 0
        self.first_valid_ms: Optional[float] = None
        self.first_valid_index: Optional[int] = None
        self.length_m = 0.0
        self.last_v: Optional[float] = None               # m/min
        self.stop_reached = False

    # ------------------------------------------------------------------------------------------ feeding
    def feed(self, a: np.ndarray, b: np.ndarray) -> int:
        """Adds raw samples (any length); computes every complete block. Returns the number of new blocks."""
        self._a.append(np.asarray(a))
        self._b.append(np.asarray(b))
        self._have += len(a)
        new = 0
        if self._have < self.block:
            return 0
        ca, cb = np.concatenate(self._a), np.concatenate(self._b)
        pos = 0
        while self._have - pos >= self.block:
            self._block(ca[pos:pos + self.block], cb[pos:pos + self.block])
            pos += self.block
            new += 1
        self._a, self._b = [ca[pos:]], [cb[pos:]]
        self._have -= pos
        return new

    def _search(self, a: np.ndarray, b: np.ndarray, sign: int, mm_per_sample: float) -> Dict[str, Any]:
        if self.track_tol and self.direction and self.last_v and not self.fixed_m_min:
            lag = self.spacing_mm / (self.last_v / 60.0 * 1000.0) * self.fs_c       # tracking (heads.py)
            return sensor_pair.find_delay(a, b, mm_per_sample, max_lag=int(np.ceil(lag * self.track_tol)) + 1,
                                          center=sign * lag)
        half = (self.lag_max - self.lag_min) / 2.0
        center = sign * (self.lag_min + half)
        return sensor_pair.find_delay(a, b, mm_per_sample, max_lag=int(np.ceil(half)) + 1, center=center)

    def _block(self, a: np.ndarray, b: np.ndarray) -> None:
        t_ms = (self._start + self.block / 2.0) / self.fs * 1000.0
        v_guess = self.last_v or ASSUMED_SPEED
        mm_per_sample = v_guess / 60.0 * 1000.0 / self.fs_c
        k = len(a) // DECIMATE * DECIMATE
        af = a[:k].astype(np.float64).reshape(-1, DECIMATE).mean(axis=1)
        bf = b[:k].astype(np.float64).reshape(-1, DECIMATE).mean(axis=1)
        af, bf = _band(af, self.fs_c, v_guess, self.band_mm), _band(bf, self.fs_c, v_guess, self.band_mm)
        if self.track_tol and self.direction and self.last_v and not self.fixed_m_min:
            r = self._search(af, bf, self.direction, mm_per_sample)       # tracking: only the running direction
        else:
            r1, r2 = self._search(af, bf, +1, mm_per_sample), self._search(af, bf, -1, mm_per_sample)
            r = max((r1, r2), key=lambda x: x["corr"] if x["corr"] is not None else -9.0)
        flag = 0
        v, sign = None, 0
        lag = r.get("lag")
        if r.get("corr") is not None and r["corr"] >= self.min_quality and lag:
            v_try = self.spacing_mm / abs(lag / self.fs_c) / 1000.0 * 60.0
            if self.v_range[0] * 0.97 <= v_try <= self.v_range[1] * 1.03:
                v, sign = v_try, (1 if lag > 0 else -1)
            else:
                flag |= F_RANGE
        if v is not None and self.direction and sign != self.direction:
            flag |= F_REVERSED                    # other direction than the run so far: not used
            self._rev_run += 1
            if self._rev_run >= START_BLOCKS:
                self.reversed = True
            v = None
        elif v is not None:
            self._rev_run = 0
        if self.fixed_m_min:
            self._fixed_block(t_ms, r, v, sign)
            return
        ok = v is not None
        i = len(self.valid)
        self.t_ms.append(t_ms)
        self.quality.append(float(r["corr"]) if r.get("corr") is not None else float("nan"))
        self.valid.append(ok)
        self.flags.append(flag | (0 if ok else F_HELD))
        self._sign.append(sign)
        self._start += self.block
        if not self.direction:
            # not started yet: START_BLOCKS valid blocks in a row, same direction, speeds within START_TOL - a
            # single high peak while the yarn is still standing / starting must not fix direction and length
            self.v_m_s.append(v / 60.0 if ok else float("nan"))
            if ok:
                self.last_v = v
            j = i - START_BLOCKS + 1
            if j >= 0 and all(self.valid[j:i + 1]) and len(set(self._sign[j:i + 1])) == 1:
                vs = np.array(self.v_m_s[j:i + 1]) * 60.0
                med = float(np.median(vs))
                if np.all(np.abs(vs - med) <= START_TOL * med):
                    self.direction = self._sign[i]
                    self.first_valid_index = j * self.block
                    self.first_valid_ms = self.first_valid_index / self.fs * 1000.0
                    self.length_m = float(np.sum(vs)) / 60.0 * self.block_s
            for k in range(max(0, i - START_BLOCKS + 1), i + 1):     # before the start nothing is "valid" yet
                if not self.direction:
                    self.flags[k] |= F_HELD
        else:
            if ok:
                self.last_v = v
            use = v if ok else self.last_v
            self.v_m_s.append(use / 60.0 if use else float("nan"))
            if use:
                self.length_m += use / 60.0 * self.block_s
        if self.stop_m and self.length_m >= self.stop_m:
            self.stop_reached = True

    def _fixed_block(self, t_ms: float, r: Dict[str, Any], v: Optional[float], sign: int) -> None:
        """Fixed speed: counted from the first block, the measured speed only kept for comparison."""
        if v is not None and not self.direction:
            self.direction = sign
        self.v_measured.append(v / 60.0 if v is not None else float("nan"))
        if self.first_valid_index is None:
            self.first_valid_index, self.first_valid_ms = 0, 0.0
        self.t_ms.append(t_ms)
        self.quality.append(float(r["corr"]) if r.get("corr") is not None else float("nan"))
        self.valid.append(True)
        self.flags.append(0)
        self._sign.append(sign)
        self._start += self.block
        self.v_m_s.append(self.fixed_m_min / 60.0)
        self.last_v = self.fixed_m_min
        self.length_m += self.fixed_m_min / 60.0 * self.block_s
        if self.stop_m and self.length_m >= self.stop_m:
            self.stop_reached = True

    # ------------------------------------------------------------------------------------------ results
    def measured_m_min(self, all_blocks: bool = False) -> Optional[float]:
        """Fixed speed only: mean of the speeds the correlation found (last 0.5 s, or the whole run)."""
        if not self.fixed_m_min:
            return None
        k = len(self.v_measured) if all_blocks else max(1, int(round(AVG_S / self.block_s)))
        vals = [v * 60.0 for v in self.v_measured[-k:] if v == v]
        return float(np.mean(vals)) if vals else None

    def measured_ratio(self) -> Optional[float]:
        """Fixed speed only: share of blocks in which the correlation found a speed."""
        if not self.fixed_m_min or not self.v_measured:
            return None
        return float(np.mean([v == v for v in self.v_measured]))

    def speed_m_min(self) -> Optional[float]:
        """Mean of the valid speeds of the last 0.5 s (display)."""
        k = max(1, int(round(AVG_S / self.block_s)))
        vals = [v * 60.0 for v, ok in zip(self.v_m_s[-k:], self.valid[-k:]) if ok]
        return float(np.mean(vals)) if vals else None

    def valid_ratio_recent(self) -> float:
        k = max(1, int(round(VALID_WINDOW_S / self.block_s)))
        recent = self.valid[-k:]
        return float(np.mean(recent)) if recent else 0.0

    def no_yarn(self) -> bool:
        if self.fixed_m_min:
            return False
        return self.valid_ratio_recent() < VALID_MIN

    def valid_ratio(self) -> Optional[float]:
        """Share of valid blocks from the first valid one on (quality of the whole run)."""
        if self.first_valid_index is None:
            return None
        i0 = self.first_valid_index // self.block
        part = self.valid[i0:]
        return float(np.mean(part)) if part else None

    def mean_speed_m_min(self) -> Optional[float]:
        """Mean of the valid speeds from the start of the run on (the start-up before it does not count)."""
        i0 = (self.first_valid_index or 0) // self.block
        vals = [v * 60.0 for v, ok in zip(self.v_m_s[i0:], self.valid[i0:]) if ok]
        return float(np.mean(vals)) if vals else None

    def as_dict(self) -> Dict[str, Any]:
        """For HDF5 /speed (recorder.finish)."""
        return {"t_ms": self.t_ms, "v_m_s": self.v_m_s, "quality": self.quality, "flags": self.flags,
                "block_s": self.block_s, "direction": self.direction, "spacing_mm": self.spacing_mm,
                "band_mm": list(self.band_mm), "min_quality": self.min_quality, "track_tol": self.track_tol,
                "first_valid_ms": self.first_valid_ms,
                "method": "fixed speed (set by hand)" if self.fixed_m_min else "sensor_pair.find_delay per block",
                "mode": "fixed" if self.fixed_m_min else "auto",
                **({"fixed_m_min": self.fixed_m_min, "v_measured_m_s": self.v_measured,
                    "measured_mean_m_min": self.measured_m_min(True)} if self.fixed_m_min else {})}


def for_head(head, spacing_mm: Optional[float] = None, **kw) -> SpeedEstimator:
    """Estimator with the speed settings of a sensor head (heads.Head)."""
    return SpeedEstimator(spacing_mm=float(spacing_mm or head.spacing_mm), block_s=head.speed_block_s,
                          band_mm=head.speed_band_mm, min_quality=head.speed_min_quality,
                          track_tol=head.speed_track_tol, **kw)


def estimate(a: np.ndarray, b: np.ndarray, spacing_mm: float = 10.0, fs: float = p.FS_HZ,
             block_s: float = BLOCK_S, head=None) -> SpeedEstimator:
    """Offline: the same estimator over a whole recording (files without /speed, re-evaluation)."""
    if head is not None:
        est = SpeedEstimator(spacing_mm, fs, head.speed_block_s, stop_m=None, band_mm=head.speed_band_mm,
                             min_quality=head.speed_min_quality, track_tol=head.speed_track_tol)
    else:
        est = SpeedEstimator(spacing_mm, fs, block_s, stop_m=None)
    step = est.block * 20
    for i in range(0, len(a), step):
        est.feed(a[i:i + step], b[i:i + step])
    return est
