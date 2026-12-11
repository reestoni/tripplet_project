"""LiveProfile - the diameter profile of a running Garnsensor P1 on the 0.2 mm grid, built while it measures.

YarnScope Live with the P1 as a second source next to a Sensoptic sensor on the NI box (Nutzerwunsch 2026-12-11: "live
stats von zwei Sensoren gleichzeitig, OBD 5.192 und P1"). Same steps as the evaluation of a finished file
(evaluation.py), only piece by piece:

1. raw codes -> transmission tau = (S - dark) / (empty - dark) per channel (tara of the session)
2. diameter d = calibration curve (calibration.py; the ideal formula until the wire calibration is done)
3. position: per block of the SpeedEstimator (live_speed.py) its speed; the leading channel is at s(t), the other one at
   s(t) - spacing, so both describe the same piece of yarn
4. 0.2 mm bins, A and B combined like the file evaluation (head "inline": weighted by their noise, "cross90": (A+B)/2);
   a bin is handed out once BOTH channels have passed it. An empty bin (only above ~2'400 m/min) repeats the last value.

Blocks before the estimator has found the running direction (start-up, no yarn) are dropped; a held block (no valid
correlation) moves on with the last speed like the file evaluation. feed() is called in the run thread of the P1 session
with every chunk the estimator got - it must stay fast (numpy only, ~2 ms per 0.1 s block).
"""
from __future__ import annotations

from typing import Any, Dict, List, Optional, Tuple

import numpy as np

from ui.yarnscope.garnsensor import protocol as p
from ui.yarnscope.garnsensor.evaluation import STEP_MM, _noise_codes


class LiveProfile:
    def __init__(self, tara: Dict[str, Any], calibration, head, fs: float = p.FS_HZ, step_mm: float = STEP_MM):
        self.dark = {"a": float(tara["dark_a"]), "b": float(tara["dark_b"])}
        self.span = {"a": float(tara["leer_a"]) - self.dark["a"], "b": float(tara["leer_b"]) - self.dark["b"]}
        if min(self.span.values()) <= 100:
            raise ValueError("The empty value is hardly above dark (head missing or LED off).")
        self.cal, self.head, self.fs, self.step = calibration, head, float(fs), float(step_mm)
        self.spacing = float(calibration.spacing_mm)
        self._raw: List[Tuple[np.ndarray, np.ndarray]] = []
        self._raw_start = 0              # sample index (as fed to the estimator) of the first buffered raw sample
        self._fed = 0                    # samples received in total
        self._next_block = 0             # next estimator block to place
        self.pos: Optional[float] = None  # position (mm) of the leading channel at the next block; None = not placed yet
        self._origin = 0.0               # position where placing (re)started: bins below it are never handed out
        self._sum = {"a": np.zeros(0), "b": np.zeros(0)}
        self._cnt = {"a": np.zeros(0), "b": np.zeros(0)}
        self._bin0 = 0                   # global bin index of _sum[...][0]
        self.emitted = 0                 # global index of the next bin to hand out (= metres x 5000)
        self._last = None                # last value handed out (empty bins)
        self._w: Optional[Dict[str, float]] = None
        self.speeds: List[float] = []    # m/min of the placed blocks (since the last take_speeds)

    @property
    def meters(self) -> float:
        return self.emitted * self.step / 1000.0

    # ------------------------------------------------------------------------------------------ feeding
    def feed(self, a: np.ndarray, b: np.ndarray, est) -> List[np.ndarray]:
        """One chunk exactly as the estimator got it (est already fed). Returns the finished bins (µm), maybe none."""
        self._raw.append((np.asarray(a), np.asarray(b)))
        self._fed += len(a)
        out: List[np.ndarray] = []
        block = est.block
        while self._next_block < len(est.v_m_s):
            k = self._next_block
            s0, s1 = k * block, (k + 1) * block
            if s1 > self._fed:
                break
            ra, rb = self._take(s0, s1)
            self._next_block += 1
            v = est.v_m_s[k]
            if not est.direction or v is None or not np.isfinite(v):
                continue                              # not started yet / no speed: nothing placed
            out += self._place(ra, rb, float(v), int(est.direction))
        self._trim_raw(self._next_block * block)
        return out

    def skip(self, est) -> None:
        """Pause: the chunks of a pause are not placed; the next block starts a new piece (restart())."""
        self._next_block = len(est.v_m_s)
        self._trim_raw(self._next_block * est.block)

    def restart(self) -> None:
        """After a pause: drop what was not handed out; the next placed block continues at the metres reached."""
        self._sum = {"a": np.zeros(0), "b": np.zeros(0)}
        self._cnt = {"a": np.zeros(0), "b": np.zeros(0)}
        self._bin0 = self.emitted
        self.pos = None

    def take_speeds(self) -> List[float]:
        s, self.speeds = self.speeds, []
        return s

    # ------------------------------------------------------------------------------------------ internals
    def _take(self, s0: int, s1: int) -> Tuple[np.ndarray, np.ndarray]:
        ca = np.concatenate([x[0] for x in self._raw]) if len(self._raw) > 1 else self._raw[0][0]
        cb = np.concatenate([x[1] for x in self._raw]) if len(self._raw) > 1 else self._raw[0][1]
        self._raw = [(ca, cb)]
        i0, i1 = s0 - self._raw_start, s1 - self._raw_start
        return ca[max(0, i0):i1], cb[max(0, i0):i1]

    def _trim_raw(self, keep_from: int) -> None:
        if not self._raw:
            return
        ca = np.concatenate([x[0] for x in self._raw]) if len(self._raw) > 1 else self._raw[0][0]
        cb = np.concatenate([x[1] for x in self._raw]) if len(self._raw) > 1 else self._raw[0][1]
        cut = max(0, keep_from - self._raw_start)
        self._raw = [(ca[cut:], cb[cut:])] if cut < len(ca) else []
        self._raw_start += min(cut, len(ca))

    def _weights(self, ra: np.ndarray, rb: np.ndarray) -> Dict[str, float]:
        if self.head.combine == "mean":
            return {"a": 1.0, "b": 1.0}
        w = {}
        for ch, x in (("a", ra), ("b", rb)):
            nc = _noise_codes(x)
            d0 = float(self.cal.diameter_mm(np.array([1.0]), ch)[0])
            d1 = float(self.cal.diameter_mm(np.array([1.0 - nc / self.span[ch]]), ch)[0])
            w[ch] = 1.0 / max(abs(d1 - d0) * 1000.0, 1e-6) ** 2
        return w

    def _grow(self, upto_bin: int) -> None:
        need = upto_bin - self._bin0 + 1
        have = len(self._sum["a"])
        if need > have:
            extra = max(need - have, 4096)
            for d in (self._sum, self._cnt):
                for ch in "ab":
                    d[ch] = np.concatenate([d[ch], np.zeros(extra)])

    def _place(self, ra: np.ndarray, rb: np.ndarray, v_m_s: float, direction: int) -> List[np.ndarray]:
        if self._w is None:
            self._w = self._weights(ra, rb)
        n = len(ra)
        step = v_m_s * 1000.0 / self.fs                       # mm per sample
        self.speeds.append(v_m_s * 60.0)
        if self.pos is None:                                  # first block of a piece: the lagging channel starts at
            self.pos = self._bin0 * self.step + self.spacing  # the first bin not handed out yet
            self._origin = self._bin0 * self.step
        p_lead = self.pos + np.arange(n) * step
        self.pos += n * step
        lead = "a" if direction > 0 else "b"
        for ch, x in (("a", ra), ("b", rb)):
            pp = p_lead if ch == lead else p_lead - self.spacing
            tau = (x.astype(np.float64) - self.dark[ch]) / self.span[ch]
            d = self.cal.diameter_mm(tau, ch) * 1000.0
            ok = pp >= self._origin
            if not ok.any():
                continue
            bi = np.floor(pp[ok] / self.step).astype(np.int64)
            self._grow(int(bi.max()))
            rel = bi - self._bin0
            keep = rel >= 0
            m = len(self._sum[ch])
            self._sum[ch] += np.bincount(rel[keep], weights=d[ok][keep], minlength=m)[:m]
            self._cnt[ch] += np.bincount(rel[keep], minlength=m)[:m]
        # bins both channels have passed: below the lagging channel's position (one bin margin)
        done = int(np.floor((self.pos - self.spacing) / self.step)) - 1
        if done <= self.emitted:
            return []
        lo, hi = self.emitted - self._bin0, done - self._bin0
        ca, cb = self._cnt["a"][lo:hi], self._cnt["b"][lo:hi]
        with np.errstate(invalid="ignore", divide="ignore"):
            da = self._sum["a"][lo:hi] / ca
            db = self._sum["b"][lo:hi] / cb
            wa = (ca > 0) * self._w["a"] * (ca if self.head.combine != "mean" else 1.0)
            wb = (cb > 0) * self._w["b"] * (cb if self.head.combine != "mean" else 1.0)
            comb = (np.nan_to_num(da) * wa + np.nan_to_num(db) * wb) / (wa + wb)
        bad = ~np.isfinite(comb)
        if bad.any():                                         # empty bin: the last value
            idx = np.where(~bad, np.arange(len(comb)), -1)
            np.maximum.accumulate(idx, out=idx)
            fill = self._last if self._last is not None else float(np.nanmean(comb)) if (~bad).any() else 0.0
            comb = np.where(idx >= 0, comb[np.maximum(idx, 0)], fill)
        self.emitted = done
        self._last = float(comb[-1])
        # drop the handed-out part of the accumulators
        cut = done - self._bin0
        for d in (self._sum, self._cnt):
            for ch in "ab":
                d[ch] = d[ch][cut:]
        self._bin0 = done
        return [comb]
