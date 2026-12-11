"""ui/yarnscope/measure_file.py - TrippleT measurement files (.h5) from 2026-12-11 and backward compatibility.

Raw data at a fixed rate + speed curve -> the 0.25 mm profile; the profile can be computed again (corrected speed);
every reader takes the new files, old TDMS files (Sensoft, TrippleT before) and Garnsensor P1 files as before."""
import datetime as dt

import numpy as np
import pytest

from test_sensor_measure import env  # noqa: F401  (fixture: tmp folders, calibration, Sensoft config, fake box)
from ui.yarnscope import aty_service, dty_service
from ui.yarnscope import measure_file as mf
from ui.yarnscope import sensor_live as sl
from ui.yarnscope import sensor_measure as sm
from ui.yarnscope.dty_analysis import analyze_series
from ui.yarnscope.dty_tdms_reader import (read_axis_channels, read_dty_signal, read_first_numeric_channel,
                                          read_step_mm_from_tdms)


def _yarn_mm(pos_mm: np.ndarray) -> np.ndarray:
    """A knot every 7 mm (3 mm long, thinner) on 500 µm - knots/m = 142.9 exactly."""
    return np.where((pos_mm % 7.0) < 3.0, 300.0, 500.0)


def _raw(rate: float, seconds: float, curve: mf.SpeedCurve) -> np.ndarray:
    n = int(rate * seconds)
    pos, _end = mf.positions_mm(0, n, rate, curve, 0.0)
    return _yarn_mm(pos)


def test_profile_from_raw_and_varying_speed(tmp_path):
    rate = 100_000.0
    curve = mf.SpeedCurve(np.arange(0, 6.01, 0.1), 700 + 60 * np.sin(np.arange(0, 6.01, 0.1)), "p1")
    raw = _raw(rate, 6.0, curve)
    path = mf.write(tmp_path / "x_1_111226_1000.h5", "x_1", [raw, raw + 20], rate, curve, {"Head": "PXL_3_121_W"})
    assert mf.is_measure_file(path) and not (tmp_path / "x_1_111226_1000.h5.part").exists()
    x, y, step = mf.read_axes(path)
    assert step == 0.25 and y.mean() == pytest.approx(x.mean() + 20, abs=0.5)
    assert len(x) * 0.25 / 1000 == pytest.approx(mf.props(path)["length_m"], abs=0.001)
    assert analyze_series(x, 0.25, 3)["knots_per_m"] == pytest.approx(1000 / 7, rel=0.01)    # follows the speed
    pr = mf.props(path)
    assert pr["n_samples"] == len(raw) and pr["speed_mode"] == "p1" and pr["TrippleT.Head"] == "PXL_3_121_W"
    # the shared readers (YarnScope DTY / ATY) take it
    assert read_step_mm_from_tdms(path) == 0.25
    assert np.allclose(read_first_numeric_channel(path), x) and np.allclose(read_dty_signal(path), (x + y) / 2)


def test_reprofile_with_corrected_speed(tmp_path):
    rate = 50_000.0
    true = mf.SpeedCurve.constant(750)
    raw = _raw(rate, 4.0, true)
    path = mf.write(tmp_path / "a.h5", "a", [raw], rate, mf.SpeedCurve.constant(735), {})    # typed 2 % too low
    x0, _y, _s = mf.read_axes(path)
    wrong = analyze_series(x0, 0.25, 3)["knots_per_m"]
    assert wrong == pytest.approx(1000 / 7 * 750 / 735, rel=0.01)
    for _ in range(2):                                   # twice: always from the measured curve, nothing adds up
        r = mf.reprofile(path, factor=750 / 735)
    assert r["speed_m_min"] == pytest.approx(750, abs=0.01)
    x1, _y, _s = mf.read_axes(path)
    assert analyze_series(x1, 0.25, 3)["knots_per_m"] == pytest.approx(1000 / 7, rel=0.01)
    r = mf.reprofile(path, speed_m_min=750)              # or a new constant speed
    assert r["factor"] == 1.0 and len(mf.read_axes(path)[0]) == len(x1)
    with pytest.raises(ValueError):
        mf.reprofile(path, factor=3)


def test_folders_find_h5_and_old_tdms(env):  # noqa: F811
    """A trial's file can be .tdms (before) or .h5 (now) - DTY and ATY find both; an old TDMS is replaced (moved)."""
    when = dt.datetime(2026, 12, 11, 9, 0)
    sm.write_tdms(env.aty / "441_2_010126_0800.tdms", "441_2", [np.full(4000, 300.0)], 700, 1, 46666)
    assert aty_service.find_tdms(441, 2).suffix == ".tdms"
    res = sm.measure(series_id=441, trial_id=1, vno=2, box="Dev2", head_name="OBD_5_192_M", connector="C2",
                     speed_m_min=700, length_m=3, kind="aty", replace=True, now=when)
    assert res["file"].endswith(".h5") and res["replaced"] == "441_2_010126_0800.tdms"
    assert aty_service.find_tdms(441, 2).name == res["file"] and aty_service.series_has_tdms(441)
    arr, mm_pp, _ell = aty_service.read_signal(aty_service.find_tdms(441, 2))
    assert mm_pp == 0.25 and len(arr) > 10_000
    x_old, _ = read_axis_channels(env.aty / sm.REPLACED_DIR / "441_2_010126_0800.tdms")    # old TDMS still readable
    assert len(x_old) == 4000


def test_p1_files_stay_p1(tmp_path):
    """A Garnsensor P1 .h5 is not taken for a TrippleT measurement file."""
    import h5py
    p = tmp_path / "p1.h5"
    with h5py.File(p, "w") as f:
        f.create_group("raw").create_dataset("kanal_a", data=np.zeros(10, "<u2"))
    assert mf.is_h5(p) and not mf.is_measure_file(p)


def test_old_tdms_live_run_still_loads(env):  # noqa: F811
    """A live run saved as TDMS before 2026-12-11 (no side file) is listed and analysed again as before."""
    folder = env.dty / sm.MANUAL_DIR
    folder.mkdir()
    sig = _yarn_mm(np.arange(0, 40_000, 0.25))                        # 40 m on the 0.25 mm grid
    sm.write_tdms(folder / "99999_old_251126_1000.tdms", "99999_old", [sig], 764, 40, 50933,
                  {"Live": 1, "LiveWindowM": 10, "Head": "OBD_5_192_M", "Connector": "C2", "ActualRateHz": 50933})
    runs = sl.saved_runs("dty")
    assert [r["file"] for r in runs] == ["99999_old_251126_1000.tdms"] and runs[0]["exact"] is False
    v = sl.load_saved("99999_old_251126_1000.tdms", "dty")
    assert v["state"] == "loaded" and len(v["rows"]) == 4
    assert v["rows"][0]["sensors"][0]["fpm"] == pytest.approx(1000 / 7, rel=0.01)
