#include <algorithm>
#include "tft.h"
#include <SPI.h>
#include <stdarg.h>
#include <ILI9341_t3.h>                       // nur für die Schrift glcdfont (Bibliothek bleibt sonst ungenutzt)

extern "C" const unsigned char glcdfont[];

namespace tft {

static int pinCS, pinDC;
static SPISettings spiSet(30000000, MSBFIRST, SPI_MODE0);
static uint16_t lineBuf[W * 4];               // 4 Zeilen bzw. ein grosses Zeichen

uint16_t rgb(uint8_t r, uint8_t g, uint8_t b) { return ((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3); }

static inline void cmd(uint8_t c) {
  digitalWriteFast(pinDC, LOW);
  SPI1.transfer(c);
  digitalWriteFast(pinDC, HIGH);
}

static void command(uint8_t c, const uint8_t *data, int n) {
  SPI1.beginTransaction(spiSet);
  digitalWriteFast(pinCS, LOW);
  cmd(c);
  for (int i = 0; i < n; i++) SPI1.transfer(data[i]);
  digitalWriteFast(pinCS, HIGH);
  SPI1.endTransaction();
}

static const uint8_t INIT[] = {             // Befehl, Anzahl, Daten ... (Standardfolge ILI9341)
  0xEF, 3, 0x03, 0x80, 0x02,
  0xCF, 3, 0x00, 0xC1, 0x30,
  0xED, 4, 0x64, 0x03, 0x12, 0x81,
  0xE8, 3, 0x85, 0x00, 0x78,
  0xCB, 5, 0x39, 0x2C, 0x00, 0x34, 0x02,
  0xF7, 1, 0x20,
  0xEA, 2, 0x00, 0x00,
  0xC0, 1, 0x23,
  0xC1, 1, 0x10,
  0xC5, 2, 0x3E, 0x28,
  0xC7, 1, 0x86,
  0x36, 1, 0x28,                              // MADCTL: quer (320 x 240), BGR
  0x3A, 1, 0x55,                              // 16 Bit pro Pixel
  0xB1, 2, 0x00, 0x18,
  0xB6, 3, 0x08, 0x82, 0x27,
  0xF2, 1, 0x00,
  0x26, 1, 0x01,
  0xE0, 15, 0x0F, 0x31, 0x2B, 0x0C, 0x0E, 0x08, 0x4E, 0xF1, 0x37, 0x07, 0x10, 0x03, 0x0E, 0x09, 0x00,
  0xE1, 15, 0x00, 0x0E, 0x14, 0x03, 0x11, 0x07, 0x31, 0xC1, 0x48, 0x08, 0x0F, 0x0C, 0x31, 0x36, 0x0F,
  0x00
};

void begin(int cs, int dc, int rst) {
  pinCS = cs; pinDC = dc;
  pinMode(pinCS, OUTPUT); digitalWriteFast(pinCS, HIGH);
  pinMode(pinDC, OUTPUT); digitalWriteFast(pinDC, HIGH);
  SPI1.begin();                               // MOSI1 26, SCK1 27, MISO1 1 (Standardpins von SPI1)
  if (rst >= 0) {
    pinMode(rst, OUTPUT);
    digitalWrite(rst, HIGH); delay(5);
    digitalWrite(rst, LOW);  delay(20);
    digitalWrite(rst, HIGH); delay(150);
  }
  command(0x01, nullptr, 0); delay(150);      // Software-Reset
  const uint8_t *p = INIT;
  while (*p) { uint8_t c = *p++, n = *p++; command(c, p, n); p += n; }
  command(0x11, nullptr, 0); delay(120);      // Schlaf aus
  command(0x29, nullptr, 0);                  // Anzeige an
}

void sleep(bool on) {
  if (on) { command(0x28, nullptr, 0); command(0x10, nullptr, 0); delay(5); }
  else { command(0x11, nullptr, 0); delay(120); command(0x29, nullptr, 0); }
}

static void window(int x0, int y0, int x1, int y1) {
  cmd(0x2A); SPI1.transfer16(x0); SPI1.transfer16(x1);
  cmd(0x2B); SPI1.transfer16(y0); SPI1.transfer16(y1);
  cmd(0x2C);
}

static bool clip(int &x, int &y, int &w, int &h) {
  if (x < 0) { w += x; x = 0; }
  if (y < 0) { h += y; y = 0; }
  if (x + w > W) w = W - x;
  if (y + h > H) h = H - y;
  return w > 0 && h > 0;
}

static void push(const uint16_t *px, uint32_t n) {   // Pixel schon in Byte-Reihenfolge des Displays
  SPI1.transfer(px, nullptr, n * 2);
}

static inline uint16_t sw(uint16_t c) { return (c >> 8) | (c << 8); }

void fillRect(int x, int y, int w, int h, uint16_t c) {
  if (!clip(x, y, w, h)) return;
  uint32_t total = (uint32_t)w * h;
  uint32_t chunk = std::min<uint32_t>(total, sizeof(lineBuf) / 2);
  uint16_t s = sw(c);
  for (uint32_t i = 0; i < chunk; i++) lineBuf[i] = s;
  SPI1.beginTransaction(spiSet);
  digitalWriteFast(pinCS, LOW);
  window(x, y, x + w - 1, y + h - 1);
  while (total) { uint32_t n = min(total, chunk); push(lineBuf, n); total -= n; }
  digitalWriteFast(pinCS, HIGH);
  SPI1.endTransaction();
}

void fillScreen(uint16_t c) { fillRect(0, 0, W, H, c); }
void hline(int x, int y, int w, uint16_t c) { fillRect(x, y, w, 1, c); }
void vline(int x, int y, int h, uint16_t c) { fillRect(x, y, 1, h, c); }
void pixel(int x, int y, uint16_t c) { fillRect(x, y, 1, 1, c); }
void rect(int x, int y, int w, int h, uint16_t c) {
  hline(x, y, w, c); hline(x, y + h - 1, w, c); vline(x, y, h, c); vline(x + w - 1, y, h, c);
}

void line(int x0, int y0, int x1, int y1, uint16_t c) {
  if (x0 == x1) { vline(x0, min(y0, y1), abs(y1 - y0) + 1, c); return; }
  if (y0 == y1) { hline(min(x0, x1), y0, abs(x1 - x0) + 1, c); return; }
  int dx = abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -abs(y1 - y0), sy = y0 < y1 ? 1 : -1, err = dx + dy;
  while (true) {
    pixel(x0, y0, c);
    if (x0 == x1 && y0 == y1) break;
    int e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

static void drawChar(int x, int y, unsigned char ch, uint16_t fg, uint16_t bg, int s) {
  int cw = 6 * s, chh = 8 * s;
  if (x + cw <= 0 || y + chh <= 0 || x >= W || y >= H) return;
  uint16_t f = sw(fg), b = sw(bg);
  for (int col = 0; col < 6; col++) {
    uint8_t bits = col < 5 ? glcdfont[ch * 5 + col] : 0;
    for (int row = 0; row < 8; row++) {
      uint16_t c = (bits >> row) & 1 ? f : b;
      for (int dy = 0; dy < s; dy++)
        for (int dx = 0; dx < s; dx++) lineBuf[(row * s + dy) * cw + col * s + dx] = c;
    }
  }
  if (x < 0 || y < 0 || x + cw > W || y + chh > H) {       // am Rand: Pixel einzeln (selten)
    for (int yy = 0; yy < chh; yy++)
      for (int xx = 0; xx < cw; xx++) {
        int px = x + xx, py = y + yy;
        if (px >= 0 && py >= 0 && px < W && py < H) pixel(px, py, sw(lineBuf[yy * cw + xx]));
      }
    return;
  }
  SPI1.beginTransaction(spiSet);
  digitalWriteFast(pinCS, LOW);
  window(x, y, x + cw - 1, y + chh - 1);
  push(lineBuf, cw * chh);
  digitalWriteFast(pinCS, HIGH);
  SPI1.endTransaction();
}

void text(int x, int y, const char *s, uint16_t fg, uint16_t bg, int size) {
  if (size < 1) size = 1;
  if (size > 5) size = 5;                     // Puffer: 30 x 40 Pixel
  for (; *s; s++) {
    unsigned char c = (unsigned char)*s;
    if (c == 0xB0) c = 0xF8;                  // "°" im Latin-1 -> Zeichen der Schrift
    drawChar(x, y, c, fg, bg, size);
    x += 6 * size;
  }
}

void textf(int x, int y, uint16_t fg, uint16_t bg, int size, const char *fmt, ...) {
  char b[64];
  va_list ap; va_start(ap, fmt);
  vsnprintf(b, sizeof(b), fmt, ap);
  va_end(ap);
  text(x, y, b, fg, bg, size);
}

int textWidth(const char *s, int size) { return (int)strlen(s) * 6 * size; }

void textCentered(int y, const char *s, uint16_t fg, uint16_t bg, int size) {
  text((W - textWidth(s, size)) / 2, y, s, fg, bg, size);
}
}  // namespace tft
