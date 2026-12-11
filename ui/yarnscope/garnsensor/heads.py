"""Sensor heads of the Garnsensor P1 (Nutzerwunsch 2026-12-09) - which head is mounted decides how the two channels are
combined and how the speed is found. The electronics (2 channels, 200 kHz) stay the same.

    inline   the first head: both channels look at the yarn from the SAME side, 10 mm apart along the yarn.
             Diameter = both channels weighted by their noise (they see the same view), speed = delay A -> B over the
             whole yarn band (live_speed defaults: blocks of 0.1 s, wavelengths 12-0.6 mm).
    cross90  two views 90 degrees apart (like the x and y axes of the Sensoptic head), the stations one behind the other
             (default 20 mm, both light paths at +-45 degrees so the yarn is laid in from above). Machine test
             09.12.2026: one view alone counts ~117-120 knots/m with a CV of ~50 % - the Sensoptic axes x and y each
             as well - and only the mean (x + y) / 2 gives the 141 knots/m (CV 19 %) TrippleT reports for Sensoptic.
             So diameter = plain mean (A + B) / 2 like dty_tdms_reader.read_dty_signal.
             Speed: two different views agree only in the knot band (Sensoptic x vs y: raw corr 0.07, band 1.2-3 kHz at
             744 m/min = wavelengths ~10-4 mm: 0.57) -> band 10-4 mm, longer blocks (0.5 s), lower quality limit, and
             after the start the search stays within 15 % of the last speed (knots come every ~7 mm - without the
             tracking the delay could jump by one knot distance). NOT validated with the real head yet.

The head of a run is written into the HDF5 file (attribute "head"); evaluation.py takes it from there, so old files
(no attribute) are evaluated as "inline" exactly as before.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any, Dict, List, Optional, Tuple

DEFAULT_HEAD = "inline"


@dataclass(frozen=True)
class Head:
    key: str
    combine: str                     # "noise" = weighted by noise, "mean" = (A + B) / 2
    spacing_mm: float                # default distance of the two channels along the yarn
    speed_block_s: float
    speed_band_mm: Tuple[float, float]
    speed_min_quality: float
    speed_track_tol: Optional[float]  # after the start: search only within +- this share of the last delay
    same_view: bool                  # both channels see the yarn from the same side


HEADS: Dict[str, Head] = {
    "inline": Head("inline", "noise", 10.0, 0.1, (12.0, 0.6), 0.35, None, True),
    "cross90": Head("cross90", "mean", 20.0, 0.5, (10.0, 4.0), 0.30, 0.15, False),
}


# Heads that stay in the code (files, evaluation, tests) but are not offered anywhere (Nutzerentscheid 2026-12-11: the
# cross90 head will probably not be built). Unhide = remove the key here.
HIDDEN = frozenset({"cross90"})


def get(key: Optional[str]) -> Head:
    """The head of a key; unknown or empty -> the first head (old files and devices)."""
    return HEADS.get(str(key or DEFAULT_HEAD), HEADS[DEFAULT_HEAD])


def is_known(key: Any) -> bool:
    return isinstance(key, str) and key in HEADS


def is_offered(key: Any) -> bool:
    """A head the user can choose (known and not hidden)."""
    return is_known(key) and key not in HIDDEN


def listing() -> List[Dict[str, Any]]:
    """For the page: the heads offered (not HIDDEN) - key + default spacing + how the channels are combined."""
    return [{"key": h.key, "spacing_mm": h.spacing_mm, "combine": h.combine, "same_view": h.same_view}
            for h in HEADS.values() if h.key not in HIDDEN]


def as_attrs(head: Head) -> Dict[str, Any]:
    """Attributes of the HDF5 file."""
    d = asdict(head)
    return {"head": head.key, "head_combine": head.combine,
            "head_speed": f"block {d['speed_block_s']} s, band {d['speed_band_mm'][0]}-{d['speed_band_mm'][1]} mm, "
                          f"q >= {d['speed_min_quality']}, track {d['speed_track_tol']}"}
