"""Garnsensor P1 in the database (Auftrag 2026-12-03) - Qt-free, used by the web app (app/garnsensor_api.py).

Two tables, created only by tools/garnsensor_migration.py (existing tables are not changed):
  tblGarnsensorDevice       one row per device (serial number): channel spacing, field, diameter curve (JSON),
                            when / by whom calibrated - PREPARED, the values are defaults/placeholders until calibrated
  tblGarnsensorMeasurement  one row per run: trial + series, device, file name, start, duration, length, mean speed,
                            stop reason, quality (lost samples, CRC errors, valid speed share, flags), tara values,
                            evaluation (time + JSON with knots/m, CV, profile summary and - for comparison only - the
                            stability predictions of the Sensoptic models)
The results themselves (knots/m, CV, features) go into tbllabordtyomat like every YarnScope analysis
(dty_service.save_analysis); for P1 without the stability columns (dty_service.p1_compare_only).
TrialSeriesID column -> the recycle bin takes the rows along with their series.
Without the tables (migration not run) measuring still works: file + tbllabordtyomat, only no P1 row.
"""
from __future__ import annotations

import datetime as _dt
import json
from typing import Any, Dict, List, Optional

from ui.yarnscope.garnsensor.calibration import Calibration

DEVICE_TABLE = "tblGarnsensorDevice"
MEAS_TABLE = "tblGarnsensorMeasurement"

CREATE_DEVICE_SQL = """
CREATE TABLE IF NOT EXISTS tblGarnsensorDevice (
    Serial VARCHAR(32) NOT NULL PRIMARY KEY,
    Name VARCHAR(60) NULL,
    ChannelSpacingMm DOUBLE NOT NULL DEFAULT 10.0,
    FieldMm DOUBLE NOT NULL DEFAULT 2.0,
    DiameterCalibJSON TEXT NULL,
    CalibratedAt DATETIME NULL,
    CalibratedBy INT NULL,
    Notes VARCHAR(500) NULL,
    UpdatedAt DATETIME NULL
)
"""

CREATE_MEAS_SQL = """
CREATE TABLE IF NOT EXISTS tblGarnsensorMeasurement (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    TrialID INT NOT NULL,
    TrialSeriesID INT NOT NULL,
    DeviceSerial VARCHAR(32) NULL,
    FwVersion VARCHAR(20) NULL,
    FileName VARCHAR(255) NULL,
    StartedAt DATETIME NULL,
    DurationS DOUBLE NULL,
    LengthM DOUBLE NULL,
    MeanSpeedMMin DOUBLE NULL,
    StopReason VARCHAR(16) NULL,
    LostSamples BIGINT NULL,
    CrcErrors INT NULL,
    ValidSpeedRatio DOUBLE NULL,
    QualityFlags VARCHAR(500) NULL,
    TaraDarkA DOUBLE NULL,
    TaraDarkB DOUBLE NULL,
    TaraLeerA DOUBLE NULL,
    TaraLeerB DOUBLE NULL,
    EvaluatedAt DATETIME NULL,
    ResultJSON MEDIUMTEXT NULL,
    UserID INT NULL,
    CreatedAt DATETIME NULL,
    INDEX ix_garnsensormeas_trial (TrialID),
    INDEX ix_garnsensormeas_series (TrialSeriesID)
)
"""


def tables_ready() -> bool:
    try:
        from db.connection import table_exists
        return bool(table_exists(DEVICE_TABLE)) and bool(table_exists(MEAS_TABLE))
    except Exception:  # noqa: BLE001
        return False


def _now() -> str:
    return _dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S")


# ------------------------------------------------------------------------------------------ devices / calibration
def device_calibration(serial: Optional[str], head: str = "inline") -> Calibration:
    """Calibration of a device for one sensor head (heads.py); defaults (ideal formula, the head's spacing) when unknown
    or the table is missing."""
    from ui.yarnscope.garnsensor import calibration as cal_mod
    from ui.yarnscope.garnsensor import heads
    h = heads.get(head)
    if not serial or not tables_ready():
        return Calibration(spacing_mm=h.spacing_mm, head=h.key)
    from db.connection import fetch_all
    rows = fetch_all("SELECT ChannelSpacingMm, FieldMm, DiameterCalibJSON FROM tblGarnsensorDevice WHERE Serial = ?",
                     [str(serial)])
    if not rows:
        return Calibration(spacing_mm=h.spacing_mm, head=h.key)
    r = rows[0]
    return cal_mod.for_head(r.get("DiameterCalibJSON"), h.key, spacing_mm=r.get("ChannelSpacingMm"),
                            field_mm=r.get("FieldMm"), default_spacing_mm=h.spacing_mm)


def device_row(serial: str) -> Optional[Dict[str, Any]]:
    if not tables_ready():
        return None
    from db.connection import fetch_all
    rows = fetch_all("SELECT * FROM tblGarnsensorDevice WHERE Serial = ?", [str(serial)])
    return rows[0] if rows else None


def ensure_device(serial: str, name: Optional[str] = None) -> None:
    """Row with defaults the first time a device is connected."""
    if not serial or not tables_ready():
        return
    from db.connection import execute
    if device_row(serial) is None:
        execute("INSERT INTO tblGarnsensorDevice (Serial, Name, ChannelSpacingMm, FieldMm, UpdatedAt) "
                "VALUES (?, ?, 10.0, 2.0, ?)", [str(serial), name or f"Garnsensor P1 {serial}", _now()])


def save_calibration(serial: str, cal: Calibration, user_id: Optional[int]) -> bool:
    """Saves the calibration of cal.head; the other heads of the device stay. The columns ChannelSpacingMm / FieldMm
    keep the values of the first head ("inline")."""
    if not tables_ready():
        return False
    from db.connection import execute
    from ui.yarnscope.garnsensor import calibration as cal_mod
    ensure_device(serial)
    row = device_row(serial) or {}
    text = cal_mod.merge_head(row.get("DiameterCalibJSON"), cal)
    if (cal.head or "inline") == "inline":
        execute("UPDATE tblGarnsensorDevice SET ChannelSpacingMm = ?, FieldMm = ?, DiameterCalibJSON = ?, CalibratedAt = ?, "
                "CalibratedBy = ?, UpdatedAt = ? WHERE Serial = ?",
                [cal.spacing_mm, cal.field_mm, text, _now(), user_id, _now(), str(serial)])
    else:
        execute("UPDATE tblGarnsensorDevice SET DiameterCalibJSON = ?, CalibratedAt = ?, CalibratedBy = ?, UpdatedAt = ? "
                "WHERE Serial = ?", [text, _now(), user_id, _now(), str(serial)])
    return True


# ------------------------------------------------------------------------------------------ measurements
def save_measurement(*, trial_id: int, series_id: int, result: Dict[str, Any], attrs: Dict[str, Any],
                     evaluation: Optional[Dict[str, Any]], user_id: Optional[int]) -> Optional[int]:
    """One row per run. Returns the ID or None (no tables)."""
    if not tables_ready():
        return None
    from db.connection import execute_insert
    checks = result.get("checks") or {}
    payload = {"evaluation": evaluation, "checks": checks, "simulated": bool(attrs.get("simulated"))}
    return execute_insert(
        "INSERT INTO tblGarnsensorMeasurement (TrialID, TrialSeriesID, DeviceSerial, FwVersion, FileName, StartedAt, "
        "DurationS, LengthM, MeanSpeedMMin, StopReason, LostSamples, CrcErrors, ValidSpeedRatio, QualityFlags, "
        "TaraDarkA, TaraDarkB, TaraLeerA, TaraLeerB, EvaluatedAt, ResultJSON, UserID, CreatedAt) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [int(trial_id), int(series_id), attrs.get("serial"), attrs.get("fw_version"), result.get("file"),
         (attrs.get("started_at") or "").replace("T", " ") or None, result.get("duration_s"),
         (evaluation or {}).get("length_m") or result.get("length_m_live"), result.get("mean_speed_m_min"),
         result.get("stop_reason"), checks.get("lost"), checks.get("crc_errors"), result.get("valid_speed_ratio"),
         ",".join((checks.get("flags") or []) + ((evaluation or {}).get("flags") or []))[:500] or None,
         attrs.get("tara_dark_a"), attrs.get("tara_dark_b"), attrs.get("tara_leer_a"), attrs.get("tara_leer_b"),
         _now() if evaluation else None, json.dumps(payload, default=str), user_id, _now()])


def measurements_for(series_id: int) -> List[Dict[str, Any]]:
    if not tables_ready():
        return []
    from db.connection import fetch_all
    return fetch_all("SELECT ID, TrialID, DeviceSerial, FileName, StartedAt, LengthM, MeanSpeedMMin, StopReason, "
                     "QualityFlags FROM tblGarnsensorMeasurement WHERE TrialSeriesID = ? ORDER BY ID DESC",
                     [int(series_id)])
