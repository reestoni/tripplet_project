"""Garnsensor P2: SD card folder of the handheld -> HDF5 in the P1 layout (ui/yarnscope/garnsensor/p2_import.py).
The SD folder is built here exactly as the P2 firmware writes it (raw.bin, speed.bin, meta.json, length.bin, diam.f32,
result.json) from a synthetic run of the simulated device."""
from __future__ import annotations

import json
from pathlib import Path

import h5py
import numpy as np
import pytest

from ui.yarnscope.garnsensor import evaluation, live_speed, p2_import
from ui.yarnscope.garnsensor.calibration import Calibration
from ui.yarnscope.garnsensor.mock_device import MockSerial, SyntheticYarn
from ui.yarnscope.garnsensor.recorder import HDF5Recorder

TARA = {"tara_dark_a": 300.4, "tara_dark_b": 299.7, "tara_leer_a": 40000.0, "tara_leer_b": 38800.0}


def _signal(speed: float, metres: float = 101.5):
    ms = MockSerial(realtime=False, yarn=SyntheticYarn(seed=3), speed_m_min=speed, seed=5)
    ms._streaming = True
    need = int((metres / (speed / 60.0) + 0.6) * 200_000)
    a, b = [], []
    n = 0
    while n < need:
        x, y = ms._signal(4000)
        a.append(x); b.append(y); n += 4000
    return np.concatenate(a), np.concatenate(b)


def _sd_run(root: Path, number: int = 7, speed: float = 1200.0) -> Path:
    """An SD run folder like the firmware writes it (the "Teensy" profile/result made with the PC code here)."""
    a, b = _signal(speed)
    est = live_speed.SpeedEstimator(spacing_mm=10.0, stop_m=101.5)
    for i in range(0, len(a), 20_000):
        est.feed(a[i:i + 20_000], b[i:i + 20_000])
        if est.stop_reached:
            a, b = a[:i + 20_000], b[:i + 20_000]
            break
    run = root / "GS" / f"M{number:05d}"
    run.mkdir(parents=True)
    raw = np.empty(2 * len(a), "<u2")
    raw[0::2], raw[1::2] = a, b
    raw.tofile(run / "raw.bin")
    sp = np.zeros(len(est.v_m_s), p2_import.SPEED_DTYPE)
    sp["t_ms"], sp["v_m_s"], sp["quality"] = est.t_ms, est.v_m_s, np.nan_to_num(est.quality)
    sp["flags"] = est.flags
    sp.tofile(run / "speed.bin")
    cal = Calibration()
    meta = {"format": "garnsensor-p2-sd", "format_version": 1, "device": "P2",
            "device_id": "ID,GARNSENSOR,P2,21652380,2.0", "serial": "21652380", "fw_version": "2.0",
            "protocol_version": 1, "simulated": False, "run_number": number, "started_at": "2026-12-04T10:15:30",
            "tara_at": None, "diameter_calib": cal.to_json(), "stop_reason": "length", "ended_at": None,
            "fs_hz": 200000.0, "vref_v": 4.096, **TARA, "channel_spacing_mm": 10.0, "field_mm": 2.0,
            "stop_length_m": 101.5, "n_samples": len(a), "lost_samples": 0, "length_m_live": est.length_m,
            "direction": est.direction, "speed_block_s": 0.1, "first_valid_ms": est.first_valid_ms}
    (run / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    # the Teensy's own profile: here the PC evaluation of the same data (the firmware is a port of it)
    tmp = root / "teensy.h5"
    rec = HDF5Recorder(tmp, {"fs_hz": 200000.0, "channel_spacing_mm": 10.0, "field_mm": 2.0,
                             "diameter_calib": cal.to_json(), **TARA})
    rec.append(a, b)
    rec.finish({}, {"t_ms": est.t_ms, "v_m_s": est.v_m_s, "quality": est.quality, "flags": est.flags,
                    "block_s": 0.1, "direction": est.direction, "first_valid_ms": est.first_valid_ms})
    evaluation.evaluate(tmp, write=True)
    with h5py.File(tmp, "r") as f:
        g = f["length"]
        rec_l = np.zeros(len(g["diameter_um"]), p2_import.LENGTH_DTYPE)
        rec_l["d"], rec_l["da"], rec_l["db"] = g["diameter_um"][:], g["diameter_a_um"][:], g["diameter_b_um"][:]
        rec_l["na"], rec_l["nb"] = g["n_a"][:], g["n_b"][:]
    tmp.unlink()
    rec_l.tofile(run / "length.bin")
    rec_l["d"].tofile(run / "diam.f32")
    vals = p2_import._yarnscope_values(rec_l["d"].astype(float))
    (run / "result.json").write_text(json.dumps({"ok": True, "flags": [], **vals}), encoding="utf-8")
    return run


@pytest.fixture(scope="module")
def card(tmp_path_factory):
    root = tmp_path_factory.mktemp("sd")
    _sd_run(root)
    return root


def test_find_runs_and_name(card):
    runs = p2_import.find_runs(card)
    assert [r.name for r in runs] == ["M00007"]
    assert p2_import.find_runs(card / "GS") == runs == p2_import.find_runs(runs[0])
    meta = p2_import.read_meta(runs[0])
    assert p2_import.default_name(meta) == "P2_M00007_20261204_101530.h5"
    assert p2_import.default_name(meta, 474, 3) == "474_3_20261204_101530.h5"
    assert p2_import.default_name({"run_number": 2}) == "P2_M00002_run00002.h5"


def test_convert_reads_like_p1(card, tmp_path):
    run = p2_import.find_runs(card)[0]
    out = tmp_path / "x.h5"
    r = p2_import.convert(run, out)
    assert r["pc"]["ok"] and r["pc"]["length_m"] == 100.0 and not r["pc"]["flags"]
    with h5py.File(out, "r") as f:
        assert f.attrs["device"] == "P2" and f.attrs["p2_run"] == "M00007"
        assert f.attrs["tara_leer_b"] == 38800.0
        n = f.attrs["n_samples"]
        assert len(f["raw/kanal_a"]) == n == (run / "raw.bin").stat().st_size // 4
        assert f["speed"].attrs["direction"] == 1 and len(f["speed/v_m_s"]) > 50
        assert json.loads(f.attrs["p2_result"])["FPm"] > 0
        assert "p2/diameter_um" in f and "length/diameter_um" in f
    c = r["compare"]
    assert c["profile_max_diff_um"] == pytest.approx(0.0, abs=1e-3)
    for k in ("FPm", "CV_FP", "AvgKL"):
        assert c["teensy"][k] == pytest.approx(c["pc"][k], rel=1e-6)
    assert "FPm" in p2_import.compare_text(c)
    # YarnScope reads the file like any P1 file
    prof, step = evaluation.read_profile(out)
    assert step == 0.2 and len(prof) == 500_000
    with pytest.raises(p2_import.P2Error):
        p2_import.convert(run, out)                    # never overwrites unless asked
    p2_import.convert(run, out, evaluate=False, overwrite=True)


def test_cli(card, tmp_path):
    import tools.garnsensor_p2_import as cli
    assert cli.main([str(card), "--out", str(tmp_path), "--series", "474", "--trial", "3", "--no-eval"]) == 0
    assert (tmp_path / "474_3_20261204_101530.h5").is_file()
    assert cli.main([str(tmp_path / "nothing"), "--out", str(tmp_path)]) == 1


def test_meta_without_tara_is_refused(tmp_path):
    run = tmp_path / "GS" / "M00001"
    run.mkdir(parents=True)
    (run / "raw.bin").write_bytes(b"\0" * 400)
    (run / "meta.json").write_text(json.dumps({"device": "P2"}), encoding="utf-8")
    with pytest.raises(p2_import.P2Error):
        p2_import.convert(run, tmp_path / "y.h5")
