window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Schneller arbeiten in Show Experiment",
   "lead": "Für Fortgeschrittene: viele Zellen auf einmal wählen, mit Excel hin und her kopieren, eine Zeile füllen, Versuche kopieren und alle Versuche mit einer Referenz oder einem Ziel vergleichen. Sechs Szenen, fast alle zum Ausprobieren.",
   "note": "Nachgebaute Ansicht mit erfundenen Werten; der Vergleich ist vereinfacht. In diesem Tutorial wird nichts gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nSel": "{n} Zelle(n) ausgewählt",
   "nowSelect": "Ziehe mit der Maus über mehrere Zellen. Umschalt+Klick wählt ein Rechteck, Strg+Klick fügt einzelne Zellen dazu.",
   "clipLabel": "Zwischenablage (so kommt es in Excel an – Tab zwischen Spalten, neue Zeile pro Zeile):",
   "nowCopyStart": "Zellen wählen und Strg+C drücken. Dann eine Zelle wählen und Strg+V. Entf leert die Auswahl.",
   "nowCopied": "Kopiert – unten siehst du, was in der Zwischenablage liegt.",
   "nowPasted": "{n} Wert(e) eingefügt, ab der gewählten Zelle oben links. Gelb = noch nicht gespeichert.",
   "nowCleared": "Die gewählten Zellen sind leer (gelb, noch nicht gespeichert).",
   "nowUndo": "Rückgängig gemacht.",
   "nowFillStart": "Rechtsklick auf einen Wert in einer Zeile, dann «Zeile füllen…».",
   "nowFillMenu": "Wähle «Zeile füllen…».",
   "nowFilled": "Gefüllt: Die Zellen sind gelb, bis du speicherst.",
   "nowCopyTrialsStart": "Hake Versuche an, wähle wie oft, und schau auf die Tabelle unten und den Knopf.",
   "nowCopyTrials": "Jetzt würden {n} neue Versuche angelegt.",
   "nowCompareStart": "Wähle pro Wert eine Richtung und eine Toleranz. Das Ergebnis rechnet sofort neu.",
   "nowCompared": "Grün = erfüllt, rot = nicht erfüllt. ✓ nur, wenn alle gewählten Kriterien erfüllt sind.",
   "noteDemo": "Demo: Fadenbruch nach 10 min, Wert mit Vorsicht lesen.",
   "keys": [
    [
     "Enter / Tab",
     "Wert übernehmen"
    ],
    [
     "Esc",
     "Eingabe abbrechen"
    ],
    [
     "Pfeiltasten",
     "Zelle wechseln"
    ],
    [
     "Strg+C / Strg+V",
     "Kopieren / Einfügen (auch mit Excel)"
    ],
    [
     "Entf",
     "Gewählte Zellen leeren"
    ],
    [
     "Strg+Z",
     "Rückgängig"
    ],
    [
     "Strg+S",
     "Speichern"
    ],
    [
     "F5",
     "Alles neu aus der Datenbank"
    ],
    [
     "Strg + Mausrad",
     "Tabellen-Zoom"
    ]
   ]
  },
  "scenes": [
   {
    "k": "Auswählen",
    "title": "Viele Zellen auf einmal wählen (Übung)",
    "text": "Alles Weitere – Kopieren, Leeren, Einfügen – beginnt mit einer Auswahl. Probier die drei Arten aus.",
    "steps": [
     "Mit gedrückter Maus über mehrere Zellen ziehen.",
     "Umschalt+Klick: Rechteck von der ersten Zelle bis hier.",
     "Strg+Klick: einzelne Zellen dazu oder weg."
    ],
    "tip": "Die Auswahl gilt pro Reiter. Ein einfacher Klick wählt wieder nur eine Zelle.",
    "spots": {
     "click": {
      "n": "Zelle",
      "d": "Ein Klick wählt sie. Lostippen ändert den Wert (siehe Tutorial «Show Experiment»)."
     },
     "counter": {
      "n": "Zähler",
      "d": "Wie viele Zellen gewählt sind (nur in dieser Übung)."
     }
    }
   },
   {
    "k": "Kopieren & Einfügen",
    "title": "Kopieren, Einfügen, Leeren (Übung)",
    "text": "Strg+C kopiert die Auswahl so, dass Excel sie versteht. Strg+V fügt ab der gewählten Zelle oben links ein – auch Werte, die du in Excel kopiert hast.",
    "steps": [
     "Zellen wählen, Strg+C.",
     "Eine Zielzelle wählen, Strg+V.",
     "Entf oder Rücktaste leert alle gewählten Zellen. Strg+Z macht rückgängig."
    ],
    "tip": "Passt etwas nicht (Zelle nicht bearbeitbar, Wert nicht in der Liste), sagt TrippleT, wie viele Werte übersprungen wurden.",
    "spots": {
     "clip": {
      "n": "Zwischenablage",
      "d": "So sehen kopierte Zellen aus: Spalten mit Tab getrennt, jede Zeile neu. Genau das liest Excel."
     },
     "undo": {
      "n": "Rückgängig",
      "d": "Nimmt die letzte ungespeicherte Änderung zurück (Strg+Z)."
     }
    }
   },
   {
    "k": "Zeile füllen",
    "title": "Eine Zeile füllen (Übung)",
    "text": "Derselbe Wert für viele Versuche? Rechtsklick auf einen Wert, «Zeile füllen…», Wert und Bereich wählen.",
    "steps": [
     "Rechtsklick auf einen Wert der Zeile.",
     "«Zeile füllen…» wählen.",
     "Wert, «Von Versuch» und «bis Versuch» setzen, dann «Füllen»."
    ],
    "tip": "In Maschinendaten kannst du zusätzlich die Plies wählen. Die Zellen werden gelb – gespeichert wird erst mit Speichern.",
    "spots": {
     "row": {
      "n": "Zeile",
      "d": "Jede Zeile ist ein Feld. «Zeile füllen» trägt einen Wert über mehrere Versuche ein."
     },
     "menuitem": {
      "n": "Zeile füllen…",
      "d": "Öffnet den Dialog für Wert und Versuchsbereich."
     },
     "range": {
      "n": "Bereich",
      "d": "Von welchem bis zu welchem Versuch (in Spaltenreihenfolge)."
     }
    }
   },
   {
    "k": "Versuche kopieren",
    "title": "Versuche kopieren (Übung)",
    "text": "Neue Versuche aus bestehenden machen – z. B. dieselben Einstellungen mit anderem Druck. Probier die Schritte aus und schau, wie sich Tabelle und Knopf ändern.",
    "steps": [
     "Versuche anhaken (Umschalt+Klick = ganzer Bereich).",
     "Wie oft, und ob als Block oder jeder Versuch hintereinander.",
     "Labormaschinen wählen, in der Tabelle Werte anpassen, dann kopieren."
    ],
    "tip": "Kopiert werden Maschineneinstellungen und Plies. Laborwerte und Fadenspannungen vor/nach der Düse bleiben leer.",
    "spots": {
     "which": {
      "n": "1 · Welche Versuche?",
      "d": "Die Vorlagen. Umschalt+Klick hakt einen ganzen Bereich an oder ab."
     },
     "often": {
      "n": "2 · Wie oft?",
      "d": "Block wiederholen: V2, V3, V2, V3. Jeder Versuch hintereinander: V2, V2, V3, V3."
     },
     "labs": {
      "n": "3 · Labormaschinen",
      "d": "Angehakt = die Kopie bekommt eine leere Zeile dieser Labormaschine. Abhaken, was du nicht misst."
     },
     "result": {
      "n": "4 · Ergebnis",
      "d": "Eine Zeile pro neuem Versuch. Werte kannst du hier vor dem Kopieren ändern."
     },
     "go": {
      "n": "Kopieren",
      "d": "Legt die Versuche an. Der Knopf zeigt, wie viele es werden."
     }
    }
   },
   {
    "k": "Vergleichen",
    "title": "Mit Referenz oder Ziel vergleichen (Übung)",
    "text": "«vs Ref / Ziel» vergleicht alle Versuche mit einem Referenzmuster oder mit eigenen Zielwerten. Ändere Richtung und Toleranz und schau aufs Ergebnis.",
    "steps": [
     "Vergleich mit Referenzmuster oder eigenen Zielen wählen.",
     "Pro Wert eine Richtung (höher, tiefer, nahe) und eine Toleranz in %.",
     "Ergebnis lesen: ✓ = alle Kriterien erfüllt."
    ],
    "tip": "In der App führt ein Doppelklick auf einen Versuch im Ergebnis direkt zu seiner Spalte in den Maschinendaten.",
    "spots": {
     "with": {
      "n": "1 · Vergleichen mit",
      "d": "Ein Referenzmuster der Serie oder eigene Zielwerte (ohne Referenz)."
     },
     "criteria": {
      "n": "2 · Kriterien",
      "d": "Richtung und Toleranz pro Wert. Ohne Richtung zählt der Wert nicht. Ein fehlender Wert besteht nicht."
     },
     "result": {
      "n": "3 · Ergebnis",
      "d": "Pro Versuch und Wert grün oder rot, rechts erfüllt ✓ oder nicht ✗."
     }
    }
   },
   {
    "k": "Notizen & Tasten",
    "title": "Notizen, Verlauf und Tastenkürzel",
    "text": "Notizen hängen an einem Wert, der Verlauf zeigt jede Änderung. Unten die wichtigsten Tasten auf einen Blick.",
    "steps": [
     "Rechtsklick auf einen Wert → «Notiz hinzufügen…».",
     "Rechtsklick → «Änderungsverlauf…» zeigt wer, wann, alt → neu.",
     "Tasten unten merken – sie sparen viel Zeit."
    ],
    "tip": "Hat sich ein Wert nach der Notiz geändert, steht bei der Notiz «Wert seither geändert».",
    "spots": {
     "notes": {
      "n": "1 · Notiz",
      "d": "Das violette Dreieck zeigt sie an. Alle Notizen siehst du auch im Reiter «Notizen»."
     },
     "history": {
      "n": "2 · Änderungsverlauf",
      "d": "Wer hat wann von was auf was geändert. Aufgezeichnet seit Oktober 2026."
     },
     "keys": {
      "n": "3 · Tasten",
      "d": "Die wichtigsten Kürzel in Show Experiment."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wie wählst du ein Rechteck von Zellen?",
    "a": [
     "Erste Zelle klicken, dann Umschalt+Klick auf die letzte",
     "Doppelklick",
     "Rechtsklick",
     "F5"
    ],
    "c": 0,
    "e": "Oder mit gedrückter Maus darüber ziehen.",
    "sc": 0
   },
   {
    "q": "Wohin fügt Strg+V die Werte ein?",
    "a": [
     "Ab der gewählten Zelle oben links",
     "Immer in die erste Spalte",
     "In eine neue Serie",
     "In die Notizen"
    ],
    "c": 0,
    "e": "Die Werte landen ab der Zelle oben links der Auswahl.",
    "sc": 1
   },
   {
    "q": "Du willst denselben Wert in V002 bis V004. Was ist am schnellsten?",
    "a": [
     "Rechtsklick → Zeile füllen…",
     "Jeden Wert einzeln tippen",
     "Versuche kopieren",
     "Neues Experiment"
    ],
    "c": 0,
    "e": "«Zeile füllen» trägt einen Wert über einen Versuchsbereich ein.",
    "sc": 2
   },
   {
    "q": "Was übernimmt «Versuche kopieren» NICHT?",
    "a": [
     "Laborwerte",
     "Maschineneinstellungen",
     "Plies",
     "Düse"
    ],
    "c": 0,
    "e": "Laborwerte und Fadenspannungen vor/nach der Düse bleiben leer.",
    "sc": 3
   },
   {
    "q": "«Block wiederholen» mit V2, V3 und 2-mal ergibt …",
    "a": [
     "V2, V3, V2, V3",
     "V2, V2, V3, V3",
     "V2, V3",
     "V4, V5"
    ],
    "c": 0,
    "e": "«Jeder Versuch hintereinander» ergäbe V2, V2, V3, V3.",
    "sc": 3
   },
   {
    "q": "Wann zeigt der Vergleich ✓ für einen Versuch?",
    "a": [
     "Wenn alle gewählten Kriterien erfüllt sind",
     "Wenn ein Kriterium erfüllt ist",
     "Immer bei der Referenz",
     "Wenn er gespeichert ist"
    ],
    "c": 0,
    "e": "Ein fehlender Wert besteht nicht.",
    "sc": 4
   }
  ],
  "app": {
   "cm.addNote": "Notiz hinzufügen",
   "cm.addNoteMenu": "Notiz hinzufügen…",
   "cm.cancel": "Abbrechen",
   "cm.clear": "Leeren (Entf)",
   "cm.copy": "Kopieren (Strg+C)",
   "cm.fill": "Füllen",
   "cm.fillHint": "Die Zellen werden gelb – gespeichert wird erst mit Save (Strg+S).",
   "cm.fillRow": "Zeile füllen…",
   "cm.fillTitle": "Zeile füllen – {row}",
   "cm.fromTrial": "Von Versuch",
   "cm.hNew": "Neuer Wert",
   "cm.hOld": "Alter Wert",
   "cm.hParam": "Parameter",
   "cm.hWhen": "Wann",
   "cm.hWho": "Wer",
   "cm.history": "Änderungsverlauf…",
   "cm.historyTitle": "Änderungsverlauf – {where}",
   "cm.notesTitle": "Notizen – {where}",
   "cm.toTrial": "bis Versuch",
   "cm.value": "Wert",
   "ed.hint": "Wert anklicken und lostippen (Enter/Tab = übernehmen, Esc = abbrechen). Rechtsklick für mehr.",
   "ed.pasteSkipped": "{n} Werte eingefügt, {skipped} übersprungen (nicht änderbar oder nicht in der Liste).",
   "ed.save": "Speichern ({n})",
   "ed.undo": "Rückgängig",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Maschinendaten",
   "tab.titer": "Titer",
   "tl.allFields": "Alle Felder zeigen",
   "tl.cmpClose": "nahe ≈",
   "tl.cmpDir": "Richtung",
   "tl.cmpHigher": "höher ↑",
   "tl.cmpHint": "Pro Kennwert eine Richtung (höher / tiefer / nahe) und eine Toleranz in % der Referenz wählen. Ein fehlender Wert gilt als nicht bestanden.",
   "tl.cmpLower": "tiefer ↓",
   "tl.cmpMetric": "Kennwert",
   "tl.cmpOnlyPass": "Nur Versuche, die alle Kriterien erfüllen",
   "tl.cmpOwn": "Eigene Zielwerte (ohne Referenz)",
   "tl.cmpPassed": "Bestanden",
   "tl.cmpRefSample": "Referenzmuster",
   "tl.cmpShort": "vs Ref / Ziel",
   "tl.cmpTarget": "Ziel",
   "tl.cmpTitle": "Vergleich mit Ref / Ziel",
   "tl.cmpTol": "Tol. %",
   "tl.cmpWith": "Vergleichen mit:",
   "tl.copiedInfo": "Kopiert: Maschineneinstellungen und Plies. Leer: Laborwerte und Fadenspannungen vor/nach der Düse.",
   "tl.copyN": "{n} Versuche kopieren",
   "tl.copyShort": "Versuche kopieren",
   "tl.copyTitle": "Versuche kopieren",
   "tl.eachInRow": "Jeden Versuch hintereinander",
   "tl.from": "Von",
   "tl.howOften": "Wie oft?",
   "tl.labsHint": "Angehakt = die Kopie bekommt eine leere Zeile dieser Labormaschine (wie der Quellversuch). Abhaken, was du nicht messen wirst.",
   "tl.new": "Neu",
   "tl.repeatBlock": "Block wiederholen",
   "tl.result": "Ergebnis – Werte können vor dem Kopieren geändert werden",
   "tl.shiftHint": "Tipp: Umschalt+Klick markiert einen ganzen Bereich.",
   "tl.whichLabs": "Welche Labormaschinen bekommen die Kopien?",
   "tl.whichTrials": "Welche Versuche?"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Work faster in Show Experiment",
   "lead": "For advanced users: select many cells at once, copy back and forth with Excel, fill a row, copy trials and compare all trials with a reference or a target. Six scenes, nearly all to try out.",
   "note": "Re-drawn screen with invented values; the comparison is simplified. Nothing is saved in this tutorial.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "nSel": "{n} cell(s) selected",
   "nowSelect": "Drag the mouse over several cells. Shift+click selects a rectangle, Ctrl+click adds single cells.",
   "clipLabel": "Clipboard (this is how it arrives in Excel – Tab between columns, a new line per row):",
   "nowCopyStart": "Select cells and press Ctrl+C. Then select a cell and press Ctrl+V. Delete empties the selection.",
   "nowCopied": "Copied – below you see what is on the clipboard.",
   "nowPasted": "{n} value(s) pasted, from the selected top-left cell. Yellow = not saved yet.",
   "nowCleared": "The selected cells are empty (yellow, not saved yet).",
   "nowUndo": "Undone.",
   "nowFillStart": "Right-click a value in a row, then «Fill row…».",
   "nowFillMenu": "Choose «Fill row…».",
   "nowFilled": "Filled: the cells are yellow until you save.",
   "nowCopyTrialsStart": "Tick trials, choose how often, and watch the table below and the button.",
   "nowCopyTrials": "Now {n} new trials would be created.",
   "nowCompareStart": "Choose a direction and a tolerance per value. The result recalculates at once.",
   "nowCompared": "Green = met, red = not met. ✓ only when all chosen criteria are met.",
   "noteDemo": "Demo: yarn break after 10 min, read the value with care.",
   "keys": [
    [
     "Enter / Tab",
     "Take over the value"
    ],
    [
     "Esc",
     "Cancel the input"
    ],
    [
     "Arrow keys",
     "Move to another cell"
    ],
    [
     "Ctrl+C / Ctrl+V",
     "Copy / paste (also with Excel)"
    ],
    [
     "Delete",
     "Empty the selected cells"
    ],
    [
     "Ctrl+Z",
     "Undo"
    ],
    [
     "Ctrl+S",
     "Save"
    ],
    [
     "F5",
     "Everything again from the database"
    ],
    [
     "Ctrl + mouse wheel",
     "Table zoom"
    ]
   ]
  },
  "scenes": [
   {
    "k": "Select",
    "title": "Select many cells at once (practice)",
    "text": "Everything else – copying, emptying, pasting – starts with a selection. Try the three ways.",
    "steps": [
     "Drag over several cells with the mouse button held.",
     "Shift+click: rectangle from the first cell to here.",
     "Ctrl+click: add or remove single cells."
    ],
    "tip": "The selection applies per tab. A plain click selects just one cell again.",
    "spots": {
     "click": {
      "n": "Cell",
      "d": "A click selects it. Typing changes the value (see the «Show Experiment» tutorial)."
     },
     "counter": {
      "n": "Counter",
      "d": "How many cells are selected (only in this practice)."
     }
    }
   },
   {
    "k": "Copy & paste",
    "title": "Copy, paste, empty (practice)",
    "text": "Ctrl+C copies the selection so that Excel understands it. Ctrl+V pastes from the selected top-left cell – also values you copied in Excel.",
    "steps": [
     "Select cells, Ctrl+C.",
     "Select a target cell, Ctrl+V.",
     "Delete or Backspace empties all selected cells. Ctrl+Z undoes."
    ],
    "tip": "If something does not fit (cell not editable, value not in the list), TrippleT says how many values were skipped.",
    "spots": {
     "clip": {
      "n": "Clipboard",
      "d": "This is what copied cells look like: columns separated by Tab, each row on a new line. Exactly what Excel reads."
     },
     "undo": {
      "n": "Undo",
      "d": "Takes back the last unsaved change (Ctrl+Z)."
     }
    }
   },
   {
    "k": "Fill row",
    "title": "Fill a row (practice)",
    "text": "The same value for many trials? Right-click a value, «Fill row…», choose value and range.",
    "steps": [
     "Right-click a value of the row.",
     "Choose «Fill row…».",
     "Set value, «From trial» and «to trial», then «Fill»."
    ],
    "tip": "In Machine Data you can also choose the plies. The cells turn yellow – only Save stores them.",
    "spots": {
     "row": {
      "n": "Row",
      "d": "Each row is a field. «Fill row» enters one value across several trials."
     },
     "menuitem": {
      "n": "Fill row…",
      "d": "Opens the dialog for value and trial range."
     },
     "range": {
      "n": "Range",
      "d": "From which to which trial (in column order)."
     }
    }
   },
   {
    "k": "Copy trials",
    "title": "Copy trials (practice)",
    "text": "Make new trials from existing ones – e.g. the same settings with another pressure. Try the steps and watch the table and the button change.",
    "steps": [
     "Tick trials (Shift+click = a whole range).",
     "How often, and as a block or each trial in a row.",
     "Choose lab machines, adjust values in the table, then copy."
    ],
    "tip": "Machine settings and plies are copied. Lab values and yarn tensions before/after the jet stay empty.",
    "spots": {
     "which": {
      "n": "1 · Which trials?",
      "d": "The templates. Shift+click ticks or unticks a whole range."
     },
     "often": {
      "n": "2 · How often?",
      "d": "Repeat the block: V2, V3, V2, V3. Each trial in a row: V2, V2, V3, V3."
     },
     "labs": {
      "n": "3 · Lab machines",
      "d": "Ticked = the copy gets an empty row of this lab machine. Untick what you will not measure."
     },
     "result": {
      "n": "4 · Result",
      "d": "One row per new trial. You can change values here before copying."
     },
     "go": {
      "n": "Copy",
      "d": "Creates the trials. The button shows how many."
     }
    }
   },
   {
    "k": "Compare",
    "title": "Compare with a reference or target (practice)",
    "text": "«vs Ref / Target» compares all trials with a reference sample or with your own target values. Change direction and tolerance and look at the result.",
    "steps": [
     "Choose comparison with a reference sample or own targets.",
     "Per value a direction (higher, lower, close) and a tolerance in %.",
     "Read the result: ✓ = all criteria met."
    ],
    "tip": "In the app, double-clicking a trial in the result takes you straight to its column in Machine Data.",
    "spots": {
     "with": {
      "n": "1 · Compare with",
      "d": "A reference sample of the series or own target values (no reference)."
     },
     "criteria": {
      "n": "2 · Criteria",
      "d": "Direction and tolerance per value. Without a direction the value does not count. A missing value does not pass."
     },
     "result": {
      "n": "3 · Result",
      "d": "Green or red per trial and value, on the right met ✓ or not ✗."
     }
    }
   },
   {
    "k": "Notes & keys",
    "title": "Notes, history and shortcuts",
    "text": "Notes are attached to a value, the history shows every change. Below are the most important keys at a glance.",
    "steps": [
     "Right-click a value → «Add note…».",
     "Right-click → «Change history…» shows who, when, old → new.",
     "Remember the keys below – they save a lot of time."
    ],
    "tip": "If a value changed after the note was written, the note says «value changed since».",
    "spots": {
     "notes": {
      "n": "1 · Note",
      "d": "The violet triangle shows it. You see all notes in the «Notes» tab too."
     },
     "history": {
      "n": "2 · Change history",
      "d": "Who changed what, when, from what to what. Recorded since October 2026."
     },
     "keys": {
      "n": "3 · Keys",
      "d": "The most important shortcuts in Show Experiment."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "How do you select a rectangle of cells?",
    "a": [
     "Click the first cell, then Shift+click the last",
     "Double-click",
     "Right-click",
     "F5"
    ],
    "c": 0,
    "e": "Or drag over them with the mouse button held.",
    "sc": 0
   },
   {
    "q": "Where does Ctrl+V paste the values?",
    "a": [
     "From the selected top-left cell",
     "Always into the first column",
     "Into a new series",
     "Into the notes"
    ],
    "c": 0,
    "e": "The values land from the top-left cell of the selection.",
    "sc": 1
   },
   {
    "q": "You want the same value in V002 to V004. What is fastest?",
    "a": [
     "Right-click → Fill row…",
     "Type every value",
     "Copy trials",
     "New Experiment"
    ],
    "c": 0,
    "e": "«Fill row» enters one value across a range of trials.",
    "sc": 2
   },
   {
    "q": "What does «Copy trials» NOT take over?",
    "a": [
     "Lab values",
     "Machine settings",
     "Plies",
     "Jet"
    ],
    "c": 0,
    "e": "Lab values and yarn tensions before/after the jet stay empty.",
    "sc": 3
   },
   {
    "q": "«Repeat the block» with V2, V3 and 2 times gives …",
    "a": [
     "V2, V3, V2, V3",
     "V2, V2, V3, V3",
     "V2, V3",
     "V4, V5"
    ],
    "c": 0,
    "e": "«Each trial in a row» would give V2, V2, V3, V3.",
    "sc": 3
   },
   {
    "q": "When does the comparison show ✓ for a trial?",
    "a": [
     "When all chosen criteria are met",
     "When one criterion is met",
     "Always for the reference",
     "When it is saved"
    ],
    "c": 0,
    "e": "A missing value does not pass.",
    "sc": 4
   }
  ],
  "app": {
   "cm.addNote": "Add note",
   "cm.addNoteMenu": "Add note…",
   "cm.cancel": "Cancel",
   "cm.clear": "Clear (Delete)",
   "cm.copy": "Copy (Ctrl+C)",
   "cm.fill": "Fill",
   "cm.fillHint": "The cells turn yellow – nothing is saved until you click Save (Ctrl+S).",
   "cm.fillRow": "Fill row…",
   "cm.fillTitle": "Fill row – {row}",
   "cm.fromTrial": "From trial",
   "cm.hNew": "New value",
   "cm.hOld": "Old value",
   "cm.hParam": "Parameter",
   "cm.hWhen": "When",
   "cm.hWho": "Who",
   "cm.history": "Change history…",
   "cm.historyTitle": "Change history – {where}",
   "cm.notesTitle": "Notes – {where}",
   "cm.toTrial": "to trial",
   "cm.value": "Value",
   "ed.hint": "Click a value and type to change it (Enter/Tab = take over, Esc = cancel). Right-click for more.",
   "ed.pasteSkipped": "{n} values pasted, {skipped} skipped (not editable or not in the list).",
   "ed.save": "Save ({n})",
   "ed.undo": "Undo",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Machine Data",
   "tab.titer": "Titer",
   "tl.allFields": "Show all fields",
   "tl.cmpClose": "close ≈",
   "tl.cmpDir": "Direction",
   "tl.cmpHigher": "higher ↑",
   "tl.cmpHint": "Choose a direction per value (higher / lower / close) and a tolerance in % of the reference. A missing value does not pass.",
   "tl.cmpLower": "lower ↓",
   "tl.cmpMetric": "Value",
   "tl.cmpOnlyPass": "Only trials that meet all criteria",
   "tl.cmpOwn": "Own targets (no reference)",
   "tl.cmpPassed": "Passed",
   "tl.cmpRefSample": "reference sample",
   "tl.cmpShort": "vs Ref / Target",
   "tl.cmpTarget": "Target",
   "tl.cmpTitle": "Compare with Ref / Target",
   "tl.cmpTol": "Tol. %",
   "tl.cmpWith": "Compare with:",
   "tl.copiedInfo": "Copied: machine settings and plies. Empty: lab values and yarn tensions before/after the jet.",
   "tl.copyN": "Copy {n} trials",
   "tl.copyShort": "Copy trials",
   "tl.copyTitle": "Copy trials",
   "tl.eachInRow": "Each trial in a row",
   "tl.from": "From",
   "tl.howOften": "How often?",
   "tl.labsHint": "Ticked = the copy gets an empty row of this lab machine (like the source trial). Untick what you will not measure.",
   "tl.new": "New",
   "tl.repeatBlock": "Repeat the block",
   "tl.result": "Result – you can change values before copying",
   "tl.shiftHint": "Tip: Shift+click a checkbox to check or uncheck a whole range.",
   "tl.whichLabs": "Which lab machines do the copies get?",
   "tl.whichTrials": "Which trials?"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Trabajar más rápido en Show Experiment",
   "lead": "Para usuarios avanzados: elegir muchas celdas a la vez, copiar de ida y vuelta con Excel, rellenar una fila, copiar ensayos y comparar todos los ensayos con una referencia o un objetivo. Seis escenas, casi todas para probar.",
   "note": "Pantalla redibujada con valores inventados; la comparación está simplificada. En este tutorial no se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "nSel": "{n} celda(s) seleccionada(s)",
   "nowSelect": "Arrastra el ratón sobre varias celdas. Mayús+clic elige un rectángulo, Ctrl+clic añade celdas sueltas.",
   "clipLabel": "Portapapeles (así llega a Excel – tabulador entre columnas, una línea por fila):",
   "nowCopyStart": "Elige celdas y pulsa Ctrl+C. Luego elige una celda y pulsa Ctrl+V. Supr vacía la selección.",
   "nowCopied": "Copiado – abajo ves lo que hay en el portapapeles.",
   "nowPasted": "{n} valor(es) pegado(s), desde la celda elegida arriba a la izquierda. Amarillo = aún sin guardar.",
   "nowCleared": "Las celdas elegidas están vacías (amarillo, aún sin guardar).",
   "nowUndo": "Deshecho.",
   "nowFillStart": "Clic derecho en un valor de una fila, luego «Rellenar fila…».",
   "nowFillMenu": "Elige «Rellenar fila…».",
   "nowFilled": "Rellenado: las celdas quedan en amarillo hasta que guardes.",
   "nowCopyTrialsStart": "Marca ensayos, elige cuántas veces y mira la tabla de abajo y el botón.",
   "nowCopyTrials": "Ahora se crearían {n} ensayos nuevos.",
   "nowCompareStart": "Elige una dirección y una tolerancia por valor. El resultado se recalcula al instante.",
   "nowCompared": "Verde = cumplido, rojo = no cumplido. ✓ solo si se cumplen todos los criterios elegidos.",
   "noteDemo": "Demo: rotura de hilo a los 10 min, leer el valor con cuidado.",
   "keys": [
    [
     "Enter / Tab",
     "Aceptar el valor"
    ],
    [
     "Esc",
     "Cancelar la entrada"
    ],
    [
     "Flechas",
     "Cambiar de celda"
    ],
    [
     "Ctrl+C / Ctrl+V",
     "Copiar / pegar (también con Excel)"
    ],
    [
     "Supr",
     "Vaciar las celdas elegidas"
    ],
    [
     "Ctrl+Z",
     "Deshacer"
    ],
    [
     "Ctrl+S",
     "Guardar"
    ],
    [
     "F5",
     "Todo de nuevo desde la base de datos"
    ],
    [
     "Ctrl + rueda del ratón",
     "Zoom de tabla"
    ]
   ]
  },
  "scenes": [
   {
    "k": "Seleccionar",
    "title": "Elegir muchas celdas a la vez (práctica)",
    "text": "Todo lo demás – copiar, vaciar, pegar – empieza con una selección. Prueba las tres formas.",
    "steps": [
     "Arrastra sobre varias celdas con el botón pulsado.",
     "Mayús+clic: rectángulo desde la primera celda hasta aquí.",
     "Ctrl+clic: añadir o quitar celdas sueltas."
    ],
    "tip": "La selección vale por pestaña. Un clic simple vuelve a elegir una sola celda.",
    "spots": {
     "click": {
      "n": "Celda",
      "d": "Un clic la elige. Escribir cambia el valor (ver el tutorial «Show Experiment»)."
     },
     "counter": {
      "n": "Contador",
      "d": "Cuántas celdas están elegidas (solo en esta práctica)."
     }
    }
   },
   {
    "k": "Copiar y pegar",
    "title": "Copiar, pegar, vaciar (práctica)",
    "text": "Ctrl+C copia la selección de forma que Excel la entiende. Ctrl+V pega desde la celda elegida arriba a la izquierda – también valores copiados en Excel.",
    "steps": [
     "Elige celdas, Ctrl+C.",
     "Elige una celda de destino, Ctrl+V.",
     "Supr o Retroceso vacía todas las celdas elegidas. Ctrl+Z deshace."
    ],
    "tip": "Si algo no encaja (celda no editable, valor no está en la lista), TrippleT dice cuántos valores se omitieron.",
    "spots": {
     "clip": {
      "n": "Portapapeles",
      "d": "Así se ven las celdas copiadas: columnas separadas por tabulador, cada fila en una línea nueva. Justo lo que lee Excel."
     },
     "undo": {
      "n": "Deshacer",
      "d": "Anula el último cambio sin guardar (Ctrl+Z)."
     }
    }
   },
   {
    "k": "Rellenar fila",
    "title": "Rellenar una fila (práctica)",
    "text": "¿El mismo valor para muchos ensayos? Clic derecho en un valor, «Rellenar fila…», elige valor y rango.",
    "steps": [
     "Clic derecho en un valor de la fila.",
     "Elige «Rellenar fila…».",
     "Indica valor, «Desde el ensayo» y «hasta el ensayo», luego «Rellenar»."
    ],
    "tip": "En Datos de máquina también puedes elegir los plies. Las celdas quedan en amarillo – solo Guardar las guarda.",
    "spots": {
     "row": {
      "n": "Fila",
      "d": "Cada fila es un campo. «Rellenar fila» introduce un valor en varios ensayos."
     },
     "menuitem": {
      "n": "Rellenar fila…",
      "d": "Abre el diálogo para valor y rango de ensayos."
     },
     "range": {
      "n": "Rango",
      "d": "Desde qué ensayo hasta cuál (en el orden de las columnas)."
     }
    }
   },
   {
    "k": "Copiar ensayos",
    "title": "Copiar ensayos (práctica)",
    "text": "Crear ensayos nuevos a partir de existentes – p. ej. los mismos ajustes con otra presión. Prueba los pasos y mira cómo cambian la tabla y el botón.",
    "steps": [
     "Marca ensayos (Mayús+clic = un rango entero).",
     "Cuántas veces, y como bloque o cada ensayo seguido.",
     "Elige máquinas de laboratorio, ajusta valores en la tabla y copia."
    ],
    "tip": "Se copian ajustes de máquina y plies. Los valores de laboratorio y las tensiones antes/después de la boquilla quedan vacíos.",
    "spots": {
     "which": {
      "n": "1 · ¿Qué ensayos?",
      "d": "Las plantillas. Mayús+clic marca o desmarca un rango entero."
     },
     "often": {
      "n": "2 · ¿Cuántas veces?",
      "d": "Repetir el bloque: V2, V3, V2, V3. Cada ensayo seguido: V2, V2, V3, V3."
     },
     "labs": {
      "n": "3 · Máquinas de laboratorio",
      "d": "Marcada = la copia recibe una fila vacía de esa máquina. Desmarca lo que no vayas a medir."
     },
     "result": {
      "n": "4 · Resultado",
      "d": "Una fila por ensayo nuevo. Aquí puedes cambiar valores antes de copiar."
     },
     "go": {
      "n": "Copiar",
      "d": "Crea los ensayos. El botón indica cuántos."
     }
    }
   },
   {
    "k": "Comparar",
    "title": "Comparar con referencia u objetivo (práctica)",
    "text": "«vs Ref / Objetivo» compara todos los ensayos con una muestra de referencia o con tus propios objetivos. Cambia dirección y tolerancia y mira el resultado.",
    "steps": [
     "Elige comparar con una muestra de referencia o con objetivos propios.",
     "Por valor una dirección (más alto, más bajo, cerca) y una tolerancia en %.",
     "Lee el resultado: ✓ = se cumplen todos los criterios."
    ],
    "tip": "En la aplicación, un doble clic en un ensayo del resultado lleva directamente a su columna en Datos de máquina.",
    "spots": {
     "with": {
      "n": "1 · Comparar con",
      "d": "Una muestra de referencia de la serie u objetivos propios (sin referencia)."
     },
     "criteria": {
      "n": "2 · Criterios",
      "d": "Dirección y tolerancia por valor. Sin dirección el valor no cuenta. Un valor que falta no pasa."
     },
     "result": {
      "n": "3 · Resultado",
      "d": "Verde o rojo por ensayo y valor, a la derecha cumplido ✓ o no ✗."
     }
    }
   },
   {
    "k": "Notas y teclas",
    "title": "Notas, historial y atajos",
    "text": "Las notas van unidas a un valor, el historial muestra cada cambio. Abajo, las teclas más importantes de un vistazo.",
    "steps": [
     "Clic derecho en un valor → «Añadir nota…».",
     "Clic derecho → «Historial de cambios…» muestra quién, cuándo, antiguo → nuevo.",
     "Recuerda las teclas de abajo – ahorran mucho tiempo."
    ],
    "tip": "Si un valor cambió después de escribir la nota, la nota indica «valor cambiado desde entonces».",
    "spots": {
     "notes": {
      "n": "1 · Nota",
      "d": "El triángulo violeta la indica. Todas las notas también están en la pestaña «Notas»."
     },
     "history": {
      "n": "2 · Historial de cambios",
      "d": "Quién cambió qué, cuándo, de qué a qué. Registrado desde octubre de 2026."
     },
     "keys": {
      "n": "3 · Teclas",
      "d": "Los atajos más importantes en Show Experiment."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cómo eliges un rectángulo de celdas?",
    "a": [
     "Clic en la primera celda, luego Mayús+clic en la última",
     "Doble clic",
     "Clic derecho",
     "F5"
    ],
    "c": 0,
    "e": "O arrastra sobre ellas con el botón pulsado.",
    "sc": 0
   },
   {
    "q": "¿Dónde pega Ctrl+V los valores?",
    "a": [
     "Desde la celda elegida arriba a la izquierda",
     "Siempre en la primera columna",
     "En una serie nueva",
     "En las notas"
    ],
    "c": 0,
    "e": "Los valores se colocan desde la celda superior izquierda de la selección.",
    "sc": 1
   },
   {
    "q": "Quieres el mismo valor en V002 a V004. ¿Qué es lo más rápido?",
    "a": [
     "Clic derecho → Rellenar fila…",
     "Escribir cada valor",
     "Copiar ensayos",
     "Nuevo experimento"
    ],
    "c": 0,
    "e": "«Rellenar fila» introduce un valor en un rango de ensayos.",
    "sc": 2
   },
   {
    "q": "¿Qué NO copia «Copiar ensayos»?",
    "a": [
     "Valores de laboratorio",
     "Ajustes de máquina",
     "Plies",
     "Boquilla"
    ],
    "c": 0,
    "e": "Los valores de laboratorio y las tensiones antes/después de la boquilla quedan vacíos.",
    "sc": 3
   },
   {
    "q": "«Repetir el bloque» con V2, V3 y 2 veces da …",
    "a": [
     "V2, V3, V2, V3",
     "V2, V2, V3, V3",
     "V2, V3",
     "V4, V5"
    ],
    "c": 0,
    "e": "«Cada ensayo seguido» daría V2, V2, V3, V3.",
    "sc": 3
   },
   {
    "q": "¿Cuándo muestra la comparación ✓ para un ensayo?",
    "a": [
     "Cuando se cumplen todos los criterios elegidos",
     "Cuando se cumple uno",
     "Siempre en la referencia",
     "Cuando está guardado"
    ],
    "c": 0,
    "e": "Un valor que falta no pasa.",
    "sc": 4
   }
  ],
  "app": {
   "cm.addNote": "Añadir nota",
   "cm.addNoteMenu": "Añadir nota…",
   "cm.cancel": "Cancelar",
   "cm.clear": "Vaciar (Supr)",
   "cm.copy": "Copiar (Ctrl+C)",
   "cm.fill": "Rellenar",
   "cm.fillHint": "Las celdas se ponen amarillas: no se guarda nada hasta pulsar Save (Ctrl+S).",
   "cm.fillRow": "Rellenar fila…",
   "cm.fillTitle": "Rellenar fila – {row}",
   "cm.fromTrial": "Desde ensayo",
   "cm.hNew": "Valor nuevo",
   "cm.hOld": "Valor anterior",
   "cm.hParam": "Parámetro",
   "cm.hWhen": "Cuándo",
   "cm.hWho": "Quién",
   "cm.history": "Historial de cambios…",
   "cm.historyTitle": "Historial de cambios – {where}",
   "cm.notesTitle": "Notas – {where}",
   "cm.toTrial": "hasta ensayo",
   "cm.value": "Valor",
   "ed.hint": "Haz clic en un valor y escribe (Enter/Tab = aceptar, Esc = cancelar). Clic derecho para más.",
   "ed.pasteSkipped": "{n} valores pegados, {skipped} omitidos (no editables o no están en la lista).",
   "ed.save": "Guardar ({n})",
   "ed.undo": "Deshacer",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Datos de máquina",
   "tab.titer": "Título",
   "tl.allFields": "Mostrar todos los campos",
   "tl.cmpClose": "cercano ≈",
   "tl.cmpDir": "Dirección",
   "tl.cmpHigher": "mayor ↑",
   "tl.cmpHint": "Elige por valor una dirección (mayor / menor / cercano) y una tolerancia en % de la referencia. Un valor que falta no pasa.",
   "tl.cmpLower": "menor ↓",
   "tl.cmpMetric": "Valor",
   "tl.cmpOnlyPass": "Solo ensayos que cumplen todos los criterios",
   "tl.cmpOwn": "Objetivos propios (sin referencia)",
   "tl.cmpPassed": "Aprobado",
   "tl.cmpRefSample": "muestra de referencia",
   "tl.cmpShort": "vs Ref / Objetivo",
   "tl.cmpTarget": "Objetivo",
   "tl.cmpTitle": "Comparar con Ref / Objetivo",
   "tl.cmpTol": "Tol. %",
   "tl.cmpWith": "Comparar con:",
   "tl.copiedInfo": "Se copian: ajustes de máquina y plies. Vacíos: valores de laboratorio y tensiones antes/después de la tobera.",
   "tl.copyN": "Copiar {n} ensayos",
   "tl.copyShort": "Copiar ensayos",
   "tl.copyTitle": "Copiar ensayos",
   "tl.eachInRow": "Cada ensayo seguido",
   "tl.from": "De",
   "tl.howOften": "¿Cuántas veces?",
   "tl.labsHint": "Marcada = la copia recibe una fila vacía de esta máquina (como el ensayo de origen). Desmarca lo que no vayas a medir.",
   "tl.new": "Nuevo",
   "tl.repeatBlock": "Repetir el bloque",
   "tl.result": "Resultado: puedes cambiar valores antes de copiar",
   "tl.shiftHint": "Consejo: Mayús+clic marca o desmarca todo un rango.",
   "tl.whichLabs": "¿Qué máquinas de laboratorio reciben las copias?",
   "tl.whichTrials": "¿Qué ensayos?"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "在 Show Experiment 中更快地工作",
   "lead": "面向进阶用户：一次选择多个单元格、与 Excel 互相复制、填充整行、复制试验，以及把所有试验与参考样或目标比较。六个场景，几乎都可以动手试。",
   "note": "按界面重绘，数值均为虚构；比较逻辑已简化。本教程不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "nSel": "已选择 {n} 个单元格",
   "nowSelect": "用鼠标拖过多个单元格。Shift+点击选择矩形区域，Ctrl+点击逐个添加单元格。",
   "clipLabel": "剪贴板（粘贴到 Excel 时就是这样——列之间用 Tab，每行换行）：",
   "nowCopyStart": "选择单元格并按 Ctrl+C。然后选择一个单元格并按 Ctrl+V。Delete 清空所选内容。",
   "nowCopied": "已复制——下方显示剪贴板中的内容。",
   "nowPasted": "已从左上角所选单元格开始粘贴 {n} 个值。黄色 = 尚未保存。",
   "nowCleared": "所选单元格已清空（黄色，尚未保存）。",
   "nowUndo": "已撤销。",
   "nowFillStart": "右键点击某一行中的数值，然后选择「填充整行…」。",
   "nowFillMenu": "选择「填充整行…」。",
   "nowFilled": "已填充：保存前单元格显示为黄色。",
   "nowCopyTrialsStart": "勾选试验，选择复制次数，然后看下方的表格和按钮。",
   "nowCopyTrials": "此时会新建 {n} 个试验。",
   "nowCompareStart": "为每个数值选择方向和容差。结果会立即重新计算。",
   "nowCompared": "绿色 = 满足，红色 = 不满足。只有全部所选条件都满足才显示 ✓。",
   "noteDemo": "演示：10 分钟后断纱，阅读该值时需谨慎。",
   "keys": [
    [
     "Enter / Tab",
     "确认数值"
    ],
    [
     "Esc",
     "取消输入"
    ],
    [
     "方向键",
     "切换单元格"
    ],
    [
     "Ctrl+C / Ctrl+V",
     "复制 / 粘贴（也可与 Excel 互通）"
    ],
    [
     "Delete",
     "清空所选单元格"
    ],
    [
     "Ctrl+Z",
     "撤销"
    ],
    [
     "Ctrl+S",
     "保存"
    ],
    [
     "F5",
     "从数据库重新加载全部"
    ],
    [
     "Ctrl + 鼠标滚轮",
     "表格缩放"
    ]
   ]
  },
  "scenes": [
   {
    "k": "选择",
    "title": "一次选择多个单元格（练习）",
    "text": "复制、清空、粘贴都从选择开始。试试三种方法。",
    "steps": [
     "按住鼠标拖过多个单元格。",
     "Shift+点击：从第一个单元格到这里的矩形区域。",
     "Ctrl+点击：逐个添加或取消单元格。"
    ],
    "tip": "选择按标签页分别生效。单击会重新只选一个单元格。",
    "spots": {
     "click": {
      "n": "单元格",
      "d": "单击即选中。直接输入可修改数值（见「Show Experiment」教程）。"
     },
     "counter": {
      "n": "计数",
      "d": "已选中的单元格数量（仅在本练习中）。"
     }
    }
   },
   {
    "k": "复制和粘贴",
    "title": "复制、粘贴、清空（练习）",
    "text": "Ctrl+C 以 Excel 能识别的格式复制所选内容。Ctrl+V 从左上角所选单元格开始粘贴——也可以粘贴在 Excel 中复制的数值。",
    "steps": [
     "选择单元格，按 Ctrl+C。",
     "选择目标单元格，按 Ctrl+V。",
     "Delete 或退格键清空所有所选单元格。Ctrl+Z 撤销。"
    ],
    "tip": "如果有内容不匹配（单元格不可编辑、数值不在列表中），TrippleT 会提示跳过了多少个值。",
    "spots": {
     "clip": {
      "n": "剪贴板",
      "d": "复制的单元格是这样的：列之间用 Tab 分隔，每行换行。这正是 Excel 读取的格式。"
     },
     "undo": {
      "n": "撤销",
      "d": "撤回上一次未保存的修改（Ctrl+Z）。"
     }
    }
   },
   {
    "k": "填充整行",
    "title": "填充整行（练习）",
    "text": "很多试验用同一个值？右键点击数值，选择「填充整行…」，设置数值和范围。",
    "steps": [
     "右键点击该行中的一个数值。",
     "选择「填充整行…」。",
     "设置数值、「从试验」和「到试验」，然后点「填充」。"
    ],
    "tip": "在机器数据中还可以选择股线。单元格会变黄——点击保存后才会存储。",
    "spots": {
     "row": {
      "n": "行",
      "d": "每一行是一个字段。「填充整行」把一个值填入多个试验。"
     },
     "menuitem": {
      "n": "填充整行…",
      "d": "打开设置数值和试验范围的对话框。"
     },
     "range": {
      "n": "范围",
      "d": "从哪个试验到哪个试验（按列顺序）。"
     }
    }
   },
   {
    "k": "复制试验",
    "title": "复制试验（练习）",
    "text": "从现有试验生成新试验——例如相同设置、不同气压。按步骤试试，看表格和按钮如何变化。",
    "steps": [
     "勾选试验（Shift+点击 = 一整段）。",
     "复制次数，以及按块重复还是每个试验连续排列。",
     "选择实验室设备，在表格中调整数值，然后复制。"
    ],
    "tip": "会复制机器设置和股线。实验室数值以及喷嘴前后的纱线张力保持为空。",
    "spots": {
     "which": {
      "n": "1 · 哪些试验？",
      "d": "作为模板的试验。Shift+点击可勾选或取消一整段。"
     },
     "often": {
      "n": "2 · 几次？",
      "d": "重复整块：V2、V3、V2、V3。每个试验连续：V2、V2、V3、V3。"
     },
     "labs": {
      "n": "3 · 实验室设备",
      "d": "勾选 = 复制的试验会得到该设备的一行空记录。不打算测量的请取消勾选。"
     },
     "result": {
      "n": "4 · 结果",
      "d": "每个新试验一行。复制前可以在这里修改数值。"
     },
     "go": {
      "n": "复制",
      "d": "创建试验。按钮显示数量。"
     }
    }
   },
   {
    "k": "比较",
    "title": "与参考样或目标比较（练习）",
    "text": "「对比参考/目标」把所有试验与参考样或自定目标值比较。修改方向和容差，看看结果。",
    "steps": [
     "选择与参考样或自定目标比较。",
     "为每个数值选择方向（更高、更低、接近）和容差（%）。",
     "查看结果：✓ = 满足全部条件。"
    ],
    "tip": "在应用中，双击结果中的某个试验，会直接跳到它在机器数据中的列。",
    "spots": {
     "with": {
      "n": "1 · 比较对象",
      "d": "系列中的参考样，或自定目标值（无参考样）。"
     },
     "criteria": {
      "n": "2 · 条件",
      "d": "每个数值的方向和容差。未选方向的数值不计入。缺失的数值视为不满足。"
     },
     "result": {
      "n": "3 · 结果",
      "d": "每个试验每个数值显示绿色或红色，右侧为满足 ✓ 或不满足 ✗。"
     }
    }
   },
   {
    "k": "备注和快捷键",
    "title": "备注、修改历史和快捷键",
    "text": "备注附在数值上，修改历史显示每次修改。下方一览最重要的快捷键。",
    "steps": [
     "右键点击数值 → 「添加备注…」。",
     "右键 → 「修改历史…」显示谁、何时、旧值 → 新值。",
     "记住下方的按键——能节省很多时间。"
    ],
    "tip": "如果备注写好后数值又被修改，备注中会显示「数值此后已修改」。",
    "spots": {
     "notes": {
      "n": "1 · 备注",
      "d": "紫色三角表示有备注。所有备注也可以在「备注」标签页中查看。"
     },
     "history": {
      "n": "2 · 修改历史",
      "d": "谁在何时把什么从什么改成了什么。自 2026 年 10 月起记录。"
     },
     "keys": {
      "n": "3 · 按键",
      "d": "Show Experiment 中最重要的快捷键。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "如何选择一个矩形区域的单元格？",
    "a": [
     "先点第一个单元格，再 Shift+点击最后一个",
     "双击",
     "右键",
     "F5"
    ],
    "c": 0,
    "e": "也可以按住鼠标拖过这些单元格。",
    "sc": 0
   },
   {
    "q": "Ctrl+V 把数值粘贴到哪里？",
    "a": [
     "从左上角所选单元格开始",
     "总是第一列",
     "新系列中",
     "备注中"
    ],
    "c": 0,
    "e": "数值从所选区域左上角的单元格开始放置。",
    "sc": 1
   },
   {
    "q": "你想在 V002 到 V004 中填入相同的值。最快的方法是？",
    "a": [
     "右键 → 填充整行…",
     "逐个输入",
     "复制试验",
     "新建试验"
    ],
    "c": 0,
    "e": "「填充整行」把一个值填入一段试验范围。",
    "sc": 2
   },
   {
    "q": "「复制试验」不会复制什么？",
    "a": [
     "实验室数值",
     "机器设置",
     "股线",
     "喷嘴"
    ],
    "c": 0,
    "e": "实验室数值以及喷嘴前后的纱线张力保持为空。",
    "sc": 3
   },
   {
    "q": "对 V2、V3 选择「重复整块」并复制 2 次，结果是……",
    "a": [
     "V2、V3、V2、V3",
     "V2、V2、V3、V3",
     "V2、V3",
     "V4、V5"
    ],
    "c": 0,
    "e": "「每个试验连续」会得到 V2、V2、V3、V3。",
    "sc": 3
   },
   {
    "q": "比较时什么情况下试验显示 ✓？",
    "a": [
     "满足全部所选条件时",
     "满足一个条件时",
     "参考样总是显示",
     "保存后"
    ],
    "c": 0,
    "e": "缺失的数值视为不满足。",
    "sc": 4
   }
  ],
  "app": {
   "cm.addNote": "添加备注",
   "cm.addNoteMenu": "添加备注…",
   "cm.cancel": "取消",
   "cm.clear": "清空 (Delete)",
   "cm.copy": "复制 (Ctrl+C)",
   "cm.fill": "填充",
   "cm.fillHint": "单元格变黄 – 点击 Save (Ctrl+S) 后才会保存。",
   "cm.fillRow": "填充整行…",
   "cm.fillTitle": "填充整行 – {row}",
   "cm.fromTrial": "从试验",
   "cm.hNew": "新值",
   "cm.hOld": "旧值",
   "cm.hParam": "参数",
   "cm.hWhen": "时间",
   "cm.hWho": "用户",
   "cm.history": "修改历史…",
   "cm.historyTitle": "修改历史 – {where}",
   "cm.notesTitle": "备注 – {where}",
   "cm.toTrial": "到试验",
   "cm.value": "数值",
   "ed.hint": "单击数值直接输入（Enter/Tab = 确认，Esc = 取消）。右键查看更多。",
   "ed.pasteSkipped": "已粘贴 {n} 个值，跳过 {skipped} 个（不可编辑或不在列表中）。",
   "ed.save": "保存 ({n})",
   "ed.undo": "撤销",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "机器数据",
   "tab.titer": "纤度",
   "tl.allFields": "显示所有字段",
   "tl.cmpClose": "接近 ≈",
   "tl.cmpDir": "方向",
   "tl.cmpHigher": "更高 ↑",
   "tl.cmpHint": "为每个指标选择方向（更高/更低/接近）及相对参考值的容差 %。缺失值视为不通过。",
   "tl.cmpLower": "更低 ↓",
   "tl.cmpMetric": "指标",
   "tl.cmpOnlyPass": "仅显示满足所有标准的试验",
   "tl.cmpOwn": "自定目标（无参考样）",
   "tl.cmpPassed": "通过",
   "tl.cmpRefSample": "参考样",
   "tl.cmpShort": "对比参考/目标",
   "tl.cmpTarget": "目标",
   "tl.cmpTitle": "与参考/目标比较",
   "tl.cmpTol": "容差 %",
   "tl.cmpWith": "比较对象：",
   "tl.copiedInfo": "复制：机器设置和股。留空：实验室数值以及喷嘴前后的纱线张力。",
   "tl.copyN": "复制 {n} 个试验",
   "tl.copyShort": "复制试验",
   "tl.copyTitle": "复制试验",
   "tl.eachInRow": "每个试验连续复制",
   "tl.from": "来源",
   "tl.howOften": "复制几次？",
   "tl.labsHint": "勾选 = 副本获得该设备的一行空记录（与源试验相同）。不打算测量的请取消勾选。",
   "tl.new": "新",
   "tl.repeatBlock": "重复整组",
   "tl.result": "结果 – 复制前可修改数值",
   "tl.shiftHint": "提示：按住 Shift 点击可选中或取消一整段。",
   "tl.whichLabs": "副本包含哪些实验室设备？",
   "tl.whichTrials": "哪些试验？"
  }
 }
};
