window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Jet Advisor und Prozess-Spielwiese",
   "lead": "Zwei Werkzeuge für DTY, beide aus unseren eigenen Versuchen: Der Jet Advisor schlägt Düse und Einstellung für deine Ziele vor. Die Prozess-Spielwiese zeigt, was passiert, wenn du Druck, Overfeed oder Geschwindigkeit änderst. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundenen Düsen und Zahlen; die Rechnung ist ein stark vereinfachtes Spielzeug-Modell. Die Aussagen der Spielwiese sind in TrippleT englisch – so auch hier.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "qAdvisor": "Welche Düse, mit welcher Einstellung, erreicht meine Ziele für dieses Garn?",
   "qPlayground": "Was passiert mit den Laborwerten, wenn ich Luftdruck, Overfeed oder Geschwindigkeit ändere?",
   "dtyOnly": "Nur DTY. Beide rechnen nur mit unseren Versuchen und nie über das Gemessene hinaus. Eine Empfehlung ist keine Garantie – immer mit einem Versuch bestätigen.",
   "noneTicked": "Nichts angehakt = alle Düsen.",
   "nowAdvisorStart": "Ziele stehen schon drin. Klicke «Düsen suchen». Probier dann einen Druck von bis 4.5, «Nur Standard» oder «Wenig Luft».",
   "nowNeedTarget": "Gib mindestens ein Ziel ein.",
   "noneFound": "Keine Düse in diesen Grenzen – der Jet Advisor rät nie über das Gemessene hinaus.",
   "nowNone": "Nichts gefunden: Grenzen lockern oder ähnliche Garne weiter fassen.",
   "basis": "{t} Versuche · {s} Serien",
   "nowFound": "Sortiert nach der Chance, alle Ziele zu erreichen. ✗ = dieses Ziel wird verfehlt.",
   "whyText": "Druck 4.5–5.0 bar so gemessen (9 Versuche); dazwischen schätzt das Modell. Gleich gut wie 4.75 bar, aber mehr Abstand zum Ziel bei der Stabilität.",
   "sourceText": "Grundlage: {t} Versuche in {s} Serien – Klick auf eine Serie öffnet sie.",
   "nowToPlayground": "Jetzt würde die Prozess-Spielwiese mit diesem Garn und dieser Düse öffnen.",
   "nowPlayStart": "Bewege den Regler Luftdruck und lies die Aussagen in «Was passiert».",
   "nowSlider": "Die Aussagen rechnen neu – gegenüber dem Start.",
   "nowChartStart": "Klicke in der Tabelle auf einen Laborwert: Darunter erscheint das Diagramm.",
   "chartHint": "Punkte = unsere Versuche (Farbe = Serie), Linie = die Aussage mit 95-%-Band, gestrichelt = Start, grün = dein neuer Wert.",
   "nowChart": "So siehst du, woher eine Aussage kommt.",
   "words": [
    [
     "clearly",
     "p < 0.01"
    ],
    [
     "probably",
     "p < 0.05"
    ],
    [
     "tendency",
     "p < 0.10"
    ],
    [
     "about the same",
     "≈ repeat scatter"
    ],
    [
     "no clear effect / unclear",
     "–"
    ]
   ],
   "nowFindStart": "Wähle das Hauptziel und klicke «Einstellungen finden».",
   "nowFoundSugg": "Vorschläge nahe an dem, was wir gefahren haben. Klicke einen an.",
   "suggHint": "Fett = geändert, in Klammern die Änderung gegenüber deinem Start.",
   "nowSugg": "Die Regler stehen jetzt beim Vorschlag."
  },
  "scenes": [
   {
    "k": "Zwei Werkzeuge",
    "title": "Zwei Fragen, zwei Werkzeuge",
    "text": "Der Jet Advisor sucht passende Düsen und Einstellungen. Die Prozess-Spielwiese zeigt, was eine Änderung bewirkt. Aus einer Empfehlung des Advisors springst du direkt in die Spielwiese.",
    "steps": [
     "Jet Advisor: Garn und Ziele eingeben, Düsen suchen.",
     "Eine Empfehlung anklicken, Grundlage prüfen.",
     "«In der Prozess-Spielwiese öffnen» und dort ausprobieren."
    ],
    "tip": "Die Spielwiese öffnest du auch aus Show Experiment: Rechtsklick auf eine Versuchsnummer → «V… in der Prozess-Spielwiese öffnen».",
    "spots": {
     "advisor": {
      "n": "1 · Jet Advisor",
      "d": "Rangliste der Düsen mit empfohlenem Druck, Overfeed und Speed, erwarteten Laborwerten und Chance."
     },
     "link": {
      "n": "2 · Verbindung",
      "d": "Jede Empfehlung hat «In der Prozess-Spielwiese öffnen»."
     },
     "playground": {
      "n": "3 · Prozess-Spielwiese",
      "d": "Sagt «mehr», «weniger» oder «etwa gleich» – und wie sicher das ist. Keine exakten Werte."
     },
     "limits": {
      "n": "4 · Grenzen",
      "d": "Nur DTY, nur unsere Versuche, nie hochgerechnet. Laborwerte: Punkte/m und CV (Itemat), Stabilität 0.3 bis 1.3."
     }
    }
   },
   {
    "k": "Jet Advisor",
    "title": "Düsen für meine Ziele finden (Übung)",
    "text": "Fülle die vier Teile aus und klicke «Düsen suchen». Probier aus, wie sich die Rangliste mit Zielen, Düsentyp und Druckgrenzen ändert.",
    "steps": [
     "1 Garn: vorhandenes Garn oder eigene Werte.",
     "2 Ziele: min und/oder max, leer = kein Ziel.",
     "3 Düsen und 4 Einstellungen eingrenzen, dann «Düsen suchen»."
    ],
    "tip": "Findet er nichts: ähnliche Garne weiter fassen (±50 %), «Nur gleiches Material» abhaken oder Grenzen lockern.",
    "spots": {
     "yarn": {
      "n": "1 · Garn",
      "d": "Ein Garn aus der Liste oder eigene Werte (Material, Endtiter, Filamente). «Ähnliche Garne» bestimmt, wie weit gesucht wird."
     },
     "targets": {
      "n": "2 · Ziele",
      "d": "Min und/oder max pro Laborwert. Leer = kein Ziel."
     },
     "jets": {
      "n": "3 · Düsen",
      "d": "Düsentyp, Hersteller, Gruppe, Titerbereich. Nichts angehakt = alle."
     },
     "settings": {
      "n": "4 · Maschineneinstellungen",
      "d": "Grenzen für Druck, Overfeed, Speed und was bei Gleichstand zählt: Sicherheitsabstand oder weniger Luft."
     },
     "find": {
      "n": "Düsen suchen",
      "d": "Rechnet die Rangliste."
     },
     "result": {
      "n": "Rangliste",
      "d": "Eine Zeile pro Düse: Chance, Einstellung, erwartete Werte ± Streuung, Luft (Nm³/h, wie im Jet ROI Calculator), Grundlage."
     }
    }
   },
   {
    "k": "Empfehlung prüfen",
    "title": "Woher kommt eine Empfehlung?",
    "text": "Ein Klick auf eine Düse zeigt, warum diese Einstellung gewählt wurde und wie viele Versuche dahinterstehen. Klicke auf die markierten Stellen.",
    "steps": [
     "Düse in der Rangliste anklicken.",
     "«Warum diese Einstellung» und die Grundlage lesen.",
     "Bei Bedarf in der Prozess-Spielwiese weiterschauen."
    ],
    "tip": "Die Chance ist eine Schätzung aus unseren Versuchen, keine Garantie. Auf die Zahl der Versuche und Serien achten.",
    "spots": {
     "window": {
      "n": "1 · Fenster",
      "d": "Der Bereich unter dem Wert ist fast so gut (mindestens 90 % der besten Chance)."
     },
     "why": {
      "n": "2 · Warum",
      "d": "Gemessen (so gefahren) oder Modell (zwischen gemessenen Einstellungen geschätzt)."
     },
     "source": {
      "n": "3 · Grundlage",
      "d": "Wie viele Versuche und Serien – je mehr, desto verlässlicher. Die Serien lassen sich öffnen."
     },
     "toplay": {
      "n": "4 · In der Prozess-Spielwiese öffnen",
      "d": "Öffnet Garn und Düse dort, um zu sehen, was rund um die Empfehlung passiert."
     }
    }
   },
   {
    "k": "Spielwiese",
    "title": "Die Prozess-Spielwiese (Übung)",
    "text": "Wähle links Garn und Düse, setze den Start und bewege einen Regler. Unten steht, was mit jedem Laborwert passiert.",
    "steps": [
     "1 Garn und Düse wählen – «Variiert» zeigt, was in unseren Versuchen geändert wurde (P, OF, S).",
     "2 Start eingeben oder «Aus einem Versuch übernehmen…».",
     "3 Regler bewegen, 4 Aussagen lesen. «Zurück zum Start» setzt alles zurück."
    ],
    "tip": "Ein grauer Regler heisst: Diese Einstellung wurde mit diesem Garn und dieser Düse nie verändert – darüber gibt es keine Aussage.",
    "spots": {
     "combo": {
      "n": "1 · Garn und Düse",
      "d": "Nur Kombinationen, die wir gefahren haben. P = Luftdruck, OF = Overfeed, S = Geschwindigkeit."
     },
     "take": {
      "n": "Aus einem Versuch übernehmen…",
      "d": "Setzt den Start auf die Einstellungen eines echten Versuchs."
     },
     "slider": {
      "n": "3 · Regler",
      "d": "Geht nur so weit, wie wir gemessen haben."
     },
     "locked": {
      "n": "Gesperrter Regler",
      "d": "Nie variiert – keine Aussage möglich."
     },
     "what": {
      "n": "4 · Was passiert",
      "d": "Pro Laborwert: Wert am Start, Änderung mit 95-%-Bereich, Aussage, wie viele Serien dasselbe zeigen."
     }
    }
   },
   {
    "k": "Aussagen",
    "title": "Aussagen verstehen und ihre Herkunft sehen (Übung)",
    "text": "Die Aussage sagt, wie sicher eine Änderung ist. Klicke in der Tabelle auf einen Laborwert: Das Diagramm zeigt die Versuche dahinter.",
    "steps": [
     "Aussage lesen: clearly, probably, tendency – oder about the same.",
     "Auf einen Laborwert klicken.",
     "Im Diagramm Punkte, Linie und Band vergleichen."
    ],
    "tip": "Mehr ist hier nicht besser oder schlechter – die Farben zeigen nur die Richtung zum Ziel. Ein gelber Hinweis heisst: Diese Kombination wurde nie zusammen gefahren.",
    "spots": {
     "words": {
      "n": "1 · Die Wörter",
      "d": "clearly = sehr sicher, probably = sicher, tendency = schwacher Hinweis, about the same = kleiner als die Streuung bei Wiederholung, no clear effect / unclear = zu wenig oder zu streuende Versuche."
     },
     "clickrow": {
      "n": "2 · Laborwert anklicken",
      "d": "Zeigt das Diagramm zu diesem Wert."
     },
     "chart": {
      "n": "3 · Diagramm",
      "d": "Unsere Versuche gegen die Einstellung, um Serienunterschiede und andere Einstellungen bereinigt."
     }
    }
   },
   {
    "k": "Einstellungen finden",
    "title": "Einstellungen für meine Ziele finden (Übung)",
    "text": "Wähle ein Hauptziel und klicke «Einstellungen finden». Die Vorschläge liegen nahe an dem, was wir gefahren haben. Ein Klick setzt die Regler dorthin.",
    "steps": [
     "Hauptziel wählen, z. B. Stabilität 1.0 höher.",
     "Weitere Ziele in der Spalte «Ziel»: höher, tiefer oder halten.",
     "«Einstellungen finden», dann einen Vorschlag anklicken."
    ],
    "tip": "Unten kannst du direkt zum Jet Advisor oder zur Prozess-Spielwiese springen.",
    "spots": {
     "main": {
      "n": "1 · Hauptziel",
      "d": "Was verbessert werden soll. Jeder Vorschlag verbessert es."
     },
     "find": {
      "n": "2 · Einstellungen finden",
      "d": "Sucht bis zu 5 Einstellungen nahe an gemessenen."
     },
     "sugg": {
      "n": "3 · Vorschläge",
      "d": "Fett = geändert, in Klammern die Änderung gegenüber dem Start. Klick = Regler dorthin."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Welches Werkzeug beantwortet «Welche Düse erreicht meine Ziele?»",
    "a": [
     "Jet Advisor",
     "Prozess-Spielwiese",
     "Report",
     "Smart Chart"
    ],
    "c": 0,
    "e": "Die Spielwiese sagt, was eine Änderung bewirkt.",
    "sc": 0
   },
   {
    "q": "Rechnen die Werkzeuge über das Gemessene hinaus?",
    "a": [
     "Nein, nie",
     "Ja, immer",
     "Nur bei Superusern",
     "Nur für ATY"
    ],
    "c": 0,
    "e": "Darum findet der Advisor manchmal nichts – dann Grenzen lockern.",
    "sc": 0
   },
   {
    "q": "Was bedeutet ✗ in der Rangliste?",
    "a": [
     "Dieses Ziel wird verfehlt",
     "Die Düse ist gesperrt",
     "Keine Versuche",
     "Zu viel Luft"
    ],
    "c": 0,
    "e": "Auch Düsen, die nicht alle Ziele erreichen, werden gezeigt – mit ✗.",
    "sc": 1
   },
   {
    "q": "Ein Regler der Spielwiese ist grau. Warum?",
    "a": [
     "Diese Einstellung wurde nie variiert",
     "Du hast keine Rechte",
     "Der Wert ist gespeichert",
     "Die Düse ist neu"
    ],
    "c": 0,
    "e": "Ohne Variation gibt es keine Aussage.",
    "sc": 3
   },
   {
    "q": "Was heisst «probably more»?",
    "a": [
     "Sicher mehr (p < 0.05)",
     "Genau +5 %",
     "Vielleicht weniger",
     "Nicht gemessen"
    ],
    "c": 0,
    "e": "clearly = sehr sicher, tendency = schwacher Hinweis.",
    "sc": 4
   },
   {
    "q": "Wie öffnest du die Spielwiese für einen bestimmten Versuch?",
    "a": [
     "Rechtsklick auf die Versuchsnummer in Show Experiment",
     "Über die Glocke",
     "Im Backlog ziehen",
     "Mit F5"
    ],
    "c": 0,
    "e": "Garn, Düse und Start werden aus dem Versuch übernommen.",
    "sc": 0
   }
  ],
  "app": {
   "ja.col.air": "Luft",
   "ja.col.basis": "Grundlage",
   "ja.col.hit": "Chance",
   "ja.col.jet": "Düse",
   "ja.detail.playground": "In der Prozess-Spielwiese öffnen",
   "ja.detail.why": "Warum diese Einstellung",
   "ja.endtiter": "Endtiter",
   "ja.filaments": "Filamente",
   "ja.from": "von",
   "ja.jetType": "Düsentyp",
   "ja.jets": "Düsen",
   "ja.material": "Material",
   "ja.max": "max",
   "ja.min": "min",
   "ja.prefer": "Bei Gleichstand bevorzugen",
   "ja.preferAir": "Wenig Luft",
   "ja.preferRobust": "Sicherheitsabstand",
   "ja.reach": "Ähnliche Garne",
   "ja.reset": "Zurücksetzen",
   "ja.sameMaterial": "Nur gleiches Material",
   "ja.search": "Düsen suchen",
   "ja.settings": "Maschineneinstellungen",
   "ja.targets": "Ziele",
   "ja.title": "Düsen-Berater",
   "ja.to": "bis",
   "ja.yarn": "Garn",
   "ja.yarnDb": "Vorhandenes Garn",
   "ja.yarnOwn": "Eigene Angaben",
   "nav./tools/jet-advisor": "Düsen-Berater",
   "nav./tools/process-playground": "Prozess-Spielwiese",
   "pp.against": "gegen",
   "pp.c1": "Garn und Düse",
   "pp.c2": "Ausgangslage",
   "pp.c3": "Einstellungen ändern",
   "pp.c4": "Was passiert",
   "pp.col.based": "Grundlage",
   "pp.col.change": "Änderung (95-%-Bereich)",
   "pp.col.goal": "Ziel",
   "pp.col.label": "Laborwert",
   "pp.col.start": "Am Start (geschätzt)",
   "pp.col.statement": "Aussage",
   "pp.find": "Einstellungen finden",
   "pp.goal.down": "tiefer",
   "pp.goal.up": "höher",
   "pp.main": "Haupt",
   "pp.notVaried": "mit diesem Garn und dieser Düse nicht variiert – keine Aussage möglich",
   "pp.reset": "Zurück zum Start",
   "pp.tabChart": "Diagramm",
   "pp.tabSugg": "Vorschläge",
   "pp.takeTrial": "Aus einem Versuch übernehmen…",
   "pp.title": "Prozess-Spielwiese",
   "pp.varied": "Variiert",
   "tl.openPlayground": "{trial} in der Prozess-Spielwiese öffnen…"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Jet Advisor and Process Playground",
   "lead": "Two tools for DTY, both from our own trials: the Jet Advisor suggests jet and setting for your targets. The Process Playground shows what happens when you change pressure, overfeed or speed. Six scenes with practice.",
   "note": "Re-drawn screen with invented jets and numbers; the calculation is a strongly simplified toy model. The playground statements are English in TrippleT – so here too.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "qAdvisor": "Which jet, with which setting, reaches my targets for this yarn?",
   "qPlayground": "What happens to the lab values when I change air pressure, overfeed or speed?",
   "dtyOnly": "DTY only. Both only use our trials and never go beyond what was measured. A recommendation is no guarantee – always confirm with a trial.",
   "noneTicked": "Nothing ticked = all jets.",
   "nowAdvisorStart": "Targets are already filled in. Click «Find jets». Then try a pressure up to 4.5, «Standard only» or «Less air».",
   "nowNeedTarget": "Enter at least one target.",
   "noneFound": "No jet within these limits – the Jet Advisor never guesses beyond what was measured.",
   "nowNone": "Nothing found: loosen the limits or widen similar yarns.",
   "basis": "{t} trials · {s} series",
   "nowFound": "Sorted by the chance to reach all targets. ✗ = this target is missed.",
   "whyText": "Pressure 4.5–5.0 bar was run like this (9 trials); in between the model estimates. As good as 4.75 bar, but with more margin to the stability target.",
   "sourceText": "Based on {t} trials in {s} series – click a series to open it.",
   "nowToPlayground": "Now the Process Playground would open with this yarn and jet.",
   "nowPlayStart": "Move the Air pressure slider and read the statements in «What happens».",
   "nowSlider": "The statements recalculate – compared with the start.",
   "nowChartStart": "Click a lab value in the table: the chart appears below.",
   "chartHint": "Points = our trials (colour = series), line = the statement with its 95 % band, dashed = start, green = your new value.",
   "nowChart": "This is how you see where a statement comes from.",
   "words": [
    [
     "clearly",
     "p < 0.01"
    ],
    [
     "probably",
     "p < 0.05"
    ],
    [
     "tendency",
     "p < 0.10"
    ],
    [
     "about the same",
     "≈ repeat scatter"
    ],
    [
     "no clear effect / unclear",
     "–"
    ]
   ],
   "nowFindStart": "Choose the main goal and click «Find settings».",
   "nowFoundSugg": "Suggestions close to what we ran. Click one.",
   "suggHint": "Bold = changed, in brackets the change against your start.",
   "nowSugg": "The sliders are now at the suggestion."
  },
  "scenes": [
   {
    "k": "Two tools",
    "title": "Two questions, two tools",
    "text": "The Jet Advisor looks for suitable jets and settings. The Process Playground shows what a change does. From an advisor recommendation you jump straight into the playground.",
    "steps": [
     "Jet Advisor: enter yarn and targets, find jets.",
     "Click a recommendation, check where it comes from.",
     "«Open in Process Playground» and try it out there."
    ],
    "tip": "You also open the playground from Show Experiment: right-click a trial number → «Open V… in Process Playground».",
    "spots": {
     "advisor": {
      "n": "1 · Jet Advisor",
      "d": "Ranking of the jets with recommended pressure, overfeed and speed, expected lab values and chance."
     },
     "link": {
      "n": "2 · Link",
      "d": "Every recommendation has «Open in Process Playground»."
     },
     "playground": {
      "n": "3 · Process Playground",
      "d": "Says «more», «less» or «about the same» – and how sure that is. No exact values."
     },
     "limits": {
      "n": "4 · Limits",
      "d": "DTY only, our trials only, never extrapolated. Lab values: points/m and CV (Itemat), stability 0.3 to 1.3."
     }
    }
   },
   {
    "k": "Jet Advisor",
    "title": "Find jets for my targets (practice)",
    "text": "Fill in the four parts and click «Find jets». Try how the ranking changes with targets, jet type and pressure limits.",
    "steps": [
     "1 Yarn: existing yarn or own values.",
     "2 Targets: min and/or max, empty = no target.",
     "3 Narrow jets and 4 settings, then «Find jets»."
    ],
    "tip": "If nothing is found: widen similar yarns (±50 %), untick «Only the same material» or loosen the limits.",
    "spots": {
     "yarn": {
      "n": "1 · Yarn",
      "d": "A yarn from the list or own values (material, final titer, filaments). «Similar yarns» sets how wide the search goes."
     },
     "targets": {
      "n": "2 · Targets",
      "d": "Min and/or max per lab value. Empty = no target."
     },
     "jets": {
      "n": "3 · Jets",
      "d": "Jet type, maker, group, titer range. Nothing ticked = all."
     },
     "settings": {
      "n": "4 · Machine settings",
      "d": "Limits for pressure, overfeed, speed and what counts on a tie: safety margin or less air."
     },
     "find": {
      "n": "Find jets",
      "d": "Calculates the ranking."
     },
     "result": {
      "n": "Ranking",
      "d": "One line per jet: chance, setting, expected values ± spread, air (Nm³/h, as in the Jet ROI Calculator), basis."
     }
    }
   },
   {
    "k": "Check a recommendation",
    "title": "Where does a recommendation come from?",
    "text": "Clicking a jet shows why this setting was chosen and how many trials are behind it. Click the marked places.",
    "steps": [
     "Click a jet in the ranking.",
     "Read «Why this setting» and the basis.",
     "If needed, continue in the Process Playground."
    ],
    "tip": "The chance is an estimate from our trials, not a guarantee. Watch the number of trials and series.",
    "spots": {
     "window": {
      "n": "1 · Window",
      "d": "The range below the value is almost as good (at least 90 % of the best chance)."
     },
     "why": {
      "n": "2 · Why",
      "d": "Measured (run like this) or model (estimated between measured settings)."
     },
     "source": {
      "n": "3 · Basis",
      "d": "How many trials and series – the more, the more reliable. The series can be opened."
     },
     "toplay": {
      "n": "4 · Open in Process Playground",
      "d": "Opens yarn and jet there to see what happens around the recommendation."
     }
    }
   },
   {
    "k": "Playground",
    "title": "The Process Playground (practice)",
    "text": "Choose yarn and jet on the left, set the start and move a slider. Below it says what happens to each lab value.",
    "steps": [
     "1 Choose yarn and jet – «Varied» shows what was changed in our trials (P, OF, S).",
     "2 Enter the start or «Take from a trial…».",
     "3 Move a slider, 4 read the statements. «Back to start» resets everything."
    ],
    "tip": "A grey slider means: this setting was never changed with this yarn and jet – there is no statement about it.",
    "spots": {
     "combo": {
      "n": "1 · Yarn and jet",
      "d": "Only combinations we ran. P = air pressure, OF = overfeed, S = speed."
     },
     "take": {
      "n": "Take from a trial…",
      "d": "Sets the start to the settings of a real trial."
     },
     "slider": {
      "n": "3 · Slider",
      "d": "Only goes as far as we measured."
     },
     "locked": {
      "n": "Locked slider",
      "d": "Never varied – no statement possible."
     },
     "what": {
      "n": "4 · What happens",
      "d": "Per lab value: value at start, change with 95 % range, statement, how many series show the same."
     }
    }
   },
   {
    "k": "Statements",
    "title": "Understand statements and see where they come from (practice)",
    "text": "The statement says how sure a change is. Click a lab value in the table: the chart shows the trials behind it.",
    "steps": [
     "Read the statement: clearly, probably, tendency – or about the same.",
     "Click a lab value.",
     "Compare points, line and band in the chart."
    ],
    "tip": "More is not better or worse here – the colours only show the direction towards the goal. A yellow note means this combination was never run together.",
    "spots": {
     "words": {
      "n": "1 · The words",
      "d": "clearly = very sure, probably = sure, tendency = weak hint, about the same = smaller than the repeat scatter, no clear effect / unclear = too few or too scattered trials."
     },
     "clickrow": {
      "n": "2 · Click a lab value",
      "d": "Shows the chart for this value."
     },
     "chart": {
      "n": "3 · Chart",
      "d": "Our trials against the setting, corrected for differences between series and the other settings."
     }
    }
   },
   {
    "k": "Find settings",
    "title": "Find settings for my goals (practice)",
    "text": "Choose a main goal and click «Find settings». The suggestions are close to what we ran. A click moves the sliders there.",
    "steps": [
     "Choose the main goal, e.g. stability 1.0 higher.",
     "More goals in the column «Goal»: higher, lower or keep.",
     "«Find settings», then click a suggestion."
    ],
    "tip": "Below you can jump straight to the Jet Advisor or the Process Playground.",
    "spots": {
     "main": {
      "n": "1 · Main goal",
      "d": "What should improve. Every suggestion improves it."
     },
     "find": {
      "n": "2 · Find settings",
      "d": "Looks for up to 5 settings close to measured ones."
     },
     "sugg": {
      "n": "3 · Suggestions",
      "d": "Bold = changed, in brackets the change against the start. Click = sliders go there."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Which tool answers «Which jet reaches my targets?»",
    "a": [
     "Jet Advisor",
     "Process Playground",
     "Report",
     "Smart Chart"
    ],
    "c": 0,
    "e": "The playground says what a change does.",
    "sc": 0
   },
   {
    "q": "Do the tools calculate beyond what was measured?",
    "a": [
     "No, never",
     "Yes, always",
     "Only for superusers",
     "Only for ATY"
    ],
    "c": 0,
    "e": "That is why the advisor sometimes finds nothing – then loosen the limits.",
    "sc": 0
   },
   {
    "q": "What does ✗ mean in the ranking?",
    "a": [
     "This target is missed",
     "The jet is locked",
     "No trials",
     "Too much air"
    ],
    "c": 0,
    "e": "Jets that do not reach all targets are still shown – with ✗.",
    "sc": 1
   },
   {
    "q": "A playground slider is grey. Why?",
    "a": [
     "This setting was never varied",
     "You have no rights",
     "The value is saved",
     "The jet is new"
    ],
    "c": 0,
    "e": "Without variation there is no statement.",
    "sc": 3
   },
   {
    "q": "What does «probably more» mean?",
    "a": [
     "Surely more (p < 0.05)",
     "Exactly +5 %",
     "Maybe less",
     "Not measured"
    ],
    "c": 0,
    "e": "clearly = very sure, tendency = weak hint.",
    "sc": 4
   },
   {
    "q": "How do you open the playground for a specific trial?",
    "a": [
     "Right-click the trial number in Show Experiment",
     "Via the bell",
     "Drag in the Backlog",
     "With F5"
    ],
    "c": 0,
    "e": "Yarn, jet and start are taken from the trial.",
    "sc": 0
   }
  ],
  "app": {
   "ja.col.air": "Air",
   "ja.col.basis": "Based on",
   "ja.col.hit": "Chance",
   "ja.col.jet": "Jet",
   "ja.detail.playground": "Open in Process Playground",
   "ja.detail.why": "Why this setting",
   "ja.endtiter": "Final titer",
   "ja.filaments": "Filaments",
   "ja.from": "from",
   "ja.jetType": "Jet type",
   "ja.jets": "Jets",
   "ja.material": "Material",
   "ja.max": "max",
   "ja.min": "min",
   "ja.prefer": "When equally good, prefer",
   "ja.preferAir": "Less air",
   "ja.preferRobust": "Safety margin",
   "ja.reach": "Similar yarns",
   "ja.reset": "Reset",
   "ja.sameMaterial": "Only the same material",
   "ja.search": "Find jets",
   "ja.settings": "Machine settings",
   "ja.targets": "Targets",
   "ja.title": "Jet Advisor",
   "ja.to": "to",
   "ja.yarn": "Yarn",
   "ja.yarnDb": "Existing yarn",
   "ja.yarnOwn": "Own values",
   "nav./tools/jet-advisor": "Jet Advisor",
   "nav./tools/process-playground": "Process Playground",
   "pp.against": "against",
   "pp.c1": "Yarn and jet",
   "pp.c2": "Start conditions",
   "pp.c3": "Change settings",
   "pp.c4": "What happens",
   "pp.col.based": "Based on",
   "pp.col.change": "Change (95 % range)",
   "pp.col.goal": "Goal",
   "pp.col.label": "Lab value",
   "pp.col.start": "At start (est.)",
   "pp.col.statement": "Statement",
   "pp.find": "Find settings",
   "pp.goal.down": "lower",
   "pp.goal.up": "higher",
   "pp.main": "main",
   "pp.notVaried": "not varied with this yarn and jet – no statement possible",
   "pp.reset": "Back to start",
   "pp.tabChart": "Chart",
   "pp.tabSugg": "Suggestions",
   "pp.takeTrial": "Take from a trial…",
   "pp.title": "Process Playground",
   "pp.varied": "Varied",
   "tl.openPlayground": "Open {trial} in Process Playground…"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Jet Advisor y simulador de proceso",
   "lead": "Dos herramientas para DTY, ambas con nuestros propios ensayos: el Jet Advisor propone boquilla y ajuste para tus objetivos. El simulador de proceso muestra qué pasa al cambiar presión, sobrealimentación o velocidad. Seis escenas con práctica.",
   "note": "Pantalla redibujada con boquillas y cifras inventadas; el cálculo es un modelo de juguete muy simplificado. Los enunciados del simulador están en inglés en TrippleT – igual aquí.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "qAdvisor": "¿Qué boquilla, con qué ajuste, alcanza mis objetivos para este hilo?",
   "qPlayground": "¿Qué pasa con los valores de laboratorio si cambio la presión de aire, la sobrealimentación o la velocidad?",
   "dtyOnly": "Solo DTY. Ambas usan solo nuestros ensayos y nunca van más allá de lo medido. Una recomendación no es una garantía – confírmala siempre con un ensayo.",
   "noneTicked": "Nada marcado = todas las boquillas.",
   "nowAdvisorStart": "Los objetivos ya están puestos. Haz clic en «Buscar toberas». Prueba luego una presión hasta 4.5, «Solo Standard» o «Menos aire».",
   "nowNeedTarget": "Introduce al menos un objetivo.",
   "noneFound": "Ninguna boquilla dentro de estos límites – el Jet Advisor nunca adivina más allá de lo medido.",
   "nowNone": "Nada encontrado: amplía los límites o los hilos similares.",
   "basis": "{t} ensayos · {s} series",
   "nowFound": "Ordenado por la probabilidad de alcanzar todos los objetivos. ✗ = este objetivo no se alcanza.",
   "whyText": "Presión 4.5–5.0 bar medida así (9 ensayos); entre medias estima el modelo. Igual de buena que 4.75 bar, pero con más margen respecto al objetivo de estabilidad.",
   "sourceText": "Base: {t} ensayos en {s} series – un clic en una serie la abre.",
   "nowToPlayground": "Ahora se abriría el simulador de proceso con este hilo y esta boquilla.",
   "nowPlayStart": "Mueve el control de presión de aire y lee los enunciados en «Qué pasa».",
   "nowSlider": "Los enunciados se recalculan – respecto al inicio.",
   "nowChartStart": "Haz clic en un valor de laboratorio de la tabla: debajo aparece el gráfico.",
   "chartHint": "Puntos = nuestros ensayos (color = serie), línea = el enunciado con su banda del 95 %, discontinua = inicio, verde = tu nuevo valor.",
   "nowChart": "Así ves de dónde viene un enunciado.",
   "words": [
    [
     "clearly",
     "p < 0.01"
    ],
    [
     "probably",
     "p < 0.05"
    ],
    [
     "tendency",
     "p < 0.10"
    ],
    [
     "about the same",
     "≈ repeat scatter"
    ],
    [
     "no clear effect / unclear",
     "–"
    ]
   ],
   "nowFindStart": "Elige el objetivo principal y haz clic en «Buscar ajustes».",
   "nowFoundSugg": "Propuestas cercanas a lo que hemos ensayado. Haz clic en una.",
   "suggHint": "Negrita = cambiado, entre paréntesis el cambio respecto a tu inicio.",
   "nowSugg": "Los controles están ahora en la propuesta."
  },
  "scenes": [
   {
    "k": "Dos herramientas",
    "title": "Dos preguntas, dos herramientas",
    "text": "El Jet Advisor busca boquillas y ajustes adecuados. El simulador de proceso muestra qué hace un cambio. Desde una recomendación del Advisor saltas directamente al simulador.",
    "steps": [
     "Jet Advisor: introduce hilo y objetivos, busca boquillas.",
     "Haz clic en una recomendación, revisa su base.",
     "«Abrir en Process Playground» y probar allí."
    ],
    "tip": "El simulador también se abre desde Show Experiment: clic derecho en un número de ensayo → «Abrir V… en el simulador de proceso».",
    "spots": {
     "advisor": {
      "n": "1 · Jet Advisor",
      "d": "Clasificación de boquillas con presión, sobrealimentación y velocidad recomendadas, valores esperados y probabilidad."
     },
     "link": {
      "n": "2 · Enlace",
      "d": "Cada recomendación tiene «Abrir en Process Playground»."
     },
     "playground": {
      "n": "3 · Simulador de proceso",
      "d": "Dice «más», «menos» o «más o menos igual» – y con qué seguridad. Sin valores exactos."
     },
     "limits": {
      "n": "4 · Límites",
      "d": "Solo DTY, solo nuestros ensayos, nunca extrapolado. Valores: puntos/m y CV (Itemat), estabilidad 0.3 a 1.3."
     }
    }
   },
   {
    "k": "Jet Advisor",
    "title": "Buscar boquillas para mis objetivos (práctica)",
    "text": "Rellena las cuatro partes y haz clic en «Buscar toberas». Prueba cómo cambia la clasificación con objetivos, tipo de boquilla y límites de presión.",
    "steps": [
     "1 Hilo: hilo existente o valores propios.",
     "2 Objetivos: mín. y/o máx., vacío = sin objetivo.",
     "3 Acota boquillas y 4 ajustes, luego «Buscar toberas»."
    ],
    "tip": "Si no encuentra nada: amplía los hilos similares (±50 %), desmarca «Solo el mismo material» o afloja los límites.",
    "spots": {
     "yarn": {
      "n": "1 · Hilo",
      "d": "Un hilo de la lista o valores propios (material, título final, filamentos). «Hilos similares» fija hasta dónde se busca."
     },
     "targets": {
      "n": "2 · Objetivos",
      "d": "Mín. y/o máx. por valor de laboratorio. Vacío = sin objetivo."
     },
     "jets": {
      "n": "3 · Boquillas",
      "d": "Tipo de boquilla, fabricante, grupo, rango de título. Nada marcado = todas."
     },
     "settings": {
      "n": "4 · Ajustes de máquina",
      "d": "Límites de presión, sobrealimentación, velocidad y qué cuenta en un empate: margen de seguridad o menos aire."
     },
     "find": {
      "n": "Buscar toberas",
      "d": "Calcula la clasificación."
     },
     "result": {
      "n": "Clasificación",
      "d": "Una fila por boquilla: probabilidad, ajuste, valores esperados ± dispersión, aire (Nm³/h, como en el Jet ROI Calculator), base."
     }
    }
   },
   {
    "k": "Revisar recomendación",
    "title": "¿De dónde viene una recomendación?",
    "text": "Un clic en una boquilla muestra por qué se eligió este ajuste y cuántos ensayos hay detrás. Haz clic en los lugares marcados.",
    "steps": [
     "Haz clic en una boquilla de la clasificación.",
     "Lee «Por qué este ajuste» y la base.",
     "Si hace falta, sigue en el simulador de proceso."
    ],
    "tip": "La probabilidad es una estimación de nuestros ensayos, no una garantía. Fíjate en el número de ensayos y series.",
    "spots": {
     "window": {
      "n": "1 · Ventana",
      "d": "El rango bajo el valor es casi igual de bueno (al menos el 90 % de la mejor probabilidad)."
     },
     "why": {
      "n": "2 · Por qué",
      "d": "Medido (ensayado así) o modelo (estimado entre ajustes medidos)."
     },
     "source": {
      "n": "3 · Base",
      "d": "Cuántos ensayos y series – cuantos más, más fiable. Las series se pueden abrir."
     },
     "toplay": {
      "n": "4 · Abrir en el simulador de proceso",
      "d": "Abre allí hilo y boquilla para ver qué pasa alrededor de la recomendación."
     }
    }
   },
   {
    "k": "Simulador",
    "title": "El simulador de proceso (práctica)",
    "text": "Elige hilo y boquilla a la izquierda, fija el inicio y mueve un control. Abajo pone qué pasa con cada valor de laboratorio.",
    "steps": [
     "1 Elige hilo y boquilla – «Variado» muestra qué se cambió en nuestros ensayos (P, OF, S).",
     "2 Introduce el inicio o «Tomar de un ensayo…».",
     "3 Mueve un control, 4 lee los enunciados. «Volver al inicio» lo restablece todo."
    ],
    "tip": "Un control gris significa: este ajuste nunca se cambió con este hilo y esta boquilla – no hay enunciado sobre él.",
    "spots": {
     "combo": {
      "n": "1 · Hilo y boquilla",
      "d": "Solo combinaciones que hemos ensayado. P = presión de aire, OF = sobrealimentación, S = velocidad."
     },
     "take": {
      "n": "Tomar de un ensayo…",
      "d": "Pone el inicio en los ajustes de un ensayo real."
     },
     "slider": {
      "n": "3 · Control",
      "d": "Solo llega hasta donde hemos medido."
     },
     "locked": {
      "n": "Control bloqueado",
      "d": "Nunca variado – no hay enunciado posible."
     },
     "what": {
      "n": "4 · Qué pasa",
      "d": "Por valor: valor al inicio, cambio con rango del 95 %, enunciado, cuántas series muestran lo mismo."
     }
    }
   },
   {
    "k": "Enunciados",
    "title": "Entender los enunciados y ver su origen (práctica)",
    "text": "El enunciado dice con qué seguridad hay un cambio. Haz clic en un valor de laboratorio de la tabla: el gráfico muestra los ensayos detrás.",
    "steps": [
     "Lee el enunciado: clearly, probably, tendency – o about the same.",
     "Haz clic en un valor de laboratorio.",
     "Compara puntos, línea y banda en el gráfico."
    ],
    "tip": "Más no es aquí ni mejor ni peor – los colores solo muestran la dirección hacia el objetivo. Una nota amarilla significa que esa combinación nunca se ensayó junta.",
    "spots": {
     "words": {
      "n": "1 · Las palabras",
      "d": "clearly = muy seguro, probably = seguro, tendency = indicio débil, about the same = menor que la dispersión al repetir, no clear effect / unclear = pocos ensayos o muy dispersos."
     },
     "clickrow": {
      "n": "2 · Clic en un valor",
      "d": "Muestra el gráfico de ese valor."
     },
     "chart": {
      "n": "3 · Gráfico",
      "d": "Nuestros ensayos frente al ajuste, corregidos por diferencias entre series y los demás ajustes."
     }
    }
   },
   {
    "k": "Buscar ajustes",
    "title": "Buscar ajustes para mis objetivos (práctica)",
    "text": "Elige un objetivo principal y haz clic en «Buscar ajustes». Las propuestas están cerca de lo ensayado. Un clic lleva los controles allí.",
    "steps": [
     "Elige el objetivo principal, p. ej. estabilidad 1.0 más alta.",
     "Más objetivos en la columna «Objetivo»: más alto, más bajo o mantener.",
     "«Buscar ajustes», luego haz clic en una propuesta."
    ],
    "tip": "Abajo puedes ir directamente al Jet Advisor o al simulador de proceso.",
    "spots": {
     "main": {
      "n": "1 · Objetivo principal",
      "d": "Lo que debe mejorar. Cada propuesta lo mejora."
     },
     "find": {
      "n": "2 · Buscar ajustes",
      "d": "Busca hasta 5 ajustes cercanos a los medidos."
     },
     "sugg": {
      "n": "3 · Propuestas",
      "d": "Negrita = cambiado, entre paréntesis el cambio respecto al inicio. Clic = los controles van allí."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué herramienta responde «¿Qué boquilla alcanza mis objetivos?»",
    "a": [
     "Jet Advisor",
     "Simulador de proceso",
     "Informe",
     "Smart Chart"
    ],
    "c": 0,
    "e": "El simulador dice qué hace un cambio.",
    "sc": 0
   },
   {
    "q": "¿Calculan las herramientas más allá de lo medido?",
    "a": [
     "No, nunca",
     "Sí, siempre",
     "Solo para superusuarios",
     "Solo para ATY"
    ],
    "c": 0,
    "e": "Por eso a veces el Advisor no encuentra nada – entonces afloja los límites.",
    "sc": 0
   },
   {
    "q": "¿Qué significa ✗ en la clasificación?",
    "a": [
     "Este objetivo no se alcanza",
     "La boquilla está bloqueada",
     "No hay ensayos",
     "Demasiado aire"
    ],
    "c": 0,
    "e": "También se muestran boquillas que no alcanzan todos los objetivos – con ✗.",
    "sc": 1
   },
   {
    "q": "Un control del simulador está gris. ¿Por qué?",
    "a": [
     "Ese ajuste nunca se varió",
     "No tienes permisos",
     "El valor está guardado",
     "La boquilla es nueva"
    ],
    "c": 0,
    "e": "Sin variación no hay enunciado.",
    "sc": 3
   },
   {
    "q": "¿Qué significa «probably more»?",
    "a": [
     "Seguramente más (p < 0.05)",
     "Exactamente +5 %",
     "Quizá menos",
     "No medido"
    ],
    "c": 0,
    "e": "clearly = muy seguro, tendency = indicio débil.",
    "sc": 4
   },
   {
    "q": "¿Cómo abres el simulador para un ensayo concreto?",
    "a": [
     "Clic derecho en el número de ensayo en Show Experiment",
     "Con la campana",
     "Arrastrando en el Backlog",
     "Con F5"
    ],
    "c": 0,
    "e": "Hilo, boquilla e inicio se toman del ensayo.",
    "sc": 0
   }
  ],
  "app": {
   "ja.col.air": "Aire",
   "ja.col.basis": "Base",
   "ja.col.hit": "Probabilidad",
   "ja.col.jet": "Tobera",
   "ja.detail.playground": "Abrir en Process Playground",
   "ja.detail.why": "Por qué este ajuste",
   "ja.endtiter": "Título final",
   "ja.filaments": "Filamentos",
   "ja.from": "desde",
   "ja.jetType": "Tipo de tobera",
   "ja.jets": "Toberas",
   "ja.material": "Material",
   "ja.max": "máx",
   "ja.min": "mín",
   "ja.prefer": "En empate, preferir",
   "ja.preferAir": "Menos aire",
   "ja.preferRobust": "Margen de seguridad",
   "ja.reach": "Hilos similares",
   "ja.reset": "Restablecer",
   "ja.sameMaterial": "Solo el mismo material",
   "ja.search": "Buscar toberas",
   "ja.settings": "Ajustes de máquina",
   "ja.targets": "Objetivos",
   "ja.title": "Asesor de toberas",
   "ja.to": "hasta",
   "ja.yarn": "Hilo",
   "ja.yarnDb": "Hilo existente",
   "ja.yarnOwn": "Valores propios",
   "nav./tools/jet-advisor": "Asesor de toberas",
   "nav./tools/process-playground": "Simulador de proceso",
   "pp.against": "frente a",
   "pp.c1": "Hilo y tobera",
   "pp.c2": "Condiciones de partida",
   "pp.c3": "Cambiar ajustes",
   "pp.c4": "Qué pasa",
   "pp.col.based": "Basado en",
   "pp.col.change": "Cambio (rango 95 %)",
   "pp.col.goal": "Objetivo",
   "pp.col.label": "Valor de laboratorio",
   "pp.col.start": "Al inicio (est.)",
   "pp.col.statement": "Afirmación",
   "pp.find": "Buscar ajustes",
   "pp.goal.down": "más bajo",
   "pp.goal.up": "más alto",
   "pp.main": "principal",
   "pp.notVaried": "no variado con este hilo y esta tobera – no es posible afirmar nada",
   "pp.reset": "Volver al inicio",
   "pp.tabChart": "Gráfico",
   "pp.tabSugg": "Sugerencias",
   "pp.takeTrial": "Tomar de un ensayo…",
   "pp.title": "Simulador de proceso",
   "pp.varied": "Variado",
   "tl.openPlayground": "Abrir {trial} en el simulador de proceso…"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "Jet Advisor 和工艺模拟",
   "lead": "两个用于 DTY 的工具，都基于我们自己的试验：Jet Advisor 为你的目标推荐喷嘴和设置；工艺模拟显示改变气压、超喂或速度后会发生什么。六个场景，含练习。",
   "note": "按界面重绘，喷嘴和数字均为虚构；计算是大幅简化的玩具模型。TrippleT 中工艺模拟的结论是英文的——这里也一样。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "qAdvisor": "对于这种纱线，哪个喷嘴、用什么设置能达到我的目标？",
   "qPlayground": "改变气压、超喂或速度时，实验室数值会怎样变化？",
   "dtyOnly": "仅限 DTY。两者只使用我们的试验，从不超出已测量的范围。推荐不是保证——务必用试验确认。",
   "noneTicked": "未勾选 = 所有喷嘴。",
   "nowAdvisorStart": "目标已填好。点击「查找喷嘴」。然后试试气压上限 4.5、「仅 Standard」或「耗气少」。",
   "nowNeedTarget": "请至少输入一个目标。",
   "noneFound": "在这些限制内没有喷嘴——Jet Advisor 从不超出测量范围猜测。",
   "nowNone": "未找到：放宽限制或扩大相似纱线范围。",
   "basis": "{t} 个试验 · {s} 个系列",
   "nowFound": "按达到全部目标的概率排序。✗ = 未达到该目标。",
   "whyText": "气压 4.5–5.0 bar 实际测量过（9 个试验）；中间值由模型估计。与 4.75 bar 一样好，但离稳定性目标的余量更大。",
   "sourceText": "依据：{s} 个系列中的 {t} 个试验——点击系列可打开。",
   "nowToPlayground": "此时会以该纱线和喷嘴打开工艺模拟。",
   "nowPlayStart": "移动气压滑块，在「结果」中查看结论。",
   "nowSlider": "结论已重新计算——相对于起点。",
   "nowChartStart": "点击表格中的一个实验室数值：下方会出现图表。",
   "chartHint": "点 = 我们的试验（颜色 = 系列），线 = 结论及其 95 % 区间，虚线 = 起点，绿色 = 你的新值。",
   "nowChart": "这样就能看到结论的来源。",
   "words": [
    [
     "clearly",
     "p < 0.01"
    ],
    [
     "probably",
     "p < 0.05"
    ],
    [
     "tendency",
     "p < 0.10"
    ],
    [
     "about the same",
     "≈ repeat scatter"
    ],
    [
     "no clear effect / unclear",
     "–"
    ]
   ],
   "nowFindStart": "选择主要目标，然后点击「查找设定」。",
   "nowFoundSugg": "建议接近我们实际运行过的设置。点击其中一个。",
   "suggHint": "粗体 = 已修改，括号内为相对起点的变化。",
   "nowSugg": "滑块已移到该建议。"
  },
  "scenes": [
   {
    "k": "两个工具",
    "title": "两个问题，两个工具",
    "text": "Jet Advisor 寻找合适的喷嘴和设置。工艺模拟显示一项改动的效果。可以从 Advisor 的推荐直接跳转到工艺模拟。",
    "steps": [
     "Jet Advisor：输入纱线和目标，查找喷嘴。",
     "点击推荐，检查依据。",
     "点击「在工艺试验场中打开」，在那里尝试。"
    ],
    "tip": "也可以从 Show Experiment 打开工艺模拟：右键点击试验编号 → 「在工艺模拟中打开 V…」。",
    "spots": {
     "advisor": {
      "n": "1 · Jet Advisor",
      "d": "喷嘴排名，含推荐的气压、超喂和速度、预期实验室数值和达成概率。"
     },
     "link": {
      "n": "2 · 关联",
      "d": "每条推荐都有「在工艺试验场中打开」。"
     },
     "playground": {
      "n": "3 · 工艺模拟",
      "d": "给出「更多」「更少」或「大致相同」——以及有多确定。不给出精确数值。"
     },
     "limits": {
      "n": "4 · 限制",
      "d": "仅限 DTY，只用我们的试验，从不外推。数值：每米网络结数和 CV（Itemat）、稳定性 0.3 至 1.3。"
     }
    }
   },
   {
    "k": "Jet Advisor",
    "title": "为我的目标查找喷嘴（练习）",
    "text": "填写四个部分，然后点击「查找喷嘴」。试试排名如何随目标、喷嘴类型和气压限制而变化。",
    "steps": [
     "1 纱线：现有纱线或自定数值。",
     "2 目标：最小和/或最大值，空 = 无目标。",
     "3 筛选喷嘴，4 限定设置，然后「查找喷嘴」。"
    ],
    "tip": "如果找不到：扩大相似纱线范围（±50 %）、取消「仅相同材料」或放宽限制。",
    "spots": {
     "yarn": {
      "n": "1 · 纱线",
      "d": "列表中的纱线或自定数值（材料、最终纤度、单丝数）。「相似纱线」决定搜索范围。"
     },
     "targets": {
      "n": "2 · 目标",
      "d": "每个实验室数值的最小和/或最大值。空 = 无目标。"
     },
     "jets": {
      "n": "3 · 喷嘴",
      "d": "喷嘴类型、制造商、分组、纤度范围。未勾选 = 全部。"
     },
     "settings": {
      "n": "4 · 机器设置",
      "d": "气压、超喂、速度的范围，以及同等条件下优先考虑：安全余量或更少用气。"
     },
     "find": {
      "n": "查找喷嘴",
      "d": "计算排名。"
     },
     "result": {
      "n": "排名",
      "d": "每个喷嘴一行：概率、设置、预期值 ± 离散、用气（Nm³/h，与 Jet ROI Calculator 相同）、依据。"
     }
    }
   },
   {
    "k": "检查推荐",
    "title": "推荐从何而来？",
    "text": "点击一个喷嘴，会显示为什么选择这个设置以及背后有多少试验。点击标记的位置。",
    "steps": [
     "在排名中点击一个喷嘴。",
     "阅读「为什么是这个设置」和依据。",
     "如有需要，在工艺模拟中继续查看。"
    ],
    "tip": "概率是根据我们的试验估计的，不是保证。请注意试验和系列的数量。",
    "spots": {
     "window": {
      "n": "1 · 区间",
      "d": "数值下方的范围几乎同样好（至少达到最佳概率的 90 %）。"
     },
     "why": {
      "n": "2 · 原因",
      "d": "实测（按此运行过）或模型（在实测设置之间估计）。"
     },
     "source": {
      "n": "3 · 依据",
      "d": "多少试验和系列——越多越可靠。可以打开这些系列。"
     },
     "toplay": {
      "n": "4 · 在工艺试验场中打开",
      "d": "在那里打开纱线和喷嘴，查看推荐设置附近会发生什么。"
     }
    }
   },
   {
    "k": "工艺模拟",
    "title": "工艺模拟（练习）",
    "text": "在左侧选择纱线和喷嘴，设置起点并移动滑块。下方显示每个实验室数值会怎样变化。",
    "steps": [
     "1 选择纱线和喷嘴——「变化」显示我们的试验中改变过什么（P、OF、S）。",
     "2 输入起点或「从试验中选取…」。",
     "3 移动滑块，4 阅读结论。「回到起点」全部复位。"
    ],
    "tip": "滑块变灰表示：对于这种纱线和喷嘴，这个设置从未改变过——无法给出结论。",
    "spots": {
     "combo": {
      "n": "1 · 纱线和喷嘴",
      "d": "只有我们运行过的组合。P = 气压，OF = 超喂，S = 速度。"
     },
     "take": {
      "n": "从试验中选取…",
      "d": "把起点设为某个真实试验的设置。"
     },
     "slider": {
      "n": "3 · 滑块",
      "d": "只能移动到我们测量过的范围。"
     },
     "locked": {
      "n": "锁定的滑块",
      "d": "从未变化过——无法给出结论。"
     },
     "what": {
      "n": "4 · 结果",
      "d": "每个实验室数值：起点值、变化及 95 % 范围、结论、有多少系列显示相同方向。"
     }
    }
   },
   {
    "k": "结论",
    "title": "理解结论并查看来源（练习）",
    "text": "结论说明变化有多确定。点击表格中的实验室数值：图表会显示背后的试验。",
    "steps": [
     "阅读结论：clearly、probably、tendency——或 about the same。",
     "点击一个实验室数值。",
     "在图表中比较点、线和区间。"
    ],
    "tip": "这里「更多」不代表更好或更差——颜色只表示朝向目标的方向。黄色提示表示这种组合从未一起运行过。",
    "spots": {
     "words": {
      "n": "1 · 用词",
      "d": "clearly = 非常确定，probably = 确定，tendency = 微弱迹象，about the same = 小于重复试验的离散，no clear effect / unclear = 试验太少或太分散。"
     },
     "clickrow": {
      "n": "2 · 点击实验室数值",
      "d": "显示该数值的图表。"
     },
     "chart": {
      "n": "3 · 图表",
      "d": "我们的试验与设置的关系，已校正系列间差异和其他设置。"
     }
    }
   },
   {
    "k": "查找设置",
    "title": "为我的目标查找设置（练习）",
    "text": "选择主要目标并点击「查找设定」。建议接近我们实际运行过的设置。点击即可把滑块移过去。",
    "steps": [
     "选择主要目标，例如稳定性 1.0 更高。",
     "在「目标」列设置其他目标：更高、更低或保持。",
     "「查找设定」，然后点击一条建议。"
    ],
    "tip": "下方可以直接跳转到 Jet Advisor 或工艺模拟。",
    "spots": {
     "main": {
      "n": "1 · 主要目标",
      "d": "要改善的指标。每条建议都会改善它。"
     },
     "find": {
      "n": "2 · 查找设定",
      "d": "在实测设置附近寻找最多 5 个设置。"
     },
     "sugg": {
      "n": "3 · 建议",
      "d": "粗体 = 已修改，括号内为相对起点的变化。点击 = 滑块移到该处。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "哪个工具回答「哪个喷嘴能达到我的目标？」",
    "a": [
     "Jet Advisor",
     "工艺模拟",
     "报告",
     "Smart Chart"
    ],
    "c": 0,
    "e": "工艺模拟说明一项改动的效果。",
    "sc": 0
   },
   {
    "q": "这些工具会超出测量范围计算吗？",
    "a": [
     "不会，从不",
     "会，总是",
     "仅限超级用户",
     "仅限 ATY"
    ],
    "c": 0,
    "e": "所以 Advisor 有时找不到结果——这时请放宽限制。",
    "sc": 0
   },
   {
    "q": "排名中的 ✗ 表示什么？",
    "a": [
     "未达到该目标",
     "喷嘴被锁定",
     "没有试验",
     "用气太多"
    ],
    "c": 0,
    "e": "未达到全部目标的喷嘴也会显示——带 ✗。",
    "sc": 1
   },
   {
    "q": "工艺模拟中的某个滑块是灰色的。为什么？",
    "a": [
     "该设置从未变化过",
     "你没有权限",
     "数值已保存",
     "喷嘴是新的"
    ],
    "c": 0,
    "e": "没有变化就没有结论。",
    "sc": 3
   },
   {
    "q": "「probably more」是什么意思？",
    "a": [
     "确定更多（p < 0.05）",
     "正好 +5 %",
     "可能更少",
     "未测量"
    ],
    "c": 0,
    "e": "clearly = 非常确定，tendency = 微弱迹象。",
    "sc": 4
   },
   {
    "q": "如何为某个试验打开工艺模拟？",
    "a": [
     "在 Show Experiment 中右键点击试验编号",
     "通过铃铛",
     "在 Backlog 中拖动",
     "按 F5"
    ],
    "c": 0,
    "e": "纱线、喷嘴和起点会从该试验中获取。",
    "sc": 0
   }
  ],
  "app": {
   "ja.col.air": "耗气",
   "ja.col.basis": "依据",
   "ja.col.hit": "达成概率",
   "ja.col.jet": "喷嘴",
   "ja.detail.playground": "在工艺试验场中打开",
   "ja.detail.why": "为何选此设置",
   "ja.endtiter": "终纤度",
   "ja.filaments": "单丝数",
   "ja.from": "从",
   "ja.jetType": "喷嘴类型",
   "ja.jets": "喷嘴",
   "ja.material": "材料",
   "ja.max": "最大",
   "ja.min": "最小",
   "ja.prefer": "并列时优先",
   "ja.preferAir": "耗气少",
   "ja.preferRobust": "安全余量",
   "ja.reach": "相似纱线",
   "ja.reset": "重置",
   "ja.sameMaterial": "仅相同材料",
   "ja.search": "查找喷嘴",
   "ja.settings": "机器设置",
   "ja.targets": "目标",
   "ja.title": "喷嘴顾问",
   "ja.to": "到",
   "ja.yarn": "纱线",
   "ja.yarnDb": "已有纱线",
   "ja.yarnOwn": "自定义数值",
   "nav./tools/jet-advisor": "喷嘴顾问",
   "nav./tools/process-playground": "工艺模拟",
   "pp.against": "对比",
   "pp.c1": "纱线和喷嘴",
   "pp.c2": "起始条件",
   "pp.c3": "更改设定",
   "pp.c4": "结果",
   "pp.col.based": "依据",
   "pp.col.change": "变化（95% 范围）",
   "pp.col.goal": "目标",
   "pp.col.label": "实验室数值",
   "pp.col.start": "起点（估计）",
   "pp.col.statement": "结论",
   "pp.find": "查找设定",
   "pp.goal.down": "更低",
   "pp.goal.up": "更高",
   "pp.main": "主要",
   "pp.notVaried": "该纱线和喷嘴未改变此参数——无法给出结论",
   "pp.reset": "回到起点",
   "pp.tabChart": "图表",
   "pp.tabSugg": "建议",
   "pp.takeTrial": "从试验中选取…",
   "pp.title": "工艺模拟",
   "pp.varied": "变化",
   "tl.openPlayground": "在工艺模拟中打开 {trial}…"
  }
 }
};
