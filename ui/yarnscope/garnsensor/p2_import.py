"""Garnsensor P2 (handheld) - measurements from the SD card -> HDF5 files in the P1 layout, so TrippleT/YarnScope reads
them exactly like a P1 measurement (Nutzerauftrag 2026-12-04: P2 = P1 logic on the Teensy).

The P2 firmware (C:\\python\\garnsensor\\Garnsensor_P2_Firmware) writes one folder per measurement on the SD card:

    /GS/M00007/meta.json     device, tara, calibration (diameter_calib = Calibration.to_json()), run result
               raw.bin       uint16 A, uint16 B interleaved, 200 kHz (little endian)
               speed.bin     per 0.1 s block: float32 t_ms, v_m_s, quality, uint8 flags, 3 bytes padding
               length.bin    per 0.2 mm: float32 d_um, da_um, db_um, uint8 na, nb, 2 bytes padding (the Teensy profile)
               diam.f32      d_um only
               result.json   result of the evaluation on the Teensy (FPm, CV_FP, AvgKL ... YarnScope names)

convert() writes /raw + /speed + the attributes of the P1 recorder (device "P2"), evaluates the file again with
evaluation.evaluate (-> /length, the same code as for P1) and keeps the Teensy's own profile in /p2/diameter_um and its
result as the attribute p2_result - compare() puts both side by side (they should agree: the firmware is a port of
evaluation.py + dty_analysis; float32 on the Teensy can move single samples into the neighbouring 0.2 mm bin).

Files are written only to the folder the caller names (never to the file share by itself).
"""
from __future__ import annotations

import datetime as _dt
import json
from pathlib import Path
from typing import Any, Dict, List, Optional

import numpy as np

from ui.yarnscope.garnsensor import evaluation, live_speed
from ui.yarnscope.garnsensor.recorder import HDF5Recorder

SPEED_DTYPE = np.dtype([("t_ms", "<f4"), ("v_m_s", "<f4"), ("quality", "<f4"), ("flags", "u1"), ("pad", "u1", 3)])
LENGTH_DTYPE = np.dtype([("d", "<f4"), ("da", "<f4"), ("db", "<f4"), ("na", "u1"), ("nb", "u1"), ("pad", "u1", 2)])
CHUNK = 4_000_000                                   # pairs per write (16 MB)
COMPARE_KEYS = ("FPm", "CV_FP", "AvgFP", "AvgKL", "CV_KL", "AvgOL", "CV_OL", "maxKL")

# attributes of meta.json that go 1:1 into the HDF5 file (same names as session.py / recorder)
META_ATTRS = ("device", "device_id", "serial", "fw_version", "protocol_version", "fs_hz", "vref_v", "started_at",
              "tara_dark_a", "tara_dark_b", "tara_leer_a", "tara_leer_b", "tara_at", "channel_spacing_mm", "field_mm",
              "diameter_calib", "stop_length_m", "stop_reason", "duration_s", "length_m_live", "mean_speed_m_min",
              "valid_speed_ratio", "direction", "lost_samples", "rate_hz_device", "ended_at")


class P2Error(ValueError):
    pass


def is_run_folder(path) -> bool:
    p = Path(path)
    return p.is_dir() and (p / "meta.json").is_file() and (p / "raw.bin").is_file()


def find_runs(path) -> List[Path]:
    """A run folder, the /GS folder or the card root -> all run folders (sorted)."""
    p = Path(path)
    if is_run_folder(p):
        return [p]
    base = p / "GS" if (p / "GS").is_dir() else p
    return sorted(q for q in base.glob("M*") if is_run_folder(q))


def read_meta(folder) -> Dict[str, Any]:
    try:
        return json.loads((Path(folder) / "meta.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        raise P2Error(f"meta.json unreadable: {e}") from e


def read_result(folder) -> Optional[Dict[str, Any]]:
    f = Path(folder) / "result.json"
    if not f.is_file():
        return None
    try:
        return json.loads(f.read_text(encoding="utf-8"))
    except ValueError:
        return None


def read_raw(folder) -> np.ndarray:
    """(n, 2) uint16 view of raw.bin (memory-mapped)."""
    f = Path(folder) / "raw.bin"
    n = f.stat().st_size // 4
    if n == 0:
        return np.zeros((0, 2), "<u2")
    return np.memmap(f, dtype="<u2", mode="r", shape=(n, 2))


def read_speed(folder) -> Optional[np.ndarray]:
    f = Path(folder) / "speed.bin"
    if not f.is_file():
        return None
    return np.fromfile(f, dtype=SPEED_DTYPE)


def read_length(folder) -> Optional[np.ndarray]:
    f = Path(folder) / "length.bin"
    if not f.is_file():
        return None
    return np.fromfile(f, dtype=LENGTH_DTYPE)


def default_name(meta: Dict[str, Any], series: Optional[int] = None, trial: Optional[int] = None) -> str:
    """<Serie>_<V>_<JJJJMMTT_HHMMSS>.h5 like the P1 files (series + trial given), otherwise P2_M00007_<stamp>.h5."""
    stamp = ""
    if meta.get("started_at"):
        try:
            stamp = _dt.datetime.fromisoformat(meta["started_at"]).strftime("%Y%m%d_%H%M%S")
        except ValueError:
            stamp = ""
    stamp = stamp or f"run{int(meta.get('run_number') or 0):05d}"
    if series and trial:
        return f"{int(series)}_{int(trial)}_{stamp}.h5"
    return f"P2_M{int(meta.get('run_number') or 0):05d}_{stamp}.h5"


def convert(folder, out_path, evaluate: bool = True, attrs: Optional[Dict[str, Any]] = None,
            overwrite: bool = False) -> Dict[str, Any]:
    """One SD run folder -> HDF5 (P1 layout). Returns {path, meta, teensy, pc, compare}."""
    folder, out_path = Path(folder), Path(out_path)
    if not is_run_folder(folder):
        raise P2Error(f"not a P2 run folder: {folder}")
    if out_path.exists() and not overwrite:
        raise P2Error(f"exists: {out_path}")
    meta = read_meta(folder)
    for k in ("tara_dark_a", "tara_dark_b", "tara_leer_a", "tara_leer_b"):
        if meta.get(k) is None:
            raise P2Error(f"meta.json has no {k}")
    raw = read_raw(folder)
    sp = read_speed(folder)
    teensy = read_result(folder)
    h5_attrs = {k: meta.get(k) for k in META_ATTRS if meta.get(k) is not None}
    h5_attrs.update({"device": meta.get("device") or "P2", "simulated": bool(meta.get("simulated")),
                     "source": "P2 SD card", "p2_run": folder.name,
                     "p2_meta": json.dumps(meta, ensure_ascii=False)})
    if teensy is not None:
        h5_attrs["p2_result"] = json.dumps(teensy, ensure_ascii=False)
    h5_attrs.update(attrs or {})
    if out_path.exists():
        out_path.unlink()
    rec = HDF5Recorder(out_path, h5_attrs)
    try:
        for i in range(0, len(raw), CHUNK):
            part = np.asarray(raw[i:i + CHUNK])
            rec.append(part[:, 0], part[:, 1])
        speed = None
        if sp is not None and len(sp):
            speed = {"t_ms": sp["t_ms"].astype(float), "v_m_s": sp["v_m_s"], "quality": sp["quality"],
                     "flags": sp["flags"], "block_s": float(meta.get("speed_block_s") or live_speed.BLOCK_S),
                     "direction": int(meta.get("direction") or 0), "spacing_mm": meta.get("channel_spacing_mm"),
                     "first_valid_ms": meta.get("first_valid_ms"),
                     "method": "P2 firmware (port of live_speed.py, FFT correlation on the Teensy)"}
        rec.finish({}, speed)
    finally:
        if hasattr(raw, "_mmap") and raw._mmap is not None:
            raw._mmap.close()
    _add_teensy_profile(folder, out_path)
    out: Dict[str, Any] = {"path": str(out_path), "meta": meta, "teensy": teensy, "pc": None, "compare": None}
    if evaluate:
        pc = evaluation.evaluate(out_path, write=True)
        out["pc"] = pc
        if pc.get("ok"):
            out["compare"] = compare(out_path, teensy)
    return out


def _add_teensy_profile(folder: Path, path: Path) -> None:
    rec = read_length(folder)
    if rec is None or not len(rec):
        return
    import h5py
    opts = {"compression": "gzip", "compression_opts": 4, "shuffle": True}
    with h5py.File(str(path), "r+") as f:
        g = f.require_group("p2")
        g.create_dataset("diameter_um", data=rec["d"], **opts)
        g.create_dataset("diameter_a_um", data=rec["da"], **opts)
        g.create_dataset("diameter_b_um", data=rec["db"], **opts)
        g.create_dataset("n_a", data=rec["na"], **opts)
        g.create_dataset("n_b", data=rec["nb"], **opts)
        g.attrs["step_mm"] = evaluation.STEP_MM
        g.attrs["note"] = "profile computed on the P2 (Teensy); /length is the PC evaluation of the same raw data"


def _yarnscope_values(profile: np.ndarray) -> Dict[str, Optional[float]]:
    from ui.yarnscope import dty_analysis as da
    res = da.analyze_series(profile, evaluation.STEP_MM, da.min_seg_pts_for(evaluation.STEP_MM))
    ol, kl, op = res.get("ol_period_mm_stats") or {}, res.get("knot") or {}, res.get("open") or {}

    def f(v):
        try:
            v = float(v)
            return v if np.isfinite(v) else None
        except (TypeError, ValueError):
            return None
    mean_ol = f(ol.get("mean"))
    return {"FPm": f(res.get("knots_per_m")), "CV_FP": f(ol.get("cv")),
            "AvgFP": mean_ol / 10.0 if mean_ol is not None else None, "AvgKL": f(kl.get("mean")),
            "CV_KL": f(kl.get("cv")), "AvgOL": f(op.get("mean")), "CV_OL": f(op.get("cv")), "maxKL": f(kl.get("max")),
            "threshold_um": f(res.get("threshold"))}


def compare(path, teensy: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    """Teensy result vs. the PC: (1) YarnScope analysis of the Teensy profile, (2) of the PC profile (/length)."""
    import h5py
    with h5py.File(str(path), "r") as f:
        pc_prof = f["length/diameter_um"][:].astype(float) if "length/diameter_um" in f else None
        p2_prof = f["p2/diameter_um"][:].astype(float) if "p2/diameter_um" in f else None
    out: Dict[str, Any] = {"teensy": {k: (teensy or {}).get(k) for k in COMPARE_KEYS + ("threshold_um",)}}
    out["pc_on_teensy_profile"] = _yarnscope_values(p2_prof) if p2_prof is not None and len(p2_prof) > 10 else None
    out["pc"] = _yarnscope_values(pc_prof) if pc_prof is not None and len(pc_prof) > 10 else None
    if p2_prof is not None and pc_prof is not None:
        n = min(len(p2_prof), len(pc_prof))
        out["profile_points"] = {"teensy": int(len(p2_prof)), "pc": int(len(pc_prof))}
        out["profile_max_diff_um"] = float(np.max(np.abs(p2_prof[:n] - pc_prof[:n]))) if n else None
    return out


def compare_text(c: Optional[Dict[str, Any]]) -> str:
    if not c:
        return "no comparison"
    lines = [f"{'':10s} {'Teensy':>10s} {'PC (Teensy profile)':>20s} {'PC (raw data)':>14s}"]
    for k in COMPARE_KEYS:
        def g(d):
            v = (d or {}).get(k)
            return f"{v:.3f}" if isinstance(v, (int, float)) else "-"
        lines.append(f"{k:10s} {g(c.get('teensy')):>10s} {g(c.get('pc_on_teensy_profile')):>20s} {g(c.get('pc')):>14s}")
    if c.get("profile_max_diff_um") is not None:
        lines.append(f"profile: max |Teensy - PC| = {c['profile_max_diff_um']:.3f} um, points {c.get('profile_points')}")
    return "\n".join(lines)
