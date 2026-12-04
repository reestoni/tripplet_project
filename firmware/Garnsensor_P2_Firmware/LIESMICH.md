# Garnsensor P2 – Firmware v2.0 (Stand 04.12.2026)

Handgerät: gleiche Platine V2 und gleicher Messkopf wie P1, dazu Akku, Display 2,8" (ILI9341), 3 Taster und SD-Karte.
Geschwindigkeit, Länge und Auswertung laufen auf dem Teensy. Die Rechnung ist eine Portierung der TrippleT-Logik:

| Teensy | TrippleT (Vorlage) |
|---|---|
| `speed.cpp` | `ui/yarnscope/garnsensor/live_speed.py` + `ui/yarnscope/sensor_pair.find_delay` |
| `evaluate.cpp` (Raster) | `ui/yarnscope/garnsensor/evaluation.py` |
| `evaluate.cpp` (Knoten) | `ui/yarnscope/dty_analysis.analyze_series` (Glättung, Otsu, Hysterese, kurze Runs, CV) |
| `adc.cpp`, `protocol.cpp` | `Garnsensor_P1_Firmware.ino` (unverändert übernommen) |

## Aufspielen

Arduino IDE: Board **Teensy 4.1**, USB Type **Serial**, CPU **600 MHz**. Nur Bibliotheken, die mit Teensyduino kommen
(SPI, SdFat, TimeLib, ILI9341_t3 nur für die Schrift). Speicher laut Compiler: RAM1 87 KB frei, RAM2 184 KB frei.

Das Display hängt an **SPI1**. Die Standardbibliothek ILI9341_t3 kann auf dem Teensy 4 nur SPI0 (dort laufen die ADCs
in der ISR). Deshalb gibt es einen eigenen kleinen Treiber (`tft.cpp`).

## Bedienung

| Taste | Wirkung |
|---|---|
| T1 | Start / Stopp (im Ergebnis: neue Messung) |
| T2 | Ansicht wechseln (Ergebnis → Profil → Details; sonst Geräte-Info) |
| T3 | Tara (kein Garn, Klappe zu). Ist TrippleT per USB verbunden, geht wie beim P1 das Ereignis `TARA_BUTTON` an den PC |

Ablauf: Einschalten → **Aufwärmen** (Standard 60 s, die LEDs brauchen stabiles Licht; T3 macht die Tara trotzdem sofort,
mit Hinweis) → **Tara** → **Bereit** → Garn laufen lassen, **T1** → Anzeige Speed, Meter, Fortschritt, Güte →
Auto-Stopp bei **101,5 m** (oder T1, oder max. 900 s) → **Auswertung** (Fortschrittsbalken) → **Ergebnis**: Knoten/m,
CV FP, Durchmesser, Avg FP, KL, OL, Hinweise.

Hinweise im Ergebnis: kurzer Lauf (< 100 m), Geschwindigkeit oft gehalten (schwache Korrelation), **Geschwindigkeits-
sprünge > 15 %** (Wackeln, Flag `F_JUMP` = 8 nur beim P2), Kalibrierung = Platzhalter, Signal übersteuert.

Schlaf: nach `sleep_min` Minuten ohne Taste (nicht während USB): Display und LEDs aus, Takt 150 MHz. Eine Taste weckt;
danach Aufwärmen und neue Tara (das Licht war aus).

Akku: A0 × 2. Warnung unter 3,40 V, Start gesperrt unter 3,30 V, laufende Messung stoppt unter 3,25 V.

## SD-Karte

```
/GS/CONFIG.TXT    Einstellungen (wird beim ersten Start mit Standardwerten angelegt)
/GS/NEXT.TXT      nächste Messnummer
/GS/M00001/       ein Ordner pro Messung (wird nie überschrieben)
    meta.json     Gerät, Tara, Kalibrierung, Laufergebnis
    raw.bin       uint16 A, uint16 B abwechselnd, 200 kHz (0,8 MB/s)
    speed.bin     pro 0,1 s: float t_ms, v_m_s, quality, uint8 flags (+3 Byte)
    length.bin    pro 0,2 mm: float d_um, da_um, db_um, uint8 na, nb (+2 Byte)
    diam.f32      nur d_um
    result.json   Ergebnis des Teensy (YarnScope-Namen: FPm, CV_FP, AvgFP, AvgKL, ...)
```

Karte: schnell (A1/V30), exFAT. Der Ringpuffer reicht für 0,33 s; hängt die Karte länger, bricht die Messung mit
„overrun" ab (Rohdaten bis dahin bleiben).

`CONFIG.TXT` (key=value): `spacing_mm` (10), `field_mm` (2), `curve_a`, `curve_b` (Polynom in x = 1 − τ, höchster Grad
zuerst, leer = ideal), `calib_source`, `calib_placeholder`, `stop_m` (101.5), `max_s` (900), `sleep_min` (5), `warmup_s`
(60), `backlight` (200).

## USB (TrippleT)

Protokoll v1 wie P1. `ID?` antwortet `ID,GARNSENSOR,P2,<Serie>,2.0`; TrippleT steuert den P2 im Messfenster wie einen P1
(die Datei bekommt `device = P2`). Zusätzlich: `CONFIG?`, `SET key=value` (speichert in CONFIG.TXT), `TIME <unix>`
(stellt die Uhr), `LAST?`.

## Messungen nach TrippleT holen

SD-Karte in den PC, dann im Ordner `C:\python\tripplet_project`:

```
python tools/garnsensor_p2_import.py E:\ --out C:\temp\p2
python tools/garnsensor_p2_import.py E:\ --run M00007 --series 474 --trial 3 --out C:\temp\p2
```

Erzeugt `.h5` im P1-Format (`/raw`, `/speed`, Attribute), wertet sie am PC noch einmal aus (`/length`) und legt das
Profil des Teensy in `/p2/diameter_um` ab. Ausgabe: Teensy-Werte neben den PC-Werten. Mit `--series/--trial` heisst die
Datei wie beim P1 (`474_3_<Zeit>.h5`). Kopiert man sie in den YarnScope-DTY-Ordner, findet der Reiter und die automatische
Analyse sie.

## Was geprüft ist und was nicht

- Kompiliert für Teensy 4.1 ohne Fehler.
- Die Rechenwege (gestreamtes 0,2-mm-Raster, Rauschen per Histogramm-Median, verschmolzene Runs, FFT-Trick mit zwei
  Kanälen in einer komplexen FFT) sind Zeile für Zeile in Python nachgebaut und gegen TrippleT verglichen: synthetisches
  Garn bei 900 m/min (ideal) und 350 m/min (mit Kalibrierkurve) → Profil, Rauschen, Schwelle, Knoten/m, CV, KL, OL
  **identisch**.
- **Nicht** geprüft: der C++-Code auf echter Hardware (Timing mit SD + Display + FFT neben der 200-kHz-ISR, Display-
  Initialisierung, Tasten, Akku-Messung, Schlaf). Erster Test: Leermessung ohne Garn, dann ein bekanntes Garn und das
  Ergebnis mit `garnsensor_p2_import.py` gegen die PC-Auswertung vergleichen.
- Rechenzeit (geschätzt): Geschwindigkeit ca. 10–20 ms pro 0,1-s-Block; Auswertung von 100 m einige Sekunden.

## Ablage

Arbeitsordner: `C:\python\garnsensor\Garnsensor_P2_Firmware`. Diese Kopie im Repo `tripplet_project/firmware/` ist die
Sicherung auf GitHub (Stand 04.12.2026) - nach Änderungen am Arbeitsordner wieder hierher kopieren.
