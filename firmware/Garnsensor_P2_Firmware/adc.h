// Abtastung beider AD7685 mit 200 kHz (unverändert aus der P1-Firmware)
#pragma once
#include "config.h"

extern uint32_t ring[];                       // low 16 Bit = A, high 16 Bit = B (DMAMEM)
extern volatile uint32_t head;                // schreibt die ISR
extern volatile uint32_t tail;                // ältester noch gebrauchter Wert (loop)
extern volatile uint32_t lost;                // > 0 = Überlauf

struct Tara {
  float darkA = 0, darkB = 0, leerA = 0, leerB = 0;
  bool valid = false;
  uint32_t atMs = 0;                          // millis() der Tara
  uint32_t atUnix = 0;                        // Uhrzeit, falls gestellt
};
extern Tara tara;
extern bool darkOn;

void adcSetup();
void adcStart();                              // Timer an, Ring leer
uint32_t adcStop();                           // Timer aus; gibt die Laufzeit in µs zurück
bool adcRunning();
void doTara();                                // Dunkel 300 ms + Leer 500 ms, füllt `tara`
void averageMs(uint32_t ms, float &ma, float &mb);
void setDark(bool on);
