"""Measurement files of TrippleT from 2026-12-11 on: HDF5 (.h5) with raw data + speed curve + profile.

Nutzerentscheid 2026-12-11: every new TrippleT measurement goes one way - the box reads at a FIXED rate, a speed curve
says how fast the yarn ran (typed = constant, from two Sensoptic sensors, or from the Garnsensor P1), and the 0.25 mm
profile the YarnScope analysis reads is computed from both. Raw data and speed curve stay in the file, so the profile can
be computed again later (reprofile: e.g. a corrected speed or a calibrated P1 channel spacing) without measuring again.
The TDMS files of Sensoft and of TrippleT before 2026-12-11 are read as before (backward compatible, never converted).

Layout (attribute "format" = FORMAT tells it from a Garnsensor P1 file, garnsensor/recorder.py):
  /            attrs: format, format_version, label, kind, rate_hz, step_mm, speed_mode, speed_m_min (mean), length_m,
               + the former TDMS properties without the "TrippleT." prefix (Head, Connector, Box, TrialID, EmptyX_um ...)
  /raw/x, /raw/y      int32, µm x RAW_SCALE_UM (attr scale_um) at rate_hz - the 16-bit box resolves ~0.45 µm, 0.1 µm is lossless
  /speed/t_s, /speed/v_m_min   the speed curve (time of the sample from the start; constant speed = one point)
  /profile/x, /profile/y       float32 µm on step_mm (0.25 mm), what the analysis reads (attrs step_mm, length_m)
Written to <file>.part and renamed (the automatic analysis never sees a half file); the live writer appends.
"""
from __future__ import annotations

import datetime as _dt
import json
import os
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Tuple

import numpy as np

FORMAT = "trippleT-sensoptic"
FORMAT_VERSION = 1
SUFFIX = ".h5"
STEP_MM = 0.25
RAW_SCALE_UM = 0.1
AXES = ("x", "y")
CHUNK = 1 << 16
PROFILE_BLOCK = 2_000_000        # raw samples per step when the profile is built (memory)


def _clean(v: Any) -> Any:
    if isinstance(v, (dict, list, tuple)):
        return json.dumps(v)
    if isinstance(v, bool):
        return int(v)
    if isinstance(v, (np.floating, np.integer)):
        return v.item()
    return v


def _set(obj, attrs: Dict[str, Any]) -> None:
    for k, v in (attrs or {}).items():
        if v is None:
            continue
        try:
            obj.attrs[str(k)] = _clean(v)
        except TypeError:
            obj.attrs[str(k)] = str(v)


def is_h5(path: Any) -> bool:
    return str(path).lower().endswith(SUFFIX)


def is_measure_file(path: Any) -> bool:
    """True for a TrippleT Sensoptic .h5 (False for TDMS and for Garnsensor P1 files)."""
    if not is_h5(path):
        return False
    import h5py
    try:
        with h5py.File(str(path), "r") as f:
            return f.attrs.get("format") == FORMAT
    except OSError:
        return False


# ------------------------------------------------------------------------------------------------- speed curve
class SpeedCurve:
    """Speed (m/min) over the time of the samples (s from the first sample). Constant = one point."""

    def __init__(self, t_s: Sequence[float] = (), v_m_min: Sequence[float] = (), mode: str = "fixed"):
        self.t = [float(x) for x in t_s]
        self.v = [float(x) for x in v_m_min]
        self.mode = mode

    @classmethod
    def constant(cls, v_m_min: float, mode: str = "fixed") -> "SpeedCurve":
        return cls([0.0], [float(v_m_min)], mode)

    def add(self, t_s: Sequence[float], v_m_min: Sequence[float]) -> None:
        self.t += [float(x) for x in t_s]
        self.v += [float(x) for x in v_m_min]

    def at(self, t: np.ndarray) -> np.ndarray:
        if not self.t:
            raise ValueError("no speed")
        if len(self.t) == 1:
            return np.full(len(t), self.v[0])
        return np.interp(t, np.asarray(self.t), np.asarray(self.v))

    def mean(self) -> Optional[float]:
        return float(np.mean(self.v)) if self.v else None


def positions_mm(n0: int, n: int, rate: float, curve: SpeedCurve, start_mm: float, factor: float = 1.0
                 ) -> Tuple[np.ndarray, float]:
    """Positions (mm) of the raw samples n0 .. n0+n-1 and the position after the last one."""
    t = (n0 + np.arange(n)) / rate
    steps = curve.at(t) * factor / 60.0 * 1000.0 / rate          # mm per sample
    pos = start_mm + np.concatenate([[0.0], np.cumsum(steps[:-1])])
    return pos, float(start_mm + steps.sum())


def build_profile(raw: Sequence[Any], rate: float, curve: SpeedCurve, step_mm: float = STEP_MM,
                  factor: float = 1.0, scale: float = 1.0) -> List[np.ndarray]:
    """Raw axes at `rate` -> the same axes on the step_mm grid (linear interpolation, like YarnScope Live).
    raw may be arrays or h5py datasets (read block by block, x scale - a live run can hold 100 M samples)."""
    n = min(len(a) for a in raw)
    out: List[List[np.ndarray]] = [[] for _ in raw]
    start, nxt = 0.0, 0.0
    for n0 in range(0, n, PROFILE_BLOCK):
        k = min(PROFILE_BLOCK, n - n0)
        pos, end = positions_mm(n0, k, rate, curve, start, factor)
        g = np.arange(nxt, pos[-1] + 1e-9, step_mm)
        for j, a in enumerate(raw):
            out[j].append(np.interp(g, pos, np.asarray(a[n0:n0 + k], dtype=float) * scale).astype(np.float32))
        if len(g):
            nxt = g[-1] + step_mm
        start = end
    return [np.concatenate(o) if o else np.zeros(0, np.float32) for o in out]


# ------------------------------------------------------------------------------------------------------ writing
def _part(path: Path) -> Path:
    return path.with_name(path.name + ".part")


def write(path: Any, label: str, raw_um: Sequence[np.ndarray], rate_hz: float, curve: SpeedCurve,
          attrs: Optional[Dict[str, Any]] = None, kind: str = "dty", profile: Optional[Sequence[np.ndarray]] = None
          ) -> Path:
    """One measurement (all of it in memory). profile: already on the grid (e.g. a bookmark of YarnScope Live, which
    keeps no raw data) - then /raw is left out."""
    w = Writer(path, label, rate_hz, len(raw_um) if raw_um is not None else len(profile or []), attrs, kind,
               raw=raw_um is not None)
    if raw_um is not None:
        w.append(raw_um)
    w.curve = curve
    return w.finish(profile=profile)


class Writer:
    """Appending writer (YarnScope Live: piece by piece while it runs; measure(): once)."""

    def __init__(self, path: Any, label: str, rate_hz: float, n_axes: int, attrs: Optional[Dict[str, Any]] = None,
                 kind: str = "dty", raw: bool = True, curve: Optional[SpeedCurve] = None):
        import h5py
        self.path = Path(path)
        self.tmp = _part(self.path)
        self.rate = float(rate_hz)
        self.n_axes = int(n_axes)
        self.curve = curve or SpeedCurve()
        self.n = 0
        self.f = h5py.File(str(self.tmp), "w")
        _set(self.f, {"format": FORMAT, "format_version": FORMAT_VERSION, "label": label, "kind": kind,
                      "rate_hz": self.rate, "step_mm": STEP_MM, "has_raw": int(raw),
                      "written_at": _dt.datetime.now().isoformat(timespec="seconds"), **(attrs or {})})
        self.raw = []
        if raw:
            g = self.f.create_group("raw")
            g.attrs["scale_um"] = RAW_SCALE_UM
            self.raw = [g.create_dataset(AXES[i], shape=(0,), maxshape=(None,), chunks=(CHUNK,), dtype="<i4",
                                         compression="gzip", compression_opts=4, shuffle=True)
                        for i in range(self.n_axes)]
        self.closed = False

    def append(self, axes_um: Sequence[np.ndarray]) -> None:
        if self.closed or not self.raw:
            return
        k = min(len(a) for a in axes_um)
        for ds, a in zip(self.raw, axes_um):
            ds.resize((self.n + k,))
            ds[self.n:] = np.rint(np.asarray(a[:k], dtype=float) / RAW_SCALE_UM).astype(np.int32)
        self.n += k

    def add_speed(self, t_s: Sequence[float], v_m_min: Sequence[float]) -> None:
        self.curve.add(t_s, v_m_min)

    def flush(self) -> None:
        if not self.closed:
            self.f.flush()

    def abort(self) -> None:
        if not self.closed:
            self.f.close()
            self.closed = True
        try:
            self.tmp.unlink()
        except OSError:
            pass

    def finish(self, attrs: Optional[Dict[str, Any]] = None, profile: Optional[Sequence[np.ndarray]] = None) -> Path:
        """Speed curve + profile (built from the raw data unless given), then renamed to the final name."""
        if self.closed:
            return self.path
        _write_speed(self.f, self.curve)
        if profile is None:
            self.f.flush()
            profile = (build_profile(self.raw, self.rate, self.curve, scale=RAW_SCALE_UM) if self.n and self.curve.t
                       else [np.zeros(0)] * self.n_axes)
        _write_profile(self.f, profile, STEP_MM)
        _set(self.f, {"n_samples": self.n, "speed_mode": self.curve.mode, "speed_m_min": _r(self.curve.mean(), 2),
                      "length_m": round(len(profile[0]) * STEP_MM / 1000.0, 3) if len(profile) else 0.0,
                      **(attrs or {})})
        self.f.close()
        self.closed = True
        os.replace(self.tmp, self.path)
        return self.path


def _r(v: Optional[float], d: int) -> Optional[float]:
    return None if v is None else round(float(v), d)


def _write_speed(f, curve: SpeedCurve) -> None:
    if "speed" in f:
        del f["speed"]
    g = f.create_group("speed")
    g.create_dataset("t_s", data=np.asarray(curve.t, dtype="<f8"))
    g.create_dataset("v_m_min", data=np.asarray(curve.v, dtype="<f4"))
    g.attrs["mode"] = curve.mode


def _write_profile(f, profile: Sequence[np.ndarray], step_mm: float, extra: Optional[Dict[str, Any]] = None) -> None:
    if "profile" in f:
        del f["profile"]
    g = f.create_group("profile")
    for i, a in enumerate(profile):
        g.create_dataset(AXES[i], data=np.asarray(a, dtype="<f4"), compression="gzip", compression_opts=4, shuffle=True)
    _set(g, {"step_mm": step_mm, "length_m": round(len(profile[0]) * step_mm / 1000.0, 3) if len(profile) else 0.0,
             **(extra or {})})


# ------------------------------------------------------------------------------------------------------ reading
def read_axes(path: Any) -> Tuple[Optional[np.ndarray], Optional[np.ndarray], float]:
    """(x, y or None, step_mm) of the profile."""
    import h5py
    with h5py.File(str(path), "r") as f:
        g = f.get("profile")
        if g is None or "x" not in g:
            return None, None, STEP_MM
        x = g["x"][:].astype(float)
        y = g["y"][:].astype(float) if "y" in g else None
        return x, y, float(g.attrs.get("step_mm", STEP_MM))


def props(path: Any) -> Dict[str, Any]:
    """Root attributes. Former TDMS properties also under their old key "TrippleT.<name>" (callers made for TDMS)."""
    import h5py
    with h5py.File(str(path), "r") as f:
        out = {k: (v.item() if hasattr(v, "item") else v) for k, v in f.attrs.items()}
    for k in list(out):
        if k not in ("format", "format_version"):
            out.setdefault(f"TrippleT.{k}", out[k])
    return out


def read_speed(path: Any) -> SpeedCurve:
    import h5py
    with h5py.File(str(path), "r") as f:
        g = f.get("speed")
        if g is None:
            return SpeedCurve.constant(float(f.attrs.get("speed_m_min") or 0.0))
        return SpeedCurve(g["t_s"][:], g["v_m_min"][:], str(g.attrs.get("mode", "fixed")))


# ---------------------------------------------------------------------------------------------- compute again
def reprofile(path: Any, *, factor: Optional[float] = None, speed_m_min: Optional[float] = None,
              user: Any = None) -> Dict[str, Any]:
    """Profile computed again from the raw data: speed x factor (e.g. a corrected channel spacing of the P1:
    real / assumed spacing) or a new constant speed. Always from the ORIGINAL speed curve, so doing it twice does not
    add up. Returns {length_m, speed_m_min, factor}."""
    import h5py
    with h5py.File(str(path), "r+") as f:
        if f.attrs.get("format") != FORMAT:
            raise ValueError("not a TrippleT measurement file")
        if "raw" not in f:
            raise ValueError("no raw data in this file")
        g = f["speed"]
        if "t_s_orig" not in g:                                  # keep the measured curve once
            g.create_dataset("t_s_orig", data=g["t_s"][:])
            g.create_dataset("v_m_min_orig", data=g["v_m_min"][:])
        curve = SpeedCurve(g["t_s_orig"][:], g["v_m_min_orig"][:], str(g.attrs.get("mode", "fixed")))
        fac = 1.0
        if speed_m_min is not None:
            if not 1.0 <= float(speed_m_min) <= 3000.0:
                raise ValueError("speed out of range")
            curve = SpeedCurve.constant(float(speed_m_min), "fixed")
        elif factor is not None:
            fac = float(factor)
            if not 0.5 <= fac <= 2.0:
                raise ValueError("factor out of range")
        scale = float(f["raw"].attrs.get("scale_um", RAW_SCALE_UM))
        raw = [f["raw"][a] for a in AXES if a in f["raw"]]
        rate = float(f.attrs["rate_hz"])
        prof = build_profile(raw, rate, curve, STEP_MM, fac, scale)
        _write_profile(f, prof, STEP_MM, {"reprofiled_at": _dt.datetime.now().isoformat(timespec="seconds"),
                                          "factor": fac, "speed_override": speed_m_min, "by": user})
        v = (curve.mean() or 0.0) * fac
        _set(f, {"length_m": round(len(prof[0]) * STEP_MM / 1000.0, 3), "speed_m_min": round(v, 2),
                 "reprofiled": 1})
        return {"length_m": round(len(prof[0]) * STEP_MM / 1000.0, 3), "speed_m_min": round(v, 2), "factor": fac}
