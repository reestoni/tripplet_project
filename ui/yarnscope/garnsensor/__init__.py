"""Garnsensor P1 (own optical yarn sensor, Teensy 4.1, Nutzerauftrag 2026-12-03) - Qt-free, used by the web app.

The Teensy only streams raw values (2 channels, 200 kHz, 10 mm apart along the yarn). Everything else is done here:
    protocol.py     binary frames (magic, type, counter, sample index, CRC-32) - protocol v1 of the firmware
    device.py       GarnsensorDevice: serial port, commands, reader thread
    mock_device.py  simulated device (synthetic yarn or playback of an HDF5 file) - development without hardware
    recorder.py     HDF5Recorder: raw data written continuously (crash-safe, SWMR)
    heads.py        sensor heads (inline = same view, cross90 = two views 90 degrees apart): combine + speed settings
    live_speed.py   SpeedEstimator: speed by cross-correlation A vs B (sensor_pair.find_delay), length, auto stop
    evaluation.py   from the HDF5 file only: diameter, position per sample, 0.2 mm grid, 100 m profile
    calibration.py  channel spacing + diameter curve per device (placeholders until the wire is measured)
    session.py      one measurement: connect, tara, start, live view, stop, evaluate, save
"""
