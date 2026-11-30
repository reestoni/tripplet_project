window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Anforderungs-Hub & Quick Scan",
   "lead": "Quick Scan findet die Versuche, die eine Liste von Anforderungen erfüllen – z. B. «PES um 167 dtex, möglichst viele Knoten, tiefer CV» – und sortiert sie nach einem Score. Fünf Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit zehn erfundenen Versuchen und Demo-Feldnamen. Gefiltert und gerechnet wird nach denselben Regeln wie in TrippleT. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowBack": "Zurück zum Anforderungs-Hub.",
   "nowFilterAdded": "Filter hinzugefügt – Bereich eintragen.",
   "nowTargetAdded": "Ziel hinzugefügt – Art wählen: Muss, Gewichtet oder Distanz.",
   "nowType_must": "Muss: der Wert muss im Bereich liegen.",
   "nowType_weighted": "Gewichtet: zählt in den Score – Ziel, Richtung und Gewicht eintragen.",
   "nowType_distance": "Distanz: wird nur angezeigt; der Wert muss vorhanden sein.",
   "nowLookup": "Auswahl übernommen.",
   "nowAdhoc": "In TrippleT wäre das Feld jetzt in der Liste.",
   "nowRank": "Die Rangliste zeigt den Score als Balken.",
   "nowOpen": "In TrippleT öffnet sich jetzt die Serie «{s}».",
   "nowMissing": "Bei «{f}» fehlt noch ein Wert.",
   "nowRun": "{n} Treffer.",
   "nowRunFirst": "Zuerst «Quick Scan starten».",
   "nowLoaded": "Regelsatz «{s}» geladen – jetzt starten.",
   "nowHubTile": "Die Kachel öffnet Quick Scan.",
   "nowFilterStart": "Füge den Filter Material hinzu, wähle PES und starte. Ändere dann Titer auf «zwischen 150 und 170».",
   "nowTargetStart": "Starte. Ändere dann das Gewicht, die Richtung oder füge «CV knots» als zweites Ziel hinzu.",
   "nowResultsStart": "Klicke auf «Score-Rangliste» oder eine Zeile.",
   "nowSetsStart": "Klicke «Laden» und lade einen Regelsatz."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Was macht Quick Scan?",
    "text": "Im Anforderungs-Hub öffnest du Quick Scan. Links stehen die Filter und Ziele, rechts die passenden Versuche – die besten zuerst. Klicke auf die Nummern.",
    "steps": [
     "Seitenleiste → Werkzeuge → Anforderungs-Hub → Quick Scan.",
     "Filter und Ziele eintragen.",
     "«Quick Scan starten» und die Treffer ansehen."
    ],
    "tip": "Ein Klick auf einen Treffer öffnet seine Serie in Show Experiment.",
    "spots": {
     "tile": {
      "n": "1 · Anforderungs-Hub",
      "d": "Die Startseite. Die Kachel öffnet Quick Scan."
     },
     "filters": {
      "n": "2 · Filter",
      "d": "Immer Muss: Nur Versuche, die alle Filter erfüllen, kommen in Frage."
     },
     "targets": {
      "n": "3 · Ziele",
      "d": "Was gut sein soll: als Muss, gewichtet (zählt in den Score) oder als Distanz (nur anzeigen)."
     },
     "run": {
      "n": "4 · Starten",
      "d": "Sucht die Versuche und rechnet den Score."
     },
     "results": {
      "n": "5 · Resultate",
      "d": "Die Treffer, sortiert nach Score. Höchstens 500."
     },
     "lookup": {
      "n": "Auswahl",
      "d": "Die gewünschten Werte ankreuzen. Keine Auswahl = alle."
     },
     "adhoc": {
      "n": "Eigenes Feld",
      "d": "Tabelle und Spalte wählen, optional Beschriftung und Einheit. Das Feld wird beim Speichern eines Regelsatzes fest eingetragen."
     },
     "sets": {
      "n": "Regelsätze",
      "d": "Gespeicherte Suchen. «Laden» übernimmt Filter und Ziele."
     },
     "sqlbox": {
      "n": "Abfrage-Übersicht",
      "d": "Womit der letzte Scan gesucht hat: Art, Feld, Bereich, Richtung und Gewicht."
     }
    }
   },
   {
    "k": "Filter",
    "title": "Filter setzen (Übung)",
    "text": "Ein Filter grenzt ein: z. B. Titer genau 167 oder zwischen 150 und 170, Material nur PES. Alle Filter müssen gleichzeitig stimmen.",
    "steps": [
     "«+ Filter hinzufügen …» und ein Feld wählen.",
     "Vergleich (=, >=, <=, zwischen) und Werte eintragen.",
     "Bei Auswahlfeldern auf «Alle / Auswahl» klicken und ankreuzen."
    ],
    "tip": "Titer und Filamente starten mit «=», andere Felder mit «zwischen». Messwerte haben ein «@»-Feld: die Spannung, bei der gemessen wurde.",
    "spots": {
     "filter": {
      "n": "1 · Filter-Zeile",
      "d": "Feld, Vergleich und Werte. ✕ entfernt die Zeile."
     },
     "run": {
      "n": "2 · Starten",
      "d": "Fehlt ein Wert, sagt TrippleT es dir."
     },
     "clear": {
      "n": "3 · Alles leeren",
      "d": "Entfernt alle Filter und Ziele."
     },
     "lookup": {
      "n": "Auswahl",
      "d": "Die gewünschten Werte ankreuzen. Keine Auswahl = alle."
     },
     "adhoc": {
      "n": "Eigenes Feld",
      "d": "Tabelle und Spalte wählen, optional Beschriftung und Einheit. Das Feld wird beim Speichern eines Regelsatzes fest eingetragen."
     },
     "sets": {
      "n": "Regelsätze",
      "d": "Gespeicherte Suchen. «Laden» übernimmt Filter und Ziele."
     },
     "sqlbox": {
      "n": "Abfrage-Übersicht",
      "d": "Womit der letzte Scan gesucht hat: Art, Feld, Bereich, Richtung und Gewicht."
     }
    }
   },
   {
    "k": "Ziele",
    "title": "Ziele und Score (Übung)",
    "text": "Ziele sagen, was «gut» ist. Gewichtete Ziele ergeben den Score: Pro Ziel 0–100 %, gemittelt mit den Gewichten.",
    "steps": [
     "Ziel hinzufügen und Bereich eintragen – er ist die Skala.",
     "Art «Gewichtet», Ziel und Richtung wählen.",
     "Gewicht: wie wichtig im Vergleich zu den anderen Zielen."
    ],
    "tip": "Höher ist besser: ab dem Zielwert 100 %, am unteren Rand 0 %. Tiefer ist besser: umgekehrt. Genau treffen: 100 % beim Ziel, weniger je weiter weg. Versuche ohne Wert für ein gewichtetes oder Distanz-Ziel fallen weg.",
    "spots": {
     "addtarget": {
      "n": "1 · Ziel hinzufügen",
      "d": "Auch Messwerte (z. B. Knoten pro Meter, CV) – mit Spannung «@»."
     },
     "type": {
      "n": "2 · Art und Gewichtung",
      "d": "Muss / Gewichtet / Distanz. Bei Gewichtet: Ziel, Richtung, Gewicht."
     },
     "score": {
      "n": "3 · Score",
      "d": "Grün ab 80 %, orange ab 50 %, sonst rot. Gleicher Score: sortiert nach Experiment."
     },
     "lookup": {
      "n": "Auswahl",
      "d": "Die gewünschten Werte ankreuzen. Keine Auswahl = alle."
     },
     "adhoc": {
      "n": "Eigenes Feld",
      "d": "Tabelle und Spalte wählen, optional Beschriftung und Einheit. Das Feld wird beim Speichern eines Regelsatzes fest eingetragen."
     },
     "sets": {
      "n": "Regelsätze",
      "d": "Gespeicherte Suchen. «Laden» übernimmt Filter und Ziele."
     },
     "sqlbox": {
      "n": "Abfrage-Übersicht",
      "d": "Womit der letzte Scan gesucht hat: Art, Feld, Bereich, Richtung und Gewicht."
     }
    }
   },
   {
    "k": "Treffer",
    "title": "Treffer lesen (Übung)",
    "text": "Die Tabelle zeigt Score, Experiment, Versuch, Serie, Düse, Garn und die Werte deiner Ziele. Die Score-Rangliste zeigt dasselbe als Balken.",
    "steps": [
     "Tabelle oder Score-Rangliste wählen.",
     "Zeile anklicken: die Serie öffnet sich.",
     "«Abfrage-Übersicht» zeigt, womit gesucht wurde."
    ],
    "tip": "Auf dem Handy erscheint pro Versuch eine Karte; Antippen öffnet die Serie.",
    "spots": {
     "table": {
      "n": "1 · Tabelle",
      "d": "Ein Versuch pro Zeile; die letzten Spalten sind die Werte deiner Ziele."
     },
     "rank": {
      "n": "2 · Tabelle / Score-Rangliste",
      "d": "Die Rangliste gibt es, sobald ein Ziel gewichtet ist."
     },
     "sql": {
      "n": "3 · Abfrage-Übersicht",
      "d": "Filter, Ziele und Gewichte des letzten Scans – gut zum Nachvollziehen."
     },
     "lookup": {
      "n": "Auswahl",
      "d": "Die gewünschten Werte ankreuzen. Keine Auswahl = alle."
     },
     "adhoc": {
      "n": "Eigenes Feld",
      "d": "Tabelle und Spalte wählen, optional Beschriftung und Einheit. Das Feld wird beim Speichern eines Regelsatzes fest eingetragen."
     },
     "sets": {
      "n": "Regelsätze",
      "d": "Gespeicherte Suchen. «Laden» übernimmt Filter und Ziele."
     },
     "sqlbox": {
      "n": "Abfrage-Übersicht",
      "d": "Womit der letzte Scan gesucht hat: Art, Feld, Bereich, Richtung und Gewicht."
     }
    }
   },
   {
    "k": "Regelsätze",
    "title": "Regelsätze und eigene Felder (Übung)",
    "text": "Eine gute Suche speicherst du als Regelsatz und lädst sie später wieder. Fehlt ein Feld in der Liste, nimmst du ein eigenes Feld aus der Datenbank.",
    "steps": [
     "«Speichern»: Name und Beschreibung.",
     "«Laden»: Regelsatz wählen.",
     "«Eigenes Feld aus der Datenbank …»: Tabelle und Spalte wählen."
    ],
    "tip": "Regelsätze sehen alle mit Zugang zum Anforderungs-Hub. Ausgewählte Werte von Auswahlfeldern (z. B. Material) werden nicht mitgespeichert – nach dem Laden neu ankreuzen.",
    "spots": {
     "save": {
      "n": "1 · Speichern",
      "d": "Speichert alle Filter und Ziele als neuen Regelsatz."
     },
     "load": {
      "n": "2 · Laden",
      "d": "Liste der Regelsätze; dort auch «Löschen»."
     },
     "custom": {
      "n": "3 · Eigenes Feld",
      "d": "Ganz unten in der Liste: jedes erlaubte Feld der Datenbank. Beim Speichern wird es fest eingetragen."
     },
     "lookup": {
      "n": "Auswahl",
      "d": "Die gewünschten Werte ankreuzen. Keine Auswahl = alle."
     },
     "adhoc": {
      "n": "Eigenes Feld",
      "d": "Tabelle und Spalte wählen, optional Beschriftung und Einheit. Das Feld wird beim Speichern eines Regelsatzes fest eingetragen."
     },
     "sets": {
      "n": "Regelsätze",
      "d": "Gespeicherte Suchen. «Laden» übernimmt Filter und Ziele."
     },
     "sqlbox": {
      "n": "Abfrage-Übersicht",
      "d": "Womit der letzte Scan gesucht hat: Art, Feld, Bereich, Richtung und Gewicht."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was gilt für Filter?",
    "a": [
     "Sie sind immer Muss",
     "Sie zählen in den Score",
     "Sie werden nur angezeigt",
     "Sie gelten nur für den ersten Versuch"
    ],
    "c": 0,
    "e": "Ein Versuch muss alle Filter erfüllen.",
    "sc": 1
   },
   {
    "q": "Welche Ziel-Art zählt in den Score?",
    "a": [
     "Gewichtet",
     "Muss",
     "Distanz",
     "Keine"
    ],
    "c": 0,
    "e": "Muss filtert, Distanz zeigt nur an.",
    "sc": 2
   },
   {
    "q": "Ziel «Knoten/m zwischen 90 und 130, höher ist besser, Ziel 120». Ein Versuch hat 125. Score dieses Ziels?",
    "a": [
     "100 %",
     "0 %",
     "50 %",
     "96 %"
    ],
    "c": 0,
    "e": "Ab dem Zielwert gibt es 100 %.",
    "sc": 2
   },
   {
    "q": "Ein Versuch hat für ein gewichtetes Ziel keinen Messwert. Was passiert?",
    "a": [
     "Er fällt aus den Treffern",
     "Er bekommt 100 %",
     "Er bekommt 50 %",
     "Er kommt ganz nach oben"
    ],
    "c": 0,
    "e": "Auch der Wert 0 zählt als fehlend.",
    "sc": 2
   },
   {
    "q": "Wie öffnest du die Serie eines Treffers?",
    "a": [
     "Zeile anklicken",
     "Doppelklick auf den Score",
     "Über die Abfrage-Übersicht",
     "Gar nicht"
    ],
    "c": 0,
    "e": "Sie öffnet sich in Show Experiment.",
    "sc": 3
   },
   {
    "q": "Was wird beim Speichern eines Regelsatzes nicht mitgespeichert?",
    "a": [
     "Die angekreuzten Werte von Auswahlfeldern",
     "Die Gewichte",
     "Die Bereiche",
     "Die Filter"
    ],
    "c": 0,
    "e": "Nach dem Laden neu ankreuzen.",
    "sc": 4
   }
  ],
  "app": {
   "nav./tools/requirement-hub": "Anforderungs-Hub",
   "qs.addFilter": "+ Filter hinzufügen …",
   "qs.addTarget": "+ Ziel hinzufügen …",
   "qs.adhocHint": "Tabelle und Spalte wählen. Das Feld wird direkt verwendet und beim Speichern eines Regelsatzes automatisch registriert.",
   "qs.adhocTitle": "Eigenes Feld aus der Datenbank",
   "qs.allSel": "Alle / Auswahl",
   "qs.between": "zwischen",
   "qs.cancel": "Abbrechen",
   "qs.clear": "Alles leeren",
   "qs.col.experiment": "Experiment",
   "qs.col.fil": "Fil.",
   "qs.col.jet": "Düse",
   "qs.col.score": "Score %",
   "qs.col.series": "Serie",
   "qs.col.titer": "Titer",
   "qs.col.trial": "Versuch #",
   "qs.col.yarn": "Garn",
   "qs.column": "Spalte",
   "qs.custom": "Eigenes Feld aus der Datenbank …",
   "qs.delete": "Löschen",
   "qs.deleteQ": "Regelsatz «{name}» wirklich löschen?",
   "qs.desc": "Beschreibung (optional)",
   "qs.dir.exact": "genau treffen",
   "qs.dir.higher": "höher ist besser",
   "qs.dir.lower": "tiefer ist besser",
   "qs.direction": "Richtung:",
   "qs.err.empty": "Bitte mindestens einen Filter oder ein Ziel ausfüllen.",
   "qs.err.name_missing": "Bitte einen Namen eingeben.",
   "qs.ft": "Filter & Ziele",
   "qs.goal": "Ziel:",
   "qs.goalPh": "Zielwert",
   "qs.hub": "Anforderungs-Hub",
   "qs.hubText": "Versuche finden, die einen Satz von Anforderungen erfüllen.",
   "qs.labelF": "Bezeichnung",
   "qs.labelPh": "leer = Spaltenname",
   "qs.load": "Laden",
   "qs.loadTip": "Gespeicherten Regelsatz laden",
   "qs.loadTitle": "Regelsatz laden",
   "qs.nDistance": "{n} Distanz",
   "qs.nSel": "{n} gewählt",
   "qs.nWeighted": "{n} gewichtet",
   "qs.name": "Name",
   "qs.namePh": "z.B. DTY 167f48 Standard",
   "qs.noHits": "Keine Treffer gefunden.",
   "qs.none": "Keine",
   "qs.ok": "OK",
   "qs.openTip": "Klick: Serie öffnen",
   "qs.quickScanText": "Filter und Ziele ausfüllen – sofort die besten Versuche.",
   "qs.remove": "Entfernen",
   "qs.results": "Resultate",
   "qs.resultsN": "Resultate – {n} Treffer",
   "qs.run": "Quick Scan starten",
   "qs.save": "Speichern",
   "qs.saveTip": "Aktuellen Regelsatz speichern",
   "qs.saveTitle": "Regelsatz speichern",
   "qs.saved": "«{name}» wurde gespeichert ({n} Regeln).",
   "qs.search": "Suchen…",
   "qs.secFilter": "FILTER (immer Muss)",
   "qs.secTarget": "ZIELE (Muss / Gewichtet / Distanz)",
   "qs.select": "{f} – auswählen",
   "qs.sql": "Abfrage-Übersicht",
   "qs.sqlTip": "Was der letzte Scan verwendet hat (Filter, Ziele, Gewichte)",
   "qs.start": "Filter und Ziele wählen, dann starten.",
   "qs.status": "{n} Versuch(e) · {f} Filter · {tg} Ziel(e)",
   "qs.tabRank": "Score-Rangliste",
   "qs.tabTable": "Tabelle",
   "qs.table": "Tabelle",
   "qs.tensionTip": "Spannung, bei der der Wert gemessen ist",
   "qs.title": "Quick Scan",
   "qs.to": "bis",
   "qs.type.distance": "Distanz",
   "qs.type.must": "Muss",
   "qs.type.weighted": "Gewichtet",
   "qs.typeTip": "Muss = muss im Bereich liegen, Gewichtet = zählt zum Score, Distanz = nur angezeigt (Wert muss vorhanden sein)",
   "qs.unit": "Einheit",
   "qs.value": "Wert",
   "qs.weight": "Gewicht:"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Requirement Hub & Quick Scan",
   "lead": "Quick Scan finds the trials that fulfil a list of requirements – e.g. \"PES around 167 dtex, as many knots as possible, low CV\" – and sorts them by a score. Five scenes with exercises.",
   "note": "Recreated view with ten invented trials and demo field names. Filtering and scoring follow the same rules as TrippleT. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowBack": "Back to the Requirement Hub.",
   "nowFilterAdded": "Filter added – enter the range.",
   "nowTargetAdded": "Target added – choose the kind: must, weighted or distance.",
   "nowType_must": "Must: the value has to be in the range.",
   "nowType_weighted": "Weighted: counts into the score – enter goal, direction and weight.",
   "nowType_distance": "Distance: only shown; the value must exist.",
   "nowLookup": "Selection taken over.",
   "nowAdhoc": "In TrippleT the field would now be in the list.",
   "nowRank": "The ranking shows the score as bars.",
   "nowOpen": "In TrippleT the series \"{s}\" would open now.",
   "nowMissing": "A value is still missing for \"{f}\".",
   "nowRun": "{n} hits.",
   "nowRunFirst": "First \"Run Quick Scan\".",
   "nowLoaded": "Ruleset \"{s}\" loaded – now run it.",
   "nowHubTile": "The tile opens Quick Scan.",
   "nowFilterStart": "Add the filter Material, choose PES and run. Then change Titer to \"between 150 and 170\".",
   "nowTargetStart": "Run. Then change the weight, the direction or add \"CV knots\" as a second target.",
   "nowResultsStart": "Click \"Score ranking\" or a row.",
   "nowSetsStart": "Click \"Load\" and load a ruleset."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "What does Quick Scan do?",
    "text": "You open Quick Scan in the Requirement Hub. On the left the filters and targets, on the right the matching trials – the best first. Click the numbers.",
    "steps": [
     "Sidebar → Tools → Requirement Hub → Quick Scan.",
     "Enter filters and targets.",
     "\"Run Quick Scan\" and look at the hits."
    ],
    "tip": "A click on a hit opens its series in Show Experiment.",
    "spots": {
     "tile": {
      "n": "1 · Requirement Hub",
      "d": "The start page. The tile opens Quick Scan."
     },
     "filters": {
      "n": "2 · Filters",
      "d": "Always must: only trials that meet all filters are considered."
     },
     "targets": {
      "n": "3 · Targets",
      "d": "What should be good: as must, weighted (counts into the score) or distance (only shown)."
     },
     "run": {
      "n": "4 · Run",
      "d": "Finds the trials and computes the score."
     },
     "results": {
      "n": "5 · Results",
      "d": "The hits, sorted by score. At most 500."
     },
     "lookup": {
      "n": "Selection",
      "d": "Tick the values you want. No selection = all."
     },
     "adhoc": {
      "n": "Custom field",
      "d": "Choose table and column, optionally label and unit. Saving a ruleset registers the field for good."
     },
     "sets": {
      "n": "Rulesets",
      "d": "Saved searches. \"Load\" takes over filters and targets."
     },
     "sqlbox": {
      "n": "Query overview",
      "d": "What the last scan searched with: kind, field, range, direction and weight."
     }
    }
   },
   {
    "k": "Filters",
    "title": "Set filters (exercise)",
    "text": "A filter narrows down: e.g. titer exactly 167 or between 150 and 170, material only PES. All filters must be true at the same time.",
    "steps": [
     "\"+ Add filter …\" and choose a field.",
     "Enter the comparison (=, >=, <=, between) and values.",
     "For choice fields click \"All / selection\" and tick."
    ],
    "tip": "Titer and filaments start with \"=\", other fields with \"between\". Measured values have an \"@\" field: the tension the value was measured at.",
    "spots": {
     "filter": {
      "n": "1 · Filter row",
      "d": "Field, comparison and values. ✕ removes the row."
     },
     "run": {
      "n": "2 · Run",
      "d": "If a value is missing, TrippleT tells you."
     },
     "clear": {
      "n": "3 · Clear all",
      "d": "Removes all filters and targets."
     },
     "lookup": {
      "n": "Selection",
      "d": "Tick the values you want. No selection = all."
     },
     "adhoc": {
      "n": "Custom field",
      "d": "Choose table and column, optionally label and unit. Saving a ruleset registers the field for good."
     },
     "sets": {
      "n": "Rulesets",
      "d": "Saved searches. \"Load\" takes over filters and targets."
     },
     "sqlbox": {
      "n": "Query overview",
      "d": "What the last scan searched with: kind, field, range, direction and weight."
     }
    }
   },
   {
    "k": "Targets",
    "title": "Targets and score (exercise)",
    "text": "Targets say what is \"good\". Weighted targets make the score: 0–100 % per target, averaged with the weights.",
    "steps": [
     "Add a target and enter a range – it is the scale.",
     "Kind \"Weighted\", choose goal and direction.",
     "Weight: how important compared with the other targets."
    ],
    "tip": "Higher is better: 100 % from the goal, 0 % at the lower edge. Lower is better: the other way round. Hit exactly: 100 % at the goal, less the further away. Trials without a value for a weighted or distance target drop out.",
    "spots": {
     "addtarget": {
      "n": "1 · Add target",
      "d": "Also measured values (e.g. knots per metre, CV) – with tension \"@\"."
     },
     "type": {
      "n": "2 · Kind and weighting",
      "d": "Must / weighted / distance. For weighted: goal, direction, weight."
     },
     "score": {
      "n": "3 · Score",
      "d": "Green from 80 %, orange from 50 %, else red. Same score: sorted by experiment."
     },
     "lookup": {
      "n": "Selection",
      "d": "Tick the values you want. No selection = all."
     },
     "adhoc": {
      "n": "Custom field",
      "d": "Choose table and column, optionally label and unit. Saving a ruleset registers the field for good."
     },
     "sets": {
      "n": "Rulesets",
      "d": "Saved searches. \"Load\" takes over filters and targets."
     },
     "sqlbox": {
      "n": "Query overview",
      "d": "What the last scan searched with: kind, field, range, direction and weight."
     }
    }
   },
   {
    "k": "Hits",
    "title": "Read the hits (exercise)",
    "text": "The table shows score, experiment, trial, series, jet, yarn and the values of your targets. The score ranking shows the same as bars.",
    "steps": [
     "Choose table or score ranking.",
     "Click a row: the series opens.",
     "\"Query overview\" shows what was searched for."
    ],
    "tip": "On the phone there is one card per trial; tapping opens the series.",
    "spots": {
     "table": {
      "n": "1 · Table",
      "d": "One trial per row; the last columns are the values of your targets."
     },
     "rank": {
      "n": "2 · Table / score ranking",
      "d": "The ranking exists as soon as one target is weighted."
     },
     "sql": {
      "n": "3 · Query overview",
      "d": "Filters, targets and weights of the last scan – good to retrace it."
     },
     "lookup": {
      "n": "Selection",
      "d": "Tick the values you want. No selection = all."
     },
     "adhoc": {
      "n": "Custom field",
      "d": "Choose table and column, optionally label and unit. Saving a ruleset registers the field for good."
     },
     "sets": {
      "n": "Rulesets",
      "d": "Saved searches. \"Load\" takes over filters and targets."
     },
     "sqlbox": {
      "n": "Query overview",
      "d": "What the last scan searched with: kind, field, range, direction and weight."
     }
    }
   },
   {
    "k": "Rulesets",
    "title": "Rulesets and custom fields (exercise)",
    "text": "You save a good search as a ruleset and load it again later. If a field is missing from the list, you take a custom field from the database.",
    "steps": [
     "\"Save\": name and description.",
     "\"Load\": choose a ruleset.",
     "\"Custom field from the database …\": choose table and column."
    ],
    "tip": "Everyone with access to the Requirement Hub sees the rulesets. Ticked values of choice fields (e.g. material) are not saved – tick them again after loading.",
    "spots": {
     "save": {
      "n": "1 · Save",
      "d": "Saves all filters and targets as a new ruleset."
     },
     "load": {
      "n": "2 · Load",
      "d": "List of rulesets; \"Delete\" is there too."
     },
     "custom": {
      "n": "3 · Custom field",
      "d": "At the bottom of the list: any allowed field of the database. Saving registers it for good."
     },
     "lookup": {
      "n": "Selection",
      "d": "Tick the values you want. No selection = all."
     },
     "adhoc": {
      "n": "Custom field",
      "d": "Choose table and column, optionally label and unit. Saving a ruleset registers the field for good."
     },
     "sets": {
      "n": "Rulesets",
      "d": "Saved searches. \"Load\" takes over filters and targets."
     },
     "sqlbox": {
      "n": "Query overview",
      "d": "What the last scan searched with: kind, field, range, direction and weight."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What is true for filters?",
    "a": [
     "They are always must",
     "They count into the score",
     "They are only shown",
     "They only apply to the first trial"
    ],
    "c": 0,
    "e": "A trial must meet all filters.",
    "sc": 1
   },
   {
    "q": "Which kind of target counts into the score?",
    "a": [
     "Weighted",
     "Must",
     "Distance",
     "None"
    ],
    "c": 0,
    "e": "Must filters, distance only shows.",
    "sc": 2
   },
   {
    "q": "Target \"knots/m between 90 and 130, higher is better, goal 120\". A trial has 125. Score of this target?",
    "a": [
     "100 %",
     "0 %",
     "50 %",
     "96 %"
    ],
    "c": 0,
    "e": "From the goal on it is 100 %.",
    "sc": 2
   },
   {
    "q": "A trial has no measured value for a weighted target. What happens?",
    "a": [
     "It drops out of the hits",
     "It gets 100 %",
     "It gets 50 %",
     "It goes to the top"
    ],
    "c": 0,
    "e": "The value 0 also counts as missing.",
    "sc": 2
   },
   {
    "q": "How do you open the series of a hit?",
    "a": [
     "Click the row",
     "Double-click the score",
     "Via the query overview",
     "Not possible"
    ],
    "c": 0,
    "e": "It opens in Show Experiment.",
    "sc": 3
   },
   {
    "q": "What is not saved with a ruleset?",
    "a": [
     "The ticked values of choice fields",
     "The weights",
     "The ranges",
     "The filters"
    ],
    "c": 0,
    "e": "Tick them again after loading.",
    "sc": 4
   }
  ],
  "app": {
   "nav./tools/requirement-hub": "Requirement Hub",
   "qs.addFilter": "+ Add filter …",
   "qs.addTarget": "+ Add target …",
   "qs.adhocHint": "Choose a table and column. The field is used directly and registered automatically when you save a ruleset.",
   "qs.adhocTitle": "Custom field from the database",
   "qs.allSel": "All / selection",
   "qs.between": "between",
   "qs.cancel": "Cancel",
   "qs.clear": "Clear all",
   "qs.col.experiment": "Experiment",
   "qs.col.fil": "Fil.",
   "qs.col.jet": "Jet",
   "qs.col.score": "Score %",
   "qs.col.series": "Series",
   "qs.col.titer": "Titer",
   "qs.col.trial": "Trial #",
   "qs.col.yarn": "Yarn",
   "qs.column": "Column",
   "qs.custom": "Custom field from the database …",
   "qs.delete": "Delete",
   "qs.deleteQ": "Really delete ruleset «{name}»?",
   "qs.desc": "Description (optional)",
   "qs.dir.exact": "hit exactly",
   "qs.dir.higher": "higher is better",
   "qs.dir.lower": "lower is better",
   "qs.direction": "Direction:",
   "qs.err.empty": "Please enter at least one filter or target.",
   "qs.err.name_missing": "Please enter a name.",
   "qs.ft": "Filter & Targets",
   "qs.goal": "Goal:",
   "qs.goalPh": "target",
   "qs.hub": "Requirement Hub",
   "qs.hubText": "Find the trials that fulfil a set of requirements.",
   "qs.labelF": "Label",
   "qs.labelPh": "empty = column name",
   "qs.load": "Load",
   "qs.loadTip": "Load a saved ruleset",
   "qs.loadTitle": "Load ruleset",
   "qs.nDistance": "{n} distance",
   "qs.nSel": "{n} selected",
   "qs.nWeighted": "{n} weighted",
   "qs.name": "Name",
   "qs.namePh": "e.g. DTY 167f48 standard",
   "qs.noHits": "No hits found.",
   "qs.none": "None",
   "qs.ok": "OK",
   "qs.openTip": "Click: open the series",
   "qs.quickScanText": "Fill in filters and targets – the best trials right away.",
   "qs.remove": "Remove",
   "qs.results": "Results",
   "qs.resultsN": "Results – {n} hits",
   "qs.run": "Run Quick Scan",
   "qs.save": "Save",
   "qs.saveTip": "Save the current ruleset",
   "qs.saveTitle": "Save ruleset",
   "qs.saved": "«{name}» was saved ({n} rules).",
   "qs.search": "Search…",
   "qs.secFilter": "FILTER (always must)",
   "qs.secTarget": "TARGETS (must / weighted / distance)",
   "qs.select": "{f} – select",
   "qs.sql": "Query overview",
   "qs.sqlTip": "What the last scan used (filters, targets, weights)",
   "qs.start": "Choose filters and targets, then Run.",
   "qs.status": "{n} trial(s) · {f} filter · {tg} target(s)",
   "qs.tabRank": "Score ranking",
   "qs.tabTable": "Table",
   "qs.table": "Table",
   "qs.tensionTip": "Tension the value is measured at",
   "qs.title": "Quick Scan",
   "qs.to": "to",
   "qs.type.distance": "Distance",
   "qs.type.must": "Must",
   "qs.type.weighted": "Weighted",
   "qs.typeTip": "Must = has to be in the range, Weighted = counts into the score, Distance = only shown (value must exist)",
   "qs.unit": "Unit",
   "qs.value": "Value",
   "qs.weight": "Weight:"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Centro de requisitos y Quick Scan",
   "lead": "Quick Scan encuentra los ensayos que cumplen una lista de requisitos – p. ej. «PES de unos 167 dtex, el máximo de nudos, CV bajo» – y los ordena por una puntuación. Cinco escenas con ejercicios.",
   "note": "Vista recreada con diez ensayos inventados y nombres de campo de demostración. El filtrado y la puntuación siguen las mismas reglas que TrippleT. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowBack": "Volver al centro de requisitos.",
   "nowFilterAdded": "Filtro añadido – escribe el rango.",
   "nowTargetAdded": "Objetivo añadido – elige el tipo: obligatorio, ponderado o distancia.",
   "nowType_must": "Obligatorio: el valor tiene que estar en el rango.",
   "nowType_weighted": "Ponderado: cuenta para la puntuación – escribe objetivo, dirección y peso.",
   "nowType_distance": "Distancia: solo se muestra; el valor tiene que existir.",
   "nowLookup": "Selección aplicada.",
   "nowAdhoc": "En TrippleT el campo estaría ahora en la lista.",
   "nowRank": "El ranking muestra la puntuación como barras.",
   "nowOpen": "En TrippleT se abriría ahora la serie «{s}».",
   "nowMissing": "Falta un valor en «{f}».",
   "nowRun": "{n} resultados.",
   "nowRunFirst": "Primero «Ejecutar Quick Scan».",
   "nowLoaded": "Conjunto «{s}» cargado – ahora ejecútalo.",
   "nowHubTile": "La ficha abre Quick Scan.",
   "nowFilterStart": "Añade el filtro Material, elige PES y ejecuta. Luego cambia Titer a «entre 150 y 170».",
   "nowTargetStart": "Ejecuta. Luego cambia el peso, la dirección o añade «CV knots» como segundo objetivo.",
   "nowResultsStart": "Haz clic en «Ranking de puntuación» o en una fila.",
   "nowSetsStart": "Haz clic en «Cargar» y carga un conjunto de reglas."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "¿Qué hace Quick Scan?",
    "text": "Abres Quick Scan en el centro de requisitos. A la izquierda los filtros y objetivos, a la derecha los ensayos que encajan – los mejores primero. Haz clic en los números.",
    "steps": [
     "Barra lateral → Herramientas → Centro de requisitos → Quick Scan.",
     "Escribe filtros y objetivos.",
     "«Ejecutar Quick Scan» y mira los resultados."
    ],
    "tip": "Un clic en un resultado abre su serie en Show Experiment.",
    "spots": {
     "tile": {
      "n": "1 · Centro de requisitos",
      "d": "La página de inicio. La ficha abre Quick Scan."
     },
     "filters": {
      "n": "2 · Filtros",
      "d": "Siempre obligatorios: solo cuentan los ensayos que cumplen todos los filtros."
     },
     "targets": {
      "n": "3 · Objetivos",
      "d": "Lo que debe ser bueno: obligatorio, ponderado (cuenta para la puntuación) o distancia (solo mostrar)."
     },
     "run": {
      "n": "4 · Ejecutar",
      "d": "Busca los ensayos y calcula la puntuación."
     },
     "results": {
      "n": "5 · Resultados",
      "d": "Los resultados, ordenados por puntuación. Como máximo 500."
     },
     "lookup": {
      "n": "Selección",
      "d": "Marca los valores que quieres. Sin selección = todos."
     },
     "adhoc": {
      "n": "Campo propio",
      "d": "Elige tabla y columna, opcionalmente etiqueta y unidad. Al guardar un conjunto el campo queda registrado."
     },
     "sets": {
      "n": "Conjuntos de reglas",
      "d": "Búsquedas guardadas. «Cargar» aplica filtros y objetivos."
     },
     "sqlbox": {
      "n": "Resumen de la consulta",
      "d": "Con qué buscó el último escaneo: tipo, campo, rango, dirección y peso."
     }
    }
   },
   {
    "k": "Filtros",
    "title": "Poner filtros (ejercicio)",
    "text": "Un filtro acota: p. ej. título exactamente 167 o entre 150 y 170, material solo PES. Todos los filtros deben cumplirse a la vez.",
    "steps": [
     "«+ Añadir filtro …» y elige un campo.",
     "Escribe la comparación (=, >=, <=, entre) y los valores.",
     "En campos de selección haz clic en «Todos / selección» y marca."
    ],
    "tip": "Título y filamentos empiezan con «=», los demás campos con «entre». Los valores medidos tienen un campo «@»: la tensión a la que se midió.",
    "spots": {
     "filter": {
      "n": "1 · Fila de filtro",
      "d": "Campo, comparación y valores. ✕ quita la fila."
     },
     "run": {
      "n": "2 · Ejecutar",
      "d": "Si falta un valor, TrippleT te lo dice."
     },
     "clear": {
      "n": "3 · Vaciar todo",
      "d": "Quita todos los filtros y objetivos."
     },
     "lookup": {
      "n": "Selección",
      "d": "Marca los valores que quieres. Sin selección = todos."
     },
     "adhoc": {
      "n": "Campo propio",
      "d": "Elige tabla y columna, opcionalmente etiqueta y unidad. Al guardar un conjunto el campo queda registrado."
     },
     "sets": {
      "n": "Conjuntos de reglas",
      "d": "Búsquedas guardadas. «Cargar» aplica filtros y objetivos."
     },
     "sqlbox": {
      "n": "Resumen de la consulta",
      "d": "Con qué buscó el último escaneo: tipo, campo, rango, dirección y peso."
     }
    }
   },
   {
    "k": "Objetivos",
    "title": "Objetivos y puntuación (ejercicio)",
    "text": "Los objetivos dicen qué es «bueno». Los objetivos ponderados dan la puntuación: 0–100 % por objetivo, promediado con los pesos.",
    "steps": [
     "Añade un objetivo y escribe un rango – es la escala.",
     "Tipo «Ponderado», elige objetivo y dirección.",
     "Peso: qué importancia tiene frente a los demás objetivos."
    ],
    "tip": "Más alto es mejor: 100 % desde el objetivo, 0 % en el borde inferior. Más bajo es mejor: al revés. Acertar exacto: 100 % en el objetivo, menos cuanto más lejos. Los ensayos sin valor para un objetivo ponderado o de distancia quedan fuera.",
    "spots": {
     "addtarget": {
      "n": "1 · Añadir objetivo",
      "d": "También valores medidos (p. ej. nudos por metro, CV) – con tensión «@»."
     },
     "type": {
      "n": "2 · Tipo y ponderación",
      "d": "Obligatorio / ponderado / distancia. En ponderado: objetivo, dirección, peso."
     },
     "score": {
      "n": "3 · Puntuación",
      "d": "Verde desde 80 %, naranja desde 50 %, si no rojo. Misma puntuación: ordenado por experimento."
     },
     "lookup": {
      "n": "Selección",
      "d": "Marca los valores que quieres. Sin selección = todos."
     },
     "adhoc": {
      "n": "Campo propio",
      "d": "Elige tabla y columna, opcionalmente etiqueta y unidad. Al guardar un conjunto el campo queda registrado."
     },
     "sets": {
      "n": "Conjuntos de reglas",
      "d": "Búsquedas guardadas. «Cargar» aplica filtros y objetivos."
     },
     "sqlbox": {
      "n": "Resumen de la consulta",
      "d": "Con qué buscó el último escaneo: tipo, campo, rango, dirección y peso."
     }
    }
   },
   {
    "k": "Resultados",
    "title": "Leer los resultados (ejercicio)",
    "text": "La tabla muestra puntuación, experimento, ensayo, serie, boquilla, hilo y los valores de tus objetivos. El ranking de puntuación muestra lo mismo como barras.",
    "steps": [
     "Elige tabla o ranking de puntuación.",
     "Haz clic en una fila: se abre la serie.",
     "«Resumen de la consulta» muestra con qué se buscó."
    ],
    "tip": "En el móvil aparece una tarjeta por ensayo; al tocarla se abre la serie.",
    "spots": {
     "table": {
      "n": "1 · Tabla",
      "d": "Un ensayo por fila; las últimas columnas son los valores de tus objetivos."
     },
     "rank": {
      "n": "2 · Tabla / ranking",
      "d": "El ranking existe en cuanto un objetivo es ponderado."
     },
     "sql": {
      "n": "3 · Resumen de la consulta",
      "d": "Filtros, objetivos y pesos del último escaneo – útil para entenderlo."
     },
     "lookup": {
      "n": "Selección",
      "d": "Marca los valores que quieres. Sin selección = todos."
     },
     "adhoc": {
      "n": "Campo propio",
      "d": "Elige tabla y columna, opcionalmente etiqueta y unidad. Al guardar un conjunto el campo queda registrado."
     },
     "sets": {
      "n": "Conjuntos de reglas",
      "d": "Búsquedas guardadas. «Cargar» aplica filtros y objetivos."
     },
     "sqlbox": {
      "n": "Resumen de la consulta",
      "d": "Con qué buscó el último escaneo: tipo, campo, rango, dirección y peso."
     }
    }
   },
   {
    "k": "Conjuntos",
    "title": "Conjuntos de reglas y campos propios (ejercicio)",
    "text": "Una buena búsqueda se guarda como conjunto de reglas y se vuelve a cargar más tarde. Si falta un campo en la lista, usas un campo propio de la base de datos.",
    "steps": [
     "«Guardar»: nombre y descripción.",
     "«Cargar»: elige un conjunto de reglas.",
     "«Campo propio de la base de datos …»: elige tabla y columna."
    ],
    "tip": "Todos los que tienen acceso al centro de requisitos ven los conjuntos. Los valores marcados en campos de selección (p. ej. material) no se guardan – vuelve a marcarlos tras cargar.",
    "spots": {
     "save": {
      "n": "1 · Guardar",
      "d": "Guarda todos los filtros y objetivos como conjunto nuevo."
     },
     "load": {
      "n": "2 · Cargar",
      "d": "Lista de conjuntos; ahí también «Eliminar»."
     },
     "custom": {
      "n": "3 · Campo propio",
      "d": "Al final de la lista: cualquier campo permitido de la base de datos. Al guardar queda registrado."
     },
     "lookup": {
      "n": "Selección",
      "d": "Marca los valores que quieres. Sin selección = todos."
     },
     "adhoc": {
      "n": "Campo propio",
      "d": "Elige tabla y columna, opcionalmente etiqueta y unidad. Al guardar un conjunto el campo queda registrado."
     },
     "sets": {
      "n": "Conjuntos de reglas",
      "d": "Búsquedas guardadas. «Cargar» aplica filtros y objetivos."
     },
     "sqlbox": {
      "n": "Resumen de la consulta",
      "d": "Con qué buscó el último escaneo: tipo, campo, rango, dirección y peso."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué vale para los filtros?",
    "a": [
     "Siempre son obligatorios",
     "Cuentan para la puntuación",
     "Solo se muestran",
     "Solo valen para el primer ensayo"
    ],
    "c": 0,
    "e": "Un ensayo debe cumplir todos los filtros.",
    "sc": 1
   },
   {
    "q": "¿Qué tipo de objetivo cuenta para la puntuación?",
    "a": [
     "Ponderado",
     "Obligatorio",
     "Distancia",
     "Ninguno"
    ],
    "c": 0,
    "e": "Obligatorio filtra, distancia solo muestra.",
    "sc": 2
   },
   {
    "q": "Objetivo «nudos/m entre 90 y 130, más alto es mejor, objetivo 120». Un ensayo tiene 125. ¿Puntuación de este objetivo?",
    "a": [
     "100 %",
     "0 %",
     "50 %",
     "96 %"
    ],
    "c": 0,
    "e": "A partir del objetivo es 100 %.",
    "sc": 2
   },
   {
    "q": "Un ensayo no tiene valor medido para un objetivo ponderado. ¿Qué pasa?",
    "a": [
     "Sale de los resultados",
     "Obtiene 100 %",
     "Obtiene 50 %",
     "Va arriba del todo"
    ],
    "c": 0,
    "e": "El valor 0 también cuenta como faltante.",
    "sc": 2
   },
   {
    "q": "¿Cómo abres la serie de un resultado?",
    "a": [
     "Clic en la fila",
     "Doble clic en la puntuación",
     "Desde el resumen de la consulta",
     "No se puede"
    ],
    "c": 0,
    "e": "Se abre en Show Experiment.",
    "sc": 3
   },
   {
    "q": "¿Qué no se guarda con un conjunto de reglas?",
    "a": [
     "Los valores marcados de los campos de selección",
     "Los pesos",
     "Los rangos",
     "Los filtros"
    ],
    "c": 0,
    "e": "Vuelve a marcarlos tras cargar.",
    "sc": 4
   }
  ],
  "app": {
   "nav./tools/requirement-hub": "Centro de requisitos",
   "qs.addFilter": "+ Añadir filtro …",
   "qs.addTarget": "+ Añadir objetivo …",
   "qs.adhocHint": "Elige una tabla y una columna. El campo se usa directamente y se registra automáticamente al guardar un conjunto de reglas.",
   "qs.adhocTitle": "Campo propio de la base de datos",
   "qs.allSel": "Todos / selección",
   "qs.between": "entre",
   "qs.cancel": "Cancelar",
   "qs.clear": "Vaciar todo",
   "qs.col.experiment": "Experimento",
   "qs.col.fil": "Fil.",
   "qs.col.jet": "Tobera",
   "qs.col.score": "Puntuación %",
   "qs.col.series": "Serie",
   "qs.col.titer": "Título",
   "qs.col.trial": "Ensayo #",
   "qs.col.yarn": "Hilo",
   "qs.column": "Columna",
   "qs.custom": "Campo propio de la base de datos …",
   "qs.delete": "Eliminar",
   "qs.deleteQ": "¿Eliminar de verdad el conjunto «{name}»?",
   "qs.desc": "Descripción (opcional)",
   "qs.dir.exact": "acertar exacto",
   "qs.dir.higher": "más alto es mejor",
   "qs.dir.lower": "más bajo es mejor",
   "qs.direction": "Dirección:",
   "qs.err.empty": "Introduce al menos un filtro u objetivo.",
   "qs.err.name_missing": "Introduce un nombre.",
   "qs.ft": "Filtros y objetivos",
   "qs.goal": "Objetivo:",
   "qs.goalPh": "valor",
   "qs.hub": "Centro de requisitos",
   "qs.hubText": "Encontrar los ensayos que cumplen un conjunto de requisitos.",
   "qs.labelF": "Etiqueta",
   "qs.labelPh": "vacío = nombre de columna",
   "qs.load": "Cargar",
   "qs.loadTip": "Cargar un conjunto de reglas guardado",
   "qs.loadTitle": "Cargar conjunto de reglas",
   "qs.nDistance": "{n} distancia",
   "qs.nSel": "{n} seleccionados",
   "qs.nWeighted": "{n} ponderados",
   "qs.name": "Nombre",
   "qs.namePh": "p. ej. DTY 167f48 estándar",
   "qs.noHits": "No se encontraron coincidencias.",
   "qs.none": "Ninguno",
   "qs.ok": "Aceptar",
   "qs.openTip": "Clic: abrir la serie",
   "qs.quickScanText": "Rellena filtros y objetivos – los mejores ensayos al instante.",
   "qs.remove": "Quitar",
   "qs.results": "Resultados",
   "qs.resultsN": "Resultados – {n} coincidencias",
   "qs.run": "Ejecutar Quick Scan",
   "qs.save": "Guardar",
   "qs.saveTip": "Guardar el conjunto de reglas actual",
   "qs.saveTitle": "Guardar conjunto de reglas",
   "qs.saved": "«{name}» se guardó ({n} reglas).",
   "qs.search": "Buscar…",
   "qs.secFilter": "FILTRO (siempre obligatorio)",
   "qs.secTarget": "OBJETIVOS (obligatorio / ponderado / distancia)",
   "qs.select": "{f} – seleccionar",
   "qs.sql": "Resumen de la consulta",
   "qs.sqlTip": "Lo que usó el último escaneo (filtros, objetivos, pesos)",
   "qs.start": "Elige filtros y objetivos y ejecuta.",
   "qs.status": "{n} ensayo(s) · {f} filtro(s) · {tg} objetivo(s)",
   "qs.tabRank": "Ranking de puntuación",
   "qs.tabTable": "Tabla",
   "qs.table": "Tabla",
   "qs.tensionTip": "Tensión a la que se mide el valor",
   "qs.title": "Quick Scan",
   "qs.to": "a",
   "qs.type.distance": "Distancia",
   "qs.type.must": "Obligatorio",
   "qs.type.weighted": "Ponderado",
   "qs.typeTip": "Obligatorio = debe estar en el rango, Ponderado = cuenta para la puntuación, Distancia = solo se muestra (el valor debe existir)",
   "qs.unit": "Unidad",
   "qs.value": "Valor",
   "qs.weight": "Peso:"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "需求中心与快速扫描",
   "lead": "快速扫描会找出满足一组要求的试验——例如「PES 约 167 dtex、结点尽量多、CV 低」——并按得分排序。共五个场景，含练习。",
   "note": "仿制界面，含十个虚构试验和演示字段名。筛选和得分计算与 TrippleT 规则相同。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowBack": "返回需求中心。",
   "nowFilterAdded": "已添加筛选——填写范围。",
   "nowTargetAdded": "已添加目标——选择类型：必须、加权或距离。",
   "nowType_must": "必须：数值必须在范围内。",
   "nowType_weighted": "加权：计入得分——填写目标、方向和权重。",
   "nowType_distance": "距离：只显示；数值必须存在。",
   "nowLookup": "已采用所选值。",
   "nowAdhoc": "在 TrippleT 中，该字段现在会出现在列表里。",
   "nowRank": "排名以条形显示得分。",
   "nowOpen": "在 TrippleT 中，现在会打开系列「{s}」。",
   "nowMissing": "「{f}」还缺少一个值。",
   "nowRun": "{n} 个结果。",
   "nowRunFirst": "请先「运行快速扫描」。",
   "nowLoaded": "已加载规则集「{s}」——现在运行。",
   "nowHubTile": "该方块会打开快速扫描。",
   "nowFilterStart": "添加筛选 Material，选择 PES 并运行。然后把 Titer 改为「介于 150 和 170」。",
   "nowTargetStart": "运行。然后修改权重、方向，或添加「CV knots」作为第二个目标。",
   "nowResultsStart": "点击「得分排名」或某一行。",
   "nowSetsStart": "点击「加载」并加载一个规则集。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "快速扫描做什么？",
    "text": "在需求中心中打开快速扫描。左侧是筛选和目标，右侧是匹配的试验——最好的排在前面。请点击编号。",
    "steps": [
     "侧边栏 → 工具 → 需求中心 → 快速扫描。",
     "填写筛选和目标。",
     "「运行快速扫描」并查看结果。"
    ],
    "tip": "点击某个结果会在 Show Experiment 中打开它的系列。",
    "spots": {
     "tile": {
      "n": "1 · 需求中心",
      "d": "起始页。该方块会打开快速扫描。"
     },
     "filters": {
      "n": "2 · 筛选",
      "d": "始终为必须：只有满足所有筛选的试验才会入选。"
     },
     "targets": {
      "n": "3 · 目标",
      "d": "希望表现好的方面：必须、加权（计入得分）或距离（只显示）。"
     },
     "run": {
      "n": "4 · 运行",
      "d": "查找试验并计算得分。"
     },
     "results": {
      "n": "5 · 结果",
      "d": "按得分排序的结果，最多 500 个。"
     },
     "lookup": {
      "n": "选择",
      "d": "勾选需要的值。不选 = 全部。"
     },
     "adhoc": {
      "n": "自定义字段",
      "d": "选择表和列，可选标签和单位。保存规则集时会正式登记该字段。"
     },
     "sets": {
      "n": "规则集",
      "d": "已保存的搜索。「加载」会采用其中的筛选和目标。"
     },
     "sqlbox": {
      "n": "查询概览",
      "d": "上次扫描的依据：类型、字段、范围、方向和权重。"
     }
    }
   },
   {
    "k": "筛选",
    "title": "设置筛选（练习）",
    "text": "筛选用来缩小范围：例如纤度正好 167 或介于 150 和 170 之间，材料只要 PES。所有筛选必须同时满足。",
    "steps": [
     "「+ 添加筛选 …」并选择字段。",
     "填写比较方式（=、>=、<=、介于）和数值。",
     "对于选择型字段，点击「全部 / 选择」并勾选。"
    ],
    "tip": "纤度和单丝数默认用「=」，其他字段默认用「介于」。测量值有一个「@」字段：测量时的张力。",
    "spots": {
     "filter": {
      "n": "1 · 筛选行",
      "d": "字段、比较方式和数值。✕ 删除该行。"
     },
     "run": {
      "n": "2 · 运行",
      "d": "缺少数值时 TrippleT 会提示你。"
     },
     "clear": {
      "n": "3 · 全部清除",
      "d": "删除所有筛选和目标。"
     },
     "lookup": {
      "n": "选择",
      "d": "勾选需要的值。不选 = 全部。"
     },
     "adhoc": {
      "n": "自定义字段",
      "d": "选择表和列，可选标签和单位。保存规则集时会正式登记该字段。"
     },
     "sets": {
      "n": "规则集",
      "d": "已保存的搜索。「加载」会采用其中的筛选和目标。"
     },
     "sqlbox": {
      "n": "查询概览",
      "d": "上次扫描的依据：类型、字段、范围、方向和权重。"
     }
    }
   },
   {
    "k": "目标",
    "title": "目标与得分（练习）",
    "text": "目标说明什么是「好」。加权目标产生得分：每个目标 0–100 %，再按权重平均。",
    "steps": [
     "添加目标并填写范围——范围就是标尺。",
     "类型选「加权」，选择目标值和方向。",
     "权重：相对于其他目标有多重要。"
    ],
    "tip": "越高越好：达到目标值即 100 %，在下限为 0 %。越低越好：相反。精确命中：在目标值处 100 %，离得越远越低。对加权或距离目标没有数值的试验会被排除。",
    "spots": {
     "addtarget": {
      "n": "1 · 添加目标",
      "d": "也可以是测量值（例如每米结点数、CV）——带张力「@」。"
     },
     "type": {
      "n": "2 · 类型与加权",
      "d": "必须 / 加权 / 距离。加权时：目标、方向、权重。"
     },
     "score": {
      "n": "3 · 得分",
      "d": "80 % 起为绿色，50 % 起为橙色，否则为红色。得分相同时按实验排序。"
     },
     "lookup": {
      "n": "选择",
      "d": "勾选需要的值。不选 = 全部。"
     },
     "adhoc": {
      "n": "自定义字段",
      "d": "选择表和列，可选标签和单位。保存规则集时会正式登记该字段。"
     },
     "sets": {
      "n": "规则集",
      "d": "已保存的搜索。「加载」会采用其中的筛选和目标。"
     },
     "sqlbox": {
      "n": "查询概览",
      "d": "上次扫描的依据：类型、字段、范围、方向和权重。"
     }
    }
   },
   {
    "k": "结果",
    "title": "阅读结果（练习）",
    "text": "表格显示得分、实验、试验、系列、喷嘴、纱线以及目标的数值。得分排名以条形显示相同内容。",
    "steps": [
     "选择表格或得分排名。",
     "点击某一行：打开该系列。",
     "「查询概览」显示搜索依据。"
    ],
    "tip": "手机上每个试验显示为一张卡片；点按即可打开系列。",
    "spots": {
     "table": {
      "n": "1 · 表格",
      "d": "每行一个试验；最后几列是目标的数值。"
     },
     "rank": {
      "n": "2 · 表格 / 得分排名",
      "d": "只要有一个目标是加权的，就有排名。"
     },
     "sql": {
      "n": "3 · 查询概览",
      "d": "上次扫描的筛选、目标和权重——便于回溯。"
     },
     "lookup": {
      "n": "选择",
      "d": "勾选需要的值。不选 = 全部。"
     },
     "adhoc": {
      "n": "自定义字段",
      "d": "选择表和列，可选标签和单位。保存规则集时会正式登记该字段。"
     },
     "sets": {
      "n": "规则集",
      "d": "已保存的搜索。「加载」会采用其中的筛选和目标。"
     },
     "sqlbox": {
      "n": "查询概览",
      "d": "上次扫描的依据：类型、字段、范围、方向和权重。"
     }
    }
   },
   {
    "k": "规则集",
    "title": "规则集与自定义字段（练习）",
    "text": "好的搜索可以保存为规则集，以后再加载。如果列表中缺少某个字段，可使用数据库中的自定义字段。",
    "steps": [
     "「保存」：名称和说明。",
     "「加载」：选择规则集。",
     "「数据库自定义字段 …」：选择表和列。"
    ],
    "tip": "所有能访问需求中心的人都能看到规则集。选择型字段（例如材料）的勾选值不会保存——加载后重新勾选。",
    "spots": {
     "save": {
      "n": "1 · 保存",
      "d": "把所有筛选和目标保存为新的规则集。"
     },
     "load": {
      "n": "2 · 加载",
      "d": "规则集列表；也可在这里「删除」。"
     },
     "custom": {
      "n": "3 · 自定义字段",
      "d": "在列表最下方：数据库中任何允许的字段。保存时会被正式登记。"
     },
     "lookup": {
      "n": "选择",
      "d": "勾选需要的值。不选 = 全部。"
     },
     "adhoc": {
      "n": "自定义字段",
      "d": "选择表和列，可选标签和单位。保存规则集时会正式登记该字段。"
     },
     "sets": {
      "n": "规则集",
      "d": "已保存的搜索。「加载」会采用其中的筛选和目标。"
     },
     "sqlbox": {
      "n": "查询概览",
      "d": "上次扫描的依据：类型、字段、范围、方向和权重。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "筛选有什么特点？",
    "a": [
     "始终为必须",
     "计入得分",
     "只显示",
     "只适用于第一个试验"
    ],
    "c": 0,
    "e": "试验必须满足所有筛选。",
    "sc": 1
   },
   {
    "q": "哪种目标计入得分？",
    "a": [
     "加权",
     "必须",
     "距离",
     "都不计入"
    ],
    "c": 0,
    "e": "必须用于筛选，距离只显示。",
    "sc": 2
   },
   {
    "q": "目标「每米结点数介于 90 和 130，越高越好，目标 120」。某试验为 125。该目标得分是多少？",
    "a": [
     "100 %",
     "0 %",
     "50 %",
     "96 %"
    ],
    "c": 0,
    "e": "达到目标值即为 100 %。",
    "sc": 2
   },
   {
    "q": "某试验在一个加权目标上没有测量值。会怎样？",
    "a": [
     "被排除出结果",
     "得到 100 %",
     "得到 50 %",
     "排到最前"
    ],
    "c": 0,
    "e": "数值 0 也视为缺失。",
    "sc": 2
   },
   {
    "q": "如何打开某个结果的系列？",
    "a": [
     "点击该行",
     "双击得分",
     "通过查询概览",
     "无法打开"
    ],
    "c": 0,
    "e": "会在 Show Experiment 中打开。",
    "sc": 3
   },
   {
    "q": "保存规则集时什么不会被保存？",
    "a": [
     "选择型字段的勾选值",
     "权重",
     "范围",
     "筛选"
    ],
    "c": 0,
    "e": "加载后重新勾选。",
    "sc": 4
   }
  ],
  "app": {
   "nav./tools/requirement-hub": "需求中心",
   "qs.addFilter": "+ 添加筛选 …",
   "qs.addTarget": "+ 添加目标 …",
   "qs.adhocHint": "选择表和列。该字段将直接使用，并在保存规则集时自动注册。",
   "qs.adhocTitle": "数据库自定义字段",
   "qs.allSel": "全部 / 选择",
   "qs.between": "介于",
   "qs.cancel": "取消",
   "qs.clear": "全部清除",
   "qs.col.experiment": "实验",
   "qs.col.fil": "根数",
   "qs.col.jet": "喷嘴",
   "qs.col.score": "得分 %",
   "qs.col.series": "系列",
   "qs.col.titer": "纤度",
   "qs.col.trial": "试验号",
   "qs.col.yarn": "纱线",
   "qs.column": "列",
   "qs.custom": "数据库自定义字段 …",
   "qs.delete": "删除",
   "qs.deleteQ": "确定删除规则集“{name}”？",
   "qs.desc": "说明（可选）",
   "qs.dir.exact": "精确命中",
   "qs.dir.higher": "越高越好",
   "qs.dir.lower": "越低越好",
   "qs.direction": "方向：",
   "qs.err.empty": "请至少填写一个筛选或目标。",
   "qs.err.name_missing": "请输入名称。",
   "qs.ft": "筛选与目标",
   "qs.goal": "目标：",
   "qs.goalPh": "目标值",
   "qs.hub": "需求中心",
   "qs.hubText": "查找满足一组要求的试验。",
   "qs.labelF": "名称",
   "qs.labelPh": "空 = 列名",
   "qs.load": "加载",
   "qs.loadTip": "加载已保存的规则集",
   "qs.loadTitle": "加载规则集",
   "qs.nDistance": "{n} 个距离",
   "qs.nSel": "已选 {n} 个",
   "qs.nWeighted": "{n} 个加权",
   "qs.name": "名称",
   "qs.namePh": "例如 DTY 167f48 标准",
   "qs.noHits": "未找到结果。",
   "qs.none": "无",
   "qs.ok": "确定",
   "qs.openTip": "点击：打开系列",
   "qs.quickScanText": "填写筛选条件和目标——立即得到最佳试验。",
   "qs.remove": "删除",
   "qs.results": "结果",
   "qs.resultsN": "结果 – {n} 条",
   "qs.run": "运行快速扫描",
   "qs.save": "保存",
   "qs.saveTip": "保存当前规则集",
   "qs.saveTitle": "保存规则集",
   "qs.saved": "已保存“{name}”（{n} 条规则）。",
   "qs.search": "搜索…",
   "qs.secFilter": "筛选（始终必须）",
   "qs.secTarget": "目标（必须 / 加权 / 距离）",
   "qs.select": "{f} – 选择",
   "qs.sql": "查询概览",
   "qs.sqlTip": "上次扫描使用的内容（筛选、目标、权重）",
   "qs.start": "选择筛选和目标，然后运行。",
   "qs.status": "{n} 个试验 · {f} 个筛选 · {tg} 个目标",
   "qs.tabRank": "得分排名",
   "qs.tabTable": "表格",
   "qs.table": "表",
   "qs.tensionTip": "测量该数值时的张力",
   "qs.title": "快速扫描",
   "qs.to": "至",
   "qs.type.distance": "距离",
   "qs.type.must": "必须",
   "qs.type.weighted": "加权",
   "qs.typeTip": "必须 = 必须在范围内，加权 = 计入得分，距离 = 仅显示（数值必须存在）",
   "qs.unit": "单位",
   "qs.value": "数值",
   "qs.weight": "权重："
  }
 }
};
