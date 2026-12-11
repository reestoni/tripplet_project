"""ui/yarnscope/sensor_measure.py - YarnScope measuring from TrippleT with a fake NI box (no hardware, no DB).

Checks: calibration and Sensoft configuration parsing, rate / point count like Sensoft, the TDMS is read by the
YarnScope readers exactly like a Sensoft file (channels, step 0.25 mm, file name -> series / trial), an existing
file is never overwritten (moved to _replaced only with replace=True), errors as codes.
"""
import datetime as dt

import os
from pathlib import Path

import numpy as np
import pytest

from ui.yarnscope import dty_service, aty_service
from ui.yarnscope import sensor_measure as sm
from ui.yarnscope.dty_tdms_reader import read_axis_channels, read_step_mm_from_tdms

CAL_2AX = """* PROFILE SENSOR PXL Wire CALIB. DATA FILE. PXL 3.121
16.12.2022
DCX_COEFF\t10267.73\t-1458.12\t[µm, µm/V]
ACX_SENSITIVITY\t-0.00084\t[V/µm]
DCX_OFFSET\t7.048\t[V]
DCY_COEFF\t10424.72\t-1480.20\t[µm, µm/V]
DCY_OFFSET\t7.048\t[V]
"""
CAL_1AX = """* PROFILE SENSOR LARGE CALIB. DATA FILE. 5.192
31.08.2021
DCX_COEFF\t2493.35\t-353.89\t[µm, µm/V]
"""
CONFIG = """[Sensoft ATY.vi]
Boxes 0.Device name = "Dev2"
Boxes 0.Heads 0.Name = "PXL_3_121_W"
Boxes 0.Heads 0.Active = "TRUE"
Boxes 0.Heads 0.Channel inputs 0 = "Dev2/ai1"
Boxes 0.Heads 0.Channel inputs 1 = "Dev2/ai9"
Boxes 0.Heads 1.Name = "OBD_5_192_M"
Boxes 0.Heads 1.Active = "FALSE"
Boxes 0.Heads 1.Channel inputs 0 = "Dev2/ai4"
Boxes 0.Heads 2.Name = "GONE_1_1_W"
Boxes 0.Heads 2.Channel inputs 0 = "Dev2/ai1"
"""


class FakeDaq(sm.Daq):
    """USB-6211-like: rate = 20 MHz / floor(20 MHz / asked) (50'800 -> 50'890.6 Hz as on the real box), returns a constant voltage per channel + small noise."""

    def __init__(self, volts=None):
        self.volts = volts or {"ai1": 7.078, "ai9": 6.690, "ai4": 7.0}
        self.calls = []

    def boxes(self):
        return [{"name": "Dev2", "product": "USB-6211", "serial": "1A6A875", "simulated": True}]

    def actual_rate(self, box, channels, rate):
        return 20e6 // 1 / (20e6 // rate)

    def read(self, box, channels, rate, n, progress=None, cancel=None):
        self.calls.append((box, list(channels), rate, n))
        rng = np.random.default_rng(1)
        data = np.array([self.volts[c] + rng.normal(0, 0.0014, n) for c in channels])
        if progress:
            progress(n, n)
        return self.actual_rate(box, channels, rate), data


@pytest.fixture
def env(tmp_path, monkeypatch):
    cal = tmp_path / "cal"
    cal.mkdir()
    (cal / "PXL_3_121_W.dat").write_text(CAL_2AX, encoding="latin-1")
    (cal / "OBD_5_192_M.dat").write_text(CAL_1AX, encoding="latin-1")
    sensoft = tmp_path / "Sensoft"
    (sensoft / "Config Data" / "Configurations ATY").mkdir(parents=True)
    (sensoft / "Config Data" / "Configurations ATY" / "Default config_Dev2_2A.ini").write_text(CONFIG, encoding="latin-1")
    dty, aty = tmp_path / "dty", tmp_path / "aty"
    dty.mkdir(); aty.mkdir()
    monkeypatch.setenv(sm.ENV_CAL_DIR, str(cal))
    monkeypatch.setenv(sm.ENV_SENSOFT_DIR, str(sensoft))
    monkeypatch.setenv(dty_service.ENV_TDMS_DIR, str(dty))
    monkeypatch.setenv(aty_service.ENV_TDMS_DIR, str(aty))
    monkeypatch.setenv(sm.ENV_ZERO_PATH, str(tmp_path / "sensor_zero.json"))     # never the user's real file
    fake = FakeDaq()
    sm.set_daq(fake)
    sm.forget_zeros()
    yield type("E", (), {"dty": dty, "aty": aty, "daq": fake})
    sm.set_daq(None)
    sm.forget_zeros()


def test_calibration_and_presets(env):
    h = sm.load_head("PXL_3_121_W")
    assert h.n_axes == 2 and h.date == "16.12.2022" and h.axes[0] == (10267.73, -1458.12)
    assert abs(h.to_um(np.array([7.078]), 0)[0] - (10267.73 - 1458.12 * 7.078)) < 1e-9
    assert sm.load_head("OBD_5_192_M").n_axes == 1
    presets = sm.sensor_presets()
    assert [(p["head"], p["connector"], p["axes"]) for p in presets] == [      # every head on both connectors
        ("PXL_3_121_W", "C1", 2), ("PXL_3_121_W", "C2", 2), ("OBD_5_192_M", "C1", 1), ("OBD_5_192_M", "C2", 1)]
    # (a head without calibration file is left out)
    assert sm.channels_for(h, "C1") == ["ai1", "ai9"]
    assert sm.channels_for(sm.load_head("OBD_5_192_M"), "C2") == ["ai4"]
    with pytest.raises(sm.MeasureError) as e:
        sm.load_head("..\\evil")
    assert e.value.code == "head_missing"


def test_plan_limits():
    assert sm.check_plan(762, 100, 2)[2] == pytest.approx(50800)
    for bad, code in ((0, "bad_speed"), ("x", "bad_speed"), (5000, "bad_speed")):
        with pytest.raises(sm.MeasureError) as e:
            sm.check_plan(bad, 100, 1)
        assert e.value.code == code
    with pytest.raises(sm.MeasureError) as e:
        sm.check_plan(762, 0, 1)
    assert e.value.code == "bad_length"
    with pytest.raises(sm.MeasureError) as e:
        sm.check_plan(2000, 100, 2)                    # 133 kHz x 2 > 250 kHz
    assert e.value.code == "rate_too_high" and e.value.vars["max_speed"] == 1875
    # like Sensoft: 100 m at 762 m/min with the box's real rate (50'890.6 Hz)
    assert 400_600 < sm.samples_for(100, 762, 20e6 / (20e6 // 50800)) < 400_800


def test_measure_writes_a_file_the_yarnscope_readers_take(env):
    when = dt.datetime(2026, 11, 20, 13, 11)
    res = sm.measure(series_id=466, trial_id=9001, vno=7, box="Dev2", head_name="PXL_3_121_W", connector="C1",
                     speed_m_min=762, length_m=10, kind="dty", user={"username": "soj"},
                     zero={"axes": [{"axis": "x", "mean_um": -53.3}]}, now=when)
    assert res["file"] == "466_7_201126_1311.h5" and res["rate"] == pytest.approx(50890.6, abs=0.1)
    path = env.dty / res["file"]
    assert path.is_file() and not list(env.dty.glob("*.part"))
    assert env.daq.calls[-1][1] == ["ai1", "ai9"]
    x, y = read_axis_channels(path)
    # TrippleT .h5 (2026-12-11): raw data at the box rate, profile exactly on 0.25 mm (the box rounds its rate)
    assert len(x) == len(y) == pytest.approx(res["points"] * (762 / 60 * 1000 / 50890.6) / 0.25, abs=2)
    assert x.mean() == pytest.approx(10267.73 - 1458.12 * 7.078, abs=1)      # ≈ -53 µm like the probe
    assert y.mean() == pytest.approx(10424.72 - 1480.20 * 6.690, abs=1)      # ≈ 522 µm
    assert read_step_mm_from_tdms(path) == pytest.approx(0.25)
    assert dty_service.find_tdms(466, 7) == path                              # tab / automatic analysis find it
    assert dty_service.parse_tdms_ids(path.stem) == (466, 7)
    from ui.yarnscope import measure_file as mf
    pr = mf.props(path)
    assert pr["format"] == mf.FORMAT and pr["label"] == "466_7" and pr["n_samples"] == res["points"]
    assert pr["rate_hz"] == pytest.approx(50890.6, abs=0.1) and pr["speed_m_min"] == 762 and pr["speed_mode"] == "fixed"
    assert pr["TrippleT.BoxSerial"] == "1A6A875" and pr["TrippleT.TrialID"] == 9001
    assert pr["TrippleT.EmptyX_um"] == -53.3


def test_one_axis_head_and_aty_folder(env):
    res = sm.measure(series_id=441, trial_id=1, vno=3, box="Dev2", head_name="OBD_5_192_M", connector="C2",
                     speed_m_min=512, length_m=5, kind="aty")
    x, y = read_axis_channels(env.aty / res["file"])
    assert y is None and len(x) == pytest.approx(res["points"], rel=0.01)
    assert aty_service.find_tdms(441, 3) == env.aty / res["file"]


def test_existing_file_is_never_overwritten(env):
    kw = dict(series_id=466, trial_id=1, vno=2, box="Dev2", head_name="PXL_3_121_W", connector="C1",
              speed_m_min=600, length_m=2)
    first = sm.measure(**kw, now=dt.datetime(2026, 11, 20, 9, 0))
    with pytest.raises(sm.MeasureError) as e:
        sm.measure(**kw)
    assert e.value.code == "exists" and e.value.vars["file"] == first["file"]
    second = sm.measure(**kw, replace=True, now=dt.datetime(2026, 11, 20, 10, 0))
    assert second["replaced"] == first["file"]
    assert (env.dty / sm.REPLACED_DIR / first["file"]).is_file()              # moved, not deleted
    assert sorted(p.name for p in env.dty.glob("*.h5")) == [second["file"]]


def test_errors(env):
    kw = dict(series_id=1, trial_id=1, vno=1, head_name="PXL_3_121_W", connector="C1", speed_m_min=600, length_m=2)
    with pytest.raises(sm.MeasureError) as e:
        sm.measure(box="Dev1", **kw)
    assert e.value.code == "box_missing"
    with pytest.raises(sm.MeasureError) as e:
        sm.measure(box="Dev2", **{**kw, "connector": "C9"})
    assert e.value.code == "bad_connector"
    with sm._measuring():                                 # one measurement at a time
        with pytest.raises(sm.MeasureError) as e:
            sm.zero_check("Dev2", "PXL_3_121_W", "C1")
        assert e.value.code == "busy"
    z = sm.zero_check("Dev2", "PXL_3_121_W", "C1", seconds=0.5)
    assert [a["axis"] for a in z["axes"]] == ["x", "y"] and abs(z["axes"][0]["mean_um"] + 53) < 2


# ------------------------------------------------------------------------------------------ desktop dialog
@pytest.fixture
def qapp():
    from PySide6.QtWidgets import QApplication
    return QApplication.instance() or QApplication([])


def _run_job(dlg, qapp):
    import time
    t0 = time.time()
    while dlg._job is not None and time.time() - t0 < 20:
        qapp.processEvents()
        time.sleep(0.01)
    qapp.processEvents()


def test_dialog_measures_and_moves_on(env, qapp, monkeypatch):
    from PySide6.QtCore import QSettings
    from ui.widgets import sensor_measure_dialog as smd
    QSettings("TrippleT", "SensorMeasure").clear()
    trials = [{"trial_id": 11, "vno": 1, "speed": 700.0, "dty": "466_1_x.tdms", "aty": None},
              {"trial_id": 12, "vno": 2, "speed": 762.0, "dty": None, "aty": None},
              {"trial_id": 13, "vno": 3, "speed": None, "dty": None, "aty": None}]

    def fake_trials(sid):
        names = {p.name for p in env.dty.glob("*.h5")}
        return [{**t, "dty": t["dty"] or next((n for n in names if n.startswith(f"466_{t['vno']}_")), None)}
                for t in trials]
    monkeypatch.setattr(smd.sm, "trials_for", fake_trials)
    assert not smd.SensorMeasureDialog(466, {"username": "test", "access_level": 1}).btn_measure.isEnabled()
    dlg = smd.SensorMeasureDialog(466, {"username": "test", "access_level": 2})
    assert dlg.cb_box.currentData() == "Dev2"
    assert dlg.cb_sensor.currentData()["head"] == "PXL_3_121_W"
    assert dlg.cb_trial.currentData()["vno"] == 2           # first trial without a file
    assert dlg.sp_speed.value() == 762.0                     # speed from the trial
    assert dlg.btn_measure.text() == "2. Measure V002"
    dlg.sp_length.setValue(5)
    dlg._on_zero()
    _run_job(dlg, qapp)
    assert dlg._zero and "X:" in dlg.lbl_zero.text()
    dlg._on_measure(False)
    _run_job(dlg, qapp)
    assert "Saved" in dlg.lbl_result.text() and dlg.measured == 1
    assert [p.name.split("_")[1] for p in env.dty.glob("*.h5")] == ["2"]
    assert dlg.cb_trial.currentData()["vno"] == 3             # moved on to the next trial
    assert dlg.btn_measure.text() == "2. Measure V003"
    dlg.close()


def test_dialog_free_mode_for_the_inspector(env, qapp):
    """TDMS Inspector: own name + speed, file to _manual, name counts up, on_measured gets the path."""
    from PySide6.QtCore import QSettings
    from ui.widgets import sensor_measure_dialog as smd
    QSettings("TrippleT", "SensorMeasure").clear()
    opened = []
    dlg = smd.SensorMeasureDialog(None, {"username": "test", "access_level": 2}, free=True, on_measured=opened.append)
    dlg.ed_name.setText("99999_34")
    dlg.sp_speed.setValue(764)
    dlg.sp_length.setValue(3)
    assert dlg.btn_measure.text() == "2. Measure 99999_34" and dlg.btn_measure.isEnabled()
    dlg._on_zero()
    _run_job(dlg, qapp)
    dlg._on_measure(False)
    _run_job(dlg, qapp)
    files = list((env.dty / sm.MANUAL_DIR).glob("99999_34_*.h5"))
    assert len(files) == 1 and opened == [str(files[0])]
    assert dlg.ed_name.text() == "99999_35" and dlg.btn_measure.text() == "2. Measure 99999_35"
    dlg.close()


def test_empty_value_is_remembered_until_checked_again(env, qapp):
    """Nutzerwunsch 2026-11-23: the dialog is closed between trials (typing into the table) - the empty value must
    survive that, per box + sensor + connector, until it is checked again or the box was disconnected (kept on disk, 2026-11-24)."""
    import datetime as dt
    from PySide6.QtCore import QSettings
    from ui.widgets import sensor_measure_dialog as smd
    QSettings("TrippleT", "SensorMeasure").clear()
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1") is None
    dlg = smd.SensorMeasureDialog(None, {"username": "test", "access_level": 2}, free=True)
    assert dlg._zero is None and dlg.btn_zero.text().startswith("1. Check empty value (")
    dlg._on_zero()
    _run_job(dlg, qapp)
    first = dlg._zero
    dlg.close()
    dlg2 = smd.SensorMeasureDialog(None, {"username": "test", "access_level": 2}, free=True)   # reopened
    assert dlg2._zero == first and "kept until" in dlg2.lbl_zero.text() and "again" in dlg2.btn_zero.text()
    # other sensor -> not checked; back -> remembered again
    i_obd = next(i for i in range(dlg2.cb_sensor.count()) if dlg2.cb_sensor.itemData(i)["head"] == "OBD_5_192_M")
    i_pxl = dlg2.cb_sensor.currentIndex()
    dlg2.cb_sensor.setCurrentIndex(i_obd)
    assert dlg2._zero is None
    dlg2.cb_sensor.setCurrentIndex(i_pxl)
    assert dlg2._zero == first
    dlg2.close()
    # two sensors: only when both were checked
    obd = {"head_name": "OBD_5_192_M", "connector": "C2"}
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1", obd) is None
    sm.zero_check("Dev2", "OBD_5_192_M", "C2")
    both = sm.remembered_zero("Dev2", "PXL_3_121_W", "C1", obd)
    assert {a["connector"] for a in both["axes"]} == {"C1", "C2"}
    # no age limit, on disk: another process (desktop / web server) sees it too
    import json
    assert json.loads(Path(os.environ[sm.ENV_ZERO_PATH]).read_text(encoding="utf-8"))["zeros"]
    sm.list_boxes()                                             # box still there: still valid
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1") is not None
    real = env.daq.boxes
    env.daq.boxes = lambda: []                                   # box unplugged -> seen by the next box list
    sm.list_boxes()
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1") is None and sm.remembered_zeros() == []
    env.daq.boxes = real
    sm.zero_check("Dev2", "PXL_3_121_W", "C1")                  # checked again: valid again
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1") is not None
    env.daq.boxes = lambda: [{"name": "Dev2", "product": "USB-6211", "serial": "OTHER", "simulated": True}]
    sm.list_boxes()                                             # another box under the same name
    assert sm.remembered_zero("Dev2", "PXL_3_121_W", "C1") is None
    env.daq.boxes = real


def test_speed_is_the_winder_speed():
    # Winder = Speed Shaft 2 x (1 - Winder % / 100) like the process schema; prod 466 V70: 800, 4.5 % -> 764
    assert sm.default_speed({"SpeedShaft2": 800, "Winder": 4.5}) == 764.0
    assert sm.default_speed({"SpeedShaft2": "600", "Winder": None}) == 600.0     # no winder % -> LW 2
    assert sm.default_speed({"SpeedShaft2": None, "Shaft2Speed": 460}) is None   # ATY: no proposal
    assert sm.default_speed({"SpeedShaft2": 0, "Winder": 3}) is None


def test_free_measurement_goes_to_manual_folder(env):
    when = dt.datetime(2026, 11, 23, 9, 5)
    kw = dict(box="Dev2", head_name="PXL_3_121_W", connector="C1", speed_m_min=764, length_m=4, now=when)
    res = sm.measure_free(name="466_5", **kw)
    path = env.dty / sm.MANUAL_DIR / "466_5_231126_0905.h5"
    assert res["path"] == str(path) and path.is_file() and res["next_name"] == "466_6"
    assert dty_service.find_tdms(466, 5) is None              # never seen by the tab / the automatic analysis
    assert not list(env.dty.glob("*.h5"))
    from ui.yarnscope import measure_file as mf
    pr = mf.props(path)
    assert pr["label"] == "466_5" and pr["speed_m_min"] == 764 and pr["TrippleT.Manual"] == 1
    again = sm.measure_free(name="466_5", **kw)                # same name + minute -> seconds added, not overwritten
    assert again["file"] != res["file"] and len(list((env.dty / sm.MANUAL_DIR).glob("*.h5"))) == 2
    for bad in ("", "a/b", r"..\x"):
        with pytest.raises(sm.MeasureError) as e:
            sm.measure_free(name=bad, **kw)
        assert e.value.code == "bad_name"
    assert sm.next_name("99999_009") == "99999_010" and sm.next_name("Fabel") == "Fabel_2"


class YarnDaq(FakeDaq):
    """Two sensors on the same yarn: ai1/ai9 = sensor 1, ai4 = sensor 2 sees it LAG samples later."""
    LAG = 400

    def read(self, box, channels, rate, n, progress=None, cancel=None):
        from test_sensor_pair import _yarn
        s = _yarn(n + self.LAG, seed=3)
        rng = np.random.default_rng(4)
        um = {"ai1": s[self.LAG:self.LAG + n], "ai9": s[self.LAG:self.LAG + n] + 150, "ai4": s[:n]}
        cal = {"ai1": (10267.73, -1458.12), "ai9": (10424.72, -1480.20), "ai4": (2493.35, -353.89)}
        volts = np.array([(um[c] + rng.normal(0, 8, n) - cal[c][0]) / cal[c][1] for c in channels])
        self.calls.append((box, list(channels), rate, n))
        return self.actual_rate(box, channels, rate), volts


def test_two_sensors_at_once(env):
    daq = YarnDaq()
    sm.set_daq(daq)
    rate = 20e6 / (20e6 // (764 / 60 / 0.00025))
    distance = 764 / 60 * (YarnDaq.LAG / rate) * 1000           # mm that belong to the delay at 764 m/min
    res = sm.measure(series_id=466, trial_id=1, vno=8, box="Dev2", head_name="PXL_3_121_W", connector="C1",
                     second={"head_name": "OBD_5_192_M", "connector": "C2"}, distance_mm=distance,
                     speed_m_min=764, length_m=30, now=dt.datetime(2026, 11, 23, 10, 0))
    assert daq.calls[-1][1] == ["ai1", "ai9", "ai4"]                 # one task for all channels
    assert res["file"] == "466_8_231126_1000.h5" and (env.dty / res["file"]).is_file()
    second = env.dty / "_C2" / res["second"]["file"]
    assert second.is_file() and dty_service.find_tdms(466, 8) == env.dty / res["file"]   # the trial's file stays the main one
    x2, y2 = read_axis_channels(second)
    assert y2 is None                                              # 1-axis head
    p = res["pair"]
    assert p["reliable"] and abs(p["lag_samples"] - YarnDaq.LAG) < 0.5
    assert p["speed"] == pytest.approx(764, rel=0.003) and p["knots"]["pct_a"] > 90
    from ui.yarnscope import measure_file as mf
    props = mf.props(second)
    assert props["TrippleT.PairFile"] == res["file"] and props["TrippleT.PairRole"] == "second"
    assert props["TrippleT.PairSpeed"] == p["speed"]
    # free measurement: both into _manual with the connector in the name
    free = sm.measure_free(name="99999_40", box="Dev2", head_name="PXL_3_121_W", connector="C1",
                           second={"head_name": "OBD_5_192_M", "connector": "C2"}, speed_m_min=764, length_m=10,
                           now=dt.datetime(2026, 11, 23, 10, 5))
    assert free["file"] == "99999_40_C1_231126_1005.h5" and free["second"]["file"] == "99999_40_C2_231126_1005.h5"
    assert free["next_name"] == "99999_41" and "speed" not in free["pair"]          # no distance -> no speed
    assert free["pair"]["distance_from_speed_mm"] == pytest.approx(distance, abs=0.5)
    with pytest.raises(sm.MeasureError) as e:
        sm.measure_free(name="x", box="Dev2", head_name="PXL_3_121_W", connector="C1",
                        second={"head_name": "OBD_5_192_M", "connector": "C1"}, speed_m_min=764, length_m=2)
    assert e.value.code == "same_connector"
    with pytest.raises(sm.MeasureError) as e:                      # 3 channels: at most 1'250 m/min
        sm.measure_free(name="x", box="Dev2", head_name="PXL_3_121_W", connector="C1",
                        second={"head_name": "OBD_5_192_M", "connector": "C2"}, speed_m_min=1400, length_m=2)
    assert e.value.code == "rate_too_high"


def test_dialog_two_sensors(env, qapp):
    """Desktop: choose the 2nd sensor + distance, both empty values, measured speed in the result."""
    from PySide6.QtCore import QSettings
    from ui.widgets import sensor_measure_dialog as smd
    QSettings("TrippleT", "SensorMeasure").clear()
    sm.set_daq(YarnDaq())
    rate = 20e6 / (20e6 // (764 / 60 / 0.00025))
    dlg = smd.SensorMeasureDialog(None, {"username": "test", "access_level": 2}, free=True)
    assert [dlg.cb_second.itemText(i) for i in range(dlg.cb_second.count())][0] == "– none –"
    assert not dlg.sp_distance.isEnabled()
    dlg.cb_second.setCurrentIndex(1)                                # OBD 5-192 on C2
    assert dlg.sp_distance.isEnabled()
    dlg.sp_distance.setValue(round(764 / 60 * (YarnDaq.LAG / rate) * 1000, 1))
    dlg.ed_name.setText("99999_60")
    dlg.sp_speed.setValue(764)
    dlg.sp_length.setValue(20)
    dlg._on_zero()
    _run_job(dlg, qapp)
    assert "C1 X:" in dlg.lbl_zero.text() and "C2 X:" in dlg.lbl_zero.text()
    dlg._on_measure(False)
    _run_job(dlg, qapp)
    txt = dlg.lbl_result.text()
    assert "Measured speed 76" in txt and "Same knots" in txt and "99999_60_C2_" in txt
    assert QSettings("TrippleT", "SensorMeasure").value("second") == "OBD_5_192_M@C2"
    dlg.close()
