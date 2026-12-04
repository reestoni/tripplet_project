// Auswertung nach dem Lauf, direkt auf dem Teensy (Port von evaluation.py + dty_analysis.analyze_series)
#pragma once
#include "config.h"
#include "speed.h"
#include "adc.h"
#include "storage.h"

enum EvalFlag : uint16_t {
  EF_SHORT = 1, EF_EMPTY_BINS = 2, EF_SPEED_HELD = 4, EF_NO_SPEED = 8, EF_REVERSED = 16,
  EF_JUMPS = 32, EF_OVERRUN = 64, EF_PLACEHOLDER = 128,
};

struct Stats {                                // wie dty_analysis._stats (sd mit ddof 1, cv in %)
  uint32_t n = 0; double mean = 0, m2 = 0, max = -1e300;
  void add(double x) { n++; double d = x - mean; mean += d / n; m2 += d * (x - mean); if (x > max) max = x; }
  double sd() const { return n > 1 ? sqrt(m2 / (n - 1)) : 0.0; }
  double cv() const { return (n && mean > 0) ? 100.0 * sd() / mean : NAN; }
  double avg() const { return n ? mean : NAN; }
  double mx() const { return n ? max : NAN; }
};

struct EvalResult {
  bool ok = false;
  char error[64] = "";
  uint16_t flags = 0;
  float lengthM = 0;                          // ausgewertete Länge (100 m, kürzer = EF_SHORT)
  uint32_t points = 0;
  uint32_t emptyBins = 0;
  float noiseA = NAN, noiseB = NAN;           // µm
  float meanUm = NAN, meanA = NAN, meanB = NAN;
  float heldRatio = NAN;
  int direction = 1;
  // Knoten (YarnScope-Namen)
  float threshold = NAN, hyst = NAN;
  uint32_t knots = 0;
  float fpm = NAN;                            // Knoten pro m
  Stats ol, kl, open;                         // Start-zu-Start (mm), Knotenlänge (mm), Offenstelle (mm)
};

typedef void (*ProgressFn)(const char *phase, float frac);

// Ganze Auswertung: Rauschen, 0,2-mm-Raster (length.bin, diam.f32), Knotenanalyse, result.json
void evaluateRun(const SpeedEstimator &est, const Tara &t, uint64_t pairs, EvalResult &r, ProgressFn progress);

// Für die Anzeige: Durchmesser-Profil grob (n Werte Mittel über die ganze Länge), aus diam.f32
int profileOverview(float *out, int n);

bool resultJson(const EvalResult &r, char *buf, size_t n);
