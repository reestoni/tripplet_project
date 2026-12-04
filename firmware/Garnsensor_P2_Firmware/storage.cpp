#include "storage.h"

Settings cfg;
SdFs sd;
bool sdOk = false;
char runDir[24] = "";
uint32_t runNumber = 0;
static FsFile rawFile;

static const char *CONFIG_PATH = "/GS/CONFIG.TXT";
static const char *NEXT_PATH = "/GS/NEXT.TXT";
static const uint64_t PREALLOC = 200ull * 1024 * 1024;   // 200 MB = ca. 250 s; danach wächst die Datei normal

bool storageBegin() {
  sdOk = sd.begin(SdioConfig(FIFO_SDIO));
  if (sdOk && !sd.exists("/GS")) sd.mkdir("/GS");
  return sdOk;
}

static int parseCurve(const char *v, float *c) {
  // "a,b" oder "a,b,c" -> Koeffizienten, leer = keine Kurve
  int n = 0;
  const char *p = v;
  while (*p && n < 3) {
    char *end;
    float f = strtof(p, &end);
    if (end == p) break;
    c[n++] = f;
    p = end;
    while (*p == ',' || *p == ' ') p++;
  }
  return n;
}

bool setSetting(const char *key, const char *value) {
  if (!strcasecmp(key, "spacing_mm")) cfg.spacingMm = atof(value);
  else if (!strcasecmp(key, "field_mm")) cfg.fieldMm = atof(value);
  else if (!strcasecmp(key, "curve_a")) cfg.nCurveA = parseCurve(value, cfg.curveA);
  else if (!strcasecmp(key, "curve_b")) cfg.nCurveB = parseCurve(value, cfg.curveB);
  else if (!strcasecmp(key, "calib_placeholder")) cfg.calibPlaceholder = atoi(value) != 0;
  else if (!strcasecmp(key, "calib_source")) { strncpy(cfg.calibSource, value, sizeof(cfg.calibSource) - 1); }
  else if (!strcasecmp(key, "stop_m")) cfg.stopM = atof(value);
  else if (!strcasecmp(key, "max_s")) cfg.maxS = atof(value);
  else if (!strcasecmp(key, "sleep_min")) cfg.sleepMin = atof(value);
  else if (!strcasecmp(key, "warmup_s")) cfg.warmupS = atof(value);
  else if (!strcasecmp(key, "backlight")) cfg.backlight = constrain(atoi(value), 10, 255);
  else return false;
  // Plausibilität: nichts Unsinniges übernehmen
  if (cfg.spacingMm < 2 || cfg.spacingMm > 50) cfg.spacingMm = 10.0f;
  if (cfg.fieldMm < 0.5f || cfg.fieldMm > 5) cfg.fieldMm = 2.0f;
  if (cfg.stopM < 1 || cfg.stopM > 1000) cfg.stopM = STOP_M_DEFAULT;
  if (cfg.maxS < 10 || cfg.maxS > 900) cfg.maxS = MAX_S_DEFAULT;
  if (cfg.warmupS < 0 || cfg.warmupS > 900) cfg.warmupS = 60;
  return true;
}

void loadSettings() {
  if (!sdOk) return;
  FsFile f = sd.open(CONFIG_PATH, O_RDONLY);
  if (!f) { saveSettings(); return; }          // erste Inbetriebnahme: Datei mit Standardwerten anlegen
  char line[96];
  while (f.available()) {
    int n = f.fgets(line, sizeof(line));
    if (n <= 0) break;
    char *c = strchr(line, '#'); if (c) *c = 0;
    char *eq = strchr(line, '=');
    if (!eq) continue;
    *eq = 0;
    char *k = line, *v = eq + 1;
    while (*k == ' ') k++;
    for (char *e = k + strlen(k); e > k && (e[-1] == ' '); ) *--e = 0;
    while (*v == ' ') v++;
    for (char *e = v + strlen(v); e > v && (e[-1] == '\r' || e[-1] == '\n' || e[-1] == ' '); ) *--e = 0;
    setSetting(k, v);
  }
  f.close();
}

static void curveText(char *o, size_t n, const float *c, int k) {
  o[0] = 0;
  for (int i = 0; i < k; i++) {
    size_t l = strlen(o);
    snprintf(o + l, n - l, i ? ",%.8g" : "%.8g", c[i]);
  }
}

void settingsText(char *out, size_t n) {
  char ca[64], cb[64];
  curveText(ca, sizeof(ca), cfg.curveA, cfg.nCurveA);
  curveText(cb, sizeof(cb), cfg.curveB, cfg.nCurveB);
  snprintf(out, n,
           "spacing_mm=%.4f\nfield_mm=%.4f\ncurve_a=%s\ncurve_b=%s\ncalib_source=%s\ncalib_placeholder=%d\n"
           "stop_m=%.2f\nmax_s=%.0f\nsleep_min=%.1f\nwarmup_s=%.0f\nbacklight=%d\n",
           cfg.spacingMm, cfg.fieldMm, ca, cb, cfg.calibSource, cfg.calibPlaceholder ? 1 : 0,
           cfg.stopM, cfg.maxS, cfg.sleepMin, cfg.warmupS, cfg.backlight);
}

bool saveSettings() {
  if (!sdOk) return false;
  char buf[512];
  settingsText(buf, sizeof(buf));
  FsFile f = sd.open(CONFIG_PATH, O_WRONLY | O_CREAT | O_TRUNC);
  if (!f) return false;
  f.print("# Garnsensor P2 - Einstellungen (key=value). Kurven: Polynom in x = 1 - tau, hoechster Grad zuerst.\n");
  f.write(buf, strlen(buf));
  f.close();
  return true;
}

static uint32_t readNext() {
  FsFile f = sd.open(NEXT_PATH, O_RDONLY);
  uint32_t n = 1;
  if (f) { char b[16] = {0}; f.read(b, sizeof(b) - 1); n = max(1ul, strtoul(b, nullptr, 10)); f.close(); }
  return n;
}

uint32_t lastRunNumber() {
  if (!sdOk) return 0;
  uint32_t n = readNext();
  return n > 1 ? n - 1 : 0;
}

bool runOpen() {
  if (!sdOk) return false;
  uint32_t n = readNext();
  for (int tries = 0; tries < 1000; tries++, n++) {
    snprintf(runDir, sizeof(runDir), "/GS/M%05lu", (unsigned long)n);
    if (!sd.exists(runDir)) break;            // vorhandene Messungen nie überschreiben
  }
  if (!sd.mkdir(runDir)) return false;
  runNumber = n;
  FsFile f = sd.open(NEXT_PATH, O_WRONLY | O_CREAT | O_TRUNC);
  if (f) { f.print(n + 1); f.close(); }
  char p[40];
  snprintf(p, sizeof(p), "%s/raw.bin", runDir);
  rawFile = sd.open(p, O_RDWR | O_CREAT | O_TRUNC);
  if (!rawFile) return false;
  rawFile.preAllocate(PREALLOC);              // zusammenhängend = schnelles, gleichmässiges Schreiben
  return true;
}

bool runWriteRaw(const void *data, size_t bytes) {
  return rawFile.write(data, bytes) == bytes;
}

void runCloseRaw(uint64_t pairs) {
  if (!rawFile) return;
  rawFile.truncate(pairs * 4);                // vorbelegten Rest freigeben
  rawFile.close();
}

FsFile openRunFile(const char *name, oflag_t flags) {
  char p[48];
  snprintf(p, sizeof(p), "%s/%s", runDir, name);
  return sd.open(p, flags);
}

bool writeTextFile(const char *name, const char *text) {
  FsFile f = openRunFile(name, O_WRONLY | O_CREAT | O_TRUNC);
  if (!f) return false;
  size_t n = strlen(text);
  bool ok = f.write(text, n) == n;
  f.close();
  return ok;
}
