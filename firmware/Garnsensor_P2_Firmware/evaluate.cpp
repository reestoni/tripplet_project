// Auswertung auf dem Teensy. Gleiche Schritte und Zahlen wie TrippleT:
//   evaluation.py   : Rauschen (MAD der Differenzen), tau -> Durchmesser, Position aus der Block-
//                     geschwindigkeit, 0,2-mm-Felder, A+B nach Rauschen gewichtet, 100 m ab 0,5 m
//   dty_analysis.py : Glättung (5 Punkte, Rand "nearest"), Otsu (256 Klassen), Hysterese
//                     (0,25 x Streuung unter T), kurze Runs (< 4 Punkte) verschmelzen, Knoten/m,
//                     Start-zu-Start-Abstände (CV), Knoten- und Offenstellenlängen
// Der RAM reicht nicht für 500 000 Werte x mehrere Arrays: alles läuft in Durchgängen über die
// SD-Karte; der Ringpuffer der Abtastung dient nach dem Lauf als Arbeitsspeicher.
#pragma GCC optimize ("O2")
#include <algorithm>
#include "evaluate.h"
#include <math.h>

static uint8_t *const SCRATCH = (uint8_t *)ring;          // 256 KB, nach dem Lauf frei
static const uint32_t READ_PAIRS = 8192;                   // 32 KB Lesepuffer
static uint32_t *const RBUF = (uint32_t *)SCRATCH;         // [0, 32 KB)

// ---------------------------------------------------------------------------------- Durchmesser
static double diameterMm(double tau, bool chA) {
  double x = 1.0 - tau;
  int n = chA ? cfg.nCurveA : cfg.nCurveB;
  const float *c = chA ? cfg.curveA : cfg.curveB;
  if (n > 0) {                                 // numpy.polyval: höchster Grad zuerst
    double y = 0;
    for (int i = 0; i < n; i++) y = y * x + c[i];
    return y;
  }
  return x * cfg.fieldMm;
}

// ---------------------------------------------------------------------------------- Rauschen
// evaluation._noise_codes: median(|d - median(d)|) x 1.4826 / sqrt 2 über die ersten 1 Mio Samples,
// d = erste Differenzen. Median über Histogramme (d ganzzahlig), exakt wie numpy (gerade Anzahl = Mittel).
static const int H1 = 4096;                    // d in [-4096, 4096], darüber auf den Rand gesetzt
static const int H2 = 4 * H1 + 1;              // 2|d - med| in [0, 4 H1]

static double kthFromHist(const uint32_t *h, int size, int offset, uint64_t k) {
  uint64_t c = 0;
  for (int i = 0; i < size; i++) { c += h[i]; if (c > k) return i - offset; }
  return size - 1 - offset;
}

static double medianFromHist(const uint32_t *h, int size, int offset, uint64_t m) {
  if (m % 2) return kthFromHist(h, size, offset, m / 2);
  return 0.5 * (kthFromHist(h, size, offset, m / 2 - 1) + kthFromHist(h, size, offset, m / 2));
}

static bool noiseCodes(uint64_t pairs, double &ncA, double &ncB) {
  uint64_t m = pairs < NOISE_SAMPLES ? pairs : NOISE_SAMPLES;
  if (m < 11) { ncA = ncB = 1.0; return true; }
  uint64_t nd = m - 1;
  uint32_t *hA = (uint32_t *)(SCRATCH + 32768), *hB = hA + H2;   // 2 x 64 KB
  for (int pass = 0; pass < 2; pass++) {
    double medA = 0, medB = 0;
    if (pass == 1) {
      medA = medianFromHist(hA, 2 * H1 + 1, H1, nd);
      medB = medianFromHist(hB, 2 * H1 + 1, H1, nd);
    }
    memset(hA, 0, 2 * H2 * sizeof(uint32_t));
    FsFile f = openRunFile("raw.bin", O_RDONLY);
    if (!f) return false;
    int prevA = -1, prevB = -1;
    uint64_t done = 0;
    while (done < m) {
      uint32_t want = (uint32_t)std::min<uint64_t>(READ_PAIRS, m - done);
      if (f.read(RBUF, want * 4) != (int)(want * 4)) { f.close(); return false; }
      for (uint32_t i = 0; i < want; i++) {
        int a = RBUF[i] & 0xFFFF, b = RBUF[i] >> 16;
        if (prevA >= 0) {
          int dA = a - prevA, dB = b - prevB;
          if (pass == 0) {
            hA[constrain(dA, -H1, H1) + H1]++;
            hB[constrain(dB, -H1, H1) + H1]++;
          } else {
            hA[min(H2 - 1, (int)lround(2.0 * fabs(dA - medA)))]++;
            hB[min(H2 - 1, (int)lround(2.0 * fabs(dB - medB)))]++;
          }
        }
        prevA = a; prevB = b;
      }
      done += want;
    }
    f.close();
  }
  double madA = medianFromHist(hA, H2, 0, nd) / 2.0 * 1.4826;
  double madB = medianFromHist(hB, H2, 0, nd) / 2.0 * 1.4826;
  ncA = fmax(madA / sqrt(2.0), 0.5);
  ncB = fmax(madB / sqrt(2.0), 0.5);
  return true;
}

// ---------------------------------------------------------------------------------- 0,2-mm-Raster
static const int W = 1024;                     // offene Felder (Kanalabstand 10 mm = 50 Felder)
struct BinWin {
  double *sA, *sB; uint32_t *cA, *cB;
};

struct LenRec { float d, da, db; uint8_t na, nb, pad[2]; };
static_assert(sizeof(LenRec) == 16, "LenRec 16 Byte");

struct Emitter {                               // schreibt length.bin + diam.f32, interpoliert leere Felder
  FsFile fl, fd;
  LenRec *lbuf; float *dbuf; int nl = 0, nd = 0;
  int64_t lastJ = -1; double lastVal = 0;
  int64_t pendStart = -1; uint32_t pend = 0;
  uint32_t have = 0, empty = 0;
  double sum = 0, sumA = 0, sumB = 0; uint32_t nA = 0, nB = 0;
  bool err = false;

  void flush() {
    if (nl) { if (fl.write(lbuf, nl * sizeof(LenRec)) != nl * sizeof(LenRec)) err = true; nl = 0; }
    if (nd) { if (fd.write(dbuf, nd * 4) != (size_t)nd * 4) err = true; nd = 0; }
  }
  void put(float d, float da, float db, uint32_t ca, uint32_t cb) {
    LenRec &r = lbuf[nl++];
    r.d = d; r.da = da; r.db = db; r.na = ca > 255 ? 255 : ca; r.nb = cb > 255 ? 255 : cb; r.pad[0] = r.pad[1] = 0;
    dbuf[nd++] = d;
    sum += d; have++;
    if (ca) { sumA += da; nA++; }
    if (cb) { sumB += db; nB++; }
    if (nl == 512 || nd == 2048) flush();
  }
  void bin(int64_t j, uint32_t ca, uint32_t cb, double da, double db, double comb) {
    if (ca + cb == 0) {                        // leer: warten, bis das nächste gefüllte Feld kommt
      if (!pend) pendStart = j;
      pend++;
      return;
    }
    if (pend) {                                // np.interp: linear, vor dem ersten Wert konstant
      for (uint32_t q = 0; q < pend; q++) {
        int64_t jp = pendStart + q;
        double v = lastJ < 0 ? comb : lastVal + (comb - lastVal) * (double)(jp - lastJ) / (double)(j - lastJ);
        put((float)v, NAN, NAN, 0, 0);
        empty++;
      }
      pend = 0;
    }
    put((float)comb, ca ? (float)da : NAN, cb ? (float)db : NAN, ca, cb);
    lastJ = j; lastVal = comb;
  }
};

// ---------------------------------------------------------------------------------- Knotenanalyse
// Gleitendes Mittel über 5 Punkte (MIN_SEG_PTS 4 -> ungerade 5), Rand = nächster Wert
struct SmoothReader {
  FsFile f; uint32_t n = 0;
  float *buf; uint32_t cap, start = 0, len = 0;
  int half = 2;
  bool open(float *b, uint32_t c, uint32_t points) {
    buf = b; cap = c; n = points; start = 0; len = 0;
    f = openRunFile("diam.f32", O_RDONLY);
    return (bool)f;
  }
  float raw(int64_t i) {
    if (i < 0) i = 0;
    if (i >= (int64_t)n) i = n - 1;
    if ((uint32_t)i < start || (uint32_t)i >= start + len) {
      start = (uint32_t)std::max<int64_t>(0, i - 8);
      f.seekSet((uint64_t)start * 4);
      uint32_t want = min(cap, n - start);
      len = f.read(buf, want * 4) / 4;
    }
    return buf[i - start];
  }
  double at(uint32_t i) {
    double s = 0;
    for (int d = -half; d <= half; d++) s += raw((int64_t)i + d);
    return s / (2 * half + 1);
  }
  void close() { f.close(); }
};

static double crossing(double y0, double y1, double level) {   // dty_analysis._linear_crossing
  double dy = y1 - y0;
  if (dy == 0) return 0.0;
  double t = (level - y0) / dy;
  return t < 0 ? 0 : (t > 1 ? 1 : t);
}

struct Seg { int label; uint32_t start, len; double xprev, xstart; };

struct RunStats {                              // letzte Stufe: verschmolzene Runs -> Längen, Starts
  EvalResult *r; double T;
  bool haveCur = false; int curLabel = 0; uint32_t curLen = 0;
  bool haveStart = false; double lastStart = 0;
  void close() {
    if (!haveCur) return;
    double mm = curLen * (double)STEP_MM;
    if (curLabel == 0) { r->kl.add(mm); r->knots++; } else r->open.add(mm);
  }
  void feed(int label, const Seg &s) {
    if (!haveCur) { haveCur = true; curLabel = label; curLen = s.len; return; }
    if (label == curLabel) { curLen += s.len; return; }
    close();
    if (curLabel == 1 && label == 0 && s.start > 0) {
      double st = (s.start - 1) + crossing(s.xprev, s.xstart, T);
      if (haveStart) r->ol.add((st - lastStart) * STEP_MM);
      lastStart = st; haveStart = true;
    }
    curLabel = label; curLen = s.len;
  }
};

struct Merger {                                // dty_analysis._merge_short_runs (min 4 Punkte)
  RunStats *out; int minPts;
  int count = 0; Seg first; int prevOut = -1;
  void emit(int label, const Seg &s) { out->feed(label, s); prevOut = label; }
  void feed(const Seg &s) {
    if (count == 0) { first = s; count = 1; return; }
    if (count == 1) {                          // erster Run: zu kurz -> Label des nächsten Runs
      emit(first.len < (uint32_t)minPts ? s.label : first.label, first);
    }
    count++;
    emit(s.len < (uint32_t)minPts ? prevOut : s.label, s);
  }
  void finish() { if (count == 1) emit(first.label, first); }
};

static void analyse(uint32_t N, EvalResult &r, ProgressFn progress) {
  if (N < 10) return;
  float *rb = (float *)SCRATCH;               // 16 K Werte = 64 KB
  SmoothReader sr;
  // 1. min / max des geglätteten Signals
  if (!sr.open(rb, 16384, N)) return;
  double mn = 1e300, mx = -1e300;
  for (uint32_t i = 0; i < N; i++) { double x = sr.at(i); if (x < mn) mn = x; if (x > mx) mx = x; }
  if (progress) progress("otsu", 0.25f);
  // 2. Otsu wie numpy.histogram(x, 256) + dty_analysis._otsu_threshold
  const int NB = 256;
  static uint32_t hist[NB];
  memset(hist, 0, sizeof(hist));
  double lo = mn, hi = mx;
  if (lo == hi) { lo -= 0.5; hi += 0.5; }
  double edges[NB + 1];
  double stepE = (hi - lo) / NB;
  for (int i = 0; i <= NB; i++) edges[i] = lo + i * stepE;
  edges[NB] = hi;
  double norm = NB / (hi - lo);
  for (uint32_t i = 0; i < N; i++) {
    double x = sr.at(i);
    int k = (int)((x - lo) * norm);
    if (k >= NB) k = NB - 1;
    if (k < 0) k = 0;
    if (x < edges[k]) k--;
    else if (k != NB - 1 && x >= edges[k + 1]) k++;
    hist[constrain(k, 0, NB - 1)]++;
  }
  double tot = 0; for (int i = 0; i < NB; i++) tot += hist[i];
  double omega = 0, mu = 0, muT = 0;
  for (int i = 0; i < NB; i++) muT += hist[i] / tot * (edges[i] + edges[i + 1]) / 2.0;
  double best = -1; int bk = 0;
  for (int i = 0; i < NB; i++) {
    double p = hist[i] / tot;
    omega += p; mu += p * (edges[i] + edges[i + 1]) / 2.0;
    double den = omega * (1 - omega);
    if (den == 0) continue;
    double s = (muT * omega - mu) * (muT * omega - mu) / den;
    if (s > best) { best = s; bk = i; }
  }
  double T = (edges[bk] + edges[bk + 1]) / 2.0;
  if (progress) progress("otsu", 0.5f);
  // 3. Hysterese-Breite: 0,25 x Streuung (ddof 0) der Werte unter T
  Stats below, all;
  for (uint32_t i = 0; i < N; i++) { double x = sr.at(i); all.add(x); if (x < T) below.add(x); }
  double sdBelow = below.n > 0 ? sqrt(below.m2 / below.n) : 0;
  double sdAll = all.n > 0 ? sqrt(all.m2 / all.n) : 0;
  double h = 0.25 * (below.n > 1 ? sdBelow : (0.1 * sdAll + 1e-9));
  r.threshold = (float)T; r.hyst = (float)h;
  if (progress) progress("knots", 0.75f);
  // 4. Hysterese -> Runs -> kurze verschmelzen -> Statistik
  RunStats rs; rs.r = &r; rs.T = T;
  Merger mg; mg.out = &rs; mg.minPts = MIN_SEG_PTS;
  double x0 = sr.at(0);
  int state = x0 > T ? 1 : 0;
  Seg cur = {state, 0, 0, NAN, x0};
  double prevX = x0;
  for (uint32_t i = 0; i < N; i++) {
    double x = i ? sr.at(i) : x0;
    if (state == 0 && x > T + h) state = 1;
    else if (state == 1 && x < T - h) state = 0;
    if (state != cur.label) {
      mg.feed(cur);
      cur.label = state; cur.start = i; cur.len = 0; cur.xprev = prevX; cur.xstart = x;
    }
    cur.len++;
    prevX = x;
  }
  mg.feed(cur);
  mg.finish();
  rs.close();
  sr.close();
  double totalM = N * (double)STEP_MM / 1000.0;
  r.fpm = totalM > 0 ? (float)(r.knots / totalM) : NAN;
}

// ---------------------------------------------------------------------------------- Ablauf
void evaluateRun(const SpeedEstimator &est, const Tara &t, uint64_t pairs, EvalResult &r, ProgressFn progress) {
  r = EvalResult();
  if (cfg.calibPlaceholder) r.flags |= EF_PLACEHOLDER;
  if (est.reversed) r.flags |= EF_REVERSED;
  if (est.jumpCount() > 0) r.flags |= EF_JUMPS;
  if (est.firstValidIndex < 0 || pairs == 0) {
    r.flags |= EF_NO_SPEED;
    strcpy(r.error, "no valid speed");
    return;
  }
  double spanA = t.leerA - t.darkA, spanB = t.leerB - t.darkB;
  if (spanA <= 100 || spanB <= 100) { strcpy(r.error, "empty value hardly above dark"); return; }
  if (progress) progress("noise", 0);
  double ncA, ncB;
  if (!noiseCodes(pairs, ncA, ncB)) { strcpy(r.error, "SD read error"); return; }
  r.noiseA = (float)((diameterMm(1.0 - ncA / spanA, true) - diameterMm(1.0, true)) * 1000.0);
  r.noiseB = (float)((diameterMm(1.0 - ncB / spanB, false) - diameterMm(1.0, false)) * 1000.0);
  r.heldRatio = est.heldRatio();
  if (r.heldRatio > 0.05f) r.flags |= EF_SPEED_HELD;
  int lead = est.direction >= 0 ? 1 : -1;
  r.direction = lead;

  // Arbeitsspeicher: Fenster der offenen Felder + Schreibpuffer
  BinWin w;
  w.sA = (double *)(SCRATCH + 32768);
  w.sB = w.sA + W;
  w.cA = (uint32_t *)(w.sB + W);
  w.cB = w.cA + W;
  Emitter em;
  em.lbuf = (LenRec *)(SCRATCH + 65536);
  em.dbuf = (float *)(SCRATCH + 65536 + 512 * sizeof(LenRec));
  em.fl = openRunFile("length.bin", O_WRONLY | O_CREAT | O_TRUNC);
  em.fd = openRunFile("diam.f32", O_WRONLY | O_CREAT | O_TRUNC);
  FsFile f = openRunFile("raw.bin", O_RDONLY);
  if (!em.fl || !em.fd || !f) { strcpy(r.error, "SD open error"); return; }
  memset(w.sA, 0, 2 * W * sizeof(double));
  memset(w.cA, 0, 2 * W * sizeof(uint32_t));

  const double waBase = 1.0 / fmax((double)r.noiseA, 1e-6) / fmax((double)r.noiseA, 1e-6);
  const double wbBase = 1.0 / fmax((double)r.noiseB, 1e-6) / fmax((double)r.noiseB, 1e-6);
  const int64_t endBin = (int64_t)FIRST_BIN + WANT_BINS;   // erstes Feld, das nicht mehr gebraucht wird
  int64_t nextFinal = 0, curA = -1, curB = -1;
  auto finalize = [&](int64_t upto) {          // Felder < upto sind fertig
    if (upto > endBin) upto = endBin;
    while (nextFinal < upto) {
      int s = nextFinal & (W - 1);
      if (nextFinal >= (int64_t)FIRST_BIN) {
        uint32_t ca = w.cA[s], cb = w.cB[s];
        double da = ca ? w.sA[s] / ca : 0, db = cb ? w.sB[s] / cb : 0;
        double wa = ca * waBase, wb = cb * wbBase;
        double comb = (wa + wb) > 0 ? (da * wa + db * wb) / (wa + wb) : NAN;
        em.bin(nextFinal - FIRST_BIN, ca, cb, da, db, comb);
      }
      w.sA[s] = w.sB[s] = 0; w.cA[s] = w.cB[s] = 0;
      nextFinal++;
    }
  };

  const double fs = FS_HZ;
  const uint32_t nb = (uint32_t)((pairs + BLOCK - 1) / BLOCK);
  const uint32_t i0 = (uint32_t)(est.firstValidIndex / BLOCK);
  float lastFinite = NAN;
  for (uint32_t k = 0; k < est.n; k++) if (!isnan(est.v[k])) lastFinite = est.v[k];
  const double spacing = cfg.spacingMm;
  const double darkA = t.darkA, darkB = t.darkB;
  double acc = 0;                              // Position am Anfang des aktuellen Blocks
  uint64_t idx = 0;
  bool done = false;
  f.seekSet((uint64_t)i0 * BLOCK * 4);         // vor dem Start keine Position -> gar nicht lesen
  idx = (uint64_t)i0 * BLOCK;
  for (uint32_t k = i0; k < nb && !done; k++) {
    float vk = k < est.n ? est.v[k] : lastFinite;
    double stepMm = isnan(vk) ? 0.0 : vk * 1000.0 / fs;
    double bpos = acc;
    uint64_t bEnd = std::min<uint64_t>((uint64_t)(k + 1) * BLOCK, pairs);
    while (idx < bEnd) {
      uint32_t want = (uint32_t)std::min<uint64_t>(READ_PAIRS, bEnd - idx);
      if (f.read(RBUF, want * 4) != (int)(want * 4)) { done = true; break; }
      for (uint32_t q = 0; q < want; q++) {
        double pos = bpos + (double)(idx + q - (uint64_t)k * BLOCK) * stepMm;
        uint32_t wv = RBUF[q];
        for (int ch = 0; ch < 2; ch++) {
          bool chA = ch == 0;
          bool leading = chA == (lead == 1);
          double pp = leading ? pos : pos - spacing;
          if (pp < 0) continue;
          int64_t bi = (int64_t)floor(pp / STEP_MM);
          if (bi >= (int64_t)N_BINS || bi >= endBin) continue;
          int64_t &cur = chA ? curA : curB;
          if (bi > cur) {
            cur = bi;
            int64_t need = bi - (W - 1);       // Fenster voll: ältere Felder abschliessen (kommt nicht vor)
            if (need > nextFinal) finalize(need);
            int64_t m = min(curA, curB);
            if (m > nextFinal) finalize(m);
          }
          if (bi < nextFinal) continue;
          int s = bi & (W - 1);
          double code = chA ? (double)(wv & 0xFFFF) : (double)(wv >> 16);
          double tau = chA ? (code - darkA) / spanA : (code - darkB) / spanB;
          double d = diameterMm(tau, chA) * 1000.0;
          if (chA) { w.sA[s] += d; w.cA[s]++; } else { w.sB[s] += d; w.cB[s]++; }
        }
      }
      idx += want;
      if (nextFinal >= endBin) { done = true; break; }   // 100 m beisammen, Reserve nicht mehr lesen
    }
    acc += stepMm * BLOCK;
    if (progress && (k & 15) == 0) progress("grid", 0.05f + 0.6f * (float)(k - i0) / max(1u, nb - i0));
  }
  f.close();
  finalize(max(curA, curB) + 1);                // Rest (kurzer Lauf)
  em.flush();
  em.fl.close(); em.fd.close();
  if (em.err) { strcpy(r.error, "SD write error"); return; }
  r.points = em.have;
  r.emptyBins = em.empty;
  if (em.have < WANT_BINS) r.flags |= EF_SHORT;
  if (em.empty) r.flags |= EF_EMPTY_BINS;
  r.lengthM = em.have * STEP_MM / 1000.0f;
  if (!em.have) { strcpy(r.error, "no data on the grid"); return; }
  r.meanUm = (float)(em.sum / em.have);
  r.meanA = em.nA ? (float)(em.sumA / em.nA) : NAN;
  r.meanB = em.nB ? (float)(em.sumB / em.nB) : NAN;
  if (progress) progress("knots", 0.7f);
  analyse(em.have, r, progress);
  r.ok = true;
}

int profileOverview(float *out, int n) {
  FsFile f = openRunFile("diam.f32", O_RDONLY);
  if (!f) return 0;
  uint32_t N = f.size() / 4;
  if (!N) { f.close(); return 0; }
  float *rb = (float *)SCRATCH;
  uint32_t per = max(1u, N / n);
  int k = 0; double s = 0; uint32_t c = 0, i = 0;
  while (i < N && k < n) {
    uint32_t want = min(16384u, N - i);
    int got = f.read(rb, want * 4) / 4;
    if (got <= 0) break;
    for (int q = 0; q < got && k < n; q++) {
      s += rb[q]; c++;
      if (c == per) { out[k++] = s / c; s = 0; c = 0; }
    }
    i += got;
  }
  f.close();
  return k;
}

static void jnum(char *b, size_t n, const char *key, double v, int dec, bool comma = true) {
  size_t l = strlen(b);
  if (isnan(v) || isinf(v)) snprintf(b + l, n - l, "%s\"%s\": null", comma ? ", " : "", key);
  else snprintf(b + l, n - l, "%s\"%s\": %.*f", comma ? ", " : "", key, dec, v);
}

bool resultJson(const EvalResult &r, char *b, size_t n) {
  static const char *names[] = {"short", "empty_bins", "speed_held", "no_speed", "reversed", "speed_jumps",
                                "overrun", "calibration_placeholder"};
  snprintf(b, n, "{\"ok\": %s, \"error\": \"%s\", \"flags\": [", r.ok ? "true" : "false", r.error);
  bool first = true;
  for (int i = 0; i < 8; i++) if (r.flags & (1 << i)) {
    size_t l = strlen(b);
    snprintf(b + l, n - l, "%s\"%s\"", first ? "" : ", ", names[i]);
    first = false;
  }
  size_t l = strlen(b);
  snprintf(b + l, n - l, "], \"step_mm\": 0.2, \"points\": %lu, \"empty_bins\": %lu, \"knots\": %lu, \"direction\": %d",
           (unsigned long)r.points, (unsigned long)r.emptyBins, (unsigned long)r.knots, r.direction);
  jnum(b, n, "length_m", r.lengthM, 3);
  jnum(b, n, "noise_a_um", r.noiseA, 3);
  jnum(b, n, "noise_b_um", r.noiseB, 3);
  jnum(b, n, "mean_um", r.meanUm, 2);
  jnum(b, n, "mean_a_um", r.meanA, 2);
  jnum(b, n, "mean_b_um", r.meanB, 2);
  jnum(b, n, "held_ratio", r.heldRatio, 3);
  jnum(b, n, "threshold_um", r.threshold, 3);
  jnum(b, n, "hysteresis_um", r.hyst, 3);
  jnum(b, n, "FPm", r.fpm, 3);
  jnum(b, n, "AvgFP", r.ol.avg() / 10.0, 4);
  jnum(b, n, "StdDevFP", r.ol.n ? r.ol.sd() / 10.0 : NAN, 4);
  jnum(b, n, "CV_FP", r.ol.cv(), 3);
  jnum(b, n, "AvgKL", r.kl.avg(), 4);
  jnum(b, n, "StdDevKL", r.kl.n ? r.kl.sd() : NAN, 4);
  jnum(b, n, "CV_KL", r.kl.cv(), 3);
  jnum(b, n, "maxKL", r.kl.mx(), 3);
  jnum(b, n, "AvgOL", r.open.avg(), 4);
  jnum(b, n, "StdDevOL", r.open.n ? r.open.sd() : NAN, 4);
  jnum(b, n, "CV_OL", r.open.cv(), 3);
  jnum(b, n, "maxOL", r.open.mx(), 3);
  l = strlen(b);
  snprintf(b + l, n - l, "}\n");
  return strlen(b) < n - 1;
}
