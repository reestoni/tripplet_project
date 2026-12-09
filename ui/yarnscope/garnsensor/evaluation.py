"""Evaluation of a Garnsensor P1 run - reads ONLY the HDF5 file, so every run can be evaluated again later (other
channel spacing, better calibration, better algorithm).

1. raw codes -> transmission tau = (S - dark) / (empty - dark) per channel (tara values of the file)
2. diameter d = (1 - tau) x 2 mm, or the curve of the device (calibration.py)
3. position of every sample: the speed per block (/speed, or estimated again if the file has none) integrated from the
   start of the run (first valid speed); the channel that sees the yarn first is at s(t), the other at s(t) - spacing,
   so both describe the same piece of yarn at the same position
4. 0.2 mm grid: mean of all samples in a 0.2 mm bin, per channel; the two channels combined by the sensor head of the
   file (attribute "head", heads.py; files without it = "inline"):
     inline  (same view)  weighted by their noise (1 / variance x samples in the bin) - channel A is noisier than B
                          (test 03.12.2026: +-43 vs +-12 LSB), a plain mean would be worse than B alone
     cross90 (two views 90 degrees apart) plain mean (A + B) / 2 like the x and y axes of Sensoptic
                          (dty_tdms_reader.read_dty_signal); a bin with only one channel takes that one
   Empty bins (only above ~2400 m/min) are interpolated and flagged.
5. exactly 100 m from 0.5 m after the start (lead); shorter runs are evaluated and flagged "short"
6. written to /length (diameter_um, diameter_a_um, diameter_b_um, n_a, n_b + attributes) - then YarnScope reads it
   like a TDMS signal: read_profile() -> (diameter in µm, 0.2 mm)
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict, Optional, Tuple

import numpy as np

from ui.yarnscope.garnsensor import heads as heads_mod
from ui.yarnscope.garnsensor import live_speed
from ui.yarnscope.garnsensor import protocol as p
from ui.yarnscope.garnsensor.calibration import Calibration

STEP_MM = 0.2
LENGTH_M = 100.0
LEAD_M = 0.5
CHUNK = 2_000_000
METHOD = "P1 v1: tau->diameter, position from block speed, 0.2 mm bins, noise-weighted A+B"
METHOD_MEAN = "P1 v1: tau->diameter, position from block speed, 0.2 mm bins, (A+B)/2 (two views, head cross90)"


def _attr(f, key, default=None):
    v = f.attrs.get(key, default)
    if isinstance(v, bytes):
        v = v.decode("utf-8", "replace")
    if isinstance(v, np.generic):
        v = v.item()
    return v


def _noise_codes(x: np.ndarray) -> float:
    """Sample noise of a channel in ADC codes: robust scatter of the first differences / sqrt 2."""
    d = np.diff(x[:min(len(x), 1_000_000)].astype(np.float64))
    if d.size < 10:
        return 1.0
    mad = float(np.median(np.abs(d - np.median(d)))) * 1.4826
    return max(mad / np.sqrt(2.0), 0.5)


def calibration_of(f) -> Calibration:
    spacing = _attr(f, "channel_spacing_mm")
    field = _attr(f, "field_mm")
    return Calibration.from_json(_attr(f, "diameter_calib"), spacing_mm=spacing, field_mm=field)


def head_of(f) -> "heads_mod.Head":
    """Sensor head of a file (attribute "head"; old files = the first head)."""
    return heads_mod.get(_attr(f, "head"))


def speed_of(f, a: np.ndarray, b: np.ndarray, spacing_mm: float, fs: float) -> Dict[str, Any]:
    """Block speed from /speed, or estimated again from the raw data (files of garnsensor_test.py)."""
    if "speed" in f and "v_m_s" in f["speed"] and len(f["speed/v_m_s"]):
        g = f["speed"]
        return {"v_m_s": g["v_m_s"][:].astype(float), "flags": g["flags"][:].astype(int),
                "block_s": float(g.attrs.get("block_s", live_speed.BLOCK_S)),
                "direction": int(g.attrs.get("direction", 1) or 1),
                "first_valid_ms": g.attrs.get("first_valid_ms"), "source": "file"}
    est = live_speed.estimate(a, b, spacing_mm, fs, head=head_of(f))
    return {"v_m_s": np.asarray(est.v_m_s, float), "flags": np.asarray(est.flags, int), "block_s": est.block_s,
            "direction": est.direction or 1, "first_valid_ms": est.first_valid_ms, "source": "estimated"}


def _sample_positions(n: int, fs: float, sp: Dict[str, Any]) -> Tuple[np.ndarray, np.ndarray]:
    """Per block: first sample index and the position (mm) of the leading channel at that sample + mm per sample.
    Returns (block_pos_mm, block_step_mm); the position is 0 at the first valid sample, NaN before."""
    block = int(round(sp["block_s"] * fs))
    nb = int(np.ceil(n / block))
    v = np.asarray(sp["v_m_s"], float)
    if len(v) < nb:                                         # partial last block: keep the last speed
        last = v[np.isfinite(v)][-1] if np.isfinite(v).any() else np.nan
        v = np.concatenate([v, np.full(nb - len(v), last)])
    v = v[:nb]
    step = v * 1000.0 / fs                                  # mm per sample
    i0 = int(round(float(sp["first_valid_ms"]) / 1000.0 * fs)) // block
    pos = np.full(nb, np.nan)
    acc = 0.0
    for k in range(i0, nb):
        pos[k] = acc
        s = step[k] if np.isfinite(step[k]) else 0.0
        acc += s * block
    return pos, np.where(np.isfinite(step), step, 0.0)


def evaluate(path, write: bool = True, calib: Optional[Calibration] = None) -> Dict[str, Any]:
    """Full evaluation of one P1 file (see module text). Returns a summary; with write the profile goes to /length."""
    import h5py
    path = Path(path)
    with h5py.File(str(path), "r") as f:
        fs = float(_attr(f, "fs_hz", p.FS_HZ) or p.FS_HZ)
        cal = calib or calibration_of(f)
        head = head_of(f)
        tara = {k: _attr(f, f"tara_{k}") for k in ("dark_a", "dark_b", "leer_a", "leer_b")}
        a = f["raw/kanal_a"][:]
        b = f["raw/kanal_b"][:]
        n = min(len(a), len(b))
        a, b = a[:n], b[:n]
        flags = []
        if any(v is None for v in tara.values()):
            raise ValueError("The file has no tara values.")
        sp = speed_of(f, a, b, cal.spacing_mm, fs)
    if sp["first_valid_ms"] is None or n == 0:
        return {"ok": False, "flags": ["no_speed"], "error": "no valid speed - no yarn or no correlation"}
    block = int(round(sp["block_s"] * fs))
    bpos, bstep = _sample_positions(n, fs, sp)
    fl = np.asarray(sp["flags"])[int(round(float(sp["first_valid_ms"]) / 1000.0 * fs)) // block:]
    held = float(np.mean((fl & live_speed.F_HELD) > 0)) if len(fl) else 0.0
    lead = 1 if sp["direction"] >= 0 else -1
    n_bins = int(round((LEAD_M * 1000.0 + LENGTH_M * 1000.0) / STEP_MM)) + 2
    sums = {ch: np.zeros(n_bins) for ch in "ab"}
    cnts = {ch: np.zeros(n_bins) for ch in "ab"}
    noise_um = {}
    for ch, x in (("a", a), ("b", b)):
        span = tara[f"leer_{ch}"] - tara[f"dark_{ch}"]
        if span <= 100:
            raise ValueError("The empty value is hardly above dark (head missing or LED off).")
        nc = _noise_codes(x)
        noise_um[ch] = float(np.mean(cal.diameter_mm(np.array([1.0 - nc / span]), ch)
                                     - cal.diameter_mm(np.array([1.0]), ch))) * 1000.0
    for s0 in range(0, n, CHUNK):
        s1 = min(n, s0 + CHUNK)
        idx = np.arange(s0, s1)
        k = idx // block
        pos = bpos[k] + (idx - k * block) * bstep[k]                 # leading channel, mm (NaN before the start)
        for ch, x in (("a", a), ("b", b)):
            leading = (ch == "a") == (lead == 1)
            ppos = pos if leading else pos - cal.spacing_mm
            tau = (x[s0:s1].astype(np.float64) - tara[f"dark_{ch}"]) / (tara[f"leer_{ch}"] - tara[f"dark_{ch}"])
            d = cal.diameter_mm(tau, ch) * 1000.0
            ok = np.isfinite(ppos) & (ppos >= 0)
            bi = np.floor(ppos[ok] / STEP_MM).astype(np.int64)
            keep = bi < n_bins
            sums[ch] += np.bincount(bi[keep], weights=d[ok][keep], minlength=n_bins)
            cnts[ch] += np.bincount(bi[keep], minlength=n_bins)
    first = int(round(LEAD_M * 1000.0 / STEP_MM))
    want = int(round(LENGTH_M * 1000.0 / STEP_MM))
    sl = slice(first, first + want)
    ca, cb = cnts["a"][sl], cnts["b"][sl]
    with np.errstate(invalid="ignore", divide="ignore"):
        da = sums["a"][sl] / ca
        db = sums["b"][sl] / cb
        if head.combine == "mean":                                  # two views: (A + B) / 2
            wa, wb = (ca > 0).astype(float), (cb > 0).astype(float)
        else:                                                       # same view: weighted by noise
            wa = ca / max(noise_um["a"], 1e-6) ** 2
            wb = cb / max(noise_um["b"], 1e-6) ** 2
        comb = (np.nan_to_num(da) * wa + np.nan_to_num(db) * wb) / (wa + wb)
    filled = (ca + cb) > 0
    # how far there is data at all (a shorter run: cut where both channels end)
    have = int(np.max(np.flatnonzero(filled))) + 1 if filled.any() else 0
    if have < want:
        flags.append("short")
    comb, da, db = comb[:have], da[:have], db[:have]
    empty = int(np.sum(~filled[:have]))
    if empty:
        flags.append("empty_bins")
        good = np.flatnonzero(filled[:have])
        xs = np.arange(have)
        comb = np.interp(xs, good, comb[good])
    if held > 0.05:
        flags.append("speed_held")
    length_m = have * STEP_MM / 1000.0
    out = {"ok": have > 0, "length_m": round(length_m, 3), "step_mm": STEP_MM, "points": have, "empty_bins": empty,
           "flags": flags, "noise_um": {k: round(v, 3) for k, v in noise_um.items()},
           "mean_um": round(float(np.mean(comb)), 2) if have else None,
           "mean_a_um": round(float(np.nanmean(da)), 2) if have else None,
           "mean_b_um": round(float(np.nanmean(db)), 2) if have else None,
           "speed_source": sp["source"], "held_ratio": round(held, 3), "direction": lead,
           "calibration": cal.source, "calibration_placeholder": cal.placeholder, "head": head.key}
    if write and have:
        with h5py.File(str(path), "r+") as f:
            if "length" in f:
                del f["length"]
            g = f.create_group("length")
            opts = {"compression": "gzip", "compression_opts": 4, "shuffle": True}
            g.create_dataset("diameter_um", data=comb.astype("<f4"), **opts)
            g.create_dataset("diameter_a_um", data=da.astype("<f4"), **opts)
            g.create_dataset("diameter_b_um", data=db.astype("<f4"), **opts)
            g.create_dataset("n_a", data=np.clip(ca[:have], 0, 255).astype("u1"), **opts)
            g.create_dataset("n_b", data=np.clip(cb[:have], 0, 255).astype("u1"), **opts)
            g.attrs["step_mm"] = STEP_MM
            g.attrs["start_mm"] = LEAD_M * 1000.0
            g.attrs["length_m"] = length_m
            g.attrs["method"] = METHOD_MEAN if head.combine == "mean" else METHOD
            g.attrs["head"] = head.key
            g.attrs["flags"] = json.dumps(flags)
            g.attrs["noise_um"] = json.dumps(out["noise_um"])
            g.attrs["calibration"] = cal.to_json()
    return out


def is_p1_file(path) -> bool:
    return str(path).lower().endswith(".h5")


def read_profile(path) -> Tuple[Optional[np.ndarray], float]:
    """(diameter in µm on the 0.2 mm grid, step in mm) - evaluates the file first if it has no /length yet."""
    import h5py
    with h5py.File(str(path), "r") as f:
        if "length/diameter_um" in f:
            return f["length/diameter_um"][:].astype(float), float(f["length"].attrs.get("step_mm", STEP_MM))
    res = evaluate(path, write=True)
    if not res.get("ok"):
        return None, STEP_MM
    with h5py.File(str(path), "r") as f:
        return f["length/diameter_um"][:].astype(float), float(f["length"].attrs.get("step_mm", STEP_MM))
