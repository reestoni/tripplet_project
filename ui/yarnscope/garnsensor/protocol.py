"""Protocol v1 of the Garnsensor P1 firmware (Garnsensor_P1_Firmware.ino, 03.12.2026) - binding, change only together
with the firmware (and raise the version byte).

PC -> Teensy: text lines ending with "\\n" (case does not matter): ID?  STATUS?  TARA  DARK 1|0  START  STOP
Teensy -> PC: always binary frames, little endian:
    0-1   magic 0xA5 0x5A
    2     type: 1 DATA, 2 TEXT, 3 EVENT, 4 END
    3     version = 1
    4-7   frame counter uint32 (over all types)
    8-15  sample index of the first sample uint64 (DATA only)
    16-17 payload length uint16
    18..  payload
    +4    CRC-32 (= zlib.crc32) over byte 2 .. end of payload
DATA = up to 512 pairs uint16 A, uint16 B. END = uint64 samples sent, uint32 samples lost.
The FrameReader is the one of garnsensor_test.py (tested with the firmware), fed with bytes instead of reading the port
itself, so it can be tested with any chunking.
"""
from __future__ import annotations

import struct
import zlib
from dataclasses import dataclass
from typing import Dict, List, Optional

import numpy as np

MAGIC = b"\xA5\x5A"
VERSION = 1
HEADER = struct.Struct("<2sBBIQH")      # magic, type, version, counter, sample index, length
CRC = struct.Struct("<I")
END = struct.Struct("<QI")
T_DATA, T_TEXT, T_EVENT, T_END = 1, 2, 3, 4
MAX_PAYLOAD = 4096
PAIRS_PER_FRAME = 512

FS_HZ = 200_000
VREF_V = 4.096
PJRC_VID = 0x16C0
RATE_TOL = 0.001                        # rate reported on STOP must be 200 kHz +- 0.1 %


@dataclass
class Frame:
    typ: int
    counter: int
    index: int
    payload: bytes

    def text(self) -> str:
        return self.payload.decode("ascii", errors="replace").strip()

    def pairs(self) -> np.ndarray:
        """DATA payload -> (n, 2) uint16 array (column 0 = A, 1 = B)."""
        return np.frombuffer(self.payload, dtype="<u2").reshape(-1, 2)


def build_frame(typ: int, counter: int, index: int, payload: bytes) -> bytes:
    """One frame as the firmware sends it (for the simulated device and the tests)."""
    body = HEADER.pack(MAGIC, typ, VERSION, counter & 0xFFFFFFFF, index, len(payload))[2:] + payload
    return MAGIC + body + CRC.pack(zlib.crc32(body) & 0xFFFFFFFF)


class FrameReader:
    """Finds frames in a byte stream: looks for the magic, checks the CRC, resynchronises after errors and counts
    gaps of the frame counter. feed(bytes) -> list of complete frames."""

    def __init__(self) -> None:
        self.buf = bytearray()
        self.next_counter: Optional[int] = None
        self.crc_errors = 0
        self.counter_gaps = 0
        self.skipped_bytes = 0
        self.frames_ok = 0

    def reset(self) -> None:
        self.buf.clear()
        self.next_counter = None

    def feed(self, data: bytes) -> List[Frame]:
        if data:
            self.buf += data
        out: List[Frame] = []
        buf = self.buf
        while True:
            i = buf.find(MAGIC)
            if i < 0:
                self.skipped_bytes += max(0, len(buf) - 1)
                del buf[:-1]
                return out
            if i > 0:
                self.skipped_bytes += i
                del buf[:i]
            if len(buf) < HEADER.size:
                return out
            _, typ, ver, counter, idx, length = HEADER.unpack_from(buf)
            if length > MAX_PAYLOAD or ver != VERSION or typ not in (T_DATA, T_TEXT, T_EVENT, T_END):
                del buf[:1]
                self.skipped_bytes += 1
                continue
            total = HEADER.size + length + CRC.size
            if len(buf) < total:
                return out
            body = bytes(buf[2:HEADER.size + length])
            (crc,) = CRC.unpack_from(buf, HEADER.size + length)
            if zlib.crc32(body) & 0xFFFFFFFF != crc:
                self.crc_errors += 1
                del buf[:1]
                continue
            payload = body[HEADER.size - 2:]
            del buf[:total]
            if self.next_counter is not None and counter != self.next_counter:
                self.counter_gaps += 1
            self.next_counter = (counter + 1) & 0xFFFFFFFF
            self.frames_ok += 1
            out.append(Frame(typ, counter, idx, payload))


# ------------------------------------------------------------------------------------------------ text answers
def parse_id(text: str) -> Dict[str, str]:
    """"ID,GARNSENSOR,P1,21652380,1.0" -> {model, serial, fw}. ValueError if it is no Garnsensor."""
    p = [x.strip() for x in text.split(",")]
    if len(p) < 5 or p[0] != "ID" or p[1] != "GARNSENSOR":
        raise ValueError(f"not a Garnsensor: {text!r}")
    return {"model": p[2], "serial": p[3], "fw": p[4], "text": text}


def parse_tara(text: str) -> Dict[str, float]:
    """"TARA,<darkA>,<darkB>,<leerA>,<leerB>" -> {dark_a, dark_b, leer_a, leer_b} (ADC codes)."""
    p = text.split(",")
    if len(p) != 5 or p[0] != "TARA":
        raise ValueError(f"unexpected tara answer: {text!r}")
    return {"dark_a": float(p[1]), "dark_b": float(p[2]), "leer_a": float(p[3]), "leer_b": float(p[4])}


def parse_stop(text: str) -> Dict[str, float]:
    """"OK STOP,<sent>,<lost>,<rate_hz>" -> {sent, lost, rate_hz}."""
    p = text.split(",")
    if len(p) != 4 or p[0] != "OK STOP":
        raise ValueError(f"unexpected stop answer: {text!r}")
    return {"sent": int(p[1]), "lost": int(p[2]), "rate_hz": float(p[3])}


def parse_status(text: str) -> Dict[str, object]:
    """"STATUS,idle,0,0,1" -> {streaming, dark, button, tara_valid}."""
    p = text.split(",")
    if len(p) != 5 or p[0] != "STATUS":
        raise ValueError(f"unexpected status answer: {text!r}")
    return {"streaming": p[1] == "streaming", "dark": p[2] == "1", "button": p[3] == "1", "tara_valid": p[4] == "1"}


def to_volt(code) -> np.ndarray:
    return np.asarray(code, dtype=np.float64) * VREF_V / 65536.0


def rate_ok(rate_hz: Optional[float]) -> bool:
    return rate_hz is not None and abs(float(rate_hz) - FS_HZ) <= FS_HZ * RATE_TOL
