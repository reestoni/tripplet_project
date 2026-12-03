"""GarnsensorDevice - the serial connection to the Teensy (Garnsensor P1, protocol v1, see protocol.py).

One reader thread reads the port, parses the frames and hands them on:
    DATA  -> on_data(start_index, a, b)   (uint16 arrays; the receiver must not block - queue it)
    EVENT -> on_event(text)               ("TARA_BUTTON", "OVERRUN,<n>")
    TEXT  -> answer of the pending command (command() waits for it)
    END   -> end of a run (sent, lost)
Commands come from any other thread (command(), tara(), start(), stop()); the answer is waited for with a timeout
(3 s, TARA 5 s). If the port dies (USB pulled), on_lost(reason) is called once and the device is closed.

Connecting: STOP, 0.3 s, flush the input, then ID? - so a run left over from before is ended (firmware rule).
Without a port the first Teensy (USB VID 0x16C0, PJRC) is taken; with several the serial number decides.
A serial object can be passed in (mock_device.MockSerial) - the same code runs without hardware.
"""
from __future__ import annotations

import queue
import threading
import time
from typing import Any, Callable, Dict, List, Optional

import numpy as np

from ui.yarnscope.garnsensor import protocol as p

CMD_TIMEOUT_S = 3.0
TARA_TIMEOUT_S = 5.0
END_TIMEOUT_S = 5.0


class DeviceError(Exception):
    """code = key for the page (no_pyserial, no_device, several, open_failed, no_answer, not_garnsensor, busy,
    refused, lost)."""

    def __init__(self, code: str, detail: str = "", **vars: Any):
        super().__init__(detail or code)
        self.code, self.detail, self.vars = code, detail or code, vars


def _serial_module():
    try:
        import serial  # noqa: F401 - pyserial
        from serial.tools import list_ports  # noqa: F401
        return serial
    except ImportError as e:  # pragma: no cover - pyserial is in requirements.txt
        raise DeviceError("no_pyserial", "The Python package pyserial is missing.") from e


def find_ports() -> List[Dict[str, Any]]:
    """Connected Teensys: [{port, serial (USB serial number), description}]."""
    _serial_module()
    from serial.tools import list_ports
    out = []
    for info in list_ports.comports():
        if info.vid == p.PJRC_VID:
            out.append({"port": info.device, "serial": info.serial_number or "", "description": info.description or ""})
    return sorted(out, key=lambda x: x["port"])


class GarnsensorDevice:
    def __init__(self, port: Optional[str] = None, serial_obj: Any = None, wanted_serial: Optional[str] = None,
                 on_data: Optional[Callable[[int, np.ndarray, np.ndarray], None]] = None,
                 on_event: Optional[Callable[[str], None]] = None,
                 on_lost: Optional[Callable[[str], None]] = None):
        self.port = port
        self.wanted_serial = wanted_serial
        self.on_data, self.on_event, self.on_lost = on_data, on_event, on_lost
        self._ser = serial_obj
        self._reader = p.FrameReader()
        self._replies: "queue.Queue[str]" = queue.Queue()
        self._cmd_lock = threading.Lock()
        self._thread: Optional[threading.Thread] = None
        self._running = False
        self._end = threading.Event()
        self.ident: Dict[str, str] = {}
        self.error: Optional[str] = None
        self.streaming = False
        self._reset_run()

    # ------------------------------------------------------------------------------------------ run statistics
    def _reset_run(self) -> None:
        self.expected_index = 0
        self.received = 0
        self.index_gaps = 0
        self.overrun: Optional[int] = None
        self.end_info: Optional[Dict[str, int]] = None
        self.stop_info: Optional[Dict[str, float]] = None
        self._crc0 = self._reader.crc_errors
        self._gap0 = self._reader.counter_gaps
        self._end.clear()

    def run_stats(self) -> Dict[str, Any]:
        """Checks of the last run (protocol section 4.2): received / index gaps / frame gaps / CRC errors / END."""
        return {"received": self.received, "index_gaps": self.index_gaps,
                "counter_gaps": self._reader.counter_gaps - self._gap0,
                "crc_errors": self._reader.crc_errors - self._crc0,
                "end": self.end_info, "stop": self.stop_info, "overrun": self.overrun}

    # ------------------------------------------------------------------------------------------ connect
    @property
    def connected(self) -> bool:
        return self._running and self._ser is not None

    def connect(self) -> Dict[str, str]:
        """Opens the port, ends a hanging run, asks ID? -> {model, serial, fw, text, port}."""
        if self._ser is None:
            ser_mod = _serial_module()
            port = self.port
            if not port:
                ports = find_ports()
                if self.wanted_serial:
                    ports = [x for x in ports if x["serial"] == str(self.wanted_serial)] or ports
                if not ports:
                    raise DeviceError("no_device", "No Garnsensor found (USB cable? Arduino serial monitor closed?)")
                port = ports[0]["port"]
            try:
                self._ser = ser_mod.Serial(port, timeout=0.05, write_timeout=1.0)
            except Exception as e:  # noqa: BLE001 - port in use, gone, no rights
                raise DeviceError("open_failed", f"{port}: {e}", port=port) from e
            self.port = port
        ser = self._ser
        try:
            ser.write(b"STOP\n")
            time.sleep(0.3)
            ser.reset_input_buffer()
        except Exception as e:  # noqa: BLE001
            self._close_port()
            raise DeviceError("open_failed", str(e), port=self.port or "") from e
        self._reader.reset()
        self._running = True
        self._thread = threading.Thread(target=self._read_loop, name="garnsensor-reader", daemon=True)
        self._thread.start()
        try:
            text = self.command("ID?")
            self.ident = {**p.parse_id(text), "port": self.port or ""}
        except ValueError as e:
            self.close()
            raise DeviceError("not_garnsensor", str(e)) from e
        except DeviceError:
            self.close()
            raise
        return self.ident

    def close(self) -> None:
        if self.streaming:
            try:
                self.stop()
            except DeviceError:
                pass
        self._running = False
        if self._thread and self._thread is not threading.current_thread():
            self._thread.join(timeout=1.0)
        self._close_port()

    def _close_port(self) -> None:
        ser, self._ser = self._ser, None
        if ser is not None:
            try:
                ser.close()
            except Exception:  # noqa: BLE001
                pass

    # ------------------------------------------------------------------------------------------ reader thread
    def _read_loop(self) -> None:
        while self._running:
            ser = self._ser
            if ser is None:
                break
            try:
                n = ser.in_waiting
                data = ser.read(n if n > 0 else 1)
            except Exception as e:  # noqa: BLE001 - USB pulled, port gone
                self._lost(f"port error: {e}")
                return
            if not data:
                continue
            for fr in self._reader.feed(data):
                try:
                    self._handle(fr)
                except Exception as e:  # noqa: BLE001 - never let a receiver kill the reader
                    self.error = f"receiver: {e}"

    def _lost(self, reason: str) -> None:
        self.error = reason
        was = self._running
        self._running = False
        self.streaming = False
        self._end.set()
        self._replies.put("")              # wake a waiting command
        self._close_port()
        if was and self.on_lost:
            self.on_lost(reason)

    def _handle(self, fr: p.Frame) -> None:
        if fr.typ == p.T_DATA:
            pairs = fr.pairs()
            if fr.index != self.expected_index:
                self.index_gaps += 1
            self.expected_index = fr.index + len(pairs)
            self.received += len(pairs)
            if self.on_data:
                self.on_data(int(fr.index), pairs[:, 0].copy(), pairs[:, 1].copy())
        elif fr.typ == p.T_TEXT:
            text = fr.text()
            if text.startswith("OK STOP"):          # also unsolicited after an OVERRUN
                try:
                    self.stop_info = p.parse_stop(text)
                except ValueError:
                    pass
            self._replies.put(text)
        elif fr.typ == p.T_EVENT:
            text = fr.text()
            if text.startswith("OVERRUN"):
                try:
                    self.overrun = int(text.split(",")[1])
                except (IndexError, ValueError):
                    self.overrun = -1
            if self.on_event:
                self.on_event(text)
        elif fr.typ == p.T_END:
            if len(fr.payload) >= p.END.size:
                sent, lost = p.END.unpack_from(fr.payload)
                self.end_info = {"sent": int(sent), "lost": int(lost)}
            self.streaming = False
            self._end.set()

    # ------------------------------------------------------------------------------------------ commands
    def command(self, cmd: str, timeout: float = CMD_TIMEOUT_S) -> str:
        """Sends one command line and waits for its TEXT answer. ERR ... -> DeviceError("refused"/"busy")."""
        if not self._running or self._ser is None:
            raise DeviceError("not_connected", "Not connected.")
        with self._cmd_lock:
            while not self._replies.empty():        # answers nobody waited for (e.g. after an overrun)
                try:
                    self._replies.get_nowait()
                except queue.Empty:
                    break
            try:
                self._ser.write((cmd + "\n").encode("ascii"))
            except Exception as e:  # noqa: BLE001
                self._lost(f"write failed: {e}")
                raise DeviceError("lost", str(e)) from e
            try:
                text = self._replies.get(timeout=timeout)
            except queue.Empty:
                raise DeviceError("no_answer", f"No answer to {cmd}.", cmd=cmd) from None
        if not self._running:
            raise DeviceError("lost", self.error or "connection lost")
        if text == "ERR BUSY":
            raise DeviceError("busy", "The device is measuring.", cmd=cmd)
        if text.startswith("ERR"):
            raise DeviceError("refused", text, cmd=cmd, answer=text)
        return text

    def status(self) -> Dict[str, object]:
        return p.parse_status(self.command("STATUS?"))

    def tara(self) -> Dict[str, float]:
        """Dark + empty value per channel (no yarn, lid closed) - takes about 0.9 s on the device."""
        return p.parse_tara(self.command("TARA", TARA_TIMEOUT_S))

    def set_dark(self, on: bool) -> None:
        self.command(f"DARK {1 if on else 0}")

    def start(self) -> None:
        self._reset_run()
        answer = self.command("START")
        if answer != "OK START":
            raise DeviceError("refused", answer, cmd="START", answer=answer)
        self.streaming = True

    def stop(self, timeout: float = END_TIMEOUT_S) -> Dict[str, Any]:
        """STOP, then wait for the END frame. Returns run_stats()."""
        if self.streaming and self._running:
            try:
                text = self.command("STOP")
                if text.startswith("OK STOP"):
                    self.stop_info = p.parse_stop(text)
            except DeviceError as e:
                if e.code != "refused":            # ERR NOT_STREAMING: it has already stopped (overrun)
                    raise
            self._end.wait(timeout)
        self.streaming = False
        return self.run_stats()

    def wait_end(self, timeout: float) -> bool:
        return self._end.wait(timeout)
