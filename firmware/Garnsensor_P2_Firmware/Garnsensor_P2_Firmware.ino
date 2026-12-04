// =====================================================================
// Garnsensor P2 – Firmware v2.0 (Handgerät, Platine V2, Teensy 4.1)
// Stand 04.12.2026
//
// Gleiche Erfassung wie P1 (beide Kanäle 200 kHz), dazu auf dem Teensy:
//   - Geschwindigkeit + Länge laufend (Port von TrippleT live_speed.py)
//   - Rohdaten auf die SD-Karte, Auto-Stopp bei 101,5 m
//   - Auswertung nach dem Lauf (Port von evaluation.py + YarnScope-Knotenanalyse)
//   - Display 320 x 240, Taster T1 Start/Stopp, T2 Ansicht, T3 Tara, Akku, Schlaf
// Am PC bleibt der P2 ein P1: Protokoll v1 unverändert (ID-Antwort mit Modell "P2"), TrippleT kann
// ihn wie einen P1 steuern. Messungen von der SD-Karte holt tools/garnsensor_p2_import.py nach TrippleT.
//
// Arduino IDE: Board "Teensy 4.1", USB Type "Serial", CPU 600 MHz.
// Bibliotheken: nur die mit Teensyduino gelieferten (SPI, SdFat, TimeLib, ILI9341_t3 für die Schrift).
// Anzeige-Texte englisch (TrippleT-Konvention).
// =====================================================================
#include <SPI.h>
#include <TimeLib.h>
#include <algorithm>
#include "config.h"
#include "adc.h"
#include "protocol.h"
#include "speed.h"
#include "storage.h"
#include "evaluate.h"
#include "tft.h"

extern "C" uint32_t set_arm_clock(uint32_t frequency);

using namespace tft;

// ------------------------------------------------------------------ Zustand
enum State { S_WARMUP, S_NEED_TARA, S_READY, S_MEASURING, S_EVALUATING, S_RESULT, S_USB, S_ERROR, S_SLEEP };
static State state = S_WARMUP;
static int view = 0;                          // T2: Ansicht im Ergebnis / Bereit
static bool redraw = true;
static uint32_t warmupStartMs = 0;
static uint32_t lastKeyMs = 0;
static char errorText[64] = "";
static char infoText[64] = "";                // kurze Meldung unter dem Inhalt
static uint32_t infoUntil = 0;

// Messung
static SpeedEstimator est;
static uint32_t sdPos = 0, spPos = 0;         // Ring-Indizes: auf SD geschrieben / in Blöcken verarbeitet
static uint32_t runStartMs = 0;
static uint64_t runPairs = 0;
static uint32_t runLost = 0;
static float runRateHz = 0;
static char stopReason[24] = "";
static bool stopRequested = false;
static float vbatStart = NAN;
static char startedIso[32] = "";
static EvalResult result;
static float evalFrac = 0;
static const char *evalPhase = "";

// USB-Streaming (wie P1)
static bool usbStreaming = false;
static uint64_t sentSamples = 0;

// Akku
static float vbat = NAN;

// ------------------------------------------------------------------ Hilfen
static bool clockSet() { return year() >= 2026; }

static void isoNow(char *b, size_t n) {
  if (!clockSet()) { b[0] = 0; return; }
  snprintf(b, n, "%04d-%02d-%02dT%02d:%02d:%02d", year(), month(), day(), hour(), minute(), second());
}

static time_t getTeensy3Time() { return Teensy3Clock.get(); }

static float readVbat() {
  uint32_t s = 0;
  for (int i = 0; i < 8; i++) s += analogRead(PIN_VBAT);
  return s / 8.0f / 4095.0f * 3.3f * 2.0f;
}

static int batteryPercent() {
  if (isnan(vbat)) return -1;
  float p = (vbat - VBAT_EMPTY) / (VBAT_FULL - VBAT_EMPTY) * 100.0f;
  return (int)constrain(p, 0.0f, 100.0f);
}

static void setInfo(const char *s, uint32_t ms = 4000) {
  strncpy(infoText, s, sizeof(infoText) - 1);
  infoUntil = millis() + ms;
  redraw = true;
}

static uint32_t taraAgeS() { return tara.valid ? (millis() - tara.atMs) / 1000 : 0; }

static void go(State s) { state = s; view = 0; redraw = true; }

// ------------------------------------------------------------------ Taster
struct Button {
  int pin; bool last = HIGH; uint32_t t = 0; bool pressed = false; uint32_t downAt = 0; bool longFired = false;
  void begin(int p) { pin = p; pinMode(pin, INPUT_PULLUP); }
  // true einmal pro Druck (beim Loslassen, wenn nicht lang gedrückt); longPress() nach 1,5 s
  bool update() {
    bool now = digitalReadFast(pin);
    bool fired = false;
    if (now != last && millis() - t > 30) {
      t = millis(); last = now;
      if (now == LOW) { downAt = millis(); longFired = false; }
      else if (!longFired) fired = true;
    }
    pressed = fired;
    return fired;
  }
  bool longPress() {
    if (last == LOW && !longFired && millis() - downAt > 1500) { longFired = true; return true; }
    return false;
  }
};
static Button btn1, btn2, btn3;

// ------------------------------------------------------------------ Anzeige
static void header() {
  fillRect(0, 0, W, 22, NAVY);
  hline(0, 22, W, GREEN);
  text(6, 7, "GARNSENSOR P2", WHITE, NAVY, 1);
  char b[32];
  if (clockSet()) { snprintf(b, sizeof(b), "%02d:%02d", hour(), minute()); text(130, 7, b, LIGHTGREEN, NAVY, 1); }
  text(180, 7, sdOk ? "SD" : "NO SD", sdOk ? LIGHTGREEN : RED, NAVY, 1);
  int p = batteryPercent();
  uint16_t c = p < 0 ? GREY : (vbat < VBAT_WARN ? RED : (p < 30 ? ORANGE : LIGHTGREEN));
  if (p >= 0) snprintf(b, sizeof(b), "%d%% %.2fV", p, vbat); else snprintf(b, sizeof(b), "--");
  text(W - 6 - textWidth(b), 7, b, c, NAVY, 1);
}

static void footer(const char *t1, const char *t2, const char *t3) {
  fillRect(0, 218, W, 22, NAVY);
  text(6, 225, t1, WHITE, NAVY, 1);
  textCentered(225, t2, WHITE, NAVY, 1);
  text(W - 6 - textWidth(t3), 225, t3, WHITE, NAVY, 1);
}

static void body() { fillRect(0, 23, W, 195, WHITE); }

static void infoLine() {
  fillRect(0, 200, W, 16, WHITE);
  if (infoText[0] && millis() < infoUntil) textCentered(204, infoText, NAVY, WHITE, 1);
}

static void progressBar(int x, int y, int w, int h, float f) {
  f = constrain(f, 0.0f, 1.0f);
  rect(x, y, w, h, NAVY);
  int fw = (int)((w - 2) * f);
  fillRect(x + 1, y + 1, fw, h - 2, GREEN);
  fillRect(x + 1 + fw, y + 1, w - 2 - fw, h - 2, LIGHTGREEN);
}

static void fmtVal(char *b, size_t n, float v, int dec, const char *unit) {
  if (isnan(v)) snprintf(b, n, "--"); else snprintf(b, n, "%.*f%s", dec, v, unit);
}

static void drawTaraValues(int y) {
  if (!tara.valid) return;
  textf(10, y, DARKGREY, WHITE, 1, "Dark  A %7.0f   B %7.0f", tara.darkA, tara.darkB);
  textf(10, y + 12, DARKGREY, WHITE, 1, "Empty A %7.0f   B %7.0f", tara.leerA, tara.leerB);
  uint32_t age = taraAgeS();
  textf(10, y + 24, age > TARA_OLD_S ? ORANGE : DARKGREY, WHITE, 1, "Tara %lu min ago%s", (unsigned long)(age / 60),
        age > TARA_OLD_S ? " - tara again" : "");
}

static void drawInfoView() {
  textf(10, 32, NAVY, WHITE, 2, "Device");
  textf(10, 56, DARKGREY, WHITE, 1, "Serial %lu   FW %s", (unsigned long)serialNumber(), FW_VERSION);
  textf(10, 70, DARKGREY, WHITE, 1, "Spacing %.3f mm   Field %.2f mm", cfg.spacingMm, cfg.fieldMm);
  textf(10, 84, DARKGREY, WHITE, 1, "Calibration: %s%s", cfg.nCurveA ? cfg.calibSource : "ideal",
        cfg.calibPlaceholder ? " (placeholder)" : "");
  textf(10, 98, DARKGREY, WHITE, 1, "Stop at %.1f m, max %.0f s", cfg.stopM, cfg.maxS);
  textf(10, 112, DARKGREY, WHITE, 1, "Sleep after %.0f min, warm-up %.0f s", cfg.sleepMin, cfg.warmupS);
  uint32_t last = lastRunNumber();
  if (last) textf(10, 126, DARKGREY, WHITE, 1, "Last run on SD: M%05lu", (unsigned long)last);
  if (sdOk) {
    uint64_t freeMB = (uint64_t)sd.freeClusterCount() * sd.bytesPerCluster() / (1024 * 1024);
    textf(10, 140, DARKGREY, WHITE, 1, "SD free: %lu MB", (unsigned long)freeMB);
  }
  if (!clockSet()) text(10, 154, "Clock not set (TrippleT sets it via USB)", ORANGE, WHITE, 1);
}

static void drawScreen(bool full) {
  if (full) { header(); body(); }
  char b[48];
  switch (state) {
    case S_WARMUP: {
      uint32_t left = (uint32_t)max(0.0f, cfg.warmupS - (millis() - warmupStartMs) / 1000.0f);
      if (full) {
        textCentered(50, "Warming up LEDs", NAVY, WHITE, 2);
        textCentered(150, "Tara needs stable light.", DARKGREY, WHITE, 1);
        textCentered(164, "T3 = tara now anyway", DARKGREY, WHITE, 1);
        footer("", "T2 info", "T3 tara");
      }
      snprintf(b, sizeof(b), "  %lu s  ", (unsigned long)left);
      textCentered(90, b, GREEN, WHITE, 4);
      break;
    }
    case S_NEED_TARA:
      if (full) {
        if (view == 1) { drawInfoView(); footer("", "T2 back", "T3 tara"); break; }
        textCentered(45, "Tara first", NAVY, WHITE, 3);
        textCentered(95, "No yarn in the slit,", DARKGREY, WHITE, 2);
        textCentered(118, "lid closed,", DARKGREY, WHITE, 2);
        textCentered(141, "then press T3.", DARKGREY, WHITE, 2);
        footer("", "T2 info", "T3 tara");
      }
      break;
    case S_READY:
      if (full) {
        if (view == 1) { drawInfoView(); footer("T1 start", "T2 back", "T3 tara"); break; }
        textCentered(38, "Ready", GREEN, WHITE, 3);
        textCentered(75, "Thread the yarn, let it run,", DARKGREY, WHITE, 1);
        snprintf(b, sizeof(b), "then T1. Stops by itself at %.1f m.", cfg.stopM);
        textCentered(88, b, DARKGREY, WHITE, 1);
        drawTaraValues(112);
        if (vbat < VBAT_EMPTY) textCentered(160, "Battery empty - charge first", RED, WHITE, 1);
        else if (vbat < VBAT_WARN) textCentered(160, "Battery low", ORANGE, WHITE, 1);
        footer("T1 start", "T2 info", "T3 tara");
      }
      break;
    case S_MEASURING: {
      if (full) {
        text(10, 30, "Speed m/min", DARKGREY, WHITE, 1);
        text(180, 30, "Length m", DARKGREY, WHITE, 1);
        footer("T1 stop", "", "");
      }
      float v = est.speedMMin();
      fmtVal(b, sizeof(b), v, 0, "");
      snprintf(b + strlen(b), sizeof(b) - strlen(b), "    ");
      text(10, 44, b, NAVY, WHITE, 4);
      snprintf(b, sizeof(b), "%.1f   ", est.lengthM);
      text(180, 44, b, NAVY, WHITE, 4);
      progressBar(10, 86, 300, 16, est.lengthM / cfg.stopM);
      const char *st;
      uint16_t sc;
      if (!est.direction) { st = est.noYarn() ? "Waiting for yarn ...        " : "Starting ...                "; sc = ORANGE; }
      else if (est.noYarn()) { st = "No yarn / no correlation!   "; sc = RED; }
      else if (est.reversed) { st = "Running backwards?          "; sc = RED; }
      else { st = "Measuring                   "; sc = GREEN; }
      text(10, 112, st, sc, WHITE, 2);
      float q = est.lastQuality;
      textf(10, 140, DARKGREY, WHITE, 1, "Quality %.2f   valid %3.0f%%   ", isnan(q) ? 0.0f : q, est.validRatioRecent() * 100);
      textf(10, 154, DARKGREY, WHITE, 1, "Time %lu s   speed jumps %lu   held %lu   ",
            (unsigned long)((millis() - runStartMs) / 1000), (unsigned long)est.jumpCount(),
            (unsigned long)(est.n ? est.heldRatio() * 100 : 0));
      textf(10, 168, est.overBlocks ? RED : DARKGREY, WHITE, 1, "Saturated blocks %lu   SD %s M%05lu   ",
            (unsigned long)est.overBlocks, sdOk ? "ok" : "--", (unsigned long)runNumber);
      break;
    }
    case S_EVALUATING:
      if (full) {
        textCentered(50, "Evaluating ...", NAVY, WHITE, 2);
        footer("", "", "");
      }
      progressBar(20, 100, 280, 20, evalFrac);
      snprintf(b, sizeof(b), "   %s   ", evalPhase);
      textCentered(130, b, DARKGREY, WHITE, 1);
      break;
    case S_RESULT:
      if (!full) break;
      if (!result.ok) {
        textCentered(40, "No result", RED, WHITE, 3);
        textCentered(90, result.error, DARKGREY, WHITE, 1);
        textf(10, 120, DARKGREY, WHITE, 1, "Stop: %s   length %.1f m", stopReason, est.lengthM);
        textf(10, 134, DARKGREY, WHITE, 1, "Raw data saved: %s", runDir);
        footer("T1 new", "", "T3 tara");
        break;
      }
      if (view == 0) {
        text(10, 30, "Knots / m", DARKGREY, WHITE, 1);
        fmtVal(b, sizeof(b), result.fpm, 1, ""); text(10, 42, b, NAVY, WHITE, 5);
        text(180, 30, "CV FP %", DARKGREY, WHITE, 1);
        fmtVal(b, sizeof(b), result.ol.cv(), 1, ""); text(180, 42, b, NAVY, WHITE, 4);
        textf(10, 100, DARKGREY, WHITE, 2, "Diameter %.0f um", result.meanUm);
        textf(10, 124, DARKGREY, WHITE, 1, "Avg FP %.2f cm   KL %.2f mm   OL %.2f mm",
              result.ol.avg() / 10.0, result.kl.avg(), result.open.avg());
        textf(10, 138, DARKGREY, WHITE, 1, "Length %.1f m   speed %.0f m/min", result.lengthM, est.meanSpeedMMin());
        // Hinweise
        int y = 156;
        if (result.flags & EF_SHORT) { text(10, y, "Short run: less than 100 m evaluated", ORANGE, WHITE, 1); y += 12; }
        if (result.flags & EF_SPEED_HELD) { text(10, y, "Speed often held (weak correlation)", ORANGE, WHITE, 1); y += 12; }
        if (result.flags & EF_JUMPS) { textf(10, y, ORANGE, WHITE, 1, "Speed jumps: %lu (shaking?)", (unsigned long)est.jumpCount()); y += 12; }
        if (result.flags & EF_PLACEHOLDER) { text(10, y, "Calibration = placeholder", ORANGE, WHITE, 1); y += 12; }
        if (est.overBlocks && y < 196) { text(10, y, "Signal saturated in some blocks", ORANGE, WHITE, 1); }
      } else if (view == 1) {
        text(10, 30, "Diameter profile (um), 100 m", DARKGREY, WHITE, 1);
        static float prof[300];
        int n = profileOverview(prof, 300);
        if (n > 1) {
          float lo = 1e9, hi = -1e9;
          for (int i = 0; i < n; i++) { lo = min(lo, prof[i]); hi = max(hi, prof[i]); }
          if (hi - lo < 1) { hi += 0.5f; lo -= 0.5f; }
          int x0 = 40, y0 = 48, ph = 140;
          rect(x0 - 1, y0 - 1, 272, ph + 2, GREY);
          textf(2, y0, DARKGREY, WHITE, 1, "%.0f", hi);
          textf(2, y0 + ph - 8, DARKGREY, WHITE, 1, "%.0f", lo);
          int px = -1, py = -1;
          for (int i = 0; i < n; i++) {
            int x = x0 + i * 270 / (n - 1);
            int y = y0 + ph - 1 - (int)((prof[i] - lo) / (hi - lo) * (ph - 1));
            if (px >= 0) line(px, py, x, y, GREEN);
            px = x; py = y;
          }
          textf(x0, y0 + ph + 4, DARKGREY, WHITE, 1, "0 m%*s%.0f m", 36, "", result.lengthM);
        }
      } else {
        textf(10, 30, NAVY, WHITE, 2, "Run %s", runDir + 4);
        textf(10, 54, DARKGREY, WHITE, 1, "Stop: %s   time %.0f s", stopReason, (millis() - runStartMs) / 1000.0f);
        textf(10, 68, DARKGREY, WHITE, 1, "Knots %lu   threshold %.1f um", (unsigned long)result.knots, result.threshold);
        textf(10, 82, DARKGREY, WHITE, 1, "CV KL %.1f%%   CV OL %.1f%%", result.kl.cv(), result.open.cv());
        textf(10, 96, DARKGREY, WHITE, 1, "Noise A %.2f um  B %.2f um", result.noiseA, result.noiseB);
        textf(10, 110, DARKGREY, WHITE, 1, "Mean A %.1f um  B %.1f um", result.meanA, result.meanB);
        textf(10, 124, DARKGREY, WHITE, 1, "Valid speed %.0f%%   held %.0f%%", est.validRatio() * 100, result.heldRatio * 100);
        textf(10, 138, DARKGREY, WHITE, 1, "Direction %s   empty bins %lu", result.direction > 0 ? "A->B" : "B->A",
              (unsigned long)result.emptyBins);
        textf(10, 152, DARKGREY, WHITE, 1, "Samples %llu  lost %lu", (unsigned long long)runPairs, (unsigned long)runLost);
        text(10, 172, "Import into TrippleT:", DARKGREY, WHITE, 1);
        text(10, 184, "tools/garnsensor_p2_import.py", DARKGREY, WHITE, 1);
      }
      footer("T1 new", view == 0 ? "T2 profile" : (view == 1 ? "T2 details" : "T2 result"), "T3 tara");
      break;
    case S_USB:
      if (full) {
        textCentered(50, "USB - TrippleT", NAVY, WHITE, 3);
        footer("", "", "");
      }
      snprintf(b, sizeof(b), usbStreaming ? "  Streaming %.1f s  " : "      Connected      ", sentSamples / FS_HZ);
      textCentered(110, b, usbStreaming ? GREEN : DARKGREY, WHITE, 2);
      if (full) drawTaraValues(150);
      break;
    case S_ERROR:
      if (full) {
        textCentered(50, "Error", RED, WHITE, 3);
        textCentered(100, errorText, DARKGREY, WHITE, 1);
        footer("T1 ok", "", "T3 tara");
      }
      break;
    case S_SLEEP:
      break;
  }
  if (state != S_SLEEP) infoLine();
}

// ------------------------------------------------------------------ meta.json
static void calibJson(char *b, size_t n) {
  auto curve = [](char *o, size_t m, const float *c, int k) {
    if (!k) { snprintf(o, m, "null"); return; }
    snprintf(o, m, "[");
    for (int i = 0; i < k; i++) { size_t l = strlen(o); snprintf(o + l, m - l, i ? ", %.9g" : "%.9g", c[i]); }
    size_t l = strlen(o); snprintf(o + l, m - l, "]");
  };
  char ca[80], cb[80];
  curve(ca, sizeof(ca), cfg.curveA, cfg.nCurveA);
  curve(cb, sizeof(cb), cfg.curveB, cfg.nCurveB);
  // Gleiches Format wie calibration.Calibration.to_json(), als JSON-Text in einem String
  snprintf(b, n, "{\\\"spacing_mm\\\": %.6g, \\\"field_mm\\\": %.6g, \\\"curve_a\\\": %s, \\\"curve_b\\\": %s, "
           "\\\"source\\\": \\\"%s\\\", \\\"placeholder\\\": %s, \\\"points\\\": []}",
           cfg.spacingMm, cfg.fieldMm, ca, cb, cfg.nCurveA ? cfg.calibSource : "ideal",
           cfg.calibPlaceholder ? "true" : "false");
}

static void jf(char *b, size_t n, const char *k, double v, int dec) {
  size_t l = strlen(b);
  if (isnan(v) || isinf(v)) snprintf(b + l, n - l, ",\n  \"%s\": null", k);
  else snprintf(b + l, n - l, ",\n  \"%s\": %.*f", k, dec, v);
}

static void writeMeta(bool finished) {
  static char b[3072];
  char cal[400], taraIso[32] = "", ended[32] = "";
  calibJson(cal, sizeof(cal));
  if (tara.atUnix) {
    tmElements_t tm; breakTime(tara.atUnix, tm);
    snprintf(taraIso, sizeof(taraIso), "%04d-%02d-%02dT%02d:%02d:%02d", tm.Year + 1970, tm.Month, tm.Day, tm.Hour,
             tm.Minute, tm.Second);
  }
  if (finished) isoNow(ended, sizeof(ended));
  snprintf(b, sizeof(b),
           "{\n  \"format\": \"garnsensor-p2-sd\",\n  \"format_version\": 1,\n  \"device\": \"%s\",\n"
           "  \"device_id\": \"ID,GARNSENSOR,%s,%lu,%s\",\n  \"serial\": \"%lu\",\n  \"fw_version\": \"%s\",\n"
           "  \"protocol_version\": 1,\n  \"simulated\": false,\n  \"run_number\": %lu,\n  \"started_at\": %s%s%s,\n"
           "  \"tara_at\": %s%s%s,\n  \"diameter_calib\": \"%s\",\n  \"stop_reason\": \"%s\",\n  \"ended_at\": %s%s%s",
           DEVICE_MODEL, DEVICE_MODEL, (unsigned long)serialNumber(), FW_VERSION, (unsigned long)serialNumber(), FW_VERSION,
           (unsigned long)runNumber,
           startedIso[0] ? "\"" : "", startedIso[0] ? startedIso : "null", startedIso[0] ? "\"" : "",
           taraIso[0] ? "\"" : "", taraIso[0] ? taraIso : "null", taraIso[0] ? "\"" : "",
           cal, finished ? stopReason : "running",
           ended[0] ? "\"" : "", ended[0] ? ended : "null", ended[0] ? "\"" : "");
  jf(b, sizeof(b), "fs_hz", FS_HZ, 1);
  jf(b, sizeof(b), "vref_v", VREF_V, 3);
  jf(b, sizeof(b), "tara_dark_a", tara.darkA, 2);
  jf(b, sizeof(b), "tara_dark_b", tara.darkB, 2);
  jf(b, sizeof(b), "tara_leer_a", tara.leerA, 2);
  jf(b, sizeof(b), "tara_leer_b", tara.leerB, 2);
  jf(b, sizeof(b), "tara_age_s", (millis() - tara.atMs) / 1000.0 - (finished ? (millis() - runStartMs) / 1000.0 : 0), 1);
  jf(b, sizeof(b), "channel_spacing_mm", cfg.spacingMm, 6);
  jf(b, sizeof(b), "field_mm", cfg.fieldMm, 6);
  jf(b, sizeof(b), "stop_length_m", cfg.stopM, 3);
  jf(b, sizeof(b), "max_s", cfg.maxS, 1);
  jf(b, sizeof(b), "battery_v_start", vbatStart, 3);
  if (finished) {
    jf(b, sizeof(b), "duration_s", (millis() - runStartMs) / 1000.0, 3);
    jf(b, sizeof(b), "n_samples", (double)runPairs, 0);
    jf(b, sizeof(b), "lost_samples", runLost, 0);
    jf(b, sizeof(b), "rate_hz_device", runRateHz, 0);
    jf(b, sizeof(b), "length_m_live", est.lengthM, 3);
    jf(b, sizeof(b), "mean_speed_m_min", est.meanSpeedMMin(), 3);
    jf(b, sizeof(b), "valid_speed_ratio", est.validRatio(), 4);
    jf(b, sizeof(b), "direction", est.direction, 0);
    jf(b, sizeof(b), "reversed", est.reversed ? 1 : 0, 0);
    jf(b, sizeof(b), "speed_jumps", est.jumpCount(), 0);
    jf(b, sizeof(b), "saturated_blocks", est.overBlocks, 0);
    jf(b, sizeof(b), "battery_v_end", vbat, 3);
    jf(b, sizeof(b), "speed_blocks", est.n, 0);
    jf(b, sizeof(b), "speed_block_s", BLOCK_S, 3);
    jf(b, sizeof(b), "first_valid_ms", est.firstValidIndex >= 0 ? est.firstValidIndex / FS_HZ * 1000.0 : NAN, 3);
  }
  size_t l = strlen(b);
  snprintf(b + l, sizeof(b) - l, "\n}\n");
  writeTextFile("meta.json", b);
}

static void writeSpeedFile() {
  FsFile f = openRunFile("speed.bin", O_WRONLY | O_CREAT | O_TRUNC);
  if (!f) return;
  struct Rec { float t, v, q; uint8_t fl, pad[3]; } r;
  static_assert(sizeof(Rec) == 16, "Rec");
  for (uint32_t k = 0; k < est.n; k++) {
    r.t = (k * (double)BLOCK + BLOCK / 2.0) / FS_HZ * 1000.0;
    r.v = est.v[k]; r.q = est.quality[k]; r.fl = est.flags[k]; r.pad[0] = r.pad[1] = r.pad[2] = 0;
    f.write(&r, sizeof(r));
  }
  f.close();
}

// ------------------------------------------------------------------ Messung am Gerät
static void fail(const char *msg) {
  strncpy(errorText, msg, sizeof(errorText) - 1);
  go(S_ERROR);
}

static void startRun() {
  if (!tara.valid) { setInfo("Tara first (T3)"); return; }
  if (!sdOk && !storageBegin()) { setInfo("No SD card"); return; }
  if (!isnan(vbat) && vbat < VBAT_EMPTY) { setInfo("Battery empty"); return; }
  if (!runOpen()) { fail("Cannot create the run folder on the SD card"); return; }
  est.reset(cfg.spacingMm, cfg.stopM);
  isoNow(startedIso, sizeof(startedIso));
  vbatStart = vbat;
  stopReason[0] = 0;
  stopRequested = false;
  runStartMs = millis();
  writeMeta(false);
  sdPos = spPos = 0;
  adcStart();
  go(S_MEASURING);
}

static void progressCb(const char *phase, float frac) {
  static uint32_t last = 0;
  evalPhase = phase; evalFrac = frac;
  if (millis() - last > 150) { last = millis(); drawScreen(false); }
}

static void finishRun(const char *reason) {
  uint32_t dt = adcStop();
  runLost = lost;
  uint32_t h = head;
  runRateHz = dt ? (h + lost) * 1e6f / dt : 0;
  strncpy(stopReason, reason, sizeof(stopReason) - 1);
  // restliche Blöcke für die Geschwindigkeit, Rest des Rings auf die SD-Karte
  while (h - spPos >= BLOCK) { est.block(ring, RING - 1, spPos); spPos += BLOCK; }
  while (h > sdPos) {
    uint32_t n = std::min<uint32_t>(h - sdPos, 8192 - (sdPos & 8191));
    runWriteRaw(&ring[sdPos & (RING - 1)], n * 4);
    sdPos += n;
  }
  runPairs = h;
  runCloseRaw(runPairs);
  writeSpeedFile();
  writeMeta(true);
  go(S_EVALUATING);
  drawScreen(true);
  evaluateRun(est, tara, runPairs, result, progressCb);
  if (lost) result.flags |= EF_OVERRUN;
  static char js[2048];
  resultJson(result, js, sizeof(js));
  writeTextFile("result.json", js);
  go(S_RESULT);
}

static void measureLoop() {
  // 1. Rohdaten in 32-KB-Stücken auf die SD-Karte (Ring ist ein Vielfaches davon -> nie umbrechen)
  uint32_t h = head;
  if (h - sdPos >= 8192) {
    if (!runWriteRaw(&ring[sdPos & (RING - 1)], 8192 * 4)) { stopRequested = true; strcpy(stopReason, "sd_error"); }
    sdPos += 8192;
  }
  // 2. Geschwindigkeit pro 0,1-s-Block
  h = head;
  if (h - spPos >= BLOCK) { est.block(ring, RING - 1, spPos); spPos += BLOCK; }
  tail = min(sdPos, spPos);                   // ISR darf erst überschreiben, was beide gelesen haben
  // 3. Stopp?
  const char *reason = nullptr;
  if (lost) reason = "overrun";
  else if (stopRequested) reason = stopReason[0] ? stopReason : "manual";
  else if (est.stopReached) reason = "length";
  else if ((millis() - runStartMs) / 1000.0f > cfg.maxS) reason = "time";
  else if (!isnan(vbat) && vbat < VBAT_EMPTY - 0.05f) reason = "battery";
  if (reason) { char r[16]; strncpy(r, reason, sizeof(r) - 1); r[15] = 0; finishRun(r); }
}

// ------------------------------------------------------------------ USB (Protokoll v1, wie P1)
static void usbSendData(uint32_t n) {
  static uint32_t tmp[512];
  for (uint32_t i = 0; i < n; i++) tmp[i] = ring[(tail + i) & (RING - 1)];
  sendFrame(FT_DATA, sentSamples, (const uint8_t *)tmp, (uint16_t)(n * 4));
  tail += n;
  sentSamples += n;
}

static void usbStart() {
  sentSamples = 0;
  REPLY("OK START");
  usbStreaming = true;
  adcStart();
  go(S_USB);
}

static void usbStop(bool overrun) {
  uint32_t dt = adcStop();
  uint32_t nAll = head + lost;
  usbStreaming = false;
  uint32_t n;
  while ((n = head - tail) > 0) usbSendData(n > 512 ? 512 : n);
  uint32_t l = lost;
  if (overrun) EVENT("OVERRUN,%lu", (unsigned long)l);
  REPLY("OK STOP,%llu,%lu,%.0f", (unsigned long long)sentSamples, (unsigned long)l, dt ? nAll * 1e6 / dt : 0.0);
  uint8_t p[12];
  memcpy(p, &sentSamples, 8); memcpy(p + 8, &l, 4);
  sendFrame(FT_END, 0, p, 12);
  redraw = true;
}

static void handleCommand(char *c) {
  bool busy = state == S_MEASURING || state == S_EVALUATING;
  if (!strcmp(c, "ID?")) {
    REPLY("ID,GARNSENSOR,%s,%lu,%s", DEVICE_MODEL, (unsigned long)serialNumber(), FW_VERSION);
  } else if (!strcmp(c, "STATUS?")) {
    REPLY("STATUS,%s,%d,%d,%d", usbStreaming ? "streaming" : (busy ? "busy" : "idle"), darkOn ? 1 : 0,
          digitalReadFast(PIN_BTN3) == LOW ? 1 : 0, tara.valid ? 1 : 0);
  } else if (!strcmp(c, "STOP")) {
    if (usbStreaming) usbStop(false); else REPLY("ERR NOT_STREAMING");
  } else if (usbStreaming || busy) {
    REPLY("ERR BUSY");
  } else if (!strcmp(c, "TARA")) {
    doTara();
    REPLY("TARA,%.2f,%.2f,%.2f,%.2f", tara.darkA, tara.darkB, tara.leerA, tara.leerB);
    redraw = true;
  } else if (!strcmp(c, "DARK 1") || !strcmp(c, "DARK 0")) {
    setDark(c[5] == '1');
    REPLY("OK DARK %d", darkOn ? 1 : 0);
  } else if (!strcmp(c, "START")) {
    usbStart();
  } else if (!strcmp(c, "CONFIG?")) {
    static char b[600];
    strcpy(b, "CONFIG\n");
    settingsText(b + 7, sizeof(b) - 7);
    sendLongText(FT_TEXT, b);
  } else if (!strncmp(c, "SET ", 4)) {
    char *eq = strchr(c + 4, '=');
    if (!eq) { REPLY("ERR SET"); return; }
    *eq = 0;
    if (setSetting(c + 4, eq + 1) && saveSettings()) REPLY("OK SET %s", c + 4); else REPLY("ERR SET");
  } else if (!strncmp(c, "TIME ", 5)) {
    time_t t = (time_t)strtoul(c + 5, nullptr, 10);
    if (t > 1700000000) { Teensy3Clock.set(t); setTime(t); REPLY("OK TIME"); } else REPLY("ERR TIME");
  } else if (!strcmp(c, "LAST?")) {
    uint32_t n = lastRunNumber();
    REPLY("LAST,%lu,/GS/M%05lu", (unsigned long)n, (unsigned long)n);
  } else if (c[0]) {
    REPLY("ERR UNKNOWN,%s", c);
  }
  if (state != S_USB && !busy && state != S_SLEEP) { go(S_USB); }
}

// ------------------------------------------------------------------ Schlaf
static void enterSleep() {
  analogWrite(PIN_TFT_LITE, 0);
  tft::sleep(true);
  setDark(true);                              // LEDs aus (2 x 85 mA)
  tara.valid = false;                         // nach dem Aufwachen: aufwärmen + neue Tara
  digitalWriteFast(PIN_LED, LOW);
  set_arm_clock(150000000);
  state = S_SLEEP;
}

static void wakeUp() {
  set_arm_clock(600000000);
  setDark(false);
  tft::sleep(false);
  analogWrite(PIN_TFT_LITE, cfg.backlight);
  warmupStartMs = millis();
  lastKeyMs = millis();
  go(S_WARMUP);
}

// ------------------------------------------------------------------ Status-LED
static void handleLed() {
  uint32_t t = millis();
  bool on;
  if (state == S_SLEEP) on = false;
  else if (adcRunning()) on = (t / 62) & 1;
  else if (!tara.valid) on = (t / 500) & 1;
  else on = true;
  digitalWriteFast(PIN_LED, on);
}

// ------------------------------------------------------------------ Tasten
static void taraNow() {
  if (state == S_MEASURING || state == S_EVALUATING) return;
  if (Serial.dtr() && state == S_USB) { EVENT("TARA_BUTTON"); setInfo("Tara requested from TrippleT"); return; }
  fillRect(0, 200, W, 16, WHITE);
  textCentered(204, "Tara ... no yarn, lid closed", NAVY, WHITE, 1);
  doTara();
  float spanA = tara.leerA - tara.darkA, spanB = tara.leerB - tara.darkB;
  if (min(spanA, spanB) < EMPTY_MIN_SPAN) setInfo("Empty value close to dark: head / LED?", 8000);
  else if (max(tara.leerA, tara.leerB) > OVER_HI) setInfo("Empty value saturated", 8000);
  else if (state == S_WARMUP) setInfo("Tara during warm-up - repeat later", 8000);
  else setInfo("Tara ok");
  go(S_READY);
}

static void handleButtons() {
  bool b1 = btn1.update(), b2 = btn2.update(), b3 = btn3.update();
  if (b1 || b2 || b3 || btn1.last == LOW || btn2.last == LOW || btn3.last == LOW) lastKeyMs = millis();
  if (state == S_SLEEP) { if (b1 || b2 || b3) wakeUp(); return; }
  switch (state) {
    case S_WARMUP:
      if (b3) taraNow();
      if (b2) { view = view ? 0 : 1; redraw = true; }
      break;
    case S_NEED_TARA:
      if (b3) taraNow();
      if (b2) { view = view ? 0 : 1; redraw = true; }
      if (b1) setInfo("Tara first (T3)");
      break;
    case S_READY:
      if (b1) {
        if (taraAgeS() > TARA_OLD_S) setInfo("Tara is older than 10 min - consider T3", 3000);
        startRun();
      }
      if (b2) { view = view ? 0 : 1; redraw = true; }
      if (b3) taraNow();
      break;
    case S_MEASURING:
      if (b1) { stopRequested = true; strcpy(stopReason, "manual"); }
      break;
    case S_RESULT:
      if (b1) go(tara.valid && taraAgeS() <= TARA_OLD_S ? S_READY : S_NEED_TARA);
      if (b2) { view = (view + 1) % 3; redraw = true; }
      if (b3) taraNow();
      break;
    case S_ERROR:
      if (b1) go(tara.valid ? S_READY : S_NEED_TARA);
      if (b3) taraNow();
      break;
    case S_USB:
      if (b3) taraNow();
      break;
    default:
      break;
  }
}

// ------------------------------------------------------------------ setup / loop
void setup() {
  adcSetup();
  pinMode(PIN_LED, OUTPUT);
  btn1.begin(PIN_BTN1); btn2.begin(PIN_BTN2); btn3.begin(PIN_BTN3);
  analogReadResolution(12);
  protocolSetup();
  speedSetup();
  Serial.begin(115200);
  setSyncProvider(getTeensy3Time);
  pinMode(PIN_TFT_LITE, OUTPUT);
  analogWrite(PIN_TFT_LITE, 0);
  tft::begin(PIN_TFT_CS, PIN_TFT_DC, PIN_TFT_RST);
  fillScreen(WHITE);
  storageBegin();
  loadSettings();
  analogWrite(PIN_TFT_LITE, cfg.backlight);
  vbat = readVbat();
  warmupStartMs = millis();
  lastKeyMs = millis();
  go(S_WARMUP);
}

void loop() {
  static uint32_t lastDraw = 0, lastBat = 0;
  readCommands(handleCommand);

  if (state == S_MEASURING) {
    measureLoop();
    handleButtons();
  } else if (usbStreaming) {
    if (lost) usbStop(true);
    else if (!Serial.dtr()) usbStop(false);
    else {
      while (usbStreaming && head - tail >= 512) { usbSendData(512); readCommands(handleCommand); }
    }
    handleButtons();
  } else {
    handleButtons();
    // USB-Port geschlossen: zurück an das Gerät
    if (state == S_USB && !Serial.dtr()) go(tara.valid ? S_READY : S_NEED_TARA);
    if (state == S_WARMUP && (millis() - warmupStartMs) / 1000.0f >= cfg.warmupS) go(tara.valid ? S_READY : S_NEED_TARA);
    // Schlaf
    if (state != S_SLEEP && state != S_USB && cfg.sleepMin > 0 && !Serial.dtr() &&
        millis() - lastKeyMs > cfg.sleepMin * 60000.0f) enterSleep();
  }
  if (millis() - lastBat > 2000) {
    lastBat = millis();
    float v = readVbat();
    vbat = isnan(vbat) ? v : 0.8f * vbat + 0.2f * v;
  }
  handleLed();
  if (state == S_SLEEP) { delay(20); return; }
  if (infoText[0] && millis() > infoUntil) { infoText[0] = 0; redraw = true; }
  // Anzeige: Wechsel = ganz neu, sonst nur die Werte (während der Messung 4 x pro Sekunde)
  uint32_t period = state == S_MEASURING ? 250 : 1000;
  if (redraw) { redraw = false; drawScreen(true); lastDraw = millis(); }
  else if (millis() - lastDraw > period && (state == S_MEASURING || state == S_WARMUP || state == S_USB)) {
    drawScreen(false); lastDraw = millis();
  }
}
