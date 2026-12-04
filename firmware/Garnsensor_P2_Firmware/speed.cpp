// Geschwindigkeit wie live_speed.py: pro 0,1 s Block auf 50 kHz mitteln, gleitendes Mittel über
// 200 mm abziehen, z-normieren, Kreuzkorrelation per FFT (unbiased), Peak je Richtung im Suchbereich
// 30–1200 m/min, Parabel zwischen den Punkten. v = Kanalabstand / Verzögerung.
#pragma GCC optimize ("O2")
#include "speed.h"
#include <math.h>

// ---- FFT: 16384 Punkte komplex (2 x 5000 -> nächste Zweierpotenz), radix 2, in place ----
static const int FFT_N = 16384;
static const int FFT_LOG = 14;
static float fftBuf[2 * FFT_N];               // re, im abwechselnd (128 KB, RAM1)
DMAMEM static float twCos[FFT_N / 2];
DMAMEM static float twSin[FFT_N / 2];
static float decA[NDEC], decB[NDEC];

// Verlauf (RAM1)
static float   hV[MAX_BLOCKS];
static float   hQ[MAX_BLOCKS];
static uint8_t hF[MAX_BLOCKS];
static uint8_t hValid[MAX_BLOCKS];
static int8_t  hSign[MAX_BLOCKS];

void speedSetup() {
  for (int k = 0; k < FFT_N / 2; k++) {
    double w = -2.0 * M_PI * k / FFT_N;
    twCos[k] = (float)cos(w);
    twSin[k] = (float)sin(w);
  }
}

static void fft(float *d) {                   // Vorwärts (e^-i), ohne Skalierung
  // Bit-Umkehr
  for (int i = 1, j = 0; i < FFT_N; i++) {
    int bit = FFT_N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      float tr = d[2 * i], ti = d[2 * i + 1];
      d[2 * i] = d[2 * j]; d[2 * i + 1] = d[2 * j + 1];
      d[2 * j] = tr; d[2 * j + 1] = ti;
    }
  }
  for (int len = 2, step = FFT_N / 2; len <= FFT_N; len <<= 1, step >>= 1) {
    int half = len >> 1;
    for (int i = 0; i < FFT_N; i += len) {
      for (int k = 0; k < half; k++) {
        float wr = twCos[k * step], wi = twSin[k * step];
        float *u = d + 2 * (i + k), *v = d + 2 * (i + k + half);
        float xr = v[0] * wr - v[1] * wi;
        float xi = v[0] * wi + v[1] * wr;
        v[0] = u[0] - xr; v[1] = u[1] - xi;
        u[0] += xr;       u[1] += xi;
      }
    }
  }
}

// sensor_pair._detrend: gleitendes Mittel der Breite k ("valid", Ränder mit erstem/letztem Mittel),
// abziehen, dann (y - mean) / std (ddof 0). Schreibt nach out[0], out[2], ... (Schrittweite 2).
static void detrend(const float *y, int n, int k, float *out) {
  if (k > 1 && n > k) {
    int nm = n - k + 1;
    int padL = (n - nm) / 2;
    double s = 0;
    for (int i = 0; i < k; i++) s += y[i];
    int j = 0;                                // Fensteranfang
    for (int i = 0; i < n; i++) {
      int want = i - padL;
      if (want < 0) want = 0;
      if (want > nm - 1) want = nm - 1;
      while (j < want) { s += (double)y[j + k] - y[j]; j++; }
      out[2 * i] = (float)((double)y[i] - s / k);
    }
  } else {
    for (int i = 0; i < n; i++) out[2 * i] = y[i];
  }
  double m = 0;
  for (int i = 0; i < n; i++) m += out[2 * i];
  m /= n;
  double v = 0;
  for (int i = 0; i < n; i++) { double d = out[2 * i] - m; v += d * d; }
  double sd = sqrt(v / n);
  for (int i = 0; i < n; i++) out[2 * i] = sd > 0 ? (float)((out[2 * i] - m) / sd) : 0.0f;
}

// Korrelationswert zur Verschiebung lag (nach der inversen FFT, unbiased geteilt)
static inline float corrAt(int lag, int n) {
  int idx = lag >= 0 ? lag : FFT_N + lag;
  return fftBuf[2 * idx] / (float)FFT_N / (float)(n - (lag < 0 ? -lag : lag));
}

static DelayResult searchWindow(int n, int maxLag, float center) {
  DelayResult r;
  int minOverlap = max(64, n / 4);
  int lo = (int)ceilf(center - maxLag), hi = (int)floorf(center + maxLag);
  if (lo < -(n - minOverlap)) lo = -(n - minOverlap);
  if (hi > n - minOverlap) hi = n - minOverlap;
  if (lo > hi) return r;
  int best = lo; float bv = -1e30f;
  for (int l = lo; l <= hi; l++) {
    float c = corrAt(l, n);
    if (c > bv) { bv = c; best = l; }
  }
  r.found = true;
  r.corr = bv;
  r.lag = (float)best;
  if (best - 1 >= lo && best + 1 <= hi) {
    float y0 = corrAt(best - 1, n), y1 = bv, y2 = corrAt(best + 1, n);
    float den = y0 - 2 * y1 + y2;
    if (den < 0) {
      float d = 0.5f * (y0 - y2) / den;
      if (d < -0.5f) d = -0.5f;
      if (d > 0.5f) d = 0.5f;
      r.lag += d;
    }
  }
  return r;
}

DelayResult findDelay(const float *a, const float *b, int n, float mmPerSample, int maxLag, float center,
                      bool alsoOtherSign, float center2, DelayResult *second) {
  DelayResult none;
  if (n < 64 || 2 * n > FFT_N) return none;
  int k = (int)lroundf(DETREND_MM / fmaxf(mmPerSample, 1e-6f));
  if (k < 3) k = 3;
  // z = x + i y in einem komplexen FFT
  memset(fftBuf, 0, sizeof(fftBuf));
  detrend(a, n, k, fftBuf);
  detrend(b, n, k, fftBuf + 1);
  fft(fftBuf);
  // X = (Z[k] + conj Z[N-k]) / 2, Y = (Z[k] - conj Z[N-k]) / 2i, C = conj(X) * Y; danach conj(C) für die inverse
  for (int i = 0; i <= FFT_N / 2; i++) {
    int j = (FFT_N - i) & (FFT_N - 1);
    float zr = fftBuf[2 * i], zi = fftBuf[2 * i + 1];
    float wr = fftBuf[2 * j], wi = fftBuf[2 * j + 1];
    // für Index i
    float xr = 0.5f * (zr + wr), xi = 0.5f * (zi - wi);
    float yr = 0.5f * (zi + wi), yi = -0.5f * (zr - wr);
    float cr = xr * yr + xi * yi, ci = xr * yi - xi * yr;      // conj(X)*Y
    // für Index j (X[j] = conj X[i], Y[j] = conj Y[i]) -> C[j] = conj C[i]
    fftBuf[2 * i] = cr;  fftBuf[2 * i + 1] = -ci;              // conj(C[i])
    if (j != i) { fftBuf[2 * j] = cr; fftBuf[2 * j + 1] = ci; } // conj(C[j]) = C[i]
  }
  fft(fftBuf);                                // FFT(conj C) = N * conj(IFFT C); Realteil reicht
  DelayResult r = searchWindow(n, maxLag, center);
  if (alsoOtherSign && second) *second = searchWindow(n, maxLag, center2);
  return r;
}

// ---------------------------------------------------------------------------------------------
void SpeedEstimator::reset(float spacing, float stop) {
  spacingMm = spacing; stopM = stop;
  v = hV; quality = hQ; flags = hF; valid = hValid; sign = hSign;
  n = 0; direction = 0; reversed = false; firstValidIndex = -1; lengthM = 0;
  lastV = NAN; stopReached = false; revRun = 0; lastQuality = NAN; overBlocks = 0;
  float fsC = FS_HZ / DECIMATE;
  lagMin = spacingMm / (V_MAX / 60.0f * 1000.0f) * fsC / 1.15f;
  lagMax = spacingMm / (V_MIN / 60.0f * 1000.0f) * fsC * 1.15f;
}

void SpeedEstimator::block(const uint32_t *rb, uint32_t mask, uint32_t start) {
  if (n >= MAX_BLOCKS) { stopReached = true; return; }
  float fsC = FS_HZ / DECIMATE;
  uint32_t mn = 0xFFFF, mx = 0;
  for (uint32_t i = 0; i < NDEC; i++) {
    uint32_t sa = 0, sb = 0;
    for (int q = 0; q < DECIMATE; q++) {
      uint32_t w = rb[(start + i * DECIMATE + q) & mask];
      uint32_t a = w & 0xFFFF, b = w >> 16;
      sa += a; sb += b;
      mn = min(mn, min(a, b)); mx = max(mx, max(a, b));
    }
    decA[i] = sa / (float)DECIMATE;
    decB[i] = sb / (float)DECIMATE;
  }
  if (mx > OVER_HI || mn < OVER_LO) overBlocks++;
  float vGuess = isnan(lastV) ? ASSUMED_SPEED : lastV;
  float mmPerSample = vGuess / 60.0f * 1000.0f / fsC;
  float half = (lagMax - lagMin) / 2.0f;
  int maxLag = (int)ceilf(half) + 1;
  DelayResult r2;
  DelayResult r1 = findDelay(decA, decB, NDEC, mmPerSample, maxLag, +(lagMin + half), true, -(lagMin + half), &r2);
  DelayResult r = r1;
  if (!r1.found || (r2.found && r2.corr > r1.corr)) r = r2;

  uint8_t flag = 0;
  float vNew = NAN; int sg = 0;
  if (r.found && r.corr >= MIN_QUALITY && r.lag != 0.0f) {
    float vTry = spacingMm / fabsf(r.lag / fsC) / 1000.0f * 60.0f;
    if (vTry >= V_MIN * 0.97f && vTry <= V_MAX * 1.03f) { vNew = vTry; sg = r.lag > 0 ? 1 : -1; }
    else flag |= F_RANGE;
  }
  if (!isnan(vNew) && direction && sg != direction) {
    flag |= F_REVERSED;
    if (++revRun >= START_BLOCKS) reversed = true;
    vNew = NAN;
  } else if (!isnan(vNew)) {
    revRun = 0;
  }
  bool ok = !isnan(vNew);
  uint32_t i = n;
  quality[i] = r.found ? r.corr : NAN;
  lastQuality = quality[i];
  valid[i] = ok;
  flags[i] = flag | (ok ? 0 : F_HELD);
  sign[i] = sg;
  n++;
  if (!direction) {
    v[i] = ok ? vNew / 60.0f : NAN;
    if (ok) lastV = vNew;
    int j = (int)i - START_BLOCKS + 1;
    if (j >= 0) {
      bool all = true;
      for (int q = j; q <= (int)i; q++) if (!valid[q] || sign[q] != sign[i]) all = false;
      if (all) {
        float vs[START_BLOCKS];
        for (int q = 0; q < START_BLOCKS; q++) vs[q] = v[j + q] * 60.0f;
        // Median von 3 (START_BLOCKS = 3)
        float a0 = vs[0], a1 = vs[1], a2 = vs[2];
        float med = fmaxf(fminf(a0, a1), fminf(fmaxf(a0, a1), a2));
        bool close = true;
        for (int q = 0; q < START_BLOCKS; q++) if (fabsf(vs[q] - med) > START_TOL * med) close = false;
        if (close) {
          direction = sign[i];
          firstValidIndex = (int64_t)j * BLOCK;
          double s = 0;
          for (int q = 0; q < START_BLOCKS; q++) s += vs[q];
          lengthM = s / 60.0 * BLOCK_S;
        }
      }
    }
    for (int q = max(0, (int)i - START_BLOCKS + 1); q <= (int)i; q++)
      if (!direction) flags[q] |= F_HELD;
  } else {
    if (ok) {
      if (!isnan(lastV) && fabsf(vNew - lastV) > JUMP_TOL * lastV) flags[i] |= F_JUMP;
      lastV = vNew;
    }
    float use = ok ? vNew : lastV;
    v[i] = isnan(use) ? NAN : use / 60.0f;
    if (!isnan(use)) lengthM += use / 60.0 * BLOCK_S;
  }
  if (stopM > 0 && lengthM >= stopM) stopReached = true;
}

float SpeedEstimator::speedMMin() const {
  int k = (int)lroundf(AVG_S / BLOCK_S);
  double s = 0; int c = 0;
  for (int i = max(0, (int)n - k); i < (int)n; i++) if (valid[i]) { s += v[i] * 60.0; c++; }
  return c ? (float)(s / c) : NAN;
}

float SpeedEstimator::validRatioRecent() const {
  int k = (int)lroundf(VALID_WINDOW_S / BLOCK_S);
  int c = 0, m = 0;
  for (int i = max(0, (int)n - k); i < (int)n; i++) { m++; c += valid[i]; }
  return m ? (float)c / m : 0.0f;
}

float SpeedEstimator::validRatio() const {
  if (firstValidIndex < 0) return NAN;
  uint32_t i0 = firstValidIndex / BLOCK, c = 0;
  for (uint32_t i = i0; i < n; i++) c += valid[i];
  return n > i0 ? (float)c / (n - i0) : NAN;
}

float SpeedEstimator::meanSpeedMMin() const {
  uint32_t i0 = firstValidIndex < 0 ? 0 : firstValidIndex / BLOCK;
  double s = 0; uint32_t c = 0;
  for (uint32_t i = i0; i < n; i++) if (valid[i]) { s += v[i] * 60.0; c++; }
  return c ? (float)(s / c) : NAN;
}

float SpeedEstimator::heldRatio() const {
  if (firstValidIndex < 0) return NAN;
  uint32_t i0 = firstValidIndex / BLOCK, c = 0;
  for (uint32_t i = i0; i < n; i++) c += (flags[i] & F_HELD) ? 1 : 0;
  return n > i0 ? (float)c / (n - i0) : 0.0f;
}

uint32_t SpeedEstimator::jumpCount() const {
  uint32_t c = 0;
  for (uint32_t i = 0; i < n; i++) c += (flags[i] & F_JUMP) ? 1 : 0;
  return c;
}
