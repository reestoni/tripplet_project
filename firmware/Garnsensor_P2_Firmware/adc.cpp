#include "adc.h"
#include <SPI.h>
#include <TimeLib.h>

DMAMEM uint32_t ring[RING];
volatile uint32_t head = 0;
volatile uint32_t tail = 0;
volatile uint32_t lost = 0;
Tara tara;
bool darkOn = false;

static SPISettings adcSPI(20000000, MSBFIRST, SPI_MODE0);
static IntervalTimer timer;
static bool running = false;
static uint32_t tStartUs = 0;

// Pipeline: jede ISR liest die Wandlung der vorherigen ISR und startet die nächste
// (siehe P1-Firmware). Braucht ca. 2 µs von 5 µs.
static void sampleISR() {
  digitalWriteFast(PIN_SDI_A, LOW);
  uint16_t a = SPI.transfer16(0);
  digitalWriteFast(PIN_SDI_A, HIGH);
  digitalWriteFast(PIN_SDI_B, LOW);
  uint16_t b = SPI.transfer16(0);
  digitalWriteFast(PIN_SDI_B, HIGH);
  digitalWriteFast(PIN_CNV, LOW);
  delayNanoseconds(30);
  digitalWriteFast(PIN_CNV, HIGH);

  if (lost) { lost++; return; }
  uint32_t h = head;
  if (h - tail >= RING) { lost = 1; return; }
  ring[h & (RING - 1)] = (uint32_t)a | ((uint32_t)b << 16);
  head = h + 1;
}

void adcSetup() {
  pinMode(PIN_CNV, OUTPUT);   digitalWriteFast(PIN_CNV, LOW);
  pinMode(PIN_SDI_A, OUTPUT); digitalWriteFast(PIN_SDI_A, HIGH);
  pinMode(PIN_SDI_B, OUTPUT); digitalWriteFast(PIN_SDI_B, HIGH);
  pinMode(PIN_DARK, OUTPUT);  digitalWriteFast(PIN_DARK, LOW);
  SPI.begin();
}

void setDark(bool on) {
  darkOn = on;
  digitalWriteFast(PIN_DARK, on ? HIGH : LOW);
}

void adcStart() {
  noInterrupts(); head = 0; tail = 0; lost = 0; interrupts();
  SPI.beginTransaction(adcSPI);               // bleibt bis adcStop offen, nur die ISR nutzt SPI0
  digitalWriteFast(PIN_CNV, HIGH);            // erste Wandlung = Sample 0
  running = true;
  timer.priority(32);
  tStartUs = micros();
  timer.begin(sampleISR, 1e6f / FS_HZ);
}

uint32_t adcStop() {
  timer.end();
  uint32_t dt = micros() - tStartUs;
  digitalWriteFast(PIN_CNV, LOW);
  SPI.endTransaction();
  running = false;
  return dt;
}

bool adcRunning() { return running; }

static void readBlocking(uint16_t &a, uint16_t &b) {
  digitalWriteFast(PIN_CNV, HIGH);
  delayNanoseconds(2300);
  digitalWriteFast(PIN_SDI_A, LOW);  a = SPI.transfer16(0); digitalWriteFast(PIN_SDI_A, HIGH);
  digitalWriteFast(PIN_SDI_B, LOW);  b = SPI.transfer16(0); digitalWriteFast(PIN_SDI_B, HIGH);
  digitalWriteFast(PIN_CNV, LOW);
}

void averageMs(uint32_t ms, float &ma, float &mb) {
  uint64_t sa = 0, sb = 0; uint32_t n = 0;
  uint16_t a, b;
  SPI.beginTransaction(adcSPI);
  elapsedMillis t;
  while (t < ms) {
    readBlocking(a, b);
    sa += a; sb += b; n++;
    delayMicroseconds(45);
  }
  SPI.endTransaction();
  ma = n ? (float)sa / n : 0; mb = n ? (float)sb / n : 0;
}

void doTara() {
  float dA, dB, lA, lB;
  digitalWriteFast(PIN_DARK, HIGH); delay(50);
  averageMs(300, dA, dB);
  digitalWriteFast(PIN_DARK, LOW);  delay(50);
  averageMs(500, lA, lB);
  digitalWriteFast(PIN_DARK, darkOn ? HIGH : LOW);
  tara.darkA = dA; tara.darkB = dB; tara.leerA = lA; tara.leerB = lB;
  tara.valid = true;
  tara.atMs = millis();
  tara.atUnix = (year() >= 2026) ? (uint32_t)now() : 0;
}
