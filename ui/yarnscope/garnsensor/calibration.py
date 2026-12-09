"""Calibration of a Garnsensor P1 (per device = serial number) - PREPARED, values are placeholders.

Two things are calibrated (Auftrag section 5 / context 6.4):
  * channel spacing (nominal 10 mm, the printed head is never exactly 10.00 mm) - later with 10 m of marked yarn:
    new spacing = spacing x true length / measured length (spacing_from_marked_yarn)
  * diameter: transmission tau -> diameter. Ideal: d = (1 - tau) x field (2 mm). With objects of known diameter
    (wire / drill shanks) a curve per channel: 1 point -> factor (line through 0), 2 points -> line, >= 3 -> parabola,
    always in x = 1 - tau (fit_curve).

Until the user has a wire of defined diameter (Nutzer 2026-12-03: "benütz mal Platzhalter"), WIRE_PLACEHOLDER_MM is
used in the preparation dialog and every result is marked "placeholder" - the ideal formula stays in use for
measurements as long as no curve is saved for the device. The calibration of the device goes into every HDF5 file
(attribute diameter_calib) so a measurement can always be re-evaluated.
"""
from __future__ import annotations

import json
from dataclasses import asdict, dataclass, field
from typing import Any, Dict, List, Optional, Sequence, Tuple

import numpy as np

DEFAULT_SPACING_MM = 10.0
DEFAULT_FIELD_MM = 2.0
# PLACEHOLDER (2026-12-03): diameter of the calibration wire - replace with the measured value of the real wire
WIRE_PLACEHOLDER_MM = 0.500
WIRE_IS_PLACEHOLDER = True


@dataclass
class Calibration:
    spacing_mm: float = DEFAULT_SPACING_MM
    field_mm: float = DEFAULT_FIELD_MM
    curve_a: Optional[List[float]] = None          # polynomial coefficients (numpy.polyval order) in x = 1 - tau
    curve_b: Optional[List[float]] = None
    source: str = "ideal"                          # ideal | wire | ...
    placeholder: bool = False                      # made with the placeholder wire diameter
    points: List[Dict[str, float]] = field(default_factory=list)
    head: str = "inline"                           # sensor head this calibration belongs to (heads.py)

    def diameter_mm(self, tau: np.ndarray, channel: str) -> np.ndarray:
        x = 1.0 - np.asarray(tau, dtype=float)
        curve = self.curve_a if channel == "a" else self.curve_b
        if curve:
            return np.polyval(np.asarray(curve, dtype=float), x)
        return x * self.field_mm

    def to_json(self) -> str:
        return json.dumps(asdict(self))

    @classmethod
    def from_json(cls, text: Optional[str], spacing_mm: Optional[float] = None,
                  field_mm: Optional[float] = None) -> "Calibration":
        c = cls()
        if text:
            try:
                d = json.loads(text)
                c = cls(**{k: v for k, v in d.items() if k in cls.__dataclass_fields__})
            except (ValueError, TypeError):
                c = cls()
        if spacing_mm:
            c.spacing_mm = float(spacing_mm)
        if field_mm:
            c.field_mm = float(field_mm)
        return c


def fit_curve(points: Sequence[Tuple[float, float]]) -> List[float]:
    """points = [(tau, diameter_mm)] of one channel -> coefficients in x = 1 - tau (see module text)."""
    pts = [(1.0 - float(t), float(d)) for t, d in points if t is not None and d is not None]
    if not pts:
        raise ValueError("no points")
    x = np.array([p[0] for p in pts])
    y = np.array([p[1] for p in pts])
    if len(pts) == 1:
        if x[0] <= 0:
            raise ValueError("the object does not shade the field")
        return [float(y[0] / x[0]), 0.0]
    deg = 1 if len(pts) == 2 else 2
    return [float(c) for c in np.polyfit(x, y, deg)]


def static_transmission(a: np.ndarray, b: np.ndarray, tara: Dict[str, float]) -> Dict[str, float]:
    """Mean transmission per channel of a static object in the slit (wire, drill shank) + its scatter."""
    out = {}
    for ch, x in (("a", a), ("b", b)):
        d, l = tara[f"dark_{ch}"], tara[f"leer_{ch}"]
        if l - d <= 100:
            raise ValueError("empty value hardly above dark (head missing?)")
        tau = (np.asarray(x, dtype=float) - d) / (l - d)
        out[f"tau_{ch}"] = float(np.mean(tau))
        out[f"tau_{ch}_sd"] = float(np.std(tau))
    return out


def wire_result(tau: Dict[str, float], wire_mm: float, base: Calibration) -> Dict[str, Any]:
    """One wire measurement -> new calibration (factor per channel) + what the ideal formula would have said."""
    cal = Calibration(spacing_mm=base.spacing_mm, field_mm=base.field_mm, source="wire", head=base.head,
                      placeholder=bool(WIRE_IS_PLACEHOLDER and abs(wire_mm - WIRE_PLACEHOLDER_MM) < 1e-9),
                      points=[{"wire_mm": wire_mm, "tau_a": tau["tau_a"], "tau_b": tau["tau_b"]}])
    cal.curve_a = fit_curve([(tau["tau_a"], wire_mm)])
    cal.curve_b = fit_curve([(tau["tau_b"], wire_mm)])
    ideal = {ch: (1.0 - tau[f"tau_{ch}"]) * base.field_mm for ch in ("a", "b")}
    return {"calibration": asdict(cal), "ideal_mm": ideal, "factor_a": cal.curve_a[0], "factor_b": cal.curve_b[0],
            "placeholder": cal.placeholder}


# ------------------------------------------------------------------------------------------ one calibration per head
# The device row keeps ONE JSON text (tblGarnsensorDevice.DiameterCalibJSON). Since 2026-12-09 a device can carry
# several heads (heads.py); the text is then {"heads": {"inline": {...}, "cross90": {...}}}. The old flat text is the
# calibration of the first head ("inline"), so nothing has to be migrated.
def for_head(text: Optional[str], head_key: str, spacing_mm: Optional[float] = None,
             field_mm: Optional[float] = None, default_spacing_mm: Optional[float] = None) -> Calibration:
    """The calibration of one head out of the device text. spacing_mm / field_mm (device columns) count only for the
    first head; another head without a stored calibration gets its default spacing."""
    d: Dict[str, Any] = {}
    if text:
        try:
            d = json.loads(text) or {}
        except (ValueError, TypeError):
            d = {}
    if isinstance(d, dict) and isinstance(d.get("heads"), dict):
        part = d["heads"].get(head_key)
        if part is None:
            c = Calibration(spacing_mm=float(default_spacing_mm or DEFAULT_SPACING_MM), head=head_key)
            if head_key == "inline" and spacing_mm:
                c.spacing_mm = float(spacing_mm)
            return c
        c = Calibration.from_json(json.dumps(part))
    elif head_key == "inline":
        c = Calibration.from_json(text if d else None, spacing_mm=spacing_mm, field_mm=field_mm)
    else:
        return Calibration(spacing_mm=float(default_spacing_mm or DEFAULT_SPACING_MM), head=head_key)
    c.head = head_key
    return c


def merge_head(text: Optional[str], cal: Calibration) -> str:
    """Device text with the calibration of cal.head replaced (other heads kept; an old flat text becomes "inline")."""
    d: Dict[str, Any] = {}
    if text:
        try:
            d = json.loads(text) or {}
        except (ValueError, TypeError):
            d = {}
    if not (isinstance(d, dict) and isinstance(d.get("heads"), dict)):
        d = {"heads": ({"inline": d} if isinstance(d, dict) and d else {})}
    d["heads"][cal.head or "inline"] = asdict(cal)
    return json.dumps(d)


def spacing_from_marked_yarn(spacing_mm: float, true_m: float, measured_m: float) -> float:
    """10 m of yarn with marks: measured length too short -> the real spacing is larger (v = spacing / delay)."""
    if not measured_m or measured_m <= 0:
        raise ValueError("measured length missing")
    return float(spacing_mm) * float(true_m) / float(measured_m)
