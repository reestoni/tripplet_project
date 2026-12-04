// =====================================================================
// Garnsensor P2 – Konstanten und Pins
// Pins aus GARNSENSOR_CONTEXT.md, Abschnitt 3 (Platine V2, Teensy 4.1).
// Zahlen der Auswertung = TrippleT (ui/yarnscope/garnsensor/*.py), damit
// Teensy und PC dasselbe Ergebnis liefern.
// =====================================================================
#pragma once
#include <Arduino.h>

#define FW_VERSION   "2.0"
#define DEVICE_MODEL "P2"

// ---- Pins ----
const int PIN_CNV   = 10;
const int PIN_SDI_A = 9;
const int PIN_SDI_B = 8;
const int PIN_DARK  = 6;    // HIGH = LEDs aus
const int PIN_BTN1  = 2;    // T1 Start/Stopp
const int PIN_BTN2  = 3;    // T2 Anzeige wechseln
const int PIN_BTN3  = 4;    // T3 Tara
const int PIN_LED   = 22;   // Status-LED
const int PIN_VBAT  = 14;   // A0, Teiler 100k/100k
// Display an SPI1 (eigener Treiber in tft.cpp)
const int PIN_TFT_CS   = 0;
const int PIN_TFT_DC   = 24;
const int PIN_TFT_RST  = 25;
const int PIN_TFT_LITE = 28;

// ---- Abtastung ----
const float    FS_HZ = 200000.0f;
const uint32_t RING  = 1u << 16;              // 65536 Paare = 0,33 s Reserve
const float    VREF_V = 4.096f;

// ---- Geschwindigkeit (live_speed.py) ----
const float    BLOCK_S       = 0.1f;
const uint32_t BLOCK         = 20000;         // Samples pro Block (0,1 s)
const int      DECIMATE      = 4;             // 200 kHz -> 50 kHz
const uint32_t NDEC          = BLOCK / DECIMATE;   // 5000
const float    V_MIN         = 30.0f;         // m/min
const float    V_MAX         = 1200.0f;
const float    ASSUMED_SPEED = 600.0f;
const float    MIN_QUALITY   = 0.5f;
const int      START_BLOCKS  = 3;
const float    START_TOL     = 0.15f;
const float    VALID_WINDOW_S = 2.0f;
const float    VALID_MIN     = 0.5f;
const float    AVG_S         = 0.5f;
const float    DETREND_MM    = 200.0f;        // sensor_pair.DETREND_MM
const float    JUMP_TOL      = 0.15f;         // nur P2: Sprung > 15 % = "Wackeln"
const uint8_t  F_HELD     = 1;
const uint8_t  F_REVERSED = 2;
const uint8_t  F_RANGE    = 4;
const uint8_t  F_JUMP     = 8;                // nur P2 (Hinweis, rechnet nichts um)
const uint32_t MAX_BLOCKS = 9100;             // 910 s

// ---- Lauf ----
const float    STOP_M_DEFAULT = 101.5f;
const float    MAX_S_DEFAULT  = 900.0f;

// ---- Auswertung (evaluation.py, dty_analysis.py) ----
const float    STEP_MM   = 0.2f;
const float    LENGTH_M  = 100.0f;
const float    LEAD_M    = 0.5f;
const uint32_t FIRST_BIN = 2500;              // LEAD_M / STEP_MM
const uint32_t WANT_BINS = 500000;            // LENGTH_M / STEP_MM
const uint32_t N_BINS    = 502502;            // (LEAD + LENGTH) / STEP + 2
const int      MIN_SEG_PTS = 4;               // pts_for_mm(0.75, 0.2)
const uint32_t NOISE_SAMPLES = 1000000;

// ---- Tara / Warnungen (session.py) ----
const uint16_t OVER_HI = 64000;
const uint16_t OVER_LO = 500;
const float    EMPTY_MIN_SPAN = 2000.0f;
const uint32_t TARA_OLD_S = 600;

// ---- Akku (LiPo) ----
const float VBAT_FULL  = 4.20f;
const float VBAT_EMPTY = 3.30f;
const float VBAT_WARN  = 3.40f;
