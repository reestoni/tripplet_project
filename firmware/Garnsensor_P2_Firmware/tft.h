// Schlanker Treiber für das 2,8"-Display (ILI9341, 320 x 240) an SPI1.
// Warum eigener Treiber: ILI9341_t3 benutzt auf dem Teensy 4 fest SPI0 – dort laufen bei uns die ADCs
// mit 200 kHz in der ISR. Die Schrift (glcdfont, 5 x 7) kommt aus der Teensy-Bibliothek ILI9341_t3.
#pragma once
#include <Arduino.h>

namespace tft {
const int W = 320, H = 240;

// Farben RGB565
const uint16_t BLACK = 0x0000, WHITE = 0xFFFF, GREY = 0x8410, DARKGREY = 0x39E7;
const uint16_t NAVY = 0x1925;                 // #1B232C (Heberlein Dunkelblau)
const uint16_t GREEN = 0x1CC7;                // #1D983A
const uint16_t LIGHTGREEN = 0xE77D;           // #E7EFE8
const uint16_t RED = 0xF800, ORANGE = 0xFD20, YELLOW = 0xFFE0, BLUE = 0x3D9F, CYAN = 0x07FF;

uint16_t rgb(uint8_t r, uint8_t g, uint8_t b);
void begin(int csPin, int dcPin, int rstPin);
void sleep(bool on);                          // Display-Schlaf (Befehle 0x10 / 0x11)
void fillRect(int x, int y, int w, int h, uint16_t c);
void fillScreen(uint16_t c);
void hline(int x, int y, int w, uint16_t c);
void vline(int x, int y, int h, uint16_t c);
void rect(int x, int y, int w, int h, uint16_t c);
void pixel(int x, int y, uint16_t c);
void line(int x0, int y0, int x1, int y1, uint16_t c);
// Text: Grösse 1 = 6 x 8 Pixel pro Zeichen. Hintergrund wird mitgezeichnet (kein Flackern).
void text(int x, int y, const char *s, uint16_t fg, uint16_t bg, int size = 1);
void textf(int x, int y, uint16_t fg, uint16_t bg, int size, const char *fmt, ...);
int  textWidth(const char *s, int size = 1);
void textCentered(int y, const char *s, uint16_t fg, uint16_t bg, int size = 1);
}
