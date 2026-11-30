window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "YarnScope DTY: Knoten im Signal sehen",
   "lead": "YarnScope misst die Dicke des laufenden Garns und findet darin Knoten und Offenstellen. Im Reiter «YarnScope» von Show Experiment siehst du das Signal jedes Versuchs, Trendlinien, die Prozesswelle und den Vergleich mehrerer Versuche. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit einem erfundenen Signal; Erkennung und Kennzahlen sind hier nur angedeutet. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "flow": [
    [
     "Sensor",
     "misst die Garndicke alle 0.25 mm"
    ],
    [
     "TDMS-Datei",
     "eine Messdatei pro Versuch"
    ],
    [
     "Analyse",
     "findet Knoten und Offenstellen"
    ],
    [
     "DTYoMat",
     "Ergebnisse im Laborreiter"
    ]
   ],
   "nowList": "Klicke links auf einen Versuch.",
   "nowAnalysing": "{t} wird auf dem Server analysiert (ein paar Sekunden).",
   "nowDone": "Fertig – dieser Versuch ist schon gespeichert.",
   "nowDonePend": "Fertig – die Analyse ist noch nicht gespeichert (siehe Szene 6).",
   "nowViewsStart": "Wechsle die Ansicht und ändere «Ab» und «Fenster».",
   "now_segment": "Segmentmittel: ein Punkt pro Knoten (blau) und Offenstelle (grün).",
   "now_signal": "Signal: die gemessene Dicke Punkt für Punkt.",
   "now_mirror": "Garnspiegel: so sähe das Garn aus – dünn an den Knoten, dick an den Offenstellen.",
   "nowWindow": "Das Fenster zeigt jetzt diesen Abschnitt.",
   "nowTrendsStart": "Schalte die Trendlinien ein und aus und ändere die Rollung.",
   "tr_open_knot": "Mitte Offenstelle–Knoten: zwischen Offenstelle und folgendem Knoten.",
   "tr_peak_valley": "Mitte Peak–Tal: zwischen Spitze und folgendem Tal.",
   "tr_opening": "Offenstellen-Trend: nur über die grünen Offenstellen.",
   "nowRoll": "Breitere Rollung = ruhigere Linie.",
   "nowWaveStart": "Wähle zwei oder mehr Versuche und klicke «Vergleichen».",
   "nowMin2": "Bitte mindestens zwei Versuche wählen.",
   "nowCompared": "Verglichen über die ganze gemessene Länge, geprüft in unabhängigen 10-m-Abschnitten.",
   "nowBatchPending": "Der Batch würde jetzt alle noch nicht analysierten Versuche nacheinander auswerten.",
   "nowBatchAll": "Der Batch würde alle Versuche neu auswerten.",
   "autoDemo": "YarnScope-Analyse gespeichert: DEMO-0110 V003",
   "measureNext": "Wie Messdateien entstehen, zeigt das Tutorial «Messen + YarnScope Live»."
  },
  "scenes": [
   {
    "k": "Was ist YarnScope?",
    "title": "Vom Sensor in den Laborreiter",
    "text": "Ein Sensor misst die Dicke des Garns, während es läuft. Pro Versuch entsteht eine TDMS-Datei. Die Analyse findet Knoten (dünn) und Offenstellen (dick); die Ergebnisse landen im Reiter DTYoMat.",
    "steps": [
     "Messen (mit Sensoft oder in TrippleT über 📏 Messen).",
     "In Show Experiment den Reiter «YarnScope» öffnen.",
     "Versuch wählen, ansehen, speichern."
    ],
    "tip": "Der Reiter «YarnScope» erscheint nur, wenn es zur Serie Messdateien gibt.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "Misst die Garndicke in µm, ein Messpunkt alle 0.25 mm Garn."
     },
     "file": {
      "n": "2 · TDMS-Datei",
      "d": "Eine Datei pro Versuch, im YarnScope-Ordner. Name: Serie_Versuch_Datum."
     },
     "analysis": {
      "n": "3 · Analyse",
      "d": "Rechnet auf dem Server: Knoten, Offenstellen, Trendlinien, Prozesswelle."
     },
     "db": {
      "n": "4 · DTYoMat",
      "d": "Gespeicherte Ergebnisse stehen im Laborreiter DTYoMat – wie andere Laborwerte."
     },
     "signal": {
      "n": "5 · Signal",
      "d": "So sieht eine Messung aus: tiefe Stellen = Knoten, hohe = Offenstellen."
     }
    }
   },
   {
    "k": "Versuch wählen",
    "title": "Der Reiter und die Versuchsliste (Übung)",
    "text": "Links stehen alle Versuche der Serie mit ihrem Stand. Klicke einen an: Er wird auf dem Server analysiert und rechts gezeigt.",
    "steps": [
     "Reiter «YarnScope» öffnen.",
     "Versuch links anklicken.",
     "Ein paar Sekunden warten – rechts erscheint das Ergebnis."
    ],
    "tip": "Grau = keine Messdatei für diesen Versuch.",
    "spots": {
     "tab": {
      "n": "1 · Reiter YarnScope",
      "d": "Neben den Laborreitern, sobald es Messdateien gibt."
     },
     "list": {
      "n": "2 · Versuchsliste",
      "d": "analysiert = schon gespeichert · Datei, nicht analysiert = noch offen · keine TDMS-Datei = nicht gemessen."
     },
     "right": {
      "n": "3 · Ergebnis",
      "d": "Die Ansichten des gewählten Versuchs (Szene 3)."
     }
    }
   },
   {
    "k": "Ansichten",
    "title": "Segmentmittel, Signal, Garnspiegel (Übung)",
    "text": "Drei Ansichten zeigen dieselbe Messung auf verschiedene Weise. Mit «Ab» und «Fenster» wählst du den Abschnitt.",
    "steps": [
     "Ansicht wählen.",
     "«Ab» = Startmeter, «Fenster» = Länge (0.1 bis 100 m).",
     "Kleines Fenster = Details, grosses Fenster = Überblick."
    ],
    "tip": "Für Knoten im Detail ein kurzes Fenster (z. B. 0.2 m), für den Prozess ein langes (z. B. 30–100 m).",
    "spots": {
     "views": {
      "n": "1 · Ansicht",
      "d": "Segmentmittel (ein Punkt pro Knoten/Offenstelle), Signal (roh), Garnspiegel (Bild des Garns)."
     },
     "from": {
      "n": "2 · Ab",
      "d": "Ab welchem Meter der Messung."
     },
     "window": {
      "n": "3 · Fenster",
      "d": "Wie viele Meter gezeigt werden, 0.1 bis 100 m."
     }
    }
   },
   {
    "k": "Trendlinien",
    "title": "Trendlinien und Kennzahlen (Übung)",
    "text": "Trendlinien zeigen, wie sich die Garndicke über die Länge verändert. Darunter stehen Kennzahlen zum sichtbaren Fenster.",
    "steps": [
     "Trendlinie anhaken.",
     "Rollung in Metern oder Paaren einstellen.",
     "Kennzahlen unten lesen."
    ],
    "tip": "Fahre im echten Reiter mit der Maus über den Namen einer Trendlinie – die Erklärung erscheint.",
    "spots": {
     "trends": {
      "n": "1 · Trendlinien",
      "d": "Mitte Offenstelle–Knoten, Mitte Peak–Tal und Offenstellen-Trend – drei Arten, die Mitte zu bilden."
     },
     "roll": {
      "n": "2 · Rollung",
      "d": "Breite des gleitenden Mittels, in Metern oder in aufeinanderfolgenden Paaren."
     },
     "cards": {
      "n": "3 · Kennzahlen",
      "d": "Median, Drift, Δ Ende, Wellenlänge, Wellen-CV und Median Peak–Tal der Trendlinie im sichtbaren Fenster."
     }
    }
   },
   {
    "k": "Prozesswelle & Vergleich",
    "title": "Prozesswelle und Vergleich mehrerer Versuche (Übung)",
    "text": "Die Prozesswelle zeigt langsame Schwankungen über viele Meter mit einer Sinus-Anpassung. Der Prozessvergleich legt zwei bis sechs Versuche nebeneinander.",
    "steps": [
     "Langes Fenster wählen (30–100 m) für die Prozesswelle.",
     "Für den Vergleich zwei bis sechs Versuche anhaken.",
     "«Vergleichen» – ausgewertet über die ganze gemessene Länge."
    ],
    "tip": "«Auf Median normieren» vergleicht die Form, nicht die absolute Dicke.",
    "spots": {
     "wave": {
      "n": "1 · Prozesswelle",
      "d": "Prozessmittel in einem Raster (Linie) und die Sinus-Anpassung (gestrichelt)."
     },
     "wavecards": {
      "n": "2 · Kennzahlen der Welle",
      "d": "Dominante Wellenlänge, Amplitude, Spektralanteil, Rest-RMS."
     },
     "pick": {
      "n": "3 · Versuche wählen",
      "d": "Zwei bis sechs Versuche mit Messdatei."
     },
     "norm": {
      "n": "4 · Normieren",
      "d": "Zentriert jeden Versuch auf seinen Median – so vergleichst du die Form."
     },
     "run": {
      "n": "5 · Vergleichen",
      "d": "Tabelle mit Median, Wellenlänge, Amplitude … und einem Urteil, ob die Welle robust ist."
     }
    }
   },
   {
    "k": "Speichern & Batch",
    "title": "Speichern, Batch und automatische Analyse",
    "text": "Erst gespeichert stehen die Ergebnisse im Laborreiter DTYoMat. Viele Versuche wertet der Batch aus; neue Messdateien analysiert der Server sogar selbst.",
    "steps": [
     "Einzeln: «In DB speichern» (ab Zugriffsstufe 2).",
     "Viele: Batch-Analyse, standardmässig nur noch nicht analysierte.",
     "Neue Messdateien: automatisch – du bekommst eine Meldung in der Glocke."
    ],
    "tip": "Eine vorhandene Analyse wird automatisch nie überschrieben.",
    "spots": {
     "save": {
      "n": "1 · In DB speichern",
      "d": "Speichert die Analyse des Versuchs in DTYoMat. Ab Zugriffsstufe 2."
     },
     "batch": {
      "n": "2 · Batch-Analyse",
      "d": "Wertet mehrere Versuche nacheinander aus und speichert sie, auf Wunsch nur die noch offenen."
     },
     "auto": {
      "n": "3 · Automatisch",
      "d": "Der Server analysiert neue, ruhende Messdateien der letzten Tage selbst und meldet es dem Besitzer der Serie. Klick auf die Meldung öffnet den Reiter."
     },
     "measure": {
      "n": "4 · Messen",
      "d": "Messdateien entstehen mit Sensoft oder direkt in TrippleT."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was findet die YarnScope-Analyse im Signal?",
    "a": [
     "Knoten und Offenstellen",
     "Farbfehler",
     "Spulengewicht",
     "Luftverbrauch"
    ],
    "c": 0,
    "e": "Knoten sind dünn, Offenstellen dick.",
    "sc": 0
   },
   {
    "q": "Wo stehen gespeicherte YarnScope-Ergebnisse?",
    "a": [
     "Im Laborreiter DTYoMat",
     "Nur in der Datei",
     "Im Backlog",
     "In den Einstellungen"
    ],
    "c": 0,
    "e": "Dort wie andere Laborwerte.",
    "sc": 0
   },
   {
    "q": "Was heisst «Datei, nicht analysiert» in der Versuchsliste?",
    "a": [
     "Es gibt eine Messung, aber noch keine gespeicherte Analyse",
     "Die Datei ist kaputt",
     "Kein Garn",
     "Schon gespeichert"
    ],
    "c": 0,
    "e": "Speichern oder Batch erledigt das.",
    "sc": 1
   },
   {
    "q": "Welches Fenster eignet sich für die Prozesswelle?",
    "a": [
     "Lang, z. B. 30–100 m",
     "Sehr kurz, 0.1 m",
     "Egal",
     "Genau 1 m"
    ],
    "c": 0,
    "e": "Kurze Fenster sind für Knoten im Detail.",
    "sc": 2
   },
   {
    "q": "Wie viele Versuche vergleicht der Prozessvergleich?",
    "a": [
     "Zwei bis sechs",
     "Genau einen",
     "Beliebig viele",
     "Nur zehn"
    ],
    "c": 0,
    "e": "Immer über die ganze gemessene Länge.",
    "sc": 4
   },
   {
    "q": "Was passiert mit neuen Messdateien?",
    "a": [
     "Der Server analysiert sie selbst und meldet es",
     "Nichts, bis jemand klickt",
     "Sie werden gelöscht",
     "Sie überschreiben alte Analysen"
    ],
    "c": 0,
    "e": "Vorhandene Analysen werden nie überschrieben.",
    "sc": 5
   }
  ],
  "app": {
   "bell.title": "Benachrichtigungen",
   "ms.btn": "📏 Messen",
   "tab.dtyomat": "DTYoMat",
   "ys.analysed": "analysiert",
   "ys.analysing": "{label} wird analysiert…",
   "ys.cmp.h.verdict": "Wellenbefund",
   "ys.cmp.norm": "Auf Median normieren",
   "ys.cmp.run": "Vergleichen",
   "ys.cmp.title": "Prozessvergleich",
   "ys.cmp.verdict.inconsistent_evidence": "uneinheitlicher Befund",
   "ys.cmp.verdict.not_supported": "nicht belegt",
   "ys.cmp.verdict.robust_wave_evidence": "robuster Wellenbefund",
   "ys.m.drift": "Drift",
   "ys.m.endDelta": "Δ Ende",
   "ys.m.median": "Median",
   "ys.m.peakValley": "Peak–Tal Median",
   "ys.m.waveCv": "Wellen-CV",
   "ys.m.wavelength": "Wellenlänge",
   "ys.noFile": "keine TDMS-Datei",
   "ys.notAnalysed": "Datei, nicht analysiert",
   "ys.pick": "Links einen Versuch wählen – er wird auf dem Server analysiert (einige Sekunden).",
   "ys.roll.Meter": "Meter",
   "ys.roll.Paare": "Paare",
   "ys.save": "In DB speichern",
   "ys.saved": "In DTYoMat gespeichert.",
   "ys.start": "Ab",
   "ys.trend.open_knot": "Mitte Offenstelle–Knoten",
   "ys.trend.opening": "Offenstellen-Trend",
   "ys.trend.peak_valley": "Mitte Peak–Tal",
   "ys.view.mirror": "Garnspiegel",
   "ys.view.segment": "Segmentmittel",
   "ys.view.signal": "Signal",
   "ys.wave.amplitude": "Sinus-Amplitude",
   "ys.wave.dominant": "Dominante Wellenlänge",
   "ys.wave.raster": "Raster",
   "ys.wave.rms": "Rest-RMS",
   "ys.wave.share": "Spektralanteil",
   "ys.wave.title": "Prozesswelle",
   "ys.window": "Fenster",
   "ysb.onlyPending": "Nur noch nicht analysierte Versuche",
   "ysb.save": "In DB speichern (DTYoMat)",
   "ysb.start": "Batch starten",
   "ysb.title": "Batch-Analyse"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "YarnScope DTY: seeing the knots in the signal",
   "lead": "YarnScope measures the thickness of the running yarn and finds knots and open spots in it. In the «YarnScope» tab of Show Experiment you see the signal of every trial, trend lines, the process wave and the comparison of several trials. Six scenes with practice.",
   "note": "Re-drawn screen with an invented signal; detection and figures are only sketched here. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "flow": [
    [
     "Sensor",
     "measures the yarn thickness every 0.25 mm"
    ],
    [
     "TDMS file",
     "one measurement file per trial"
    ],
    [
     "Analysis",
     "finds knots and open spots"
    ],
    [
     "DTYoMat",
     "results in the lab tab"
    ]
   ],
   "nowList": "Click a trial on the left.",
   "nowAnalysing": "{t} is analysed on the server (a few seconds).",
   "nowDone": "Done – this trial is already saved.",
   "nowDonePend": "Done – the analysis is not saved yet (see scene 6).",
   "nowViewsStart": "Switch the view and change «From» and «Window».",
   "now_segment": "Segment means: one point per knot (blue) and open spot (green).",
   "now_signal": "Signal: the measured thickness point by point.",
   "now_mirror": "Yarn mirror: what the yarn would look like – thin at the knots, thick at the open spots.",
   "nowWindow": "The window now shows this section.",
   "nowTrendsStart": "Switch the trend lines on and off and change the rolling width.",
   "tr_open_knot": "Centre open spot–knot: between an open spot and the following knot.",
   "tr_peak_valley": "Centre peak–valley: between a peak and the following valley.",
   "tr_opening": "Open spot trend: only over the green open spots.",
   "nowRoll": "Wider rolling = calmer line.",
   "nowWaveStart": "Choose two or more trials and click «Compare».",
   "nowMin2": "Please choose at least two trials.",
   "nowCompared": "Compared over the whole measured length, checked in independent 10 m sections.",
   "nowBatchPending": "The batch would now analyse all trials not analysed yet, one after the other.",
   "nowBatchAll": "The batch would analyse all trials again.",
   "autoDemo": "YarnScope analysis saved: DEMO-0110 V003",
   "measureNext": "How measurement files are made is shown in the tutorial «Measure + YarnScope Live»."
  },
  "scenes": [
   {
    "k": "What is YarnScope?",
    "title": "From the sensor into the lab tab",
    "text": "A sensor measures the thickness of the yarn while it runs. Each trial gets a TDMS file. The analysis finds knots (thin) and open spots (thick); the results go into the DTYoMat tab.",
    "steps": [
     "Measure (with Sensoft or in TrippleT via 📏 Measure).",
     "Open the «YarnScope» tab in Show Experiment.",
     "Choose a trial, look at it, save."
    ],
    "tip": "The «YarnScope» tab only appears when the series has measurement files.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "Measures the yarn thickness in µm, one point every 0.25 mm of yarn."
     },
     "file": {
      "n": "2 · TDMS file",
      "d": "One file per trial, in the YarnScope folder. Name: series_trial_date."
     },
     "analysis": {
      "n": "3 · Analysis",
      "d": "Runs on the server: knots, open spots, trend lines, process wave."
     },
     "db": {
      "n": "4 · DTYoMat",
      "d": "Saved results are in the DTYoMat lab tab – like other lab values."
     },
     "signal": {
      "n": "5 · Signal",
      "d": "This is what a measurement looks like: low parts = knots, high = open spots."
     }
    }
   },
   {
    "k": "Choose a trial",
    "title": "The tab and the trial list (practice)",
    "text": "On the left are all trials of the series with their state. Click one: it is analysed on the server and shown on the right.",
    "steps": [
     "Open the «YarnScope» tab.",
     "Click a trial on the left.",
     "Wait a few seconds – the result appears on the right."
    ],
    "tip": "Grey = no measurement file for this trial.",
    "spots": {
     "tab": {
      "n": "1 · YarnScope tab",
      "d": "Next to the lab tabs, as soon as there are measurement files."
     },
     "list": {
      "n": "2 · Trial list",
      "d": "analysed = already saved · file, not analysed = still open · no TDMS file = not measured."
     },
     "right": {
      "n": "3 · Result",
      "d": "The views of the chosen trial (scene 3)."
     }
    }
   },
   {
    "k": "Views",
    "title": "Segment means, signal, yarn mirror (practice)",
    "text": "Three views show the same measurement in different ways. With «From» and «Window» you choose the section.",
    "steps": [
     "Choose a view.",
     "«From» = start metre, «Window» = length (0.1 to 100 m).",
     "Small window = details, large window = overview."
    ],
    "tip": "For knots in detail a short window (e.g. 0.2 m), for the process a long one (e.g. 30–100 m).",
    "spots": {
     "views": {
      "n": "1 · View",
      "d": "Segment means (one point per knot/open spot), signal (raw), yarn mirror (picture of the yarn)."
     },
     "from": {
      "n": "2 · From",
      "d": "From which metre of the measurement."
     },
     "window": {
      "n": "3 · Window",
      "d": "How many metres are shown, 0.1 to 100 m."
     }
    }
   },
   {
    "k": "Trend lines",
    "title": "Trend lines and figures (practice)",
    "text": "Trend lines show how the yarn thickness changes along the length. Below are figures for the visible window.",
    "steps": [
     "Tick a trend line.",
     "Set the rolling width in metres or pairs.",
     "Read the figures below."
    ],
    "tip": "In the real tab, hover over the name of a trend line – the explanation appears.",
    "spots": {
     "trends": {
      "n": "1 · Trend lines",
      "d": "Centre open spot–knot, centre peak–valley and open spot trend – three ways to form the centre."
     },
     "roll": {
      "n": "2 · Rolling",
      "d": "Width of the moving average, in metres or in consecutive pairs."
     },
     "cards": {
      "n": "3 · Figures",
      "d": "Median, drift, Δ end, wavelength, wave CV and peak–valley median of the trend line in the visible window."
     }
    }
   },
   {
    "k": "Process wave & compare",
    "title": "Process wave and comparing several trials (practice)",
    "text": "The process wave shows slow variations over many metres with a sine fit. The process comparison puts two to six trials side by side.",
    "steps": [
     "Choose a long window (30–100 m) for the process wave.",
     "For the comparison tick two to six trials.",
     "«Compare» – evaluated over the whole measured length."
    ],
    "tip": "«Normalise on median» compares the shape, not the absolute thickness.",
    "spots": {
     "wave": {
      "n": "1 · Process wave",
      "d": "Process mean on a raster (line) and the sine fit (dashed)."
     },
     "wavecards": {
      "n": "2 · Wave figures",
      "d": "Dominant wavelength, amplitude, spectral share, residual RMS."
     },
     "pick": {
      "n": "3 · Choose trials",
      "d": "Two to six trials with a measurement file."
     },
     "norm": {
      "n": "4 · Normalise",
      "d": "Centres each trial on its median – so you compare the shape."
     },
     "run": {
      "n": "5 · Compare",
      "d": "Table with median, wavelength, amplitude … and a verdict whether the wave is robust."
     }
    }
   },
   {
    "k": "Save & batch",
    "title": "Save, batch and automatic analysis",
    "text": "Only once saved are the results in the DTYoMat lab tab. The batch analyses many trials; new measurement files are even analysed by the server itself.",
    "steps": [
     "Single: «Save to DB» (access level 2 or higher).",
     "Many: batch analysis, by default only those not analysed yet.",
     "New measurement files: automatic – you get a message in the bell."
    ],
    "tip": "An existing analysis is never overwritten automatically.",
    "spots": {
     "save": {
      "n": "1 · Save to DB",
      "d": "Saves the analysis of the trial in DTYoMat. Access level 2 or higher."
     },
     "batch": {
      "n": "2 · Batch analysis",
      "d": "Analyses several trials one after the other and saves them, optionally only the open ones."
     },
     "auto": {
      "n": "3 · Automatic",
      "d": "The server analyses new, settled measurement files of the last days itself and tells the owner of the series. Clicking the message opens the tab."
     },
     "measure": {
      "n": "4 · Measure",
      "d": "Measurement files are made with Sensoft or directly in TrippleT."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What does the YarnScope analysis find in the signal?",
    "a": [
     "Knots and open spots",
     "Colour faults",
     "Spool weight",
     "Air consumption"
    ],
    "c": 0,
    "e": "Knots are thin, open spots thick.",
    "sc": 0
   },
   {
    "q": "Where are saved YarnScope results?",
    "a": [
     "In the DTYoMat lab tab",
     "Only in the file",
     "In the Backlog",
     "In Settings"
    ],
    "c": 0,
    "e": "There like other lab values.",
    "sc": 0
   },
   {
    "q": "What does «file, not analysed» mean in the trial list?",
    "a": [
     "There is a measurement but no saved analysis yet",
     "The file is broken",
     "No yarn",
     "Already saved"
    ],
    "c": 0,
    "e": "Save or the batch takes care of it.",
    "sc": 1
   },
   {
    "q": "Which window suits the process wave?",
    "a": [
     "Long, e.g. 30–100 m",
     "Very short, 0.1 m",
     "Does not matter",
     "Exactly 1 m"
    ],
    "c": 0,
    "e": "Short windows are for knots in detail.",
    "sc": 2
   },
   {
    "q": "How many trials does the process comparison compare?",
    "a": [
     "Two to six",
     "Exactly one",
     "Any number",
     "Only ten"
    ],
    "c": 0,
    "e": "Always over the whole measured length.",
    "sc": 4
   },
   {
    "q": "What happens to new measurement files?",
    "a": [
     "The server analyses them itself and reports it",
     "Nothing until someone clicks",
     "They are deleted",
     "They overwrite old analyses"
    ],
    "c": 0,
    "e": "Existing analyses are never overwritten.",
    "sc": 5
   }
  ],
  "app": {
   "bell.title": "Notifications",
   "ms.btn": "📏 Measure",
   "tab.dtyomat": "DTYoMat",
   "ys.analysed": "analysed",
   "ys.analysing": "Analysing {label}…",
   "ys.cmp.h.verdict": "Wave verdict",
   "ys.cmp.norm": "Normalise on median",
   "ys.cmp.run": "Compare",
   "ys.cmp.title": "Process comparison",
   "ys.cmp.verdict.inconsistent_evidence": "inconsistent evidence",
   "ys.cmp.verdict.not_supported": "not supported",
   "ys.cmp.verdict.robust_wave_evidence": "robust wave evidence",
   "ys.m.drift": "Drift",
   "ys.m.endDelta": "Δ end",
   "ys.m.median": "Median",
   "ys.m.peakValley": "Peak–valley median",
   "ys.m.waveCv": "Wave CV",
   "ys.m.wavelength": "Wavelength",
   "ys.noFile": "no TDMS file",
   "ys.notAnalysed": "file, not analysed",
   "ys.pick": "Choose a trial on the left – it is analysed on the server (a few seconds).",
   "ys.roll.Meter": "Metres",
   "ys.roll.Paare": "Pairs",
   "ys.save": "Save to DB",
   "ys.saved": "Saved to DTYoMat.",
   "ys.start": "From",
   "ys.trend.open_knot": "Centre open spot–knot",
   "ys.trend.opening": "Open spot trend",
   "ys.trend.peak_valley": "Centre peak–valley",
   "ys.view.mirror": "Yarn mirror",
   "ys.view.segment": "Segment means",
   "ys.view.signal": "Signal",
   "ys.wave.amplitude": "Sine amplitude",
   "ys.wave.dominant": "Dominant wavelength",
   "ys.wave.raster": "Raster",
   "ys.wave.rms": "Residual RMS",
   "ys.wave.share": "Spectral share",
   "ys.wave.title": "Process wave",
   "ys.window": "Window",
   "ysb.onlyPending": "Only trials not analysed yet",
   "ysb.save": "Save to DB (DTYoMat)",
   "ysb.start": "Start batch",
   "ysb.title": "Batch analysis"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "YarnScope DTY: ver los nudos en la señal",
   "lead": "YarnScope mide el grosor del hilo en movimiento y encuentra en él nudos y aperturas. En la pestaña «YarnScope» de Show Experiment ves la señal de cada ensayo, líneas de tendencia, la onda del proceso y la comparación de varios ensayos. Seis escenas con práctica.",
   "note": "Pantalla redibujada con una señal inventada; la detección y las cifras solo se insinúan. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "flow": [
    [
     "Sensor",
     "mide el grosor del hilo cada 0.25 mm"
    ],
    [
     "Archivo TDMS",
     "un archivo de medición por ensayo"
    ],
    [
     "Análisis",
     "encuentra nudos y aperturas"
    ],
    [
     "DTYoMat",
     "resultados en la pestaña de laboratorio"
    ]
   ],
   "nowList": "Haz clic en un ensayo a la izquierda.",
   "nowAnalysing": "{t} se analiza en el servidor (unos segundos).",
   "nowDone": "Listo – este ensayo ya está guardado.",
   "nowDonePend": "Listo – el análisis aún no está guardado (ver escena 6).",
   "nowViewsStart": "Cambia la vista y modifica «Desde» y «Ventana».",
   "now_segment": "Medias por segmento: un punto por nudo (azul) y apertura (verde).",
   "now_signal": "Señal: el grosor medido punto a punto.",
   "now_mirror": "Espejo de hilo: cómo se vería el hilo – fino en los nudos, grueso en las aperturas.",
   "nowWindow": "La ventana muestra ahora este tramo.",
   "nowTrendsStart": "Activa y desactiva las líneas de tendencia y cambia el promedio móvil.",
   "tr_open_knot": "Centro apertura–nudo: entre una apertura y el nudo siguiente.",
   "tr_peak_valley": "Centro pico–valle: entre un pico y el valle siguiente.",
   "tr_opening": "Tendencia de aperturas: solo sobre las aperturas verdes.",
   "nowRoll": "Promedio más ancho = línea más tranquila.",
   "nowWaveStart": "Elige dos o más ensayos y haz clic en «Comparar».",
   "nowMin2": "Elige al menos dos ensayos.",
   "nowCompared": "Comparado en toda la longitud medida, comprobado en tramos independientes de 10 m.",
   "nowBatchPending": "El lote analizaría ahora todos los ensayos aún no analizados, uno tras otro.",
   "nowBatchAll": "El lote volvería a analizar todos los ensayos.",
   "autoDemo": "Análisis YarnScope guardado: DEMO-0110 V003",
   "measureNext": "Cómo se crean los archivos de medición lo muestra el tutorial «Medir + YarnScope Live»."
  },
  "scenes": [
   {
    "k": "¿Qué es YarnScope?",
    "title": "Del sensor a la pestaña de laboratorio",
    "text": "Un sensor mide el grosor del hilo mientras corre. Cada ensayo recibe un archivo TDMS. El análisis encuentra nudos (finos) y aperturas (gruesas); los resultados van a la pestaña DTYoMat.",
    "steps": [
     "Medir (con Sensoft o en TrippleT con 📏 Medir).",
     "Abrir la pestaña «YarnScope» en Show Experiment.",
     "Elegir un ensayo, verlo, guardar."
    ],
    "tip": "La pestaña «YarnScope» solo aparece si la serie tiene archivos de medición.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "Mide el grosor del hilo en µm, un punto cada 0.25 mm de hilo."
     },
     "file": {
      "n": "2 · Archivo TDMS",
      "d": "Un archivo por ensayo, en la carpeta de YarnScope. Nombre: serie_ensayo_fecha."
     },
     "analysis": {
      "n": "3 · Análisis",
      "d": "Se calcula en el servidor: nudos, aperturas, líneas de tendencia, onda del proceso."
     },
     "db": {
      "n": "4 · DTYoMat",
      "d": "Los resultados guardados están en la pestaña DTYoMat – como otros valores de laboratorio."
     },
     "signal": {
      "n": "5 · Señal",
      "d": "Así se ve una medición: partes bajas = nudos, altas = aperturas."
     }
    }
   },
   {
    "k": "Elegir ensayo",
    "title": "La pestaña y la lista de ensayos (práctica)",
    "text": "A la izquierda están todos los ensayos de la serie con su estado. Haz clic en uno: se analiza en el servidor y se muestra a la derecha.",
    "steps": [
     "Abre la pestaña «YarnScope».",
     "Haz clic en un ensayo a la izquierda.",
     "Espera unos segundos – el resultado aparece a la derecha."
    ],
    "tip": "Gris = no hay archivo de medición para este ensayo.",
    "spots": {
     "tab": {
      "n": "1 · Pestaña YarnScope",
      "d": "Junto a las pestañas de laboratorio, en cuanto hay archivos de medición."
     },
     "list": {
      "n": "2 · Lista de ensayos",
      "d": "analizado = ya guardado · archivo, sin analizar = pendiente · sin archivo TDMS = no medido."
     },
     "right": {
      "n": "3 · Resultado",
      "d": "Las vistas del ensayo elegido (escena 3)."
     }
    }
   },
   {
    "k": "Vistas",
    "title": "Medias por segmento, señal, espejo de hilo (práctica)",
    "text": "Tres vistas muestran la misma medición de distinta forma. Con «Desde» y «Ventana» eliges el tramo.",
    "steps": [
     "Elige una vista.",
     "«Desde» = metro de inicio, «Ventana» = longitud (0.1 a 100 m).",
     "Ventana pequeña = detalles, grande = visión general."
    ],
    "tip": "Para ver nudos en detalle una ventana corta (p. ej. 0.2 m), para el proceso una larga (p. ej. 30–100 m).",
    "spots": {
     "views": {
      "n": "1 · Vista",
      "d": "Medias por segmento (un punto por nudo/apertura), señal (bruta), espejo de hilo (imagen del hilo)."
     },
     "from": {
      "n": "2 · Desde",
      "d": "Desde qué metro de la medición."
     },
     "window": {
      "n": "3 · Ventana",
      "d": "Cuántos metros se muestran, de 0.1 a 100 m."
     }
    }
   },
   {
    "k": "Tendencias",
    "title": "Líneas de tendencia y cifras (práctica)",
    "text": "Las líneas de tendencia muestran cómo cambia el grosor a lo largo del hilo. Debajo hay cifras de la ventana visible.",
    "steps": [
     "Marca una línea de tendencia.",
     "Ajusta el promedio móvil en metros o pares.",
     "Lee las cifras de abajo."
    ],
    "tip": "En la pestaña real, pasa el ratón sobre el nombre de una línea – aparece la explicación.",
    "spots": {
     "trends": {
      "n": "1 · Líneas de tendencia",
      "d": "Centro apertura–nudo, centro pico–valle y tendencia de aperturas – tres formas de calcular el centro."
     },
     "roll": {
      "n": "2 · Promedio móvil",
      "d": "Anchura de la media móvil, en metros o en pares consecutivos."
     },
     "cards": {
      "n": "3 · Cifras",
      "d": "Mediana, deriva, Δ final, longitud de onda, CV de onda y mediana pico–valle de la línea en la ventana visible."
     }
    }
   },
   {
    "k": "Onda y comparación",
    "title": "Onda del proceso y comparar varios ensayos (práctica)",
    "text": "La onda del proceso muestra variaciones lentas a lo largo de muchos metros con un ajuste senoidal. La comparación de proceso pone dos a seis ensayos uno al lado del otro.",
    "steps": [
     "Elige una ventana larga (30–100 m) para la onda.",
     "Para comparar marca de dos a seis ensayos.",
     "«Comparar» – se evalúa toda la longitud medida."
    ],
    "tip": "«Normalizar a la mediana» compara la forma, no el grosor absoluto.",
    "spots": {
     "wave": {
      "n": "1 · Onda del proceso",
      "d": "Media del proceso en una rejilla (línea) y el ajuste senoidal (discontinuo)."
     },
     "wavecards": {
      "n": "2 · Cifras de la onda",
      "d": "Longitud de onda dominante, amplitud, parte espectral, RMS residual."
     },
     "pick": {
      "n": "3 · Elegir ensayos",
      "d": "De dos a seis ensayos con archivo de medición."
     },
     "norm": {
      "n": "4 · Normalizar",
      "d": "Centra cada ensayo en su mediana – así comparas la forma."
     },
     "run": {
      "n": "5 · Comparar",
      "d": "Tabla con mediana, longitud de onda, amplitud … y un veredicto de si la onda es robusta."
     }
    }
   },
   {
    "k": "Guardar y lote",
    "title": "Guardar, lote y análisis automático",
    "text": "Solo una vez guardados están los resultados en la pestaña DTYoMat. El lote analiza muchos ensayos; los archivos nuevos los analiza incluso el propio servidor.",
    "steps": [
     "Uno: «Guardar en BD» (nivel de acceso 2 o superior).",
     "Muchos: análisis por lotes, por defecto solo los no analizados.",
     "Archivos nuevos: automático – recibes un mensaje en la campana."
    ],
    "tip": "Un análisis existente nunca se sobrescribe automáticamente.",
    "spots": {
     "save": {
      "n": "1 · Guardar en BD",
      "d": "Guarda el análisis del ensayo en DTYoMat. Nivel de acceso 2 o superior."
     },
     "batch": {
      "n": "2 · Análisis por lotes",
      "d": "Analiza varios ensayos uno tras otro y los guarda, si quieres solo los pendientes."
     },
     "auto": {
      "n": "3 · Automático",
      "d": "El servidor analiza por sí mismo los archivos nuevos y estables de los últimos días y avisa al responsable de la serie. Un clic en el mensaje abre la pestaña."
     },
     "measure": {
      "n": "4 · Medir",
      "d": "Los archivos de medición se crean con Sensoft o directamente en TrippleT."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué encuentra el análisis YarnScope en la señal?",
    "a": [
     "Nudos y aperturas",
     "Defectos de color",
     "Peso de la bobina",
     "Consumo de aire"
    ],
    "c": 0,
    "e": "Los nudos son finos, las aperturas gruesas.",
    "sc": 0
   },
   {
    "q": "¿Dónde están los resultados guardados de YarnScope?",
    "a": [
     "En la pestaña de laboratorio DTYoMat",
     "Solo en el archivo",
     "En el Backlog",
     "En Ajustes"
    ],
    "c": 0,
    "e": "Allí como otros valores de laboratorio.",
    "sc": 0
   },
   {
    "q": "¿Qué significa «archivo, sin analizar» en la lista?",
    "a": [
     "Hay una medición pero aún no un análisis guardado",
     "El archivo está dañado",
     "No hay hilo",
     "Ya está guardado"
    ],
    "c": 0,
    "e": "Guardar o el lote se encargan.",
    "sc": 1
   },
   {
    "q": "¿Qué ventana conviene para la onda del proceso?",
    "a": [
     "Larga, p. ej. 30–100 m",
     "Muy corta, 0.1 m",
     "Da igual",
     "Exactamente 1 m"
    ],
    "c": 0,
    "e": "Las ventanas cortas son para ver nudos en detalle.",
    "sc": 2
   },
   {
    "q": "¿Cuántos ensayos compara la comparación de proceso?",
    "a": [
     "De dos a seis",
     "Exactamente uno",
     "Cualquier número",
     "Solo diez"
    ],
    "c": 0,
    "e": "Siempre en toda la longitud medida.",
    "sc": 4
   },
   {
    "q": "¿Qué pasa con los archivos de medición nuevos?",
    "a": [
     "El servidor los analiza y avisa",
     "Nada hasta que alguien hace clic",
     "Se borran",
     "Sobrescriben análisis antiguos"
    ],
    "c": 0,
    "e": "Los análisis existentes nunca se sobrescriben.",
    "sc": 5
   }
  ],
  "app": {
   "bell.title": "Notificaciones",
   "ms.btn": "📏 Medir",
   "tab.dtyomat": "DTYoMat",
   "ys.analysed": "analizado",
   "ys.analysing": "Analizando {label}…",
   "ys.cmp.h.verdict": "Veredicto de onda",
   "ys.cmp.norm": "Normalizar a la mediana",
   "ys.cmp.run": "Comparar",
   "ys.cmp.title": "Comparación de procesos",
   "ys.cmp.verdict.inconsistent_evidence": "evidencia inconsistente",
   "ys.cmp.verdict.not_supported": "no respaldado",
   "ys.cmp.verdict.robust_wave_evidence": "evidencia robusta de onda",
   "ys.m.drift": "Deriva",
   "ys.m.endDelta": "Δ final",
   "ys.m.median": "Mediana",
   "ys.m.peakValley": "Mediana pico–valle",
   "ys.m.waveCv": "CV de onda",
   "ys.m.wavelength": "Longitud de onda",
   "ys.noFile": "sin archivo TDMS",
   "ys.notAnalysed": "archivo, sin analizar",
   "ys.pick": "Elige un ensayo a la izquierda: se analiza en el servidor (unos segundos).",
   "ys.roll.Meter": "Metros",
   "ys.roll.Paare": "Pares",
   "ys.save": "Guardar en BD",
   "ys.saved": "Guardado en DTYoMat.",
   "ys.start": "Desde",
   "ys.trend.open_knot": "Centro apertura–nudo",
   "ys.trend.opening": "Tendencia de aperturas",
   "ys.trend.peak_valley": "Centro pico–valle",
   "ys.view.mirror": "Espejo de hilo",
   "ys.view.segment": "Medias por segmento",
   "ys.view.signal": "Señal",
   "ys.wave.amplitude": "Amplitud sinusoidal",
   "ys.wave.dominant": "Longitud de onda dominante",
   "ys.wave.raster": "Rejilla",
   "ys.wave.rms": "RMS residual",
   "ys.wave.share": "Parte espectral",
   "ys.wave.title": "Onda de proceso",
   "ys.window": "Ventana",
   "ysb.onlyPending": "Solo ensayos aún sin analizar",
   "ysb.save": "Guardar en BD (DTYoMat)",
   "ysb.start": "Iniciar lote",
   "ysb.title": "Análisis por lotes"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "YarnScope DTY：在信号中看到网络结",
   "lead": "YarnScope 测量运行中纱线的粗细，并从中找出网络结和开口。在 Show Experiment 的「YarnScope」标签页中，可以看到每个试验的信号、趋势线、工艺波动以及多个试验的比较。六个场景，含练习。",
   "note": "按界面重绘，信号为虚构；识别和指标只是示意。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "flow": [
    [
     "传感器",
     "每 0.25 mm 测量一次纱线粗细"
    ],
    [
     "TDMS 文件",
     "每个试验一个测量文件"
    ],
    [
     "分析",
     "找出网络结和开口"
    ],
    [
     "DTYoMat",
     "结果写入实验室标签页"
    ]
   ],
   "nowList": "点击左侧的一个试验。",
   "nowAnalysing": "正在服务器上分析 {t}（几秒钟）。",
   "nowDone": "完成——该试验已保存。",
   "nowDonePend": "完成——分析尚未保存（见场景 6）。",
   "nowViewsStart": "切换视图，并修改「起点」和「窗口」。",
   "now_segment": "分段均值：每个网络结（蓝）和开口（绿）一个点。",
   "now_signal": "信号：逐点测得的粗细。",
   "now_mirror": "纱线镜像：纱线看起来的样子——网络结处细，开口处粗。",
   "nowWindow": "窗口现在显示这一段。",
   "nowTrendsStart": "开关趋势线，并修改滚动宽度。",
   "tr_open_knot": "开口–结中线：在开口与随后的网络结之间。",
   "tr_peak_valley": "峰–谷中线：在峰与随后的谷之间。",
   "tr_opening": "开口趋势：只基于绿色开口。",
   "nowRoll": "滚动越宽，线越平稳。",
   "nowWaveStart": "选择两个或更多试验，然后点击「比较」。",
   "nowMin2": "请至少选择两个试验。",
   "nowCompared": "已在整个测量长度上比较，并在独立的 10 m 段中检验。",
   "nowBatchPending": "批处理此时会依次分析所有尚未分析的试验。",
   "nowBatchAll": "批处理会重新分析所有试验。",
   "autoDemo": "YarnScope 分析已保存：DEMO-0110 V003",
   "measureNext": "测量文件如何产生，见教程「测量 + YarnScope Live」。"
  },
  "scenes": [
   {
    "k": "什么是 YarnScope？",
    "title": "从传感器到实验室标签页",
    "text": "传感器在纱线运行时测量其粗细。每个试验生成一个 TDMS 文件。分析会找出网络结（细）和开口（粗）；结果写入 DTYoMat 标签页。",
    "steps": [
     "测量（用 Sensoft，或在 TrippleT 中通过 📏 测量）。",
     "在 Show Experiment 中打开「YarnScope」标签页。",
     "选择试验、查看、保存。"
    ],
    "tip": "只有系列有测量文件时才会显示「YarnScope」标签页。",
    "spots": {
     "sensor": {
      "n": "1 · 传感器",
      "d": "以 µm 测量纱线粗细，每 0.25 mm 纱线一个点。"
     },
     "file": {
      "n": "2 · TDMS 文件",
      "d": "每个试验一个文件，位于 YarnScope 文件夹。名称：系列_试验_日期。"
     },
     "analysis": {
      "n": "3 · 分析",
      "d": "在服务器上计算：网络结、开口、趋势线、工艺波动。"
     },
     "db": {
      "n": "4 · DTYoMat",
      "d": "保存后的结果显示在 DTYoMat 实验室标签页中——与其他实验室数值一样。"
     },
     "signal": {
      "n": "5 · 信号",
      "d": "测量看起来是这样的：低处 = 网络结，高处 = 开口。"
     }
    }
   },
   {
    "k": "选择试验",
    "title": "标签页和试验列表（练习）",
    "text": "左侧列出系列中的所有试验及其状态。点击一个：它会在服务器上分析并显示在右侧。",
    "steps": [
     "打开「YarnScope」标签页。",
     "点击左侧的一个试验。",
     "等待几秒钟——结果显示在右侧。"
    ],
    "tip": "灰色 = 该试验没有测量文件。",
    "spots": {
     "tab": {
      "n": "1 · YarnScope 标签页",
      "d": "一旦有测量文件，就出现在实验室标签页旁边。"
     },
     "list": {
      "n": "2 · 试验列表",
      "d": "已分析 = 已保存 · 有文件，未分析 = 待处理 · 无 TDMS 文件 = 未测量。"
     },
     "right": {
      "n": "3 · 结果",
      "d": "所选试验的视图（见场景 3）。"
     }
    }
   },
   {
    "k": "视图",
    "title": "分段均值、信号、纱线镜像（练习）",
    "text": "三种视图以不同方式显示同一测量。用「起点」和「窗口」选择区段。",
    "steps": [
     "选择视图。",
     "「起点」= 起始米数，「窗口」= 长度（0.1 至 100 m）。",
     "小窗口 = 细节，大窗口 = 概览。"
    ],
    "tip": "看网络结细节用短窗口（例如 0.2 m），看工艺用长窗口（例如 30–100 m）。",
    "spots": {
     "views": {
      "n": "1 · 视图",
      "d": "分段均值（每个网络结/开口一个点）、信号（原始）、纱线镜像（纱线图像）。"
     },
     "from": {
      "n": "2 · 起点",
      "d": "从测量的第几米开始。"
     },
     "window": {
      "n": "3 · 窗口",
      "d": "显示多少米，0.1 至 100 m。"
     }
    }
   },
   {
    "k": "趋势线",
    "title": "趋势线和指标（练习）",
    "text": "趋势线显示纱线粗细沿长度的变化。下方是可见窗口的指标。",
    "steps": [
     "勾选趋势线。",
     "以米或对数设置滚动宽度。",
     "阅读下方指标。"
    ],
    "tip": "在实际标签页中，把鼠标移到趋势线名称上会显示说明。",
    "spots": {
     "trends": {
      "n": "1 · 趋势线",
      "d": "开口–结中线、峰–谷中线和开口趋势——三种求中线的方法。"
     },
     "roll": {
      "n": "2 · 滚动",
      "d": "移动平均的宽度，以米或连续对数计。"
     },
     "cards": {
      "n": "3 · 指标",
      "d": "可见窗口中趋势线的中位数、漂移、末端 Δ、波长、波动 CV 和峰–谷中位数。"
     }
    }
   },
   {
    "k": "工艺波动和比较",
    "title": "工艺波动和多试验比较（练习）",
    "text": "工艺波动显示多米范围内的缓慢变化，并带正弦拟合。工艺比较把两到六个试验并排放在一起。",
    "steps": [
     "工艺波动选择长窗口（30–100 m）。",
     "比较时勾选两到六个试验。",
     "「比较」——在整个测量长度上评估。"
    ],
    "tip": "「按中位数归一化」比较的是形状，而不是绝对粗细。",
    "spots": {
     "wave": {
      "n": "1 · 工艺波动",
      "d": "按网格的工艺均值（线）和正弦拟合（虚线）。"
     },
     "wavecards": {
      "n": "2 · 波动指标",
      "d": "主波长、振幅、频谱占比、残差 RMS。"
     },
     "pick": {
      "n": "3 · 选择试验",
      "d": "两到六个有测量文件的试验。"
     },
     "norm": {
      "n": "4 · 归一化",
      "d": "把每个试验以其中位数为中心——这样比较的是形状。"
     },
     "run": {
      "n": "5 · 比较",
      "d": "表格含中位数、波长、振幅……以及波动是否稳健的判断。"
     }
    }
   },
   {
    "k": "保存和批处理",
    "title": "保存、批处理和自动分析",
    "text": "只有保存后，结果才会出现在 DTYoMat 实验室标签页中。批处理可分析多个试验；新测量文件甚至由服务器自动分析。",
    "steps": [
     "单个：「保存到数据库」（访问级别 2 及以上）。",
     "多个：批量分析，默认只处理尚未分析的。",
     "新测量文件：自动——你会在铃铛中收到消息。"
    ],
    "tip": "已有的分析绝不会被自动覆盖。",
    "spots": {
     "save": {
      "n": "1 · 保存到数据库",
      "d": "把该试验的分析保存到 DTYoMat。访问级别 2 及以上。"
     },
     "batch": {
      "n": "2 · 批量分析",
      "d": "依次分析并保存多个试验，可选择只处理待处理的。"
     },
     "auto": {
      "n": "3 · 自动",
      "d": "服务器会自行分析最近几天新的、已稳定的测量文件，并通知系列负责人。点击消息会打开该标签页。"
     },
     "measure": {
      "n": "4 · 测量",
      "d": "测量文件由 Sensoft 生成，或直接在 TrippleT 中生成。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "YarnScope 分析在信号中找出什么？",
    "a": [
     "网络结和开口",
     "颜色缺陷",
     "筒子重量",
     "耗气量"
    ],
    "c": 0,
    "e": "网络结细，开口粗。",
    "sc": 0
   },
   {
    "q": "保存的 YarnScope 结果在哪里？",
    "a": [
     "在 DTYoMat 实验室标签页中",
     "只在文件中",
     "在 Backlog 中",
     "在设置中"
    ],
    "c": 0,
    "e": "与其他实验室数值一样显示在那里。",
    "sc": 0
   },
   {
    "q": "试验列表中的「有文件，未分析」是什么意思？",
    "a": [
     "有测量，但还没有保存的分析",
     "文件损坏",
     "没有纱线",
     "已保存"
    ],
    "c": 0,
    "e": "保存或批处理即可完成。",
    "sc": 1
   },
   {
    "q": "工艺波动适合用什么窗口？",
    "a": [
     "长窗口，例如 30–100 m",
     "很短，0.1 m",
     "无所谓",
     "正好 1 m"
    ],
    "c": 0,
    "e": "短窗口用于查看网络结细节。",
    "sc": 2
   },
   {
    "q": "工艺比较可以比较多少个试验？",
    "a": [
     "两到六个",
     "正好一个",
     "任意多个",
     "只能十个"
    ],
    "c": 0,
    "e": "总是在整个测量长度上比较。",
    "sc": 4
   },
   {
    "q": "新测量文件会怎样？",
    "a": [
     "服务器自行分析并通知",
     "在有人点击前什么都不发生",
     "被删除",
     "覆盖旧分析"
    ],
    "c": 0,
    "e": "已有的分析绝不会被覆盖。",
    "sc": 5
   }
  ],
  "app": {
   "bell.title": "通知",
   "ms.btn": "📏 测量",
   "tab.dtyomat": "DTYoMat",
   "ys.analysed": "已分析",
   "ys.analysing": "正在分析 {label}…",
   "ys.cmp.h.verdict": "波动结论",
   "ys.cmp.norm": "按中位数归一化",
   "ys.cmp.run": "比较",
   "ys.cmp.title": "工艺对比",
   "ys.cmp.verdict.inconsistent_evidence": "证据不一致",
   "ys.cmp.verdict.not_supported": "不成立",
   "ys.cmp.verdict.robust_wave_evidence": "稳健的波动证据",
   "ys.m.drift": "漂移",
   "ys.m.endDelta": "Δ 末端",
   "ys.m.median": "中位数",
   "ys.m.peakValley": "峰–谷中位数",
   "ys.m.waveCv": "波长 CV",
   "ys.m.wavelength": "波长",
   "ys.noFile": "无 TDMS 文件",
   "ys.notAnalysed": "有文件，未分析",
   "ys.pick": "在左侧选择一个试验 – 将在服务器上分析（几秒钟）。",
   "ys.roll.Meter": "米",
   "ys.roll.Paare": "对",
   "ys.save": "保存到数据库",
   "ys.saved": "已保存到 DTYoMat。",
   "ys.start": "起点",
   "ys.trend.open_knot": "开口–结中线",
   "ys.trend.opening": "开口趋势",
   "ys.trend.peak_valley": "峰–谷中线",
   "ys.view.mirror": "纱线镜像",
   "ys.view.segment": "分段均值",
   "ys.view.signal": "信号",
   "ys.wave.amplitude": "正弦振幅",
   "ys.wave.dominant": "主波长",
   "ys.wave.raster": "网格",
   "ys.wave.rms": "残差 RMS",
   "ys.wave.share": "频谱占比",
   "ys.wave.title": "工艺波",
   "ys.window": "窗口",
   "ysb.onlyPending": "仅未分析的试验",
   "ysb.save": "保存到数据库 (DTYoMat)",
   "ysb.start": "开始批量",
   "ysb.title": "批量分析"
  }
 }
};
