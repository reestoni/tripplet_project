// Geschwindigkeit und Länge laufend (Port von live_speed.py + sensor_pair.find_delay)
#pragma once
#include "config.h"

struct DelayResult {
  bool found = false;
  float lag = 0;                              // Verschiebung B hinter A in Samples bei 50 kHz (+ = B später)
  float corr = 0;
};

class SpeedEstimator {
public:
  void reset(float spacingMm, float stopM);
  // Ein Block von BLOCK Rohpaaren ab Ring-Index `start` (Ring läuft um)
  void block(const uint32_t *ringBuf, uint32_t ringMask, uint32_t start);

  float speedMMin() const;                    // Mittel der gültigen Werte der letzten 0,5 s, NAN wenn keine
  float validRatioRecent() const;
  bool  noYarn() const { return validRatioRecent() < VALID_MIN; }
  float validRatio() const;                   // ab dem Start; NAN vor dem Start
  float meanSpeedMMin() const;
  float heldRatio() const;                    // Anteil F_HELD ab dem Start (evaluation.py "held")
  uint32_t jumpCount() const;

  // Verlauf (für speed.bin und die Auswertung)
  uint32_t n = 0;                             // Anzahl Blöcke
  float   *v;                                 // m/s, NAN vor dem Start ohne gültigen Wert
  float   *quality;                           // Korrelation, NAN wenn keine
  uint8_t *flags;
  uint8_t *valid;
  int8_t  *sign;

  int direction = 0;                          // +1 A vor B, -1 umgekehrt, 0 = noch nicht gestartet
  bool reversed = false;
  int64_t firstValidIndex = -1;               // Sample-Index des Starts
  double lengthM = 0;
  float lastV = NAN;                          // m/min
  bool stopReached = false;
  float spacingMm = 10.0f;
  float stopM = STOP_M_DEFAULT;
  float lastQuality = NAN;
  uint32_t overBlocks = 0;                    // Blöcke mit übersteuertem / dunklem Kanal (OVER_HI / OVER_LO)

private:
  float lagMin = 0, lagMax = 0;
  int revRun = 0;
};

// Kreuzkorrelation per FFT, exakt wie sensor_pair.find_delay (unbiased, z-normiert, Parabel)
DelayResult findDelay(const float *a, const float *b, int n, float mmPerSample, int maxLag, float center,
                      bool alsoOtherSign, float center2, DelayResult *second);

void speedSetup();                            // Twiddle-Tabelle
