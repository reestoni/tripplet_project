// SD-Karte: Einstellungen, Messordner, Rohdaten
//
// /GS/CONFIG.TXT       key=value (siehe Settings), wird beim Start gelesen, fehlt sie: Standardwerte
// /GS/NEXT.TXT         nächste Messnummer
// /GS/M00001/          ein Ordner pro Messung
//     meta.json        Gerät, Tara, Kalibrierung, Zeit (beim Start, am Ende ergänzt)
//     raw.bin          uint16 A, uint16 B abwechselnd, 200 kHz (little endian)
//     speed.bin        pro 0,1-s-Block: float t_ms, float v_m_s, float quality, uint8 flags, 3 Byte frei
//     length.bin       pro 0,2 mm: float d_um (A+B), float da_um, float db_um, uint8 na, uint8 nb, 2 Byte frei
//     diam.f32         nur d_um (für die Knotenanalyse)
//     result.json      Ergebnis der Auswertung auf dem Teensy
// TrippleT liest den Ordner mit tools/garnsensor_p2_import.py und macht daraus eine .h5 wie beim P1.
#pragma once
#include "config.h"
#include <SdFat.h>

struct Settings {
  float spacingMm = 10.0f;
  float fieldMm = 2.0f;
  float curveA[3] = {0, 0, 0}; int nCurveA = 0;   // Polynom in x = 1 - tau (numpy.polyval-Reihenfolge)
  float curveB[3] = {0, 0, 0}; int nCurveB = 0;
  bool  calibPlaceholder = false;
  char  calibSource[16] = "ideal";
  float stopM = STOP_M_DEFAULT;
  float maxS = MAX_S_DEFAULT;
  float sleepMin = 5.0f;                      // Schlaf nach so vielen Minuten ohne Taste (0 = nie)
  float warmupS = 60.0f;                      // Aufwärmzeit der LEDs vor der Tara
  int   backlight = 200;                      // 0..255
};
extern Settings cfg;
extern SdFs sd;
extern bool sdOk;

bool storageBegin();
void loadSettings();
bool saveSettings();
bool setSetting(const char *key, const char *value);   // auch für den USB-Befehl SET
void settingsText(char *out, size_t n);

// Messordner
extern char runDir[24];                       // z. B. "/GS/M00007"
extern uint32_t runNumber;
bool runOpen();                               // neuer Ordner + raw.bin
bool runWriteRaw(const void *data, size_t bytes);
void runCloseRaw(uint64_t pairs);
bool writeTextFile(const char *name, const char *text);
FsFile openRunFile(const char *name, oflag_t flags);
uint32_t lastRunNumber();                     // höchste vorhandene Messung (0 = keine)
