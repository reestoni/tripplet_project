window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Eine Serie abschliessen: Fazit und Archiv",
   "lead": "Wenn die Versuche ausgewertet sind, schreibst du das Fazit: Was war das Ziel, was kam heraus, was empfehlen wir? Danach wird die Serie aufgeräumt und archiviert. Fünf Szenen, mit Übung.",
   "note": "Nachgebaute Ansicht mit erfundenen Serien. In diesem Tutorial wird nichts gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "flow": [
    "Die Versuche sind gemacht – die Serie ist bereit zur Auswertung.",
    "Auswerten und das Fazit schreiben.",
    "Ein Superuser prüft und räumt auf.",
    "Abgeschlossen, im Archiv auffindbar."
   ],
   "demoReason": "Demo: Knoten öffnen sich zu früh.",
   "demoTask": "Demo: zwei Düsen bei gleicher Einstellung vergleichen.",
   "demoCriteria": "Demo: Knoten/m und Stabilität.",
   "demoSummary": "Demo: Düse B stabiler, aber 8 % mehr Luft.",
   "bellDemo": "Fazit geschrieben: DEMO-0105",
   "missing": "fehlt",
   "nowWrite": "Wähle ein Ergebnis, schreib ein Kurzfazit, wähle beste Versuche und eine Empfehlung – dann speichern.",
   "nowArchiveStart": "Klicke bei einer Serie auf «→ Archiviert». Ohne Fazit fragt TrippleT nach.",
   "nowNotClean": "Ins Archiv kommen Serien aus «Aufräumen» (ab Zugriffsstufe 2). Von anderswo nur Superuser.",
   "nowArchived": "«{n}» ist archiviert.",
   "nowWriteFirst": "Gut – zuerst das Fazit schreiben, dann archivieren.",
   "good": [
    [
     "Kurzfazit",
     "Versuche gemacht, siehe Tabelle.",
     "Düse B hält die Knoten bei 0.6 cN/dtex 20 % besser, braucht aber 8 % mehr Luft."
    ],
    [
     "Beste Versuche",
     "keine gewählt",
     "V003, V004 – die mit der besten Stabilität"
    ],
    [
     "Erkenntnisse",
     "Gut gelaufen.",
     "Ab 5 bar keine Verbesserung mehr; Fadenbruch bei V002 nach 10 min."
    ],
    [
     "Empfehlung",
     "–",
     "Folgeversuch: Düse B bei 900 m/min bestätigen."
    ]
   ]
  },
  "scenes": [
   {
    "k": "Ablauf",
    "title": "Der Weg ins Archiv",
    "text": "«Erledigt» heisst nur: Die Versuche sind gemacht, die Serie ist bereit zur Auswertung. Das Fazit schreibst du, wenn die Auswertung steht – nicht an einen Statuswechsel gebunden.",
    "steps": [
     "Serie nach «Erledigt», wenn alle Versuche gemacht sind.",
     "Auswerten und im Reiter «Fazit» festhalten.",
     "Ein Superuser räumt auf; danach kommt die Serie ins Archiv."
    ],
    "tip": "Auf der Backlog-Karte zeigt ein gestrichelter Ring: erledigt, aber noch ohne Fazit.",
    "spots": {
     "done": {
      "n": "1 · Erledigt",
      "d": "Bereit zur Auswertung. Jetzt ist der Moment für das Fazit."
     },
     "write": {
      "n": "2 · Fazit",
      "d": "Reiter «Fazit» in Show Experiment, ab Zugriffsstufe 2."
     },
     "clean": {
      "n": "3 · Aufräumen",
      "d": "Ein Superuser prüft die Serie. Offene Retests werden dabei geschlossen."
     },
     "archive": {
      "n": "4 · Archiviert",
      "d": "Aus «Aufräumen» ab Zugriffsstufe 2. Ohne Fazit fragt TrippleT nach."
     }
    }
   },
   {
    "k": "Fazit schreiben",
    "title": "Das Fazit schreiben (Übung)",
    "text": "Der Reiter «Fazit» in Show Experiment. Hat die Serie eine Experiment-Anfrage, steht oben, was gewünscht war – sonst schreibst du selbst ein Ziel. Probier alle Felder aus.",
    "steps": [
     "Ergebnis wählen: erreicht, teilweise, nicht erreicht oder offen.",
     "Kurzfazit (1–2 Sätze), beste Versuche, Erkenntnisse.",
     "Empfehlung wählen und «Fazit speichern»."
    ],
    "tip": "Beim ersten Speichern bekommt die Person, die die Anfrage gestellt hat, eine Meldung in der Glocke.",
    "spots": {
     "request": {
      "n": "1 · Aus der Experiment-Anfrage",
      "d": "Grund, Aufgabe und Beurteilung aus der Anfrage – damit du das Fazit daran misst. Ohne Anfrage steht hier ein Feld «Ziel»."
     },
     "outcome": {
      "n": "2 · Ergebnis",
      "d": "Die Farbe erscheint am Reiter, auf der Backlog-Karte und in All Experiments."
     },
     "summary": {
      "n": "3 · Kurzfazit",
      "d": "Höchstens 300 Zeichen. Steht auf der Backlog-Karte und in All Experiments – also kurz und klar."
     },
     "best": {
      "n": "4 · Beste Versuche",
      "d": "Welche Versuche das Ergebnis am besten zeigen. Antippen entfernt einen wieder."
     },
     "findings": {
      "n": "5 · Erkenntnisse",
      "d": "Was haben wir gelernt? Beobachtungen, Zahlen, Überraschungen."
     },
     "rec": {
      "n": "6 · Empfehlung",
      "d": "Folgeversuch, Freigeben oder Verwerfen – mit einem kurzen Text dazu."
     },
     "save": {
      "n": "7 · Fazit speichern",
      "d": "Speichert und protokolliert die Änderung. Verlässt du die Seite mit Ungespeichertem, fragt TrippleT nach."
     }
    }
   },
   {
    "k": "Wo es erscheint",
    "title": "Wo das Fazit überall erscheint",
    "text": "Ein Fazit schreibst du einmal – sichtbar ist es an vielen Stellen. Klicke auf die Karten.",
    "steps": [
     "Backlog und All Experiments zeigen Ergebnis und Kurzfazit.",
     "Die Schnellsuche findet Text im Fazit.",
     "Report und Experiment-Anfrage zeigen die Fazits der Serien."
    ],
    "tip": "In All Experiments findest du mit dem Filter «ohne Fazit» alle Serien, bei denen es noch fehlt.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "Farbiger Punkt = Fazit da. Gestrichelter Ring in «Erledigt» = Fazit fehlt."
     },
     "all": {
      "n": "All Experiments",
      "d": "Spalten Ergebnis und Fazit, dazu der Fazit-Filter."
     },
     "search": {
      "n": "Schnellsuche",
      "d": "Feld «Fazit»: findet Serien über Wörter im Fazit, z. B. «weicher Knoten»."
     },
     "report": {
      "n": "Report",
      "d": "Der Knopf «✅ Conclusion» zeigt die Fazits aller Serien des Reports über den Diagrammen – auch im PDF."
     },
     "request": {
      "n": "Experiment-Anfrage",
      "d": "Im Fenster der Anfrage stehen die Ergebnisse der verknüpften Serien."
     },
     "bell": {
      "n": "Glocke",
      "d": "Beim ersten Speichern bekommt die anfragende Person eine Meldung."
     }
    }
   },
   {
    "k": "Archivieren",
    "title": "Archivieren (Übung)",
    "text": "Archiviert wird aus «Aufräumen». Fehlt das Fazit, fragt TrippleT nach. Probier alle drei Serien.",
    "steps": [
     "«→ Archiviert» bei «Demo series G» (aufgeräumt, mit Fazit).",
     "Dasselbe bei «Demo series F» (ohne Fazit): TrippleT fragt nach.",
     "«Demo series E» ist noch «Erledigt» – das geht so nicht."
    ],
    "tip": "Im Backlog kannst du viele Serien auf einmal von «Aufräumen» nach «Archiviert» ziehen (Strg+Klick).",
    "spots": {
     "table": {
      "n": "Übung",
      "d": "Drei Serien: eine erledigte, eine aufgeräumte ohne Fazit, eine aufgeräumte mit Fazit."
     }
    }
   },
   {
    "k": "Gutes Fazit",
    "title": "Was ein gutes Fazit ausmacht",
    "text": "Ein Fazit hilft dem nächsten, der eine ähnliche Frage hat. Links schwach, rechts hilfreich. Klicke auf eine Zeile.",
    "steps": [
     "Konkret: Zahlen und Bedingungen nennen.",
     "Ehrlich: auch «nicht erreicht» ist ein Ergebnis.",
     "Nach vorne: eine klare Empfehlung."
    ],
    "tip": "Unten kannst du direkt ins Backlog springen und eine erledigte Serie abschliessen.",
    "spots": {
     "g1": {
      "n": "Kurzfazit",
      "d": "Steht auf der Karte und in der Liste. Die wichtigste Aussage mit Zahl."
     },
     "g2": {
      "n": "Beste Versuche",
      "d": "Spart dem Leser die Suche in der Tabelle."
     },
     "g3": {
      "n": "Erkenntnisse",
      "d": "Auch Grenzen und Pannen festhalten – das ist oft das Wertvollste."
     },
     "g4": {
      "n": "Empfehlung",
      "d": "Was als Nächstes? Folgeversuch, Freigabe oder Verwerfen."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was bedeutet der Status «Erledigt»?",
    "a": [
     "Die Versuche sind gemacht, bereit zur Auswertung",
     "Das Fazit ist geschrieben",
     "Die Serie ist archiviert",
     "Die Serie ist gelöscht"
    ],
    "c": 0,
    "e": "Das Fazit ist nicht an den Status gebunden – du schreibst es nach der Auswertung.",
    "sc": 0
   },
   {
    "q": "Wo schreibst du das Fazit?",
    "a": [
     "Reiter «Fazit» in Show Experiment",
     "In der Glocke",
     "Im Report",
     "In den Einstellungen"
    ],
    "c": 0,
    "e": "Ab Zugriffsstufe 2.",
    "sc": 1
   },
   {
    "q": "Wie lang darf das Kurzfazit sein?",
    "a": [
     "Höchstens 300 Zeichen",
     "Unbegrenzt",
     "Ein Wort",
     "30 Zeichen"
    ],
    "c": 0,
    "e": "Es erscheint auf der Backlog-Karte und in All Experiments.",
    "sc": 1
   },
   {
    "q": "Wer bekommt beim ersten Speichern eine Meldung?",
    "a": [
     "Die Person, die die Experiment-Anfrage gestellt hat",
     "Alle Benutzer",
     "Niemand",
     "Nur Superuser"
    ],
    "c": 0,
    "e": "Sie bekommt eine Meldung in der Glocke.",
    "sc": 2
   },
   {
    "q": "Du archivierst eine Serie ohne Fazit. Was passiert?",
    "a": [
     "TrippleT fragt nach",
     "Es geht nicht",
     "Das Fazit wird automatisch geschrieben",
     "Die Serie wird gelöscht"
    ],
    "c": 0,
    "e": "Du kannst trotzdem archivieren – besser ist, zuerst das Fazit zu schreiben.",
    "sc": 3
   },
   {
    "q": "Wie findest du alle Serien, denen das Fazit noch fehlt?",
    "a": [
     "All Experiments → Filter «ohne Fazit»",
     "F5 drücken",
     "In den Einstellungen",
     "Über die Glocke"
    ],
    "c": 0,
    "e": "Im Backlog zeigt zusätzlich der gestrichelte Ring in «Erledigt» fehlende Fazits.",
    "sc": 2
   }
  ],
  "app": {
   "bell.title": "Benachrichtigungen",
   "bl.machine.cancel": "Abbrechen",
   "bl.machine.ok": "Verschieben",
   "bl.many.title": "Serien verschieben",
   "cc.archiveQ": "Diese Serie hat noch kein Fazit (Reiter \"Fazit\" in Show Experiment). Trotzdem archivieren?",
   "cc.best": "Beste Versuche",
   "cc.criteria": "Beurteilung",
   "cc.doneMissing": "Done – noch kein Fazit",
   "cc.filterNone": "Ohne Fazit",
   "cc.findings": "Erkenntnisse",
   "cc.findingsPh": "Was haben wir gelernt? Beobachtungen, Zahlen, Überraschungen…",
   "cc.fromRequest": "Aus der Experiment-Anfrage",
   "cc.goal": "Ziel",
   "cc.goalHint": "(keine Experiment-Anfrage – was soll diese Serie zeigen?)",
   "cc.hint": "Das Fazit dieser Serie – schreib es, sobald die Auswertung fertig ist (\"Done\" heisst nur: bereit zur Auswertung).",
   "cc.noneChosen": "noch keine gewählt",
   "cc.o.achieved": "Erreicht",
   "cc.o.not_achieved": "Nicht erreicht",
   "cc.o.open": "Offen",
   "cc.o.partly": "Teilweise",
   "cc.outcome": "Ergebnis",
   "cc.pick": "+ Versuche wählen…",
   "cc.r.discard": "Verwerfen",
   "cc.r.follow_up": "Folgeversuch",
   "cc.r.release": "Freigeben",
   "cc.reason": "Versuchsgrund",
   "cc.recPh": "z. B. bei 900 m/min bestätigen",
   "cc.recommendation": "Empfehlung",
   "cc.requestResults": "Ergebnisse der verknüpften Serien",
   "cc.save": "Fazit speichern",
   "cc.saved": "Fazit gespeichert",
   "cc.savedNotified": "Fazit gespeichert – die anfragende Person wurde benachrichtigt",
   "cc.summary": "Kurzfazit",
   "cc.summaryPh": "Ein, zwei Sätze – erscheinen auf der Backlog-Karte und in All Experiments",
   "cc.tab": "Fazit",
   "cc.task": "Aufgabe",
   "cc.unsaved": "● ungespeicherte Änderungen",
   "exp.col.outcome": "Ergebnis",
   "exp.col.summary": "Fazit",
   "nav./backlog": "Backlog",
   "nav./experiments": "Alle Experimente",
   "qsr.conclusion": "Fazit",
   "qsr.title": "Suche",
   "rep.open": "Report",
   "status.3": "Erledigt",
   "status.4": "Aufräumen",
   "status.5": "Archiviert"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Close a series: conclusion and archive",
   "lead": "When the trials are evaluated, you write the conclusion: what was the goal, what came out, what do we recommend? Then the series is cleaned up and archived. Five scenes, with practice.",
   "note": "Re-drawn screen with invented series. Nothing is saved in this tutorial.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "flow": [
    "The trials are done – the series is ready to be analysed.",
    "Analyse and write the conclusion.",
    "A superuser reviews and tidies up.",
    "Closed, findable in the archive."
   ],
   "demoReason": "Demo: knots open too early.",
   "demoTask": "Demo: compare two jets at the same setting.",
   "demoCriteria": "Demo: knots/m and stability.",
   "demoSummary": "Demo: jet B more stable, but 8 % more air.",
   "bellDemo": "Conclusion written: DEMO-0105",
   "missing": "missing",
   "nowWrite": "Choose an outcome, write a short conclusion, choose best trials and a recommendation – then save.",
   "nowArchiveStart": "Click «→ Archived» on a series. Without a conclusion TrippleT asks first.",
   "nowNotClean": "Series come into the archive from «To Be Cleaned» (access level 2). From elsewhere superusers only.",
   "nowArchived": "«{n}» is archived.",
   "nowWriteFirst": "Good – write the conclusion first, then archive.",
   "good": [
    [
     "Summary",
     "Trials done, see table.",
     "Jet B holds the knots 20 % better at 0.6 cN/dtex, but needs 8 % more air."
    ],
    [
     "Best trials",
     "none chosen",
     "V003, V004 – the ones with the best stability"
    ],
    [
     "Findings",
     "Went well.",
     "No improvement above 5 bar; yarn break on V002 after 10 min."
    ],
    [
     "Recommendation",
     "–",
     "Follow-up trial: confirm jet B at 900 m/min."
    ]
   ]
  },
  "scenes": [
   {
    "k": "Flow",
    "title": "The way to the archive",
    "text": "«Done» only means: the trials are done, the series is ready to be analysed. You write the conclusion when the analysis is finished – it is not tied to a status change.",
    "steps": [
     "Move the series to «Done» when all trials are done.",
     "Analyse and record it in the «Conclusion» tab.",
     "A superuser tidies up; then the series goes into the archive."
    ],
    "tip": "On the Backlog card a dashed ring means: done, but no conclusion yet.",
    "spots": {
     "done": {
      "n": "1 · Done",
      "d": "Ready to be analysed. Now is the moment for the conclusion."
     },
     "write": {
      "n": "2 · Conclusion",
      "d": "The «Conclusion» tab in Show Experiment, access level 2 or higher."
     },
     "clean": {
      "n": "3 · To Be Cleaned",
      "d": "A superuser reviews the series. Open retests are closed."
     },
     "archive": {
      "n": "4 · Archived",
      "d": "From «To Be Cleaned» with access level 2. Without a conclusion TrippleT asks first."
     }
    }
   },
   {
    "k": "Write",
    "title": "Write the conclusion (practice)",
    "text": "The «Conclusion» tab in Show Experiment. If the series has an experiment request, the top shows what was asked for – otherwise you write a goal yourself. Try all fields.",
    "steps": [
     "Choose the outcome: achieved, partly, not achieved or open.",
     "Summary (1–2 sentences), best trials, findings.",
     "Choose a recommendation and «Save conclusion»."
    ],
    "tip": "On the first save the person who made the request gets a message in the bell.",
    "spots": {
     "request": {
      "n": "1 · From the experiment request",
      "d": "Reason, task and evaluation from the request – so you measure the conclusion against them. Without a request there is a «Goal» field."
     },
     "outcome": {
      "n": "2 · Outcome",
      "d": "Its colour shows on the tab, on the Backlog card and in All Experiments."
     },
     "summary": {
      "n": "3 · Summary",
      "d": "At most 300 characters. Shown on the Backlog card and in All Experiments – so short and clear."
     },
     "best": {
      "n": "4 · Best trials",
      "d": "The trials that show the result best. Tap one to remove it."
     },
     "findings": {
      "n": "5 · Findings",
      "d": "What did we learn? Observations, numbers, surprises."
     },
     "rec": {
      "n": "6 · Recommendation",
      "d": "Follow-up trial, release or discard – with a short text."
     },
     "save": {
      "n": "7 · Save conclusion",
      "d": "Saves and logs the change. If you leave the page with unsaved changes, TrippleT asks."
     }
    }
   },
   {
    "k": "Where",
    "title": "Where the conclusion shows up",
    "text": "You write a conclusion once – it is visible in many places. Click the cards.",
    "steps": [
     "Backlog and All Experiments show outcome and summary.",
     "The quick search finds text in the conclusion.",
     "Report and experiment request show the conclusions of the series."
    ],
    "tip": "In All Experiments the filter «without conclusion» finds all series where it is still missing.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "Coloured dot = conclusion there. Dashed ring in «Done» = conclusion missing."
     },
     "all": {
      "n": "All Experiments",
      "d": "Columns Outcome and Conclusion, plus the conclusion filter."
     },
     "search": {
      "n": "Quick search",
      "d": "Field «Conclusion»: finds series by words in the conclusion, e.g. «soft knot»."
     },
     "report": {
      "n": "Report",
      "d": "The «✅ Conclusion» button shows the conclusions of all series of the report above the charts – also in the PDF."
     },
     "request": {
      "n": "Experiment request",
      "d": "The request window shows the results of the linked series."
     },
     "bell": {
      "n": "Bell",
      "d": "On the first save the requester gets a message."
     }
    }
   },
   {
    "k": "Archive",
    "title": "Archive (practice)",
    "text": "Series are archived from «To Be Cleaned». If the conclusion is missing, TrippleT asks. Try all three series.",
    "steps": [
     "«→ Archived» on «Demo series G» (cleaned, with conclusion).",
     "The same on «Demo series F» (no conclusion): TrippleT asks.",
     "«Demo series E» is still «Done» – that does not work this way."
    ],
    "tip": "In the Backlog you can drag many series from «To Be Cleaned» to «Archived» at once (Ctrl+click).",
    "spots": {
     "table": {
      "n": "Practice",
      "d": "Three series: one done, one cleaned without conclusion, one cleaned with conclusion."
     }
    }
   },
   {
    "k": "Good conclusion",
    "title": "What makes a good conclusion",
    "text": "A conclusion helps the next person with a similar question. Weak on the left, helpful on the right. Click a row.",
    "steps": [
     "Concrete: name numbers and conditions.",
     "Honest: «not achieved» is a result too.",
     "Forward-looking: a clear recommendation."
    ],
    "tip": "Below you can jump to the Backlog and close a done series.",
    "spots": {
     "g1": {
      "n": "Summary",
      "d": "Shown on the card and in the list. The key statement with a number."
     },
     "g2": {
      "n": "Best trials",
      "d": "Saves the reader searching the table."
     },
     "g3": {
      "n": "Findings",
      "d": "Record limits and mishaps too – that is often the most valuable part."
     },
     "g4": {
      "n": "Recommendation",
      "d": "What next? Follow-up trial, release or discard."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What does the status «Done» mean?",
    "a": [
     "The trials are done, ready to be analysed",
     "The conclusion is written",
     "The series is archived",
     "The series is deleted"
    ],
    "c": 0,
    "e": "The conclusion is not tied to the status – you write it after the analysis.",
    "sc": 0
   },
   {
    "q": "Where do you write the conclusion?",
    "a": [
     "«Conclusion» tab in Show Experiment",
     "In the bell",
     "In the report",
     "In Settings"
    ],
    "c": 0,
    "e": "Access level 2 or higher.",
    "sc": 1
   },
   {
    "q": "How long may the summary be?",
    "a": [
     "At most 300 characters",
     "Unlimited",
     "One word",
     "30 characters"
    ],
    "c": 0,
    "e": "It shows on the Backlog card and in All Experiments.",
    "sc": 1
   },
   {
    "q": "Who gets a message on the first save?",
    "a": [
     "The person who made the experiment request",
     "All users",
     "Nobody",
     "Superusers only"
    ],
    "c": 0,
    "e": "They get a message in the bell.",
    "sc": 2
   },
   {
    "q": "You archive a series without a conclusion. What happens?",
    "a": [
     "TrippleT asks first",
     "It is not possible",
     "The conclusion is written automatically",
     "The series is deleted"
    ],
    "c": 0,
    "e": "You can archive anyway – better write the conclusion first.",
    "sc": 3
   },
   {
    "q": "How do you find all series that still lack a conclusion?",
    "a": [
     "All Experiments → filter «without conclusion»",
     "Press F5",
     "In Settings",
     "Via the bell"
    ],
    "c": 0,
    "e": "In the Backlog the dashed ring in «Done» also shows missing conclusions.",
    "sc": 2
   }
  ],
  "app": {
   "bell.title": "Notifications",
   "bl.machine.cancel": "Cancel",
   "bl.machine.ok": "Move",
   "bl.many.title": "Move series",
   "cc.archiveQ": "This series has no conclusion yet (tab \"Conclusion\" in Show Experiment). Archive it anyway?",
   "cc.best": "Best trials",
   "cc.criteria": "Evaluation",
   "cc.doneMissing": "Done – no conclusion yet",
   "cc.filterNone": "Without conclusion",
   "cc.findings": "Findings",
   "cc.findingsPh": "What did we learn? Observations, numbers, surprises…",
   "cc.fromRequest": "From the experiment request",
   "cc.goal": "Goal",
   "cc.goalHint": "(no experiment request – what should this series show?)",
   "cc.hint": "The conclusion of this series – write it whenever the analysis is done (\"Done\" only means: ready to be analysed).",
   "cc.noneChosen": "none chosen yet",
   "cc.o.achieved": "Achieved",
   "cc.o.not_achieved": "Not achieved",
   "cc.o.open": "Open",
   "cc.o.partly": "Partly",
   "cc.outcome": "Outcome",
   "cc.pick": "+ Choose trials…",
   "cc.r.discard": "Discard",
   "cc.r.follow_up": "Follow-up trial",
   "cc.r.release": "Release",
   "cc.reason": "Reason",
   "cc.recPh": "e.g. confirm at 900 m/min",
   "cc.recommendation": "Recommendation",
   "cc.requestResults": "Results of the linked series",
   "cc.save": "Save conclusion",
   "cc.saved": "Conclusion saved",
   "cc.savedNotified": "Conclusion saved – the requester was notified",
   "cc.summary": "Summary",
   "cc.summaryPh": "One or two sentences – shown on the Backlog card and in All Experiments",
   "cc.tab": "Conclusion",
   "cc.task": "Task",
   "cc.unsaved": "● unsaved changes",
   "exp.col.outcome": "Outcome",
   "exp.col.summary": "Conclusion",
   "nav./backlog": "Backlog",
   "nav./experiments": "All Experiments",
   "qsr.conclusion": "Conclusion",
   "qsr.title": "Search",
   "rep.open": "Report",
   "status.3": "Done",
   "status.4": "To Be Cleaned",
   "status.5": "Archived"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Cerrar una serie: conclusión y archivo",
   "lead": "Cuando los ensayos están evaluados, escribes la conclusión: ¿cuál era el objetivo, qué salió, qué recomendamos? Después la serie se ordena y se archiva. Cinco escenas, con práctica.",
   "note": "Pantalla redibujada con series inventadas. En este tutorial no se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "flow": [
    "Los ensayos están hechos – la serie está lista para evaluar.",
    "Evaluar y escribir la conclusión.",
    "Un superusuario revisa y ordena.",
    "Cerrada, se encuentra en el archivo."
   ],
   "demoReason": "Demo: los nudos se abren demasiado pronto.",
   "demoTask": "Demo: comparar dos boquillas con el mismo ajuste.",
   "demoCriteria": "Demo: nudos/m y estabilidad.",
   "demoSummary": "Demo: boquilla B más estable, pero 8 % más de aire.",
   "bellDemo": "Conclusión escrita: DEMO-0105",
   "missing": "falta",
   "nowWrite": "Elige un resultado, escribe una conclusión breve, elige los mejores ensayos y una recomendación – luego guarda.",
   "nowArchiveStart": "Haz clic en «→ Archivado» en una serie. Sin conclusión TrippleT pregunta antes.",
   "nowNotClean": "Al archivo llegan series desde «Por limpiar» (nivel de acceso 2). Desde otros estados solo superusuarios.",
   "nowArchived": "«{n}» está archivada.",
   "nowWriteFirst": "Bien – primero escribe la conclusión, luego archiva.",
   "good": [
    [
     "Conclusión breve",
     "Ensayos hechos, ver tabla.",
     "La boquilla B mantiene los nudos un 20 % mejor a 0.6 cN/dtex, pero necesita un 8 % más de aire."
    ],
    [
     "Mejores ensayos",
     "ninguno elegido",
     "V003, V004 – los de mejor estabilidad"
    ],
    [
     "Hallazgos",
     "Fue bien.",
     "Por encima de 5 bar ya no mejora; rotura de hilo en V002 a los 10 min."
    ],
    [
     "Recomendación",
     "–",
     "Ensayo de seguimiento: confirmar la boquilla B a 900 m/min."
    ]
   ]
  },
  "scenes": [
   {
    "k": "Flujo",
    "title": "El camino al archivo",
    "text": "«Terminado» solo significa: los ensayos están hechos, la serie está lista para evaluar. La conclusión se escribe cuando la evaluación está lista – no está ligada a un cambio de estado.",
    "steps": [
     "Pasa la serie a «Terminado» cuando todos los ensayos estén hechos.",
     "Evalúa y anótalo en la pestaña «Conclusión».",
     "Un superusuario ordena; después la serie va al archivo."
    ],
    "tip": "En la tarjeta del Backlog un anillo discontinuo significa: terminado, pero aún sin conclusión.",
    "spots": {
     "done": {
      "n": "1 · Terminado",
      "d": "Lista para evaluar. Es el momento de la conclusión."
     },
     "write": {
      "n": "2 · Conclusión",
      "d": "La pestaña «Conclusión» en Show Experiment, nivel de acceso 2 o superior."
     },
     "clean": {
      "n": "3 · Por limpiar",
      "d": "Un superusuario revisa la serie. Se cierran las repeticiones abiertas."
     },
     "archive": {
      "n": "4 · Archivado",
      "d": "Desde «Por limpiar» con nivel de acceso 2. Sin conclusión TrippleT pregunta antes."
     }
    }
   },
   {
    "k": "Escribir",
    "title": "Escribir la conclusión (práctica)",
    "text": "La pestaña «Conclusión» en Show Experiment. Si la serie tiene una solicitud de experimento, arriba aparece lo que se pidió – si no, escribes tú un objetivo. Prueba todos los campos.",
    "steps": [
     "Elige el resultado: logrado, en parte, no logrado o abierto.",
     "Conclusión breve (1–2 frases), mejores ensayos, hallazgos.",
     "Elige una recomendación y «Guardar conclusión»."
    ],
    "tip": "Al guardar por primera vez, la persona que hizo la solicitud recibe un mensaje en la campana.",
    "spots": {
     "request": {
      "n": "1 · De la solicitud de experimento",
      "d": "Motivo, tarea y evaluación de la solicitud – para medir la conclusión con ellos. Sin solicitud aparece un campo «Objetivo»."
     },
     "outcome": {
      "n": "2 · Resultado",
      "d": "Su color aparece en la pestaña, en la tarjeta del Backlog y en All Experiments."
     },
     "summary": {
      "n": "3 · Conclusión breve",
      "d": "Como máximo 300 caracteres. Aparece en la tarjeta del Backlog y en All Experiments – breve y claro."
     },
     "best": {
      "n": "4 · Mejores ensayos",
      "d": "Los ensayos que mejor muestran el resultado. Un toque quita uno."
     },
     "findings": {
      "n": "5 · Hallazgos",
      "d": "¿Qué aprendimos? Observaciones, cifras, sorpresas."
     },
     "rec": {
      "n": "6 · Recomendación",
      "d": "Ensayo de seguimiento, liberar o descartar – con un texto breve."
     },
     "save": {
      "n": "7 · Guardar conclusión",
      "d": "Guarda y registra el cambio. Si sales con cambios sin guardar, TrippleT pregunta."
     }
    }
   },
   {
    "k": "Dónde aparece",
    "title": "Dónde aparece la conclusión",
    "text": "Una conclusión se escribe una vez – y se ve en muchos lugares. Haz clic en las tarjetas.",
    "steps": [
     "El Backlog y All Experiments muestran resultado y conclusión breve.",
     "La búsqueda rápida encuentra texto de la conclusión.",
     "El informe y la solicitud de experimento muestran las conclusiones de las series."
    ],
    "tip": "En All Experiments el filtro «sin conclusión» encuentra todas las series en las que aún falta.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "Punto de color = hay conclusión. Anillo discontinuo en «Terminado» = falta."
     },
     "all": {
      "n": "All Experiments",
      "d": "Columnas Resultado y Conclusión, más el filtro de conclusión."
     },
     "search": {
      "n": "Búsqueda rápida",
      "d": "Campo «Conclusión»: encuentra series por palabras de la conclusión, p. ej. «nudo blando»."
     },
     "report": {
      "n": "Informe",
      "d": "El botón «✅ Conclusion» muestra las conclusiones de todas las series del informe sobre los gráficos – también en el PDF."
     },
     "request": {
      "n": "Solicitud de experimento",
      "d": "La ventana de la solicitud muestra los resultados de las series vinculadas."
     },
     "bell": {
      "n": "Campana",
      "d": "Al guardar por primera vez, quien hizo la solicitud recibe un mensaje."
     }
    }
   },
   {
    "k": "Archivar",
    "title": "Archivar (práctica)",
    "text": "Se archiva desde «Por limpiar». Si falta la conclusión, TrippleT pregunta. Prueba las tres series.",
    "steps": [
     "«→ Archivado» en «Demo series G» (limpiada, con conclusión).",
     "Lo mismo en «Demo series F» (sin conclusión): TrippleT pregunta.",
     "«Demo series E» sigue en «Terminado» – así no funciona."
    ],
    "tip": "En el Backlog puedes arrastrar muchas series de «Por limpiar» a «Archivado» a la vez (Ctrl+clic).",
    "spots": {
     "table": {
      "n": "Práctica",
      "d": "Tres series: una terminada, una limpiada sin conclusión y una limpiada con conclusión."
     }
    }
   },
   {
    "k": "Buena conclusión",
    "title": "Qué hace buena una conclusión",
    "text": "Una conclusión ayuda a la próxima persona con una pregunta parecida. Débil a la izquierda, útil a la derecha. Haz clic en una fila.",
    "steps": [
     "Concreta: nombra cifras y condiciones.",
     "Honesta: «no logrado» también es un resultado.",
     "Hacia adelante: una recomendación clara."
    ],
    "tip": "Abajo puedes ir al Backlog y cerrar una serie terminada.",
    "spots": {
     "g1": {
      "n": "Conclusión breve",
      "d": "Aparece en la tarjeta y en la lista. La afirmación principal con una cifra."
     },
     "g2": {
      "n": "Mejores ensayos",
      "d": "Ahorra al lector buscar en la tabla."
     },
     "g3": {
      "n": "Hallazgos",
      "d": "Anota también límites y fallos – suele ser lo más valioso."
     },
     "g4": {
      "n": "Recomendación",
      "d": "¿Qué sigue? Ensayo de seguimiento, liberar o descartar."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué significa el estado «Terminado»?",
    "a": [
     "Los ensayos están hechos, lista para evaluar",
     "La conclusión está escrita",
     "La serie está archivada",
     "La serie está eliminada"
    ],
    "c": 0,
    "e": "La conclusión no está ligada al estado – la escribes después de evaluar.",
    "sc": 0
   },
   {
    "q": "¿Dónde escribes la conclusión?",
    "a": [
     "Pestaña «Conclusión» en Show Experiment",
     "En la campana",
     "En el informe",
     "En Ajustes"
    ],
    "c": 0,
    "e": "Nivel de acceso 2 o superior.",
    "sc": 1
   },
   {
    "q": "¿Qué longitud puede tener la conclusión breve?",
    "a": [
     "Como máximo 300 caracteres",
     "Ilimitada",
     "Una palabra",
     "30 caracteres"
    ],
    "c": 0,
    "e": "Aparece en la tarjeta del Backlog y en All Experiments.",
    "sc": 1
   },
   {
    "q": "¿Quién recibe un mensaje al guardar por primera vez?",
    "a": [
     "Quien hizo la solicitud de experimento",
     "Todos los usuarios",
     "Nadie",
     "Solo superusuarios"
    ],
    "c": 0,
    "e": "Recibe un mensaje en la campana.",
    "sc": 2
   },
   {
    "q": "Archivas una serie sin conclusión. ¿Qué pasa?",
    "a": [
     "TrippleT pregunta antes",
     "No es posible",
     "La conclusión se escribe sola",
     "La serie se elimina"
    ],
    "c": 0,
    "e": "Puedes archivar igualmente – mejor escribir antes la conclusión.",
    "sc": 3
   },
   {
    "q": "¿Cómo encuentras todas las series a las que les falta la conclusión?",
    "a": [
     "All Experiments → filtro «sin conclusión»",
     "Pulsar F5",
     "En Ajustes",
     "Con la campana"
    ],
    "c": 0,
    "e": "En el Backlog, el anillo discontinuo en «Terminado» también lo indica.",
    "sc": 2
   }
  ],
  "app": {
   "bell.title": "Notificaciones",
   "bl.machine.cancel": "Cancelar",
   "bl.machine.ok": "Mover",
   "bl.many.title": "Mover series",
   "cc.archiveQ": "Esta serie aún no tiene conclusión (pestaña \"Conclusión\" en Show Experiment). ¿Archivarla de todos modos?",
   "cc.best": "Mejores ensayos",
   "cc.criteria": "Evaluación",
   "cc.doneMissing": "Done – aún sin conclusión",
   "cc.filterNone": "Sin conclusión",
   "cc.findings": "Hallazgos",
   "cc.findingsPh": "¿Qué aprendimos? Observaciones, cifras, sorpresas…",
   "cc.fromRequest": "De la solicitud de experimento",
   "cc.goal": "Objetivo",
   "cc.goalHint": "(sin solicitud de experimento – ¿qué debe mostrar esta serie?)",
   "cc.hint": "La conclusión de esta serie – escríbela cuando termine el análisis (\"Done\" solo significa: lista para analizar).",
   "cc.noneChosen": "ninguno elegido todavía",
   "cc.o.achieved": "Logrado",
   "cc.o.not_achieved": "No logrado",
   "cc.o.open": "Abierto",
   "cc.o.partly": "Parcialmente",
   "cc.outcome": "Resultado",
   "cc.pick": "+ Elegir ensayos…",
   "cc.r.discard": "Descartar",
   "cc.r.follow_up": "Ensayo de seguimiento",
   "cc.r.release": "Liberar",
   "cc.reason": "Motivo",
   "cc.recPh": "p. ej. confirmar a 900 m/min",
   "cc.recommendation": "Recomendación",
   "cc.requestResults": "Resultados de las series vinculadas",
   "cc.save": "Guardar conclusión",
   "cc.saved": "Conclusión guardada",
   "cc.savedNotified": "Conclusión guardada – se notificó al solicitante",
   "cc.summary": "Resumen",
   "cc.summaryPh": "Una o dos frases – se muestran en la tarjeta del Backlog y en All Experiments",
   "cc.tab": "Conclusión",
   "cc.task": "Tarea",
   "cc.unsaved": "● cambios sin guardar",
   "exp.col.outcome": "Resultado",
   "exp.col.summary": "Conclusión",
   "nav./backlog": "Backlog",
   "nav./experiments": "Todos los experimentos",
   "qsr.conclusion": "Conclusión",
   "qsr.title": "Buscar",
   "rep.open": "Informe",
   "status.3": "Terminado",
   "status.4": "Por limpiar",
   "status.5": "Archivado"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "结束一个系列：结论和归档",
   "lead": "试验评估完成后，填写结论：目标是什么，结果如何，我们建议什么？之后系列被整理并归档。五个场景，含练习。",
   "note": "按界面重绘，系列均为虚构。本教程不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "flow": [
    "试验已完成——系列可以进行评估。",
    "评估并填写结论。",
    "由超级用户检查并整理。",
    "已结束，可在归档中找到。"
   ],
   "demoReason": "演示：网络结过早打开。",
   "demoTask": "演示：在相同设置下比较两个喷嘴。",
   "demoCriteria": "演示：每米网络结数和稳定性。",
   "demoSummary": "演示：喷嘴 B 更稳定，但多用 8 % 空气。",
   "bellDemo": "结论已填写：DEMO-0105",
   "missing": "缺少",
   "nowWrite": "选择结果，写简短结论，选择最佳试验和建议——然后保存。",
   "nowArchiveStart": "点击某个系列的「→ 已归档」。没有结论时 TrippleT 会先询问。",
   "nowNotClean": "系列从「待清理」进入归档（访问级别 2 起）。其他状态仅限超级用户。",
   "nowArchived": "「{n}」已归档。",
   "nowWriteFirst": "很好——先写结论，再归档。",
   "good": [
    [
     "简短结论",
     "试验已完成，见表格。",
     "在 0.6 cN/dtex 下喷嘴 B 的网络结保持率高 20 %，但多用 8 % 空气。"
    ],
    [
     "最佳试验",
     "未选择",
     "V003、V004——稳定性最好的两个"
    ],
    [
     "发现",
     "进展顺利。",
     "超过 5 bar 后不再改善；V002 在 10 分钟后断纱。"
    ],
    [
     "建议",
     "–",
     "后续试验：在 900 m/min 下确认喷嘴 B。"
    ]
   ]
  },
  "scenes": [
   {
    "k": "流程",
    "title": "进入归档的路径",
    "text": "「已完成」只表示：试验已做完，系列可以评估。评估完成后再写结论——与状态变更无关。",
    "steps": [
     "所有试验完成后，把系列移到「已完成」。",
     "评估并记录在「结论」标签页中。",
     "由超级用户整理；之后系列进入归档。"
    ],
    "tip": "Backlog 卡片上的虚线圆圈表示：已完成，但还没有结论。",
    "spots": {
     "done": {
      "n": "1 · 已完成",
      "d": "可以评估。此时适合写结论。"
     },
     "write": {
      "n": "2 · 结论",
      "d": "Show Experiment 中的「结论」标签页，访问级别 2 及以上。"
     },
     "clean": {
      "n": "3 · 待清理",
      "d": "由超级用户检查系列。未完成的复测会被关闭。"
     },
     "archive": {
      "n": "4 · 已归档",
      "d": "从「待清理」归档需访问级别 2。没有结论时 TrippleT 会先询问。"
     }
    }
   },
   {
    "k": "填写结论",
    "title": "填写结论（练习）",
    "text": "Show Experiment 中的「结论」标签页。如果系列有试验申请，顶部会显示申请内容——否则你自己写目标。试试所有字段。",
    "steps": [
     "选择结果：已达成、部分达成、未达成或待定。",
     "简短结论（1–2 句）、最佳试验、发现。",
     "选择建议，然后点「保存结论」。"
    ],
    "tip": "首次保存时，提出申请的人会在铃铛中收到消息。",
    "spots": {
     "request": {
      "n": "1 · 来自试验申请",
      "d": "申请中的原因、任务和评估方式——用来衡量结论。没有申请时这里是「目标」字段。"
     },
     "outcome": {
      "n": "2 · 结果",
      "d": "其颜色会显示在标签页、Backlog 卡片和 All Experiments 中。"
     },
     "summary": {
      "n": "3 · 简短结论",
      "d": "最多 300 个字符。显示在 Backlog 卡片和 All Experiments 中——请简明扼要。"
     },
     "best": {
      "n": "4 · 最佳试验",
      "d": "最能体现结果的试验。点一下可移除。"
     },
     "findings": {
      "n": "5 · 发现",
      "d": "我们学到了什么？观察、数据、意外。"
     },
     "rec": {
      "n": "6 · 建议",
      "d": "后续试验、放行或放弃——附简短说明。"
     },
     "save": {
      "n": "7 · 保存结论",
      "d": "保存并记录修改。若有未保存内容就离开页面，TrippleT 会询问。"
     }
    }
   },
   {
    "k": "在哪里显示",
    "title": "结论会在哪里显示",
    "text": "结论只需写一次——却会在很多地方显示。点击卡片。",
    "steps": [
     "Backlog 和 All Experiments 显示结果和简短结论。",
     "快速搜索可以查找结论中的文字。",
     "报告和试验申请会显示各系列的结论。"
    ],
    "tip": "在 All Experiments 中，用「无结论」筛选可以找到所有还缺结论的系列。",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "彩色圆点 = 已有结论。「已完成」中的虚线圆圈 = 缺少结论。"
     },
     "all": {
      "n": "All Experiments",
      "d": "结果和结论两列，以及结论筛选。"
     },
     "search": {
      "n": "快速搜索",
      "d": "「结论」字段：通过结论中的词语查找系列，例如「软结」。"
     },
     "report": {
      "n": "报告",
      "d": "「✅ Conclusion」按钮在图表上方显示报告中所有系列的结论——PDF 中也有。"
     },
     "request": {
      "n": "试验申请",
      "d": "申请窗口中显示关联系列的结果。"
     },
     "bell": {
      "n": "铃铛",
      "d": "首次保存时，申请人会收到消息。"
     }
    }
   },
   {
    "k": "归档",
    "title": "归档（练习）",
    "text": "从「待清理」归档。缺少结论时 TrippleT 会询问。三个系列都试试。",
    "steps": [
     "对「Demo series G」（已清理，有结论）点「→ 已归档」。",
     "对「Demo series F」（无结论）同样操作：TrippleT 会询问。",
     "「Demo series E」仍是「已完成」——这样不行。"
    ],
    "tip": "在 Backlog 中可以一次把多个系列从「待清理」拖到「已归档」（Ctrl+点击）。",
    "spots": {
     "table": {
      "n": "练习",
      "d": "三个系列：一个已完成，一个已清理但无结论，一个已清理且有结论。"
     }
    }
   },
   {
    "k": "好结论",
    "title": "怎样才算好结论",
    "text": "结论能帮助下一个有类似问题的人。左边较弱，右边有用。点击某一行。",
    "steps": [
     "具体：写出数字和条件。",
     "诚实：「未达成」也是结果。",
     "面向未来：明确的建议。"
    ],
    "tip": "下方可以跳转到 Backlog，结束一个已完成的系列。",
    "spots": {
     "g1": {
      "n": "简短结论",
      "d": "显示在卡片和列表中。带数字的核心结论。"
     },
     "g2": {
      "n": "最佳试验",
      "d": "省去读者在表格中查找的时间。"
     },
     "g3": {
      "n": "发现",
      "d": "也记录局限和失误——这往往最有价值。"
     },
     "g4": {
      "n": "建议",
      "d": "下一步做什么？后续试验、放行或放弃。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "「已完成」状态表示什么？",
    "a": [
     "试验已完成，可以评估",
     "结论已填写",
     "系列已归档",
     "系列已删除"
    ],
    "c": 0,
    "e": "结论与状态无关——评估后再写。",
    "sc": 0
   },
   {
    "q": "在哪里填写结论？",
    "a": [
     "Show Experiment 的「结论」标签页",
     "在铃铛中",
     "在报告中",
     "在设置中"
    ],
    "c": 0,
    "e": "访问级别 2 及以上。",
    "sc": 1
   },
   {
    "q": "简短结论最长多少？",
    "a": [
     "最多 300 个字符",
     "不限",
     "一个词",
     "30 个字符"
    ],
    "c": 0,
    "e": "它会显示在 Backlog 卡片和 All Experiments 中。",
    "sc": 1
   },
   {
    "q": "首次保存时谁会收到消息？",
    "a": [
     "提出试验申请的人",
     "所有用户",
     "没有人",
     "仅超级用户"
    ],
    "c": 0,
    "e": "其会在铃铛中收到消息。",
    "sc": 2
   },
   {
    "q": "归档没有结论的系列会怎样？",
    "a": [
     "TrippleT 会先询问",
     "无法归档",
     "自动生成结论",
     "系列被删除"
    ],
    "c": 0,
    "e": "仍然可以归档——但最好先写结论。",
    "sc": 3
   },
   {
    "q": "如何找到所有还缺结论的系列？",
    "a": [
     "All Experiments → 筛选「无结论」",
     "按 F5",
     "在设置中",
     "通过铃铛"
    ],
    "c": 0,
    "e": "在 Backlog 中，「已完成」里的虚线圆圈也会提示缺少结论。",
    "sc": 2
   }
  ],
  "app": {
   "bell.title": "通知",
   "bl.machine.cancel": "取消",
   "bl.machine.ok": "移动",
   "bl.many.title": "移动系列",
   "cc.archiveQ": "该系列尚无结论（Show Experiment 中的\"结论\"选项卡）。仍要归档吗？",
   "cc.best": "最佳试验",
   "cc.criteria": "评估",
   "cc.doneMissing": "Done – 尚无结论",
   "cc.filterNone": "无结论",
   "cc.findings": "发现",
   "cc.findingsPh": "我们学到了什么？观察、数据、意外…",
   "cc.fromRequest": "来自实验申请",
   "cc.goal": "目标",
   "cc.goalHint": "（无实验申请 – 本系列要说明什么？）",
   "cc.hint": "本系列的结论 – 分析完成后随时填写（\"Done\" 仅表示：可以开始分析）。",
   "cc.noneChosen": "尚未选择",
   "cc.o.achieved": "已达成",
   "cc.o.not_achieved": "未达成",
   "cc.o.open": "待定",
   "cc.o.partly": "部分达成",
   "cc.outcome": "结果",
   "cc.pick": "+ 选择试验…",
   "cc.r.discard": "放弃",
   "cc.r.follow_up": "后续试验",
   "cc.r.release": "发布",
   "cc.reason": "原因",
   "cc.recPh": "例如：在 900 m/min 下确认",
   "cc.recommendation": "建议",
   "cc.requestResults": "关联系列的结果",
   "cc.save": "保存结论",
   "cc.saved": "结论已保存",
   "cc.savedNotified": "结论已保存 – 已通知申请人",
   "cc.summary": "摘要",
   "cc.summaryPh": "一两句话 – 显示在待办卡片和 All Experiments 中",
   "cc.tab": "结论",
   "cc.task": "任务",
   "cc.unsaved": "● 有未保存的更改",
   "exp.col.outcome": "结果",
   "exp.col.summary": "结论",
   "nav./backlog": "待办",
   "nav./experiments": "所有实验",
   "qsr.conclusion": "结论",
   "qsr.title": "搜索",
   "rep.open": "报告",
   "status.3": "已完成",
   "status.4": "待清理",
   "status.5": "已归档"
  }
 }
};
