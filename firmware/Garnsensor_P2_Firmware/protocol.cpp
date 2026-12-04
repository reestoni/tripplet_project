#include "protocol.h"
#include <stdarg.h>

static uint32_t crcTable[256];
static uint32_t frameCounter = 0;
static const int MAX_PAYLOAD = 2048;
static uint8_t frameBuf[18 + MAX_PAYLOAD + 4];

void protocolSetup() {
  for (uint32_t i = 0; i < 256; i++) {
    uint32_t c = i;
    for (int k = 0; k < 8; k++) c = (c & 1) ? 0xEDB88320u ^ (c >> 1) : c >> 1;
    crcTable[i] = c;
  }
}

static uint32_t crc32(const uint8_t *p, size_t n) {
  uint32_t c = 0xFFFFFFFFu;
  while (n--) c = crcTable[(c ^ *p++) & 0xFF] ^ (c >> 8);
  return c ^ 0xFFFFFFFFu;
}

void sendFrame(uint8_t type, uint64_t sampleIdx, const uint8_t *payload, uint16_t len) {
  if (len > MAX_PAYLOAD) len = MAX_PAYLOAD;
  uint8_t *f = frameBuf;
  f[0] = 0xA5; f[1] = 0x5A; f[2] = type; f[3] = 1;
  memcpy(f + 4, &frameCounter, 4);
  memcpy(f + 8, &sampleIdx, 8);
  memcpy(f + 16, &len, 2);
  if (payload && len) memcpy(f + 18, payload, len);
  uint32_t c = crc32(f + 2, 16 + len);
  memcpy(f + 18 + len, &c, 4);
  Serial.write(f, 18 + len + 4);
  frameCounter++;
}

void sendTextf(uint8_t type, const char *fmt, ...) {
  char s[200];
  va_list ap; va_start(ap, fmt);
  int n = vsnprintf(s, sizeof(s), fmt, ap);
  va_end(ap);
  if (n < 0) n = 0;
  if (n > (int)sizeof(s) - 1) n = sizeof(s) - 1;
  sendFrame(type, 0, (const uint8_t *)s, (uint16_t)n);
}

void sendLongText(uint8_t type, const char *text) {
  sendFrame(type, 0, (const uint8_t *)text, (uint16_t)strlen(text));
}

void readCommands(void (*handler)(char *line)) {
  static char line[96];
  static uint8_t len = 0;
  while (Serial.available()) {
    char ch = Serial.read();
    if (ch == '\n' || ch == '\r') {
      line[len] = 0;
      if (len) handler(line);
      len = 0;
    } else if (len < sizeof(line) - 1) {
      // Befehle in Grossbuchstaben (wie P1); Werte nach "SET " bleiben, wie sie sind
      bool keep = len >= 4 && !strncmp(line, "SET ", 4);
      line[len++] = keep ? ch : toupper(ch);
    }
  }
}

uint32_t serialNumber() {
  uint32_t num = HW_OCOTP_MAC0 & 0xFFFFFF;
  if (num < 10000000) num *= 10;
  return num;
}
