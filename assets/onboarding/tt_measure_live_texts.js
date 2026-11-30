window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Messen und YarnScope Live",
   "lead": "TrippleT liest den YarnScope-Sensor direkt über die NI-Box – ohne Sensoft. «📏 Messen» in Show Experiment misst Versuch für Versuch. «YarnScope Live» misst dauernd, während du eine Düse einstellst, und macht aus einer guten Einstellung direkt einen Versuch. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundener Box, erfundenen Sensoren und Werten – hier wird nichts gemessen oder gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "wayMeasure": "In Show Experiment: einen Versuch nach dem anderen messen. Die Datei wird zur Messdatei des Versuchs und automatisch ausgewertet.",
   "wayLive": "Eigenes Werkzeug: dauernd messen, alle paar Meter Knoten/m, CV, Dicke und Speed sehen – ideal beim Einstellen einer Düse.",
   "boxNote": "Gemessen wird dort, wo TrippleT läuft: Der Server muss auf dem Laptop mit der angeschlossenen NI-Box laufen.",
   "validNote": "Die Messung wurde gegen Sensoft geprüft. Die Dicken-Werte in Live sind noch nicht gegen einen bekannten Durchmesser validiert – als Trend lesen.",
   "zeroDone": "geprüft um 09:12 – gemerkt, bis du neu prüfst",
   "nowZero": "Leerwert geprüft (ohne Garn im Sensor). Er wird gemerkt.",
   "nowNoZero": "Ohne geprüften Leerwert fragt TrippleT vorher nach.",
   "measured": "{t} gemessen – Datei gespeichert, Analyse folgt automatisch.",
   "nowNext": "Fertig – der nächste Versuch ist schon gewählt.",
   "exists": "{t} hat schon eine Messdatei. Neu messen? Die alte Datei wird verschoben, nicht gelöscht.",
   "again": "Neu messen",
   "nowMeasureStart": "Prüfe zuerst den Leerwert, dann klicke «2. … messen».",
   "pairOff": "Nur ein Sensor.",
   "pairDelay": "Verzögerung zwischen den Sensoren: {ms} ms",
   "pairSpeed": "Gemessene Geschwindigkeit: {v} m/min",
   "pairKnots": "Gleiche Knoten: 96 % (Demo)",
   "nowPair": "Mit zwei Sensoren misst TrippleT die Geschwindigkeit selbst.",
   "nowAutoOn": "Automatisch: Speicherst du die Spannung eines Versuchs, wird er gleich gemessen.",
   "nowAutoOff": "Automatisch aus.",
   "stIdle": "Keine Live-Messung",
   "stPause": "Pause",
   "stRun": "läuft · {m} m",
   "nowLiveStart": "Klicke «Start» und schau den Kacheln und dem Diagramm zu.",
   "nowRun": "Alle 30 m kommt ein neuer Wert dazu.",
   "nowPaused": "Pause: keine Meter, nichts in die Datei.",
   "nowGoOn": "Weiter – gleiche Messung, gleiche Datei.",
   "nowStopSaved": "Gestoppt – die Messung liegt als Datei im Ordner _manual.",
   "nowStop": "Gestoppt (nicht gespeichert).",
   "nowSpan": "Das Diagramm rollt mit und zeigt nur die letzten Meter.",
   "nowBig": "⤢ zeigt das Diagramm in voller Grösse.",
   "nowMarkStart": "Start, warten, dann «Merken». An einer Merk-Zeile «Versuch anlegen…».",
   "nowStartFirst": "Zuerst starten.",
   "nowMarked": "Gemerkt: die letzten {n} m – noch nichts gespeichert.",
   "nowFile": "«Als Datei…» speichert den Abschnitt nach _manual.",
   "template": "Vorlage: höchster Versuch der Serie DEMO-0110 – nur geänderte Werte eintragen.",
   "nowTrialTdms": "Jetzt würde ein Versuch angelegt – mit den gemerkten Metern als seine Messdatei.",
   "nowTrialNoTdms": "Jetzt würde ein Versuch ohne Messdatei angelegt.",
   "nowLogStart": "Start, dann «Änderung…»: Was du an der Maschine änderst, steht beim aktuellen Meter.",
   "nowChanged": "Eingetragen – blaues ▼ im Diagramm, Zeile im Protokoll. Die Messung lief weiter.",
   "nowLoad": "«Messung laden…» zeigt einen gespeicherten Lauf genau wie damals."
  },
  "scenes": [
   {
    "k": "Zwei Wege",
    "title": "Messen oder Live?",
    "text": "Beide lesen den Sensor über die NI-Box. «Messen» ist für die Versuche einer Serie, «Live» für das Einstellen an der Maschine. Klicke auf die Nummern.",
    "steps": [
     "Box am Laptop anschliessen, TrippleT auf diesem Laptop.",
     "Versuch für Versuch: Show Experiment → «📏 Messen».",
     "Dauernd: Seitenleiste → Werkzeuge → «YarnScope Live»."
    ],
    "tip": "Messen und Schreiben ab Zugriffsstufe 2.",
    "spots": {
     "measure": {
      "n": "1 · Messen",
      "d": "Knopf in Show Experiment. Die Datei heisst wie bei Sensoft (Serie_Versuch_Datum) und wird automatisch analysiert."
     },
     "live": {
      "n": "2 · YarnScope Live",
      "d": "Ein kleines Dashboard für die laufende Maschine, mit Merken, Versuch anlegen und Protokoll."
     },
     "box": {
      "n": "3 · Box und Server",
      "d": "Eine NI-Box pro Laptop. Gemessen wird auf dem Rechner, auf dem der TrippleT-Server läuft."
     },
     "valid": {
      "n": "4 · Stand",
      "d": "Gegen Sensoft geprüft. Die Dicke in Live ist noch nicht validiert."
     }
    }
   },
   {
    "k": "Messfenster",
    "title": "Ein Versuch nach dem anderen (Übung)",
    "text": "Das Messfenster bleibt offen neben der Tabelle – du kannst zwischen den Messungen weiter Werte eintippen. Probier: Leerwert prüfen, dann messen.",
    "steps": [
     "Box und Sensor wählen (aus deinen Sensoft-Konfigurationen).",
     "«1. Leerwert prüfen» – ohne Garn im Sensor.",
     "«2. V… messen». Danach ist der nächste Versuch gewählt."
    ],
    "tip": "Der Leerwert wird gemerkt – auch nach einem Neustart – bis du neu prüfst oder die Box getrennt wird.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "Die Messköpfe aus deinen Sensoft-Konfigurationen, zuletzt benutzte zuerst."
     },
     "speed": {
      "n": "2 · Geschwindigkeit",
      "d": "Vorschlag = Winder-Geschwindigkeit des Versuchs. Daraus folgt die Messfrequenz (ein Punkt alle 0.25 mm)."
     },
     "zero": {
      "n": "3 · Leerwert",
      "d": "Zeigt, was der Sensor leer sieht. Wird nicht gespeichert, aber gemerkt."
     },
     "go": {
      "n": "4 · Messen",
      "d": "Misst den Versuch. Gibt es schon eine Datei, fragt TrippleT – die alte kommt nach _replaced, nie gelöscht."
     }
    }
   },
   {
    "k": "Zwei Sensoren & Auto",
    "title": "Zweiter Sensor und automatisch messen (Übung)",
    "text": "Ein zweiter Sensor am anderen Anschluss derselben Box misst gleichzeitig. Aus Abstand und Verzögerung ergibt sich die echte Geschwindigkeit. Und auf Wunsch misst TrippleT automatisch, sobald du die Spannung speicherst.",
    "steps": [
     "«2. Sensor gleichzeitig» anhaken, Abstand eintragen (Vorgabe 160 mm).",
     "Messen – das Ergebnis zeigt Verzögerung, Speed und gleiche Knoten.",
     "«Automatisch messen …» anhaken für Versuche mit DTYoMat."
    ],
    "tip": "Automatisch: Speicherst du die Spannung vor oder nach der Düse für genau einen Versuch, wird er gemessen, ausgewertet und gespeichert. Hat er schon eine Datei, fragt TrippleT zuerst.",
    "spots": {
     "second": {
      "n": "1 · 2. Sensor",
      "d": "Nur Köpfe am anderen Anschluss derselben Box. Beide laufen im selben Takt."
     },
     "distance": {
      "n": "2 · Abstand",
      "d": "Abstand der beiden Sensoren in mm. Leer = nur Verzögerung."
     },
     "result": {
      "n": "3 · Ergebnis",
      "d": "Verzögerung, gemessene Geschwindigkeit und wie viele Knoten beide Sensoren gleich sehen."
     },
     "auto": {
      "n": "4 · Automatisch",
      "d": "Beim Speichern der Spannung wird gemessen – das Speichern selbst wird nie blockiert."
     }
    }
   },
   {
    "k": "Live",
    "title": "YarnScope Live: dauernd messen (Übung)",
    "text": "Start und Stopp von Hand. Alle 30 m kommt pro Sensor eine neue Zeile: Knoten/m, CV, Dicke – mit zwei Sensoren auch der Speed. Probier Start, Pause und die Anzeige «letzte … m».",
    "steps": [
     "Box, Sensor(en) und Maschine wählen, Leerwert prüfen.",
     "«Start». Kacheln und Diagramme laufen mit.",
     "«Pause» / «Weiter» in derselben Datei, «Stopp» am Ende."
    ],
    "tip": "Mit zwei Sensoren und Abstand misst Live den Speed selbst – auch wenn die Maschine schwankt.",
    "spots": {
     "start": {
      "n": "1 · Start",
      "d": "Beginnt die Dauermessung."
     },
     "pause": {
      "n": "2 · Pause / Weiter",
      "d": "Pause: keine Meter, nichts in die Datei. Weiter: gleiche Messung."
     },
     "tiles": {
      "n": "3 · Kacheln",
      "d": "Knoten/m, CV, Dicke (mit Leerwert) und Speed – der letzte Abschnitt."
     },
     "save": {
      "n": "4 · Speichern",
      "d": "Stückweise als Datei im Ordner _manual, höchstens 5'000 m. Die automatische Analyse ignoriert diesen Ordner."
     },
     "auto": {
      "n": "5 · Speed selbst messen",
      "d": "Braucht zwei Sensoren und den Abstand – dann ist keine Geschwindigkeit einzutippen."
     },
     "span": {
      "n": "6 · Diagramme zeigen",
      "d": "Alles oder nur die letzten N m (rollend). ⤢ = volle Grösse."
     }
    }
   },
   {
    "k": "Merken & Versuch",
    "title": "Merken und daraus einen Versuch machen (Übung)",
    "text": "Stimmt eine Einstellung, klickst du «Merken» – ohne etwas einzutippen. Später machst du aus der Merk-Zeile einen Versuch, auf Wunsch mit den gemerkten Metern als Messdatei.",
    "steps": [
     "Messung starten, bei guter Einstellung «Merken».",
     "An der Merk-Zeile «Versuch anlegen…».",
     "Nur geänderte Werte eintragen (Düse, Druck, OF …) und anlegen."
    ],
    "tip": "«Versuche anlegen…» macht mehrere Versuche auf einmal (z. B. Platte 1 und 2) – auch ohne Merk-Zeile und ohne laufende Messung.",
    "spots": {
     "mark": {
      "n": "1 · Merken",
      "d": "Hält die letzten Meter aller Sensoren im Speicher, mit Knoten/m und CV. Noch nichts gespeichert; höchstens 20, weg beim nächsten Start."
     },
     "len": {
      "n": "2 · Länge",
      "d": "Wie viele Meter gemerkt werden (5 bis 300, Vorgabe 100)."
     },
     "list": {
      "n": "3 · Merk-Zeilen",
      "d": "«Versuch anlegen…» oder «Als Datei…» (nach _manual, ohne Versuch). Fähnchen 📌 im Diagramm."
     },
     "newtrial": {
      "n": "4 · Versuche anlegen…",
      "d": "Kopiert einen Vorlage-Versuch der Serie wie «Versuche kopieren» – mit deinen Änderungen."
     }
    }
   },
   {
    "k": "Protokoll",
    "title": "Protokoll der Änderungen und Laden (Übung)",
    "text": "Was du während der Messung an der Maschine änderst, trägst du mit «Änderung…» ein – beim aktuellen Meter. So wird die Messung zu einer kleinen Doku.",
    "steps": [
     "Maschine vor dem Start wählen.",
     "«Änderung…»: Feld, neuer Wert, optional Notiz. Die Messung läuft weiter.",
     "Später «Messung laden…» – alles erscheint wieder genau so."
    ],
    "tip": "Unten kannst du direkt zu YarnScope Live springen.",
    "spots": {
     "machine": {
      "n": "1 · Maschine",
      "d": "Bestimmt, welche Maschinenfelder im Protokoll angeboten werden."
     },
     "change": {
      "n": "2 · Änderung…",
      "d": "Maschinenfelder (Düse, Druck, OF …), freie Felder und Notiz – mit altem und neuem Wert."
     },
     "log": {
      "n": "3 · Protokoll",
      "d": "Jede Änderung als Zeile und als blaues ▼ in den Diagrammen. Löschen ist möglich."
     },
     "load": {
      "n": "4 · Messung laden…",
      "d": "Zeigt einen gespeicherten Lauf mit Kurven, Merk-Zeilen und Protokoll wie damals."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wo muss der TrippleT-Server laufen, damit Messen geht?",
    "a": [
     "Auf dem Laptop mit der NI-Box",
     "Irgendwo im Netz",
     "Auf dem Handy",
     "Das ist egal"
    ],
    "c": 0,
    "e": "Gemessen wird dort, wo der Server läuft.",
    "sc": 0
   },
   {
    "q": "Wozu dient «Leerwert prüfen»?",
    "a": [
     "Zeigt, was der Sensor ohne Garn sieht",
     "Löscht die alte Datei",
     "Speichert die Analyse",
     "Startet Live"
    ],
    "c": 0,
    "e": "Er wird gemerkt, bis du neu prüfst oder die Box getrennt wird.",
    "sc": 1
   },
   {
    "q": "Ein Versuch hat schon eine Messdatei. Was passiert beim Neumessen?",
    "a": [
     "Die alte Datei wird verschoben, nicht gelöscht",
     "Sie wird überschrieben",
     "Es geht nicht",
     "Beide werden gelöscht"
    ],
    "c": 0,
    "e": "Sie kommt in den Unterordner _replaced.",
    "sc": 1
   },
   {
    "q": "Was braucht «Speed selbst messen» in Live?",
    "a": [
     "Zwei Sensoren und ihren Abstand",
     "Nur einen Sensor",
     "Eine Waage",
     "Den Report"
    ],
    "c": 0,
    "e": "Aus Abstand und Verzögerung ergibt sich die Geschwindigkeit.",
    "sc": 3
   },
   {
    "q": "Was macht «Merken»?",
    "a": [
     "Hält die letzten Meter im Speicher – noch nichts gespeichert",
     "Speichert sofort einen Versuch",
     "Stoppt die Messung",
     "Löscht das Protokoll"
    ],
    "c": 0,
    "e": "Aus einer Merk-Zeile machst du später einen Versuch oder eine Datei.",
    "sc": 4
   },
   {
    "q": "Hält «Änderung…» die Messung an?",
    "a": [
     "Nein, sie läuft weiter",
     "Ja, immer",
     "Nur bei ATY",
     "Nur ohne Leerwert"
    ],
    "c": 0,
    "e": "Die Änderung steht beim aktuellen Meter im Protokoll.",
    "sc": 5
   }
  ],
  "app": {
   "ms.auto": "Automatisch messen, wenn die Spannung an der Düse eines Versuchs gespeichert wird (Versuche mit DTYoMat)",
   "ms.box": "Box",
   "ms.btn": "📏 Messen",
   "ms.cancel": "Messung abbrechen",
   "ms.distance": "Abstand",
   "ms.measure": "2. {trial} messen",
   "ms.pairTitle": "Beide Sensoren",
   "ms.rescan": "Boxen neu suchen",
   "ms.second": "2. Sensor gleichzeitig",
   "ms.sensor": "Sensor",
   "ms.speed": "Geschwindigkeit",
   "ms.title": "Messen (YarnScope)",
   "ms.trial": "Versuch",
   "ms.zero": "1. Leerwert prüfen (ohne Garn)",
   "ms.zeroBusy": "Misst…",
   "nav./tools/yarnscope-live": "YarnScope Live",
   "yl.auto": "Speed selbst messen",
   "yl.bmFile": "Als Datei…",
   "yl.bmTrial": "Versuch anlegen…",
   "yl.bulk": "Bausch",
   "yl.change": "Änderung…",
   "yl.changeField": "Feld",
   "yl.changeNote": "Notiz",
   "yl.changeSave": "Eintragen",
   "yl.changeTitle": "Änderung eintragen",
   "yl.changeValue": "Neuer Wert",
   "yl.cv": "CV Knotenabstand (%)",
   "yl.enlarge": "Volle Grösse",
   "yl.fpm": "Knoten/m",
   "yl.knot": "Knoten",
   "yl.loadBtn": "Messung laden…",
   "yl.log": "Protokoll",
   "yl.machine": "Maschine",
   "yl.mark": "Merken",
   "yl.match": "Übereinst.",
   "yl.newTrial": "Versuche anlegen…",
   "yl.pause": "Pause",
   "yl.resume": "Weiter",
   "yl.save": "Speichern",
   "yl.span": "Diagramme zeigen",
   "yl.spanAll": "alles",
   "yl.spanLast": "letzte",
   "yl.speed": "Geschwindigkeit",
   "yl.start": "Start",
   "yl.stop": "Stopp",
   "yl.thick": "Dicke",
   "yl.window": "Wert alle"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Measure and YarnScope Live",
   "lead": "TrippleT reads the YarnScope sensor directly via the NI box – without Sensoft. «📏 Measure» in Show Experiment measures trial by trial. «YarnScope Live» measures continuously while you set up a jet and turns a good setting straight into a trial. Six scenes with practice.",
   "note": "Re-drawn screen with an invented box, sensors and values – nothing is measured or saved here.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "wayMeasure": "In Show Experiment: measure one trial after the other. The file becomes the trial's measurement file and is analysed automatically.",
   "wayLive": "Own tool: measure continuously, see knots/m, CV, thickness and speed every few metres – ideal while setting up a jet.",
   "boxNote": "Measuring happens where TrippleT runs: the server must run on the laptop with the NI box attached.",
   "validNote": "The measurement was checked against Sensoft. The thickness values in Live are not yet validated against a known diameter – read them as a trend.",
   "zeroDone": "checked at 09:12 – kept until you check again",
   "nowZero": "Empty value checked (no yarn in the sensor). It is remembered.",
   "nowNoZero": "Without a checked empty value TrippleT asks first.",
   "measured": "{t} measured – file saved, analysis follows automatically.",
   "nowNext": "Done – the next trial is already chosen.",
   "exists": "{t} already has a measurement file. Measure again? The old file is moved, not deleted.",
   "again": "Measure again",
   "nowMeasureStart": "First check the empty value, then click «2. Measure …».",
   "pairOff": "Only one sensor.",
   "pairDelay": "Delay between the sensors: {ms} ms",
   "pairSpeed": "Measured speed: {v} m/min",
   "pairKnots": "Same knots: 96 % (demo)",
   "nowPair": "With two sensors TrippleT measures the speed itself.",
   "nowAutoOn": "Automatic: when you save the tension of a trial, it is measured right away.",
   "nowAutoOff": "Automatic off.",
   "stIdle": "No live measurement",
   "stPause": "Paused",
   "stRun": "running · {m} m",
   "nowLiveStart": "Click «Start» and watch the tiles and the chart.",
   "nowRun": "Every 30 m a new value comes in.",
   "nowPaused": "Paused: no metres, nothing into the file.",
   "nowGoOn": "Go on – same measurement, same file.",
   "nowStopSaved": "Stopped – the measurement is a file in the folder _manual.",
   "nowStop": "Stopped (not saved).",
   "nowSpan": "The chart rolls along and shows only the last metres.",
   "nowBig": "⤢ shows the chart at full size.",
   "nowMarkStart": "Start, wait, then «Bookmark». On a bookmark row «Create trial…».",
   "nowStartFirst": "Start first.",
   "nowMarked": "Bookmarked: the last {n} m – nothing saved yet.",
   "nowFile": "«As file…» saves the section to _manual.",
   "template": "Template: highest trial of series DEMO-0110 – enter only changed values.",
   "nowTrialTdms": "Now a trial would be created – with the bookmarked metres as its measurement file.",
   "nowTrialNoTdms": "Now a trial would be created without a measurement file.",
   "nowLogStart": "Start, then «Change…»: what you change on the machine is logged at the current metre.",
   "nowChanged": "Logged – blue ▼ in the chart, a row in the log. The measurement went on.",
   "nowLoad": "«Load a measurement…» shows a saved run exactly as it was."
  },
  "scenes": [
   {
    "k": "Two ways",
    "title": "Measure or Live?",
    "text": "Both read the sensor via the NI box. «Measure» is for the trials of a series, «Live» for setting up at the machine. Click the numbers.",
    "steps": [
     "Attach the box to the laptop, TrippleT on that laptop.",
     "Trial by trial: Show Experiment → «📏 Measure».",
     "Continuously: sidebar → Tools → «YarnScope Live»."
    ],
    "tip": "Measuring and writing need access level 2 or higher.",
    "spots": {
     "measure": {
      "n": "1 · Measure",
      "d": "Button in Show Experiment. The file is named as by Sensoft (series_trial_date) and analysed automatically."
     },
     "live": {
      "n": "2 · YarnScope Live",
      "d": "A small dashboard for the running machine, with bookmarks, creating trials and a change log."
     },
     "box": {
      "n": "3 · Box and server",
      "d": "One NI box per laptop. Measuring happens on the computer where the TrippleT server runs."
     },
     "valid": {
      "n": "4 · Status",
      "d": "Checked against Sensoft. The thickness in Live is not validated yet."
     }
    }
   },
   {
    "k": "Measure window",
    "title": "One trial after the other (practice)",
    "text": "The measure window stays open next to the table – you can keep typing values between measurements. Try it: check the empty value, then measure.",
    "steps": [
     "Choose box and sensor (from your Sensoft configurations).",
     "«1. Check empty value» – no yarn in the sensor.",
     "«2. Measure V…». Then the next trial is chosen."
    ],
    "tip": "The empty value is remembered – even after a restart – until you check again or the box is disconnected.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "The heads from your Sensoft configurations, most recently used first."
     },
     "speed": {
      "n": "2 · Speed",
      "d": "Suggestion = winder speed of the trial. It sets the sampling rate (one point every 0.25 mm)."
     },
     "zero": {
      "n": "3 · Empty value",
      "d": "Shows what the sensor sees when empty. Not saved, but remembered."
     },
     "go": {
      "n": "4 · Measure",
      "d": "Measures the trial. If a file exists, TrippleT asks – the old one goes to _replaced, never deleted."
     }
    }
   },
   {
    "k": "Two sensors & auto",
    "title": "Second sensor and measuring automatically (practice)",
    "text": "A second sensor on the other connector of the same box measures at the same time. Distance and delay give the real speed. And if you like, TrippleT measures automatically as soon as you save the tension.",
    "steps": [
     "Tick «2nd sensor at once», enter the distance (default 160 mm).",
     "Measure – the result shows delay, speed and same knots.",
     "Tick «Measure automatically …» for trials with DTYoMat."
    ],
    "tip": "Automatic: if you save the tension before or after the jet for exactly one trial, it is measured, analysed and saved. If it already has a file, TrippleT asks first.",
    "spots": {
     "second": {
      "n": "1 · 2nd sensor",
      "d": "Only heads on the other connector of the same box. Both run on the same clock."
     },
     "distance": {
      "n": "2 · Distance",
      "d": "Distance between the two sensors in mm. Empty = delay only."
     },
     "result": {
      "n": "3 · Result",
      "d": "Delay, measured speed and how many knots both sensors see the same."
     },
     "auto": {
      "n": "4 · Automatic",
      "d": "Measures when the tension is saved – saving itself is never blocked."
     }
    }
   },
   {
    "k": "Live",
    "title": "YarnScope Live: measure continuously (practice)",
    "text": "Start and stop by hand. Every 30 m a new row per sensor: knots/m, CV, thickness – with two sensors also the speed. Try Start, Pause and «last … m».",
    "steps": [
     "Choose box, sensor(s) and machine, check the empty value.",
     "«Start». Tiles and charts follow.",
     "«Pause» / «Go on» in the same file, «Stop» at the end."
    ],
    "tip": "With two sensors and the distance Live measures the speed itself – even when the machine varies.",
    "spots": {
     "start": {
      "n": "1 · Start",
      "d": "Starts the continuous measurement."
     },
     "pause": {
      "n": "2 · Pause / Go on",
      "d": "Pause: no metres, nothing into the file. Go on: same measurement."
     },
     "tiles": {
      "n": "3 · Tiles",
      "d": "Knots/m, CV, thickness (with empty value) and speed – the latest section."
     },
     "save": {
      "n": "4 · Save",
      "d": "Piece by piece as a file in the folder _manual, at most 5,000 m. The automatic analysis ignores this folder."
     },
     "auto": {
      "n": "5 · Measure speed",
      "d": "Needs two sensors and the distance – then there is no speed to type."
     },
     "span": {
      "n": "6 · Charts show",
      "d": "All or only the last N m (rolling). ⤢ = full size."
     }
    }
   },
   {
    "k": "Bookmark & trial",
    "title": "Bookmark and turn it into a trial (practice)",
    "text": "When a setting is right, click «Bookmark» – without typing anything. Later you turn the bookmark into a trial, optionally with the bookmarked metres as its measurement file.",
    "steps": [
     "Start measuring, click «Bookmark» at a good setting.",
     "On the bookmark row «Create trial…».",
     "Enter only changed values (jet, pressure, OF …) and create."
    ],
    "tip": "«Create trials…» makes several trials at once (e.g. plate 1 and 2) – even without a bookmark and without a running measurement.",
    "spots": {
     "mark": {
      "n": "1 · Bookmark",
      "d": "Keeps the last metres of all sensors in memory, with knots/m and CV. Nothing saved yet; at most 20, gone at the next start."
     },
     "len": {
      "n": "2 · Length",
      "d": "How many metres are kept (5 to 300, default 100)."
     },
     "list": {
      "n": "3 · Bookmark rows",
      "d": "«Create trial…» or «As file…» (to _manual, no trial). Flags 📌 in the chart."
     },
     "newtrial": {
      "n": "4 · Create trials…",
      "d": "Copies a template trial of the series like «Copy trials» – with your changes."
     }
    }
   },
   {
    "k": "Change log",
    "title": "Change log and loading (practice)",
    "text": "What you change on the machine during the measurement you enter with «Change…» – at the current metre. That turns the measurement into a small documentation.",
    "steps": [
     "Choose the machine before the start.",
     "«Change…»: field, new value, optional note. The measurement goes on.",
     "Later «Load a measurement…» – everything comes back exactly as it was."
    ],
    "tip": "Below you can jump straight to YarnScope Live.",
    "spots": {
     "machine": {
      "n": "1 · Machine",
      "d": "Decides which machine fields the log offers."
     },
     "change": {
      "n": "2 · Change…",
      "d": "Machine fields (jet, pressure, OF …), free fields and a note – with old and new value."
     },
     "log": {
      "n": "3 · Change log",
      "d": "Every change as a row and as a blue ▼ in the charts. It can be deleted."
     },
     "load": {
      "n": "4 · Load a measurement…",
      "d": "Shows a saved run with curves, bookmarks and log as it was."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Where must the TrippleT server run for measuring to work?",
    "a": [
     "On the laptop with the NI box",
     "Anywhere in the network",
     "On the phone",
     "Does not matter"
    ],
    "c": 0,
    "e": "Measuring happens where the server runs.",
    "sc": 0
   },
   {
    "q": "What is «Check empty value» for?",
    "a": [
     "Shows what the sensor sees without yarn",
     "Deletes the old file",
     "Saves the analysis",
     "Starts Live"
    ],
    "c": 0,
    "e": "It is remembered until you check again or the box is disconnected.",
    "sc": 1
   },
   {
    "q": "A trial already has a measurement file. What happens on measuring again?",
    "a": [
     "The old file is moved, not deleted",
     "It is overwritten",
     "Not possible",
     "Both are deleted"
    ],
    "c": 0,
    "e": "It goes to the sub-folder _replaced.",
    "sc": 1
   },
   {
    "q": "What does «Measure speed» in Live need?",
    "a": [
     "Two sensors and their distance",
     "Only one sensor",
     "A scale",
     "The report"
    ],
    "c": 0,
    "e": "Distance and delay give the speed.",
    "sc": 3
   },
   {
    "q": "What does «Bookmark» do?",
    "a": [
     "Keeps the last metres in memory – nothing saved yet",
     "Saves a trial right away",
     "Stops the measurement",
     "Deletes the log"
    ],
    "c": 0,
    "e": "Later you turn a bookmark into a trial or a file.",
    "sc": 4
   },
   {
    "q": "Does «Change…» stop the measurement?",
    "a": [
     "No, it goes on",
     "Yes, always",
     "Only for ATY",
     "Only without empty value"
    ],
    "c": 0,
    "e": "The change is logged at the current metre.",
    "sc": 5
   }
  ],
  "app": {
   "ms.auto": "Measure automatically when the jet tension of a trial is saved (trials with DTYoMat)",
   "ms.box": "Box",
   "ms.btn": "📏 Measure",
   "ms.cancel": "Cancel measurement",
   "ms.distance": "Distance",
   "ms.measure": "2. Measure {trial}",
   "ms.pairTitle": "Both sensors",
   "ms.rescan": "Look for boxes again",
   "ms.second": "2nd sensor at once",
   "ms.sensor": "Sensor",
   "ms.speed": "Speed",
   "ms.title": "Measure (YarnScope)",
   "ms.trial": "Trial",
   "ms.zero": "1. Check empty value (no yarn)",
   "ms.zeroBusy": "Measuring…",
   "nav./tools/yarnscope-live": "YarnScope Live",
   "yl.auto": "Measure speed",
   "yl.bmFile": "As file…",
   "yl.bmTrial": "Create trial…",
   "yl.bulk": "Bulk",
   "yl.change": "Change…",
   "yl.changeField": "Field",
   "yl.changeNote": "Note",
   "yl.changeSave": "Enter",
   "yl.changeTitle": "Enter a change",
   "yl.changeValue": "New value",
   "yl.cv": "CV knot spacing (%)",
   "yl.enlarge": "Full size",
   "yl.fpm": "Knots/m",
   "yl.knot": "Knots",
   "yl.loadBtn": "Load a measurement…",
   "yl.log": "Change log",
   "yl.machine": "Machine",
   "yl.mark": "Bookmark",
   "yl.match": "Match",
   "yl.newTrial": "Create trials…",
   "yl.pause": "Pause",
   "yl.resume": "Go on",
   "yl.save": "Save",
   "yl.span": "Charts show",
   "yl.spanAll": "all",
   "yl.spanLast": "last",
   "yl.speed": "Speed",
   "yl.start": "Start",
   "yl.stop": "Stop",
   "yl.thick": "Thickness",
   "yl.window": "Value every"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Medir y YarnScope en vivo",
   "lead": "TrippleT lee el sensor YarnScope directamente con la caja NI – sin Sensoft. «📏 Medir» en Show Experiment mide ensayo por ensayo. «YarnScope en vivo» mide continuamente mientras ajustas una boquilla y convierte un buen ajuste directamente en un ensayo. Seis escenas con práctica.",
   "note": "Pantalla redibujada con caja, sensores y valores inventados – aquí no se mide ni se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "wayMeasure": "En Show Experiment: medir un ensayo tras otro. El archivo pasa a ser el archivo de medición del ensayo y se analiza automáticamente.",
   "wayLive": "Herramienta propia: medir sin parar, ver nudos/m, CV, grosor y velocidad cada pocos metros – ideal al ajustar una boquilla.",
   "boxNote": "Se mide donde corre TrippleT: el servidor debe correr en el portátil con la caja NI conectada.",
   "validNote": "La medición se comprobó frente a Sensoft. Los valores de grosor en Live aún no están validados frente a un diámetro conocido – léelos como tendencia.",
   "zeroDone": "comprobado a las 09:12 – se guarda hasta que vuelvas a comprobar",
   "nowZero": "Valor en vacío comprobado (sin hilo en el sensor). Se recuerda.",
   "nowNoZero": "Sin valor en vacío comprobado, TrippleT pregunta antes.",
   "measured": "{t} medido – archivo guardado, el análisis sigue automáticamente.",
   "nowNext": "Listo – el siguiente ensayo ya está elegido.",
   "exists": "{t} ya tiene archivo de medición. ¿Medir de nuevo? El archivo antiguo se mueve, no se borra.",
   "again": "Medir de nuevo",
   "nowMeasureStart": "Comprueba primero el valor en vacío y luego haz clic en «2. Medir …».",
   "pairOff": "Solo un sensor.",
   "pairDelay": "Retardo entre los sensores: {ms} ms",
   "pairSpeed": "Velocidad medida: {v} m/min",
   "pairKnots": "Mismos nudos: 96 % (demo)",
   "nowPair": "Con dos sensores TrippleT mide la velocidad por sí mismo.",
   "nowAutoOn": "Automático: al guardar la tensión de un ensayo, se mide enseguida.",
   "nowAutoOff": "Automático desactivado.",
   "stIdle": "Sin medición en vivo",
   "stPause": "En pausa",
   "stRun": "midiendo · {m} m",
   "nowLiveStart": "Haz clic en «Iniciar» y mira los mosaicos y el gráfico.",
   "nowRun": "Cada 30 m llega un valor nuevo.",
   "nowPaused": "Pausa: sin metros, nada al archivo.",
   "nowGoOn": "Seguir – misma medición, mismo archivo.",
   "nowStopSaved": "Detenido – la medición está como archivo en la carpeta _manual.",
   "nowStop": "Detenido (sin guardar).",
   "nowSpan": "El gráfico avanza y muestra solo los últimos metros.",
   "nowBig": "⤢ muestra el gráfico a tamaño completo.",
   "nowMarkStart": "Inicia, espera y luego «Marcar». En una fila marcada «Crear ensayo…».",
   "nowStartFirst": "Inicia primero.",
   "nowMarked": "Marcado: los últimos {n} m – aún no se ha guardado nada.",
   "nowFile": "«Como archivo…» guarda el tramo en _manual.",
   "template": "Plantilla: el ensayo más alto de la serie DEMO-0110 – introduce solo valores cambiados.",
   "nowTrialTdms": "Ahora se crearía un ensayo – con los metros marcados como su archivo de medición.",
   "nowTrialNoTdms": "Ahora se crearía un ensayo sin archivo de medición.",
   "nowLogStart": "Inicia y luego «Cambio…»: lo que cambias en la máquina queda en el metro actual.",
   "nowChanged": "Registrado – ▼ azul en el gráfico, una fila en el registro. La medición siguió.",
   "nowLoad": "«Cargar una medición…» muestra una medición guardada tal como fue."
  },
  "scenes": [
   {
    "k": "Dos caminos",
    "title": "¿Medir o Live?",
    "text": "Ambos leen el sensor con la caja NI. «Medir» es para los ensayos de una serie, «Live» para ajustar en la máquina. Haz clic en los números.",
    "steps": [
     "Conecta la caja al portátil, TrippleT en ese portátil.",
     "Ensayo por ensayo: Show Experiment → «📏 Medir».",
     "Sin parar: barra lateral → Herramientas → «YarnScope en vivo»."
    ],
    "tip": "Medir y escribir requieren nivel de acceso 2 o superior.",
    "spots": {
     "measure": {
      "n": "1 · Medir",
      "d": "Botón en Show Experiment. El archivo se llama como con Sensoft (serie_ensayo_fecha) y se analiza automáticamente."
     },
     "live": {
      "n": "2 · YarnScope en vivo",
      "d": "Un pequeño dashboard para la máquina en marcha, con marcas, creación de ensayos y registro de cambios."
     },
     "box": {
      "n": "3 · Caja y servidor",
      "d": "Una caja NI por portátil. Se mide en el equipo donde corre el servidor de TrippleT."
     },
     "valid": {
      "n": "4 · Estado",
      "d": "Comprobado frente a Sensoft. El grosor en Live aún no está validado."
     }
    }
   },
   {
    "k": "Ventana de medición",
    "title": "Un ensayo tras otro (práctica)",
    "text": "La ventana de medición queda abierta junto a la tabla – puedes seguir escribiendo valores entre mediciones. Pruébalo: comprueba el valor en vacío y luego mide.",
    "steps": [
     "Elige caja y sensor (de tus configuraciones de Sensoft).",
     "«1. Comprobar valor en vacío» – sin hilo en el sensor.",
     "«2. Medir V…». Después queda elegido el siguiente ensayo."
    ],
    "tip": "El valor en vacío se recuerda – incluso tras reiniciar – hasta que vuelvas a comprobar o se desconecte la caja.",
    "spots": {
     "sensor": {
      "n": "1 · Sensor",
      "d": "Los cabezales de tus configuraciones de Sensoft, los últimos usados primero."
     },
     "speed": {
      "n": "2 · Velocidad",
      "d": "Propuesta = velocidad del bobinador del ensayo. Fija la frecuencia de muestreo (un punto cada 0.25 mm)."
     },
     "zero": {
      "n": "3 · Valor en vacío",
      "d": "Muestra lo que ve el sensor vacío. No se guarda, pero se recuerda."
     },
     "go": {
      "n": "4 · Medir",
      "d": "Mide el ensayo. Si ya hay archivo, TrippleT pregunta – el antiguo va a _replaced, nunca se borra."
     }
    }
   },
   {
    "k": "Dos sensores y auto",
    "title": "Segundo sensor y medir automáticamente (práctica)",
    "text": "Un segundo sensor en el otro conector de la misma caja mide al mismo tiempo. Distancia y retardo dan la velocidad real. Y si quieres, TrippleT mide automáticamente en cuanto guardas la tensión.",
    "steps": [
     "Marca «2.º sensor a la vez» e introduce la distancia (por defecto 160 mm).",
     "Medir – el resultado muestra retardo, velocidad y nudos iguales.",
     "Marca «Medir automáticamente …» para ensayos con DTYoMat."
    ],
    "tip": "Automático: si guardas la tensión antes o después de la boquilla de exactamente un ensayo, se mide, se analiza y se guarda. Si ya tiene archivo, TrippleT pregunta antes.",
    "spots": {
     "second": {
      "n": "1 · 2.º sensor",
      "d": "Solo cabezales en el otro conector de la misma caja. Ambos con el mismo reloj."
     },
     "distance": {
      "n": "2 · Distancia",
      "d": "Distancia entre los dos sensores en mm. Vacío = solo retardo."
     },
     "result": {
      "n": "3 · Resultado",
      "d": "Retardo, velocidad medida y cuántos nudos ven igual ambos sensores."
     },
     "auto": {
      "n": "4 · Automático",
      "d": "Mide al guardar la tensión – el guardado nunca se bloquea."
     }
    }
   },
   {
    "k": "Live",
    "title": "YarnScope en vivo: medir sin parar (práctica)",
    "text": "Inicio y parada a mano. Cada 30 m una fila nueva por sensor: nudos/m, CV, grosor – con dos sensores también la velocidad. Prueba Iniciar, Pausa y «últimos … m».",
    "steps": [
     "Elige caja, sensor(es) y máquina, comprueba el valor en vacío.",
     "«Iniciar». Mosaicos y gráficos avanzan.",
     "«Pausa» / «Seguir» en el mismo archivo, «Parar» al final."
    ],
    "tip": "Con dos sensores y la distancia, Live mide la velocidad por sí mismo – aunque la máquina varíe.",
    "spots": {
     "start": {
      "n": "1 · Iniciar",
      "d": "Empieza la medición continua."
     },
     "pause": {
      "n": "2 · Pausa / Seguir",
      "d": "Pausa: sin metros, nada al archivo. Seguir: misma medición."
     },
     "tiles": {
      "n": "3 · Mosaicos",
      "d": "Nudos/m, CV, grosor (con valor en vacío) y velocidad – el último tramo."
     },
     "save": {
      "n": "4 · Guardar",
      "d": "Por partes como archivo en la carpeta _manual, como máximo 5000 m. El análisis automático ignora esta carpeta."
     },
     "auto": {
      "n": "5 · Medir velocidad",
      "d": "Necesita dos sensores y la distancia – entonces no hay que escribir la velocidad."
     },
     "span": {
      "n": "6 · Los gráficos muestran",
      "d": "Todo o solo los últimos N m (en movimiento). ⤢ = tamaño completo."
     }
    }
   },
   {
    "k": "Marcar y ensayo",
    "title": "Marcar y convertirlo en un ensayo (práctica)",
    "text": "Cuando un ajuste está bien, haz clic en «Marcar» – sin escribir nada. Después conviertes la marca en un ensayo, si quieres con los metros marcados como archivo de medición.",
    "steps": [
     "Inicia la medición, «Marcar» en un buen ajuste.",
     "En la fila marcada «Crear ensayo…».",
     "Introduce solo valores cambiados (boquilla, presión, OF …) y crea."
    ],
    "tip": "«Crear ensayos…» crea varios a la vez (p. ej. placa 1 y 2) – incluso sin marca y sin medición en marcha.",
    "spots": {
     "mark": {
      "n": "1 · Marcar",
      "d": "Guarda en memoria los últimos metros de todos los sensores, con nudos/m y CV. Aún nada guardado; como máximo 20, se borran al siguiente inicio."
     },
     "len": {
      "n": "2 · Longitud",
      "d": "Cuántos metros se guardan (5 a 300, por defecto 100)."
     },
     "list": {
      "n": "3 · Filas marcadas",
      "d": "«Crear ensayo…» o «Como archivo…» (a _manual, sin ensayo). Banderas 📌 en el gráfico."
     },
     "newtrial": {
      "n": "4 · Crear ensayos…",
      "d": "Copia un ensayo plantilla de la serie como «Copiar ensayos» – con tus cambios."
     }
    }
   },
   {
    "k": "Registro",
    "title": "Registro de cambios y cargar (práctica)",
    "text": "Lo que cambias en la máquina durante la medición lo introduces con «Cambio…» – en el metro actual. Así la medición se convierte en una pequeña documentación.",
    "steps": [
     "Elige la máquina antes de iniciar.",
     "«Cambio…»: campo, valor nuevo, nota opcional. La medición sigue.",
     "Después «Cargar una medición…» – todo vuelve tal cual."
    ],
    "tip": "Abajo puedes ir directamente a YarnScope en vivo.",
    "spots": {
     "machine": {
      "n": "1 · Máquina",
      "d": "Decide qué campos de máquina ofrece el registro."
     },
     "change": {
      "n": "2 · Cambio…",
      "d": "Campos de máquina (boquilla, presión, OF …), campos libres y nota – con valor antiguo y nuevo."
     },
     "log": {
      "n": "3 · Registro",
      "d": "Cada cambio como fila y como ▼ azul en los gráficos. Se puede borrar."
     },
     "load": {
      "n": "4 · Cargar una medición…",
      "d": "Muestra una medición guardada con curvas, marcas y registro tal como fue."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Dónde debe correr el servidor de TrippleT para poder medir?",
    "a": [
     "En el portátil con la caja NI",
     "En cualquier lugar de la red",
     "En el móvil",
     "Da igual"
    ],
    "c": 0,
    "e": "Se mide donde corre el servidor.",
    "sc": 0
   },
   {
    "q": "¿Para qué sirve «Comprobar valor en vacío»?",
    "a": [
     "Muestra lo que ve el sensor sin hilo",
     "Borra el archivo antiguo",
     "Guarda el análisis",
     "Inicia Live"
    ],
    "c": 0,
    "e": "Se recuerda hasta que vuelvas a comprobar o se desconecte la caja.",
    "sc": 1
   },
   {
    "q": "Un ensayo ya tiene archivo. ¿Qué pasa al medir de nuevo?",
    "a": [
     "El archivo antiguo se mueve, no se borra",
     "Se sobrescribe",
     "No es posible",
     "Se borran ambos"
    ],
    "c": 0,
    "e": "Va a la subcarpeta _replaced.",
    "sc": 1
   },
   {
    "q": "¿Qué necesita «Medir velocidad» en Live?",
    "a": [
     "Dos sensores y su distancia",
     "Solo un sensor",
     "Una balanza",
     "El informe"
    ],
    "c": 0,
    "e": "Distancia y retardo dan la velocidad.",
    "sc": 3
   },
   {
    "q": "¿Qué hace «Marcar»?",
    "a": [
     "Guarda en memoria los últimos metros – aún sin guardar",
     "Guarda un ensayo al instante",
     "Detiene la medición",
     "Borra el registro"
    ],
    "c": 0,
    "e": "Después conviertes la marca en un ensayo o un archivo.",
    "sc": 4
   },
   {
    "q": "¿«Cambio…» detiene la medición?",
    "a": [
     "No, sigue",
     "Sí, siempre",
     "Solo en ATY",
     "Solo sin valor en vacío"
    ],
    "c": 0,
    "e": "El cambio queda registrado en el metro actual.",
    "sc": 5
   }
  ],
  "app": {
   "ms.auto": "Medir automáticamente al guardar la tensión en la boquilla de un ensayo (ensayos con DTYoMat)",
   "ms.box": "Caja",
   "ms.btn": "📏 Medir",
   "ms.cancel": "Cancelar medición",
   "ms.distance": "Distancia",
   "ms.measure": "2. Medir {trial}",
   "ms.pairTitle": "Ambos sensores",
   "ms.rescan": "Buscar cajas de nuevo",
   "ms.second": "2.º sensor a la vez",
   "ms.sensor": "Sensor",
   "ms.speed": "Velocidad",
   "ms.title": "Medir (YarnScope)",
   "ms.trial": "Ensayo",
   "ms.zero": "1. Comprobar valor en vacío (sin hilo)",
   "ms.zeroBusy": "Midiendo…",
   "nav./tools/yarnscope-live": "YarnScope en vivo",
   "yl.auto": "Medir velocidad",
   "yl.bmFile": "Como archivo…",
   "yl.bmTrial": "Crear ensayo…",
   "yl.bulk": "Volumen",
   "yl.change": "Cambio…",
   "yl.changeField": "Campo",
   "yl.changeNote": "Nota",
   "yl.changeSave": "Introducir",
   "yl.changeTitle": "Introducir un cambio",
   "yl.changeValue": "Nuevo valor",
   "yl.cv": "CV distancia entre nudos (%)",
   "yl.enlarge": "Tamaño completo",
   "yl.fpm": "Nudos/m",
   "yl.knot": "Nudos",
   "yl.loadBtn": "Cargar una medición…",
   "yl.log": "Protocolo",
   "yl.machine": "Máquina",
   "yl.mark": "Marcar",
   "yl.match": "Coinc.",
   "yl.newTrial": "Crear ensayos…",
   "yl.pause": "Pausa",
   "yl.resume": "Seguir",
   "yl.save": "Guardar",
   "yl.span": "Los gráficos muestran",
   "yl.spanAll": "todo",
   "yl.spanLast": "últimos",
   "yl.speed": "Velocidad",
   "yl.start": "Iniciar",
   "yl.stop": "Parar",
   "yl.thick": "Grosor",
   "yl.window": "Valor cada"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "测量和 YarnScope 实时",
   "lead": "TrippleT 通过 NI 采集盒直接读取 YarnScope 传感器——不需要 Sensoft。Show Experiment 中的「📏 测量」逐个测量试验。「YarnScope 实时」在你调整喷嘴时持续测量，并能把合适的设置直接变成试验。六个场景，含练习。",
   "note": "按界面重绘，采集盒、传感器和数值均为虚构——这里不会测量或保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "wayMeasure": "在 Show Experiment 中：逐个测量试验。文件成为该试验的测量文件，并自动分析。",
   "wayLive": "独立工具：持续测量，每隔几米查看每米网络结数、CV、粗细和速度——调整喷嘴时的理想帮手。",
   "boxNote": "测量发生在 TrippleT 运行的地方：服务器必须运行在连接了 NI 采集盒的笔记本上。",
   "validNote": "测量已与 Sensoft 核对。Live 中的粗细值尚未用已知直径验证——请当作趋势看待。",
   "zeroDone": "09:12 已检查——在你重新检查前一直保留",
   "nowZero": "已检查空值（传感器中无纱线）。会被记住。",
   "nowNoZero": "没有检查空值时，TrippleT 会先询问。",
   "measured": "{t} 已测量——文件已保存，随后自动分析。",
   "nowNext": "完成——已自动选中下一个试验。",
   "exists": "{t} 已有测量文件。重新测量？旧文件会被移走，不会删除。",
   "again": "重新测量",
   "nowMeasureStart": "先检查空值，然后点击「2. 测量 …」。",
   "pairOff": "只有一个传感器。",
   "pairDelay": "两个传感器之间的延迟：{ms} ms",
   "pairSpeed": "测得速度：{v} m/min",
   "pairKnots": "相同网络结：96 %（演示）",
   "nowPair": "有两个传感器时，TrippleT 会自行测量速度。",
   "nowAutoOn": "自动：保存某个试验的张力时，会立即测量。",
   "nowAutoOff": "已关闭自动。",
   "stIdle": "无实时测量",
   "stPause": "已暂停",
   "stRun": "运行中 · {m} m",
   "nowLiveStart": "点击「开始」，观察磁贴和图表。",
   "nowRun": "每 30 m 增加一个新值。",
   "nowPaused": "暂停：不计米数，不写入文件。",
   "nowGoOn": "继续——同一次测量，同一个文件。",
   "nowStopSaved": "已停止——测量已作为文件保存在 _manual 文件夹中。",
   "nowStop": "已停止（未保存）。",
   "nowSpan": "图表随测量滚动，只显示最后几米。",
   "nowBig": "⤢ 全尺寸显示图表。",
   "nowMarkStart": "开始，等一会儿，然后点「标记」。在标记行上点「创建试验…」。",
   "nowStartFirst": "请先开始。",
   "nowMarked": "已标记：最后 {n} m——尚未保存任何内容。",
   "nowFile": "「保存为文件…」把这一段保存到 _manual。",
   "template": "模板：系列 DEMO-0110 中编号最高的试验——只填写修改的值。",
   "nowTrialTdms": "此时会创建一个试验——以标记的米数作为其测量文件。",
   "nowTrialNoTdms": "此时会创建一个没有测量文件的试验。",
   "nowLogStart": "开始，然后点「变更…」：你在机器上的改动会记录在当前米数处。",
   "nowChanged": "已记录——图表中出现蓝色 ▼，日志中增加一行。测量没有中断。",
   "nowLoad": "「加载测量…」会原样显示已保存的测量。"
  },
  "scenes": [
   {
    "k": "两种方式",
    "title": "测量还是 Live？",
    "text": "两者都通过 NI 采集盒读取传感器。「测量」用于系列中的试验，「Live」用于在机器上调整。点击数字。",
    "steps": [
     "把采集盒接到笔记本上，并在该笔记本上运行 TrippleT。",
     "逐个试验：Show Experiment → 「📏 测量」。",
     "持续测量：侧边栏 → 工具 → 「YarnScope 实时」。"
    ],
    "tip": "测量和写入需要访问级别 2 及以上。",
    "spots": {
     "measure": {
      "n": "1 · 测量",
      "d": "Show Experiment 中的按钮。文件命名方式与 Sensoft 相同（系列_试验_日期），并自动分析。"
     },
     "live": {
      "n": "2 · YarnScope 实时",
      "d": "面向运行中机器的小型仪表板，带标记、创建试验和更改日志。"
     },
     "box": {
      "n": "3 · 采集盒和服务器",
      "d": "每台笔记本一个 NI 采集盒。测量在运行 TrippleT 服务器的电脑上进行。"
     },
     "valid": {
      "n": "4 · 现状",
      "d": "已与 Sensoft 核对。Live 中的粗细尚未验证。"
     }
    }
   },
   {
    "k": "测量窗口",
    "title": "逐个试验测量（练习）",
    "text": "测量窗口会一直开在表格旁边——测量之间可以继续输入数值。试试看：先检查空值，再测量。",
    "steps": [
     "选择采集盒和传感器（来自你的 Sensoft 配置）。",
     "「1. 检查空值」——传感器中无纱线。",
     "「2. 测量 V…」。之后会自动选中下一个试验。"
    ],
    "tip": "空值会被记住——重启后也是——直到你重新检查或采集盒断开。",
    "spots": {
     "sensor": {
      "n": "1 · 传感器",
      "d": "来自你的 Sensoft 配置的测量头，最近使用的排在前面。"
     },
     "speed": {
      "n": "2 · 速度",
      "d": "建议值 = 该试验的卷绕速度。它决定采样频率（每 0.25 mm 一个点）。"
     },
     "zero": {
      "n": "3 · 空值",
      "d": "显示传感器空载时看到的值。不保存，但会记住。"
     },
     "go": {
      "n": "4 · 测量",
      "d": "测量该试验。若已有文件，TrippleT 会询问——旧文件移到 _replaced，绝不删除。"
     }
    }
   },
   {
    "k": "双传感器和自动",
    "title": "第二个传感器和自动测量（练习）",
    "text": "同一采集盒另一个接口上的第二个传感器会同时测量。由距离和延迟可得出真实速度。如有需要，保存张力后 TrippleT 会自动测量。",
    "steps": [
     "勾选「同时使用第 2 个传感器」，输入距离（默认 160 mm）。",
     "测量——结果显示延迟、速度和相同网络结。",
     "对有 DTYoMat 的试验勾选「自动测量 …」。"
    ],
    "tip": "自动：如果你只为一个试验保存了喷嘴前或后的张力，它会被测量、分析并保存。若已有文件，TrippleT 会先询问。",
    "spots": {
     "second": {
      "n": "1 · 第 2 个传感器",
      "d": "只能是同一采集盒另一个接口上的测量头。两者使用同一时钟。"
     },
     "distance": {
      "n": "2 · 距离",
      "d": "两个传感器之间的距离（mm）。空 = 只算延迟。"
     },
     "result": {
      "n": "3 · 结果",
      "d": "延迟、测得速度，以及两个传感器看到相同网络结的比例。"
     },
     "auto": {
      "n": "4 · 自动",
      "d": "保存张力时进行测量——保存本身永远不会被阻塞。"
     }
    }
   },
   {
    "k": "Live",
    "title": "YarnScope 实时：持续测量（练习）",
    "text": "手动开始和停止。每 30 m 每个传感器新增一行：每米网络结数、CV、粗细——两个传感器时还有速度。试试开始、暂停和「最后 … m」。",
    "steps": [
     "选择采集盒、传感器和机器，检查空值。",
     "「开始」。磁贴和图表随之更新。",
     "「暂停」/「继续」写入同一文件，最后「停止」。"
    ],
    "tip": "有两个传感器和距离时，Live 会自行测量速度——即使机器速度有波动。",
    "spots": {
     "start": {
      "n": "1 · 开始",
      "d": "开始持续测量。"
     },
     "pause": {
      "n": "2 · 暂停 / 继续",
      "d": "暂停：不计米数，不写入文件。继续：同一次测量。"
     },
     "tiles": {
      "n": "3 · 磁贴",
      "d": "每米网络结数、CV、粗细（需空值）和速度——最新一段。"
     },
     "save": {
      "n": "4 · 保存",
      "d": "分段保存为 _manual 文件夹中的文件，最多 5000 m。自动分析会忽略此文件夹。"
     },
     "auto": {
      "n": "5 · 自动测速",
      "d": "需要两个传感器和距离——这样就不用输入速度。"
     },
     "span": {
      "n": "6 · 图表显示",
      "d": "全部或只显示最后 N m（滚动）。⤢ = 全尺寸。"
     }
    }
   },
   {
    "k": "标记和试验",
    "title": "标记并转为试验（练习）",
    "text": "设置合适时点击「标记」——无需输入。之后可以把标记变成试验，并可选择把标记的米数作为测量文件。",
    "steps": [
     "开始测量，设置合适时点「标记」。",
     "在标记行上点「创建试验…」。",
     "只填写修改的值（喷嘴、气压、OF…）并创建。"
    ],
    "tip": "「创建试验…」可一次创建多个试验（例如板 1 和板 2）——没有标记、没有测量时也可以。",
    "spots": {
     "mark": {
      "n": "1 · 标记",
      "d": "把所有传感器最后几米的数据及每米网络结数和 CV 保存在内存中。尚未保存；最多 20 个，下次开始时清空。"
     },
     "len": {
      "n": "2 · 长度",
      "d": "保留多少米（5 至 300，默认 100）。"
     },
     "list": {
      "n": "3 · 标记行",
      "d": "「创建试验…」或「保存为文件…」（保存到 _manual，不建试验）。图表中有 📌 标志。"
     },
     "newtrial": {
      "n": "4 · 创建试验…",
      "d": "像「复制试验」一样复制系列中的模板试验——带上你的修改。"
     }
    }
   },
   {
    "k": "日志",
    "title": "更改日志和加载（练习）",
    "text": "测量过程中你在机器上做的改动，用「变更…」录入——记录在当前米数处。这样测量就成了一份小文档。",
    "steps": [
     "开始前选择机器。",
     "「变更…」：字段、新值、可选备注。测量继续进行。",
     "之后「加载测量…」——一切原样再现。"
    ],
    "tip": "下方可以直接跳转到 YarnScope 实时。",
    "spots": {
     "machine": {
      "n": "1 · 机器",
      "d": "决定日志中提供哪些机器字段。"
     },
     "change": {
      "n": "2 · 变更…",
      "d": "机器字段（喷嘴、气压、OF…）、自由字段和备注——含旧值和新值。"
     },
     "log": {
      "n": "3 · 更改日志",
      "d": "每次更改是一行，并在图表中显示为蓝色 ▼。可以删除。"
     },
     "load": {
      "n": "4 · 加载测量…",
      "d": "原样显示已保存的测量，含曲线、标记和日志。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "TrippleT 服务器必须在哪里运行才能测量？",
    "a": [
     "在连接 NI 采集盒的笔记本上",
     "网络中任意位置",
     "手机上",
     "无所谓"
    ],
    "c": 0,
    "e": "测量发生在服务器运行的地方。",
    "sc": 0
   },
   {
    "q": "「检查空值」有什么用？",
    "a": [
     "显示传感器无纱线时看到的值",
     "删除旧文件",
     "保存分析",
     "启动 Live"
    ],
    "c": 0,
    "e": "它会被记住，直到你重新检查或采集盒断开。",
    "sc": 1
   },
   {
    "q": "试验已有测量文件。重新测量时会怎样？",
    "a": [
     "旧文件被移走，不会删除",
     "被覆盖",
     "无法测量",
     "两个都删除"
    ],
    "c": 0,
    "e": "它会进入 _replaced 子文件夹。",
    "sc": 1
   },
   {
    "q": "Live 中的「自动测速」需要什么？",
    "a": [
     "两个传感器及其距离",
     "只要一个传感器",
     "一台秤",
     "报告"
    ],
    "c": 0,
    "e": "由距离和延迟得出速度。",
    "sc": 3
   },
   {
    "q": "「标记」做什么？",
    "a": [
     "把最后几米保存在内存中——尚未保存",
     "立即保存一个试验",
     "停止测量",
     "删除日志"
    ],
    "c": 0,
    "e": "之后可以把标记变成试验或文件。",
    "sc": 4
   },
   {
    "q": "「变更…」会停止测量吗？",
    "a": [
     "不会，测量继续",
     "会，总是",
     "仅 ATY",
     "仅在没有空值时"
    ],
    "c": 0,
    "e": "更改会记录在当前米数处。",
    "sc": 5
   }
  ],
  "app": {
   "ms.auto": "保存试验喷嘴张力时自动测量（带 DTYoMat 的试验）",
   "ms.box": "盒",
   "ms.btn": "📏 测量",
   "ms.cancel": "取消测量",
   "ms.distance": "距离",
   "ms.measure": "2. 测量 {trial}",
   "ms.pairTitle": "两个传感器",
   "ms.rescan": "重新查找盒",
   "ms.second": "同时使用第 2 个传感器",
   "ms.sensor": "传感器",
   "ms.speed": "速度",
   "ms.title": "测量 (YarnScope)",
   "ms.trial": "试验",
   "ms.zero": "1. 检查空值（无纱线）",
   "ms.zeroBusy": "测量中…",
   "nav./tools/yarnscope-live": "YarnScope 实时",
   "yl.auto": "自动测速",
   "yl.bmFile": "保存为文件…",
   "yl.bmTrial": "创建试验…",
   "yl.bulk": "蓬松段",
   "yl.change": "变更…",
   "yl.changeField": "字段",
   "yl.changeNote": "备注",
   "yl.changeSave": "记录",
   "yl.changeTitle": "记录变更",
   "yl.changeValue": "新值",
   "yl.cv": "节点间距 CV (%)",
   "yl.enlarge": "全尺寸",
   "yl.fpm": "节点/m",
   "yl.knot": "节点",
   "yl.loadBtn": "加载测量…",
   "yl.log": "记录",
   "yl.machine": "设备",
   "yl.mark": "标记",
   "yl.match": "匹配度",
   "yl.newTrial": "创建试验…",
   "yl.pause": "暂停",
   "yl.resume": "继续",
   "yl.save": "保存",
   "yl.span": "图表显示",
   "yl.spanAll": "全部",
   "yl.spanLast": "最近",
   "yl.speed": "速度",
   "yl.start": "开始",
   "yl.stop": "停止",
   "yl.thick": "粗细",
   "yl.window": "每隔"
  }
 }
};
