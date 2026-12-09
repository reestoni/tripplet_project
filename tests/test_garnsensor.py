"""Garnsensor P1 (ui/yarnscope/garnsensor/, Auftrag 2026-12-03): parser, device + simulated device, speed, recorder,
evaluation, calibration, and that the YarnScope analysis reads P1 files with its lengths in mm.
The empty recording of 03.12.2026 (no head, no yarn, 10 s) lies in tests/data."""
from __future__ import annotations

import os
import subprocess
import sys
import time
from pathlib import Path

import h5py
import numpy as np
import pytest

from ui.yarnscope.dty_analysis import analyze_series, min_seg_pts_for, pts_for_mm
from ui.yarnscope.garnsensor import calibration as cal
from ui.yarnscope.garnsensor import evaluation, live_speed
from ui.yarnscope.garnsensor import protocol as p
from ui.yarnscope.garnsensor.device import DeviceError, GarnsensorDevice
from ui.yarnscope.garnsensor.mock_device import MockSerial, SyntheticYarn, playback_from_h5
from ui.yarnscope.garnsensor.recorder import HDF5Recorder
from ui.yarnscope.garnsensor.session import P1Session

EMPTY = Path(__file__).parent / "data" / "garnsensor_test_20261203_102312.h5"


def _signal(seconds: float, **kw):
    ms = MockSerial(realtime=False, **kw)
    ms._command("START")
    parts = [ms._signal(1000) for _ in range(int(seconds * p.FS_HZ / 1000))]
    return ms, np.concatenate([x[0] for x in parts]), np.concatenate([x[1] for x in parts])


# ------------------------------------------------------------------------------------------------ protocol
def test_parser_valid_corrupt_garbage_split():
    pairs = np.arange(1024, dtype="<u2").tobytes()
    stream = (p.build_frame(p.T_TEXT, 0, 0, b"OK START") + b"\x00\x13garbage\xA5"
              + p.build_frame(p.T_DATA, 1, 0, pairs))
    bad = bytearray(p.build_frame(p.T_DATA, 2, 512, pairs))
    bad[30] ^= 0xFF                                                   # broken CRC
    stream += bytes(bad) + p.build_frame(p.T_EVENT, 3, 0, b"TARA_BUTTON") + p.build_frame(p.T_END, 5, 0, p.END.pack(512, 0))
    r = p.FrameReader()
    frames = []
    for i in range(0, len(stream), 7):                                # any chunking
        frames += r.feed(stream[i:i + 7])
    assert [f.typ for f in frames] == [p.T_TEXT, p.T_DATA, p.T_EVENT, p.T_END]
    assert frames[0].text() == "OK START" and frames[1].pairs().shape == (512, 2)
    assert frames[1].pairs()[1, 0] == 2 and frames[1].pairs()[1, 1] == 3
    assert r.crc_errors >= 1 and r.skipped_bytes > 0
    assert r.counter_gaps == 2                                         # 2 was broken, 4 is missing


def test_text_answers():
    assert p.parse_id("ID,GARNSENSOR,P1,21652380,1.0")["serial"] == "21652380"
    with pytest.raises(ValueError):
        p.parse_id("ID,OTHER,X,1,1")
    assert p.parse_tara("TARA,4162.06,4145.65,4161.48,4145.54")["leer_b"] == pytest.approx(4145.54)
    assert p.parse_stop("OK STOP,2000456,0,200000") == {"sent": 2000456, "lost": 0, "rate_hz": 200000.0}
    assert p.rate_ok(200150) and not p.rate_ok(200300)


# ------------------------------------------------------------------------------------------------ device
def test_device_commands_and_stream():
    got = []
    ms = MockSerial(realtime=True)
    d = GarnsensorDevice(serial_obj=ms, on_data=lambda i, a, b: got.append(len(a)))
    assert d.connect()["model"] == "P1"
    t = d.tara()
    assert t["leer_a"] > t["dark_a"]
    with pytest.raises(DeviceError) as e:
        d.command("FOO")
    assert e.value.code == "refused"
    d.start()
    with pytest.raises(DeviceError) as e:
        d.command("TARA")
    assert e.value.code == "busy"
    time.sleep(0.5)
    st = d.stop()
    d.close()
    assert st["index_gaps"] == 0 and st["crc_errors"] == 0 and st["counter_gaps"] == 0
    assert st["end"]["lost"] == 0 and st["end"]["sent"] == st["received"] == sum(got) > 80_000
    assert p.rate_ok(st["stop"]["rate_hz"])


def test_overrun_and_unplug():
    d = GarnsensorDevice(serial_obj=MockSerial(realtime=False, overrun_after=20_000))
    d.connect()
    d.start()
    assert d.wait_end(5.0) and d.overrun == 1 and d.stop_info["lost"] == 1
    d.close()
    lost = []
    d = GarnsensorDevice(serial_obj=MockSerial(realtime=False, unplug_after=20_000), on_lost=lost.append)
    d.connect()
    d.start()
    for _ in range(100):
        if lost:
            break
        time.sleep(0.05)
    assert lost and not d.connected


# ------------------------------------------------------------------------------------------------ speed
@pytest.mark.parametrize("v", [30, 300, 600, 1200])
def test_speed_known(v):
    _ms, a, b = _signal(2.0, speed_m_min=v)
    e = live_speed.estimate(a, b)
    assert e.direction == 1 and e.valid_ratio() == 1.0
    assert abs(e.mean_speed_m_min() - v) / v < 0.005


def test_speed_follows_ramp_and_length():
    ms, a, b = _signal(5.0, speed_m_min=600, ramp_s=3.0, wobble_pct=2.0)
    e = live_speed.estimate(a, b)
    t = np.array(e.t_ms) / 1000.0
    true = np.array([ms._speed_at(x) for x in t])
    ok = np.array(e.valid) & (np.array(e.t_ms) >= e.first_valid_ms)
    assert ok.mean() > 0.8
    assert np.max(np.abs(np.array(e.v_m_s)[ok] * 60 - true[ok]) / true[ok]) < 0.02
    tt = np.arange(e.first_valid_ms / 1000.0, len(e.t_ms) * e.block_s, 1e-4)
    true_len = np.trapezoid([ms._speed_at(x) for x in tt], tt) / 60.0
    assert abs(e.length_m - true_len) / true_len < 0.002


def test_no_yarn_is_invalid_also_on_the_real_empty_recording():
    _ms, a, b = _signal(2.0, yarn_in=False)
    e = live_speed.estimate(a, b)
    assert not any(e.valid) and e.no_yarn() and e.length_m == 0
    a, b = playback_from_h5(EMPTY)                    # device without head: 58 kHz interference on both channels
    e = live_speed.estimate(a, b)
    assert not any(e.valid) and e.first_valid_index is None and e.length_m == 0


# ------------------------------------------------------------------------------------------------ session + file
def _run(tmp_path, speed=1200, stop_m=101.5, seed=3, depth=(0.3, 0.45)):
    yarn = SyntheticYarn(seed=seed, depth=depth)
    s = P1Session()
    s.connect(serial_obj=MockSerial(realtime=False, speed_m_min=speed, yarn=yarn), simulated=True)
    s.do_tara()
    path = tmp_path / "1_2_20261203_120000.h5"
    s.start(path, {"trial_series_id": 1, "trial_no": 2}, {"x": 1}, stop_m=stop_m)
    for _ in range(600):
        if s.state not in ("measuring", "stopping", "evaluating"):
            break
        time.sleep(0.1)
    return s, path, yarn


def test_whole_run_100m_and_knots(tmp_path):
    s, path, yarn = _run(tmp_path)
    r = s.result
    assert r["stop_reason"] == "length" and r["checks"]["flags"] == [] and r["valid"]
    with h5py.File(path, "r") as f:
        assert f.attrs["serial"] == "99999901" and f.attrs["stop_reason"] == "length"
        assert len(f["raw/kanal_a"]) == r["samples"] and len(f["speed/v_m_s"]) > 10
    ev = evaluation.evaluate(path)
    assert ev["ok"] and ev["flags"] == [] and abs(ev["length_m"] - 100.0) / 100.0 < 0.002
    prof, dx = evaluation.read_profile(path)
    assert dx == 0.2 and len(prof) == 500_000
    knots = analyze_series(prof, dx, min_seg_pts_for(dx))["knots_per_m"]
    true = yarn.knots_between(500, 100_500) / 100.0
    assert abs(knots - true) / true < 0.02
    s.disconnect()


def test_recorder_readable_after_crash(tmp_path):
    path = tmp_path / "crash.h5"
    code = ("import numpy as np, os, sys\n"
            f"sys.path.insert(0, {str(Path(__file__).resolve().parents[1])!r})\n"
            "from ui.yarnscope.garnsensor.recorder import HDF5Recorder\n"
            f"r = HDF5Recorder({str(path)!r}, {{'serial': 'x'}})\n"
            "for i in range(5):\n"
            "    r.append(np.full(70000, i, np.uint16), np.full(70000, i, np.uint16))\n"
            "r.flush()\n"
            "os._exit(1)\n")
    subprocess.run([sys.executable, "-c", code], check=False, timeout=60)
    with h5py.File(path, "r", swmr=True) as f:
        assert len(f["raw/kanal_a"]) == 350_000 and f["raw/kanal_b"][-1] == 4


# ------------------------------------------------------------------------------------------------ calibration
def test_calibration_wire_placeholder_and_fit():
    c = cal.Calibration()
    assert c.diameter_mm(np.array([0.9]), "a")[0] == pytest.approx(0.2)              # ideal: (1 - tau) x 2 mm
    res = cal.wire_result({"tau_a": 0.76, "tau_b": 0.74}, cal.WIRE_PLACEHOLDER_MM, c)
    assert res["placeholder"] is cal.WIRE_IS_PLACEHOLDER
    k = res["factor_a"]
    assert k == pytest.approx(0.5 / 0.24)
    cal2 = cal.Calibration.from_json(cal.Calibration(**res["calibration"]).to_json())
    assert cal2.diameter_mm(np.array([0.76]), "a")[0] == pytest.approx(0.5)
    line = cal.fit_curve([(0.9, 0.21), (0.7, 0.62)])
    assert np.polyval(line, 0.3) == pytest.approx(0.62)
    assert cal.spacing_from_marked_yarn(10.0, 10.0, 9.9) == pytest.approx(10.10101, rel=1e-5)


# ------------------------------------------------------------------------------------------------ YarnScope in mm
def test_points_in_mm_keep_the_old_counts():
    assert min_seg_pts_for(0.25) == 3 and pts_for_mm(0.5, 0.25) == 2
    assert min_seg_pts_for(0.2501) == 3
    assert min_seg_pts_for(0.2) == 4 and pts_for_mm(0.5, 0.2) == 3


def test_yarnscope_reads_p1_files(tmp_path):
    from ui.yarnscope import dty_service
    from ui.yarnscope.dty_tdms_reader import read_dty_signal, read_step_mm_from_tdms
    s, path, _yarn = _run(tmp_path, stop_m=20.0)
    y = read_dty_signal(path)                       # evaluates the file on first use
    assert read_step_mm_from_tdms(path) == 0.2 and len(y) > 50_000
    assert dty_service.find_tdms(1, 2, tmp_path) == path and dty_service.series_has_tdms(1, tmp_path)
    vals = {"Stab_03": 50.0, "Stab_03_model": "m", "FPm": 80.0}
    dty_service.p1_compare_only(vals)
    assert vals["Stab_03"] is None and vals["_stab_compare"]["Stab_03"] == 50.0 and vals["FPm"] == 80.0
    s.disconnect()


def test_speed_band_pass_on_machine_recording():
    """Machine test 09.12.2026 (p1_4, DTY at 744 m/min, 1.2 s excerpt): a slow movement of the yarn on both channels at
    once hid the delay (0 valid blocks before the band-pass); now the run starts and the speed is close to the machine."""
    import numpy as np
    from pathlib import Path
    from ui.yarnscope.garnsensor import live_speed
    d = np.load(Path(__file__).parent / "data" / "garnsensor_machine_744_20261209.npz")
    est = live_speed.estimate(d["a"], d["b"])
    assert est.first_valid_index is not None and sum(est.valid) >= 9
    assert 725 <= est.mean_speed_m_min() <= 780          # 744 at the machine; measured ~755 (spacing not calibrated)
