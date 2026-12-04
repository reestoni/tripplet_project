// USB-Protokoll v1 (gleich wie P1, siehe GARNSENSOR_CONTEXT.md 9.2) – TrippleT steuert den P2 damit
// genau wie einen P1. Zusätzliche Befehle nur für den P2:
//   CONFIG?            -> TEXT "CONFIG\n<key=value je Zeile>"
//   SET <key>=<value>  -> "OK SET <key>" (und in /GS/CONFIG.TXT gespeichert) oder "ERR SET"
//   TIME <unix>        -> stellt die Uhr (RTC), "OK TIME"
//   LAST?              -> "LAST,<Nummer>,<Ordner>" der letzten Messung auf der SD-Karte
#pragma once
#include "config.h"

enum FrameType : uint8_t { FT_DATA = 1, FT_TEXT = 2, FT_EVENT = 3, FT_END = 4 };

void protocolSetup();
void sendFrame(uint8_t type, uint64_t sampleIdx, const uint8_t *payload, uint16_t len);
void sendTextf(uint8_t type, const char *fmt, ...);
void sendLongText(uint8_t type, const char *text);
#define REPLY(...) sendTextf(FT_TEXT, __VA_ARGS__)
#define EVENT(...) sendTextf(FT_EVENT, __VA_ARGS__)

// Liest Zeilen vom USB und ruft handler(line) auf (Grossbuchstaben ausser nach SET)
void readCommands(void (*handler)(char *line));
uint32_t serialNumber();
