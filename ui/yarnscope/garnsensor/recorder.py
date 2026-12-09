"""HDF5Recorder - writes the raw data of a Garnsensor P1 run continuously to disk (h5py).

    /raw/kanal_a, /raw/kanal_b   uint16, growing (maxshape None), chunks 65536, gzip 4 + shuffle
    /speed/t_ms, v_m_s, quality, flags   written at the end (live speed, one value per block)
    /length/...                  written later by evaluation.py
    attributes on "/"            device, sampling, trial, tara, calibration, run result (see Auftrag 4.3)

While measuring the file is in SWMR mode (single writer / multiple readers): every flush (about once a second) leaves
a consistent file, so after a crash or a pulled cable everything up to the last flush can be read. At the end the file
is closed and opened again normally to add /speed and the result attributes (SWMR allows no new objects).
"""
from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

import numpy as np

FORMAT_VERSION = 1
CHUNK = 65536
FLUSH_S = 1.0


def _clean(v: Any) -> Any:
    """Attribute values h5py can store (None -> skipped by the caller, dict/list -> JSON)."""
    if isinstance(v, (dict, list, tuple)):
        return json.dumps(v)
    if isinstance(v, bool):
        return int(v)
    return v


def set_attrs(obj, attrs: Dict[str, Any]) -> None:
    for k, v in attrs.items():
        if v is None:
            continue
        obj.attrs[k] = _clean(v)


class HDF5Recorder:
    def __init__(self, path, attrs: Optional[Dict[str, Any]] = None, compression: str = "gzip"):
        import h5py
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self._h5 = h5py
        self.f = h5py.File(str(self.path), "w", libver="latest")
        set_attrs(self.f, {"format_version": FORMAT_VERSION, **(attrs or {})})
        g = self.f.create_group("raw")
        opts: Dict[str, Any] = {"compression": compression, "shuffle": True}
        if compression == "gzip":
            opts["compression_opts"] = 4
        self.a = g.create_dataset("kanal_a", shape=(0,), maxshape=(None,), chunks=(CHUNK,), dtype="<u2", **opts)
        self.b = g.create_dataset("kanal_b", shape=(0,), maxshape=(None,), chunks=(CHUNK,), dtype="<u2", **opts)
        self.f.swmr_mode = True
        self.n = 0
        self._pa: List[np.ndarray] = []
        self._pb: List[np.ndarray] = []
        self._pending = 0
        self._last_flush = time.monotonic()
        self.closed = False

    def append(self, a: np.ndarray, b: np.ndarray) -> None:
        """Queue one block; written in chunks and flushed about once a second."""
        if self.closed:
            return
        self._pa.append(np.asarray(a, dtype="<u2"))
        self._pb.append(np.asarray(b, dtype="<u2"))
        self._pending += len(a)
        if self._pending >= CHUNK or time.monotonic() - self._last_flush >= FLUSH_S:
            self._write()

    def _write(self) -> None:
        if self._pending:
            a, b = np.concatenate(self._pa), np.concatenate(self._pb)
            n0 = self.n
            self.a.resize((n0 + len(a),))
            self.b.resize((n0 + len(b),))
            self.a[n0:] = a
            self.b[n0:] = b
            self.n += len(a)
            self._pa, self._pb, self._pending = [], [], 0
        self.f.flush()
        self._last_flush = time.monotonic()

    def flush(self) -> None:
        if not self.closed:
            self._write()

    def finish(self, attrs: Optional[Dict[str, Any]] = None, speed: Optional[Dict[str, Any]] = None) -> Path:
        """Writes what is left, closes, adds /speed + the result attributes. Returns the path."""
        if self.closed:
            return self.path
        try:
            self._write()
        finally:
            self.f.close()
            self.closed = True
        with self._h5.File(str(self.path), "r+") as f:
            if speed:
                g = f.require_group("speed")
                for key, dtype in (("t_ms", "<f8"), ("v_m_s", "<f4"), ("quality", "<f4"), ("flags", "u1")):
                    if key in g:
                        del g[key]
                    g.create_dataset(key, data=np.asarray(speed.get(key, []), dtype=dtype))
                if "v_measured_m_s" in speed:                     # fixed speed: what the correlation found
                    if "v_measured_m_s" in g:
                        del g["v_measured_m_s"]
                    g.create_dataset("v_measured_m_s", data=np.asarray(speed["v_measured_m_s"], dtype="<f4"))
                set_attrs(g, {k: v for k, v in speed.items()
                              if k not in ("t_ms", "v_m_s", "quality", "flags", "v_measured_m_s") and v is not None})
            set_attrs(f, {"n_samples": self.n, **(attrs or {})})
        return self.path
