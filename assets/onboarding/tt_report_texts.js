window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Report: Diagramme zu einer Serie",
   "lead": "Der Report zeigt die Werte einer Versuchsserie als Diagramme. Du wählst, was auf den Achsen steht, vergleichst mit anderen Serien, klickst dich zu den einzelnen Versuchen durch und speicherst oder druckst das Ergebnis. Fünf Szenen mit Übungen.",
   "note": "Nachgebaute, vereinfachte Ansicht mit erfundenen Werten. Die Knöpfe des Reports sind in TrippleT englisch (wie im Desktop) – darum auch hier. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowAxesStart": "Wähle oben einen anderen Wert (Y) oder eine andere Gruppierung (X).",
   "nowAxis": "Das Diagramm zeichnet sich neu.",
   "nowTwoLevels": "Zwei Ebenen: Jede Gruppe zeigt darunter die zweite Ebene – nur Kombinationen, die es wirklich gibt.",
   "nowPlus": "+ fügt im echten Report einen weiteren Wert ins selbe Diagramm.",
   "nowCompareStart": "Klicke «+ Compare», um eine zweite Serie dazuzunehmen. Klicke dann auf einen Balken.",
   "nowCompared": "Die zweite Serie ist da – jede Serie hat ihre Farbe und einen Chip oben.",
   "nowRemoved": "Serie entfernt (✕ am Chip).",
   "nowDrill": "Drill: Jetzt siehst du die einzelnen Versuche hinter «{g}». Oben in DRILL kommst du zurück.",
   "nowBack": "Zurück zur ersten Ebene.",
   "nowShowStart": "Schalte ± SD, Min/Max und Notes ein und aus. Fahre mit der Maus über einen Düsennamen in der Legende.",
   "now_sd": "± SD: Standardabweichung als Strich ein/aus.",
   "now_mm": "↕ Min/Max: kleinster und grösster Wert als Marke.",
   "now_notes": "Notes: Werte mit einer Notiz bekommen einen violetten Rand.",
   "drawingNote": "Platzhalter – im Report erscheint hier die echte Zeichnung aus Manage Jets.",
   "nowSaveStart": "Probier 💾 Save, 📂 Open und 📄 PDF.",
   "nowSaved": "Gespeichert – der Report erscheint jetzt in Show Experiment und im Backlog.",
   "nowOpened": "Geöffnet.",
   "nowPdf": "Das PDF würde jetzt erstellt."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Der Report auf einen Blick",
    "text": "Du öffnest den Report in Show Experiment mit dem Diagramm-Symbol. Oben die Werkzeugleiste, darunter die Diagramm-Karten. Klicke auf die grünen Nummern.",
    "steps": [
     "In Show Experiment auf das Report-Symbol klicken.",
     "Achsen pro Diagramm wählen.",
     "Auf einen Balken klicken, um zu den Versuchen zu gelangen."
    ],
    "tip": "Für Diagramme über viele Serien gibt es Smart Chart – mit eigenem Tutorial.",
    "spots": {
     "web": {
      "n": "1 · Rahmen der Web-App",
      "d": "Zurück zur Serie und «Link» (kopiert einen Link zu genau diesem Report). Reports sind dieselben wie im Desktop."
     },
     "show": {
      "n": "2 · Anzeige",
      "d": "Anzahl Diagramme, ± SD, Min/Max, Notes und Legende."
     },
     "series": {
      "n": "3 · Serien",
      "d": "Die Serien im Report als farbige Chips, dazu + Compare und + Image."
     },
     "saveopen": {
      "n": "4 · Speichern und Teilen",
      "d": "Save, Open und PDF. Mehr in Szene 5."
     },
     "axes": {
      "n": "5 · Achsen",
      "d": "Welcher Wert (Y) und wonach gruppiert (X). Szene 2."
     },
     "bars": {
      "n": "6 · Diagramm",
      "d": "Ein Klick auf einen Balken zeigt die einzelnen Versuche dahinter."
     },
     "drill": {
      "n": "7 · DRILL",
      "d": "Der Weg beim Durchklicken. Ein früherer Schritt führt zurück."
     }
    }
   },
   {
    "k": "Achsen",
    "title": "Was ein Diagramm zeigt (Übung)",
    "text": "Jede Karte hat oben ihre Achsen. Y ist der Wert, X die Gruppierung. Mit der zweiten Ebene (›) siehst du z. B. jede Düse unter jedem Druck.",
    "steps": [
     "Y wählen, z. B. Stability.",
     "X wählen, z. B. Jet.",
     "Zweite Ebene nach › wählen – «— none —» geht zurück."
    ],
    "tip": "Neue Y-Achsen wie «FPm effective@0.6cN/dtex» zeigen, wie viele Knoten pro Meter unter Spannung übrig bleiben.",
    "spots": {
     "y": {
      "n": "1 · Y-Achse",
      "d": "Der Wert, der gezeigt wird – z. B. FP/m oder Stabilität."
     },
     "plus": {
      "n": "2 · +",
      "d": "Einen weiteren Wert ins selbe Diagramm."
     },
     "x": {
      "n": "3 · X-Achse",
      "d": "Wonach gruppiert wird: Versuch, Düse, Druck …"
     },
     "x2": {
      "n": "4 · Zweite Ebene",
      "d": "Unterteilt jede Gruppe. Es erscheinen nur Kombinationen, die wirklich getestet wurden."
     }
    }
   },
   {
    "k": "Vergleichen & Drill",
    "title": "Mit anderen Serien vergleichen, durchklicken (Übung)",
    "text": "«+ Compare» nimmt weitere Serien dazu. Ein Klick auf einen Balken zeigt die Versuche dahinter. Probier beides.",
    "steps": [
     "«+ Compare» klicken – im echten Report die Serie suchen und wählen.",
     "Auf einen Balken klicken: Alle Diagramme wechseln zu den einzelnen Versuchen.",
     "In DRILL auf «All» klicken, um zurückzugehen."
    ],
    "tip": "«🎨 Legend» legt Reihenfolge und Farben der Serien fest. Den Chip einer Serie entfernst du mit ✕.",
    "spots": {
     "compare": {
      "n": "+ Compare",
      "d": "Weitere Versuchsserien in denselben Report – jede in ihrer Farbe."
     },
     "drill": {
      "n": "DRILL",
      "d": "Zeigt, wo du bist. Ein Klick auf einen früheren Schritt führt zurück."
     }
    }
   },
   {
    "k": "Anzeigen",
    "title": "Streuung, Notizen und Düsenzeichnung (Übung)",
    "text": "Schalte die Anzeigen ein und aus. Fährst du in der Legende über eine Düse, erscheint nach kurzer Zeit ihre Zeichnung.",
    "steps": [
     "± SD und ↕ Min/Max ein- und ausschalten.",
     "«Notes»: Werte mit Notiz bekommen einen violetten Rand.",
     "Maus auf eine Düse in der Legende – Strg+Klick öffnet die Zeichnung gross."
    ],
    "tip": "Notizen werden im PDF nur gedruckt, wenn du es beim Export ausdrücklich anhakst – nur für interne Berichte.",
    "spots": {
     "sd": {
      "n": "± SD",
      "d": "Standardabweichung als Strich auf dem Balken."
     },
     "mm": {
      "n": "↕ Min/Max",
      "d": "Kleinster und grösster Messwert als Marke."
     },
     "notes": {
      "n": "Notes",
      "d": "Zeigt Notizen aus Show Experiment: violetter Rand, Text beim Darüberfahren. Standardmässig aus."
     },
     "drawing": {
      "n": "Düsenzeichnung",
      "d": "Nur im Web: Maus auf eine Düse der Legende zeigt die in Manage Jets gespeicherte Zeichnung (◀ ▶ bei mehreren). Strg+Klick = gross in neuem Tab."
     }
    }
   },
   {
    "k": "Speichern & PDF",
    "title": "Speichern, öffnen, PDF (Übung)",
    "text": "Ein gespeicherter Report ist mit der Serie verbunden und lässt sich jederzeit wieder öffnen. Probier die drei Fenster.",
    "steps": [
     "💾 Save: Titel und Autor eingeben, «Save Report».",
     "📂 Open: gespeicherte Reports suchen und öffnen.",
     "📄 PDF: Titel und Vorlage wählen, «Export»."
    ],
    "tip": "Gespeicherte Reports öffnest du auch in Show Experiment (Liste neben dem Report-Symbol, «Go!») und über das Report-Symbol im Backlog.",
    "spots": {
     "save": {
      "n": "1 · Save",
      "d": "Speichert den Report mit Titel. Bei einem bestehenden behält «Save as New» den alten."
     },
     "open": {
      "n": "2 · Open",
      "d": "Sucht nach Titel oder Autor. Der Papierkorb in der Liste löscht einen Report."
     },
     "pdf": {
      "n": "3 · PDF",
      "d": "Mit Titel und Layout-Vorlage. Notizen zu Werten nur, wenn angehakt."
     },
     "tpl": {
      "n": "4 · Templates",
      "d": "Das aktuelle Layout als Vorlage speichern oder eine Vorlage anwenden."
     },
     "concl": {
      "n": "5 · Conclusion",
      "d": "Zeigt die Fazits der Serien über den Diagrammen – auch im PDF."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wie siehst du die einzelnen Versuche hinter einem Balken?",
    "a": [
     "Auf den Balken klicken",
     "F5 drücken",
     "Rechtsklick auf die Legende",
     "Das geht nur im Desktop"
    ],
    "c": 0,
    "e": "Alle Diagramme wechseln zu den Versuchen; DRILL zeigt den Weg zurück.",
    "sc": 2
   },
   {
    "q": "Wie nimmst du eine zweite Serie in den Report?",
    "a": [
     "+ Compare",
     "+ Image",
     "Templates",
     "Notes"
    ],
    "c": 0,
    "e": "Jede Serie bekommt ihre Farbe und einen Chip oben.",
    "sc": 2
   },
   {
    "q": "Was zeigt die zweite Ebene der X-Achse (nach ›)?",
    "a": [
     "Jede Gruppe unterteilt, nur getestete Kombinationen",
     "Eine zweite Y-Achse",
     "Die Notizen",
     "Das Fazit"
    ],
    "c": 0,
    "e": "Z. B. jedes Garn mit seinen Düsen darunter.",
    "sc": 1
   },
   {
    "q": "Werden Notizen zu Werten im PDF gedruckt?",
    "a": [
     "Nur wenn du es beim Export anhakst",
     "Immer",
     "Nie",
     "Nur bei Superusern"
    ],
    "c": 0,
    "e": "Standardmässig nicht – nur für interne Berichte anhaken.",
    "sc": 3
   },
   {
    "q": "Wie siehst du die Zeichnung einer Düse im Report?",
    "a": [
     "Maus auf die Düse in der Legende",
     "Doppelklick auf den Titel",
     "Über Templates",
     "Gar nicht"
    ],
    "c": 0,
    "e": "Strg+Klick öffnet sie gross in einem neuen Tab.",
    "sc": 3
   },
   {
    "q": "Wo findest du gespeicherte Reports einer Serie?",
    "a": [
     "In Show Experiment und über das Report-Symbol im Backlog",
     "Nur im Papierkorb",
     "In den Einstellungen",
     "In der Glocke"
    ],
    "c": 0,
    "e": "Und im Report selbst über 📂 Open.",
    "sc": 4
   }
  ],
  "app": {
   "lk.link": "Link",
   "lk.reportTip": "Link zu diesem Report kopieren",
   "nav./backlog": "Backlog",
   "rep.back": "Zurück zur Serie",
   "rep.hint": "Derselbe Report wie in der Desktop-App – hier gespeicherte Reports erscheinen auch dort.",
   "rep.open": "Report",
   "rep.openTip": "3D-Report dieser Versuchsserie öffnen",
   "se.savedReportsTip": "Gespeicherte Reports dieser Serie – Strg+Klick auf Los öffnet einen neuen Tab"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Report: charts for a series",
   "lead": "The report shows the values of a trial series as charts. You choose what is on the axes, compare with other series, click through to the single trials and save or print the result. Five scenes with practice.",
   "note": "Re-drawn, simplified screen with invented values. The report buttons are English in TrippleT (as in the desktop app) – so here too. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "nowAxesStart": "Choose another value (Y) or another grouping (X) at the top.",
   "nowAxis": "The chart is redrawn.",
   "nowTwoLevels": "Two levels: each group shows the second level below it – only combinations that really exist.",
   "nowPlus": "In the real report + adds another value to the same chart.",
   "nowCompareStart": "Click «+ Compare» to add a second series. Then click a bar.",
   "nowCompared": "The second series is there – each series has its colour and a chip at the top.",
   "nowRemoved": "Series removed (✕ on the chip).",
   "nowDrill": "Drill: now you see the single trials behind «{g}». DRILL at the top takes you back.",
   "nowBack": "Back to the first level.",
   "nowShowStart": "Switch ± SD, Min/Max and Notes on and off. Hover over a jet name in the legend.",
   "now_sd": "± SD: standard deviation as a line, on/off.",
   "now_mm": "↕ Min/Max: smallest and largest value as a marker.",
   "now_notes": "Notes: values with a note get a purple outline.",
   "drawingNote": "Placeholder – the report shows the real drawing from Manage Jets here.",
   "nowSaveStart": "Try 💾 Save, 📂 Open and 📄 PDF.",
   "nowSaved": "Saved – the report now appears in Show Experiment and in the Backlog.",
   "nowOpened": "Opened.",
   "nowPdf": "The PDF would now be created."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "The report at a glance",
    "text": "You open the report in Show Experiment with the chart icon. At the top the toolbar, below the chart cards. Click the green numbers.",
    "steps": [
     "Click the report icon in Show Experiment.",
     "Choose the axes per chart.",
     "Click a bar to get to the trials."
    ],
    "tip": "For charts across many series there is Smart Chart – with its own tutorial.",
    "spots": {
     "web": {
      "n": "1 · Web app frame",
      "d": "Back to the series and «Link» (copies a link to exactly this report). Reports are the same as in the desktop app."
     },
     "show": {
      "n": "2 · Display",
      "d": "Number of charts, ± SD, Min/Max, Notes and legend."
     },
     "series": {
      "n": "3 · Series",
      "d": "The series in the report as coloured chips, plus + Compare and + Image."
     },
     "saveopen": {
      "n": "4 · Save and share",
      "d": "Save, Open and PDF. More in scene 5."
     },
     "axes": {
      "n": "5 · Axes",
      "d": "Which value (Y) and grouped by what (X). Scene 2."
     },
     "bars": {
      "n": "6 · Chart",
      "d": "Clicking a bar shows the single trials behind it."
     },
     "drill": {
      "n": "7 · DRILL",
      "d": "The path while clicking through. An earlier step takes you back."
     }
    }
   },
   {
    "k": "Axes",
    "title": "What a chart shows (practice)",
    "text": "Each card has its axes at the top. Y is the value, X the grouping. With the second level (›) you see e.g. each jet under each pressure.",
    "steps": [
     "Choose Y, e.g. Stability.",
     "Choose X, e.g. Jet.",
     "Choose a second level after › – «— none —» goes back."
    ],
    "tip": "New Y axes like «FPm effective@0.6cN/dtex» show how many knots per metre are left under tension.",
    "spots": {
     "y": {
      "n": "1 · Y axis",
      "d": "The value shown – e.g. FP/m or stability."
     },
     "plus": {
      "n": "2 · +",
      "d": "Another value in the same chart."
     },
     "x": {
      "n": "3 · X axis",
      "d": "What it is grouped by: trial, jet, pressure …"
     },
     "x2": {
      "n": "4 · Second level",
      "d": "Splits each group. Only combinations that were really tested appear."
     }
    }
   },
   {
    "k": "Compare & drill",
    "title": "Compare with other series, click through (practice)",
    "text": "«+ Compare» adds more series. Clicking a bar shows the trials behind it. Try both.",
    "steps": [
     "Click «+ Compare» – in the real report search for the series and choose it.",
     "Click a bar: all charts switch to the single trials.",
     "Click «All» in DRILL to go back."
    ],
    "tip": "«🎨 Legend» sets order and colours of the series. Remove a series' chip with ✕.",
    "spots": {
     "compare": {
      "n": "+ Compare",
      "d": "More trial series in the same report – each in its colour."
     },
     "drill": {
      "n": "DRILL",
      "d": "Shows where you are. Clicking an earlier step takes you back."
     }
    }
   },
   {
    "k": "Display",
    "title": "Scatter, notes and jet drawing (practice)",
    "text": "Switch the displays on and off. Hover over a jet in the legend and after a moment its drawing appears.",
    "steps": [
     "Switch ± SD and ↕ Min/Max on and off.",
     "«Notes»: values with a note get a purple outline.",
     "Mouse on a jet in the legend – Ctrl+click opens the drawing large."
    ],
    "tip": "Notes are only printed in the PDF if you explicitly tick it when exporting – for in-house reports only.",
    "spots": {
     "sd": {
      "n": "± SD",
      "d": "Standard deviation as a line on the bar."
     },
     "mm": {
      "n": "↕ Min/Max",
      "d": "Smallest and largest measured value as a marker."
     },
     "notes": {
      "n": "Notes",
      "d": "Shows notes from Show Experiment: purple outline, text on hover. Off by default."
     },
     "drawing": {
      "n": "Jet drawing",
      "d": "Web only: hovering a jet in the legend shows the drawing stored in Manage Jets (◀ ▶ for several). Ctrl+click = large in a new tab."
     }
    }
   },
   {
    "k": "Save & PDF",
    "title": "Save, open, PDF (practice)",
    "text": "A saved report is linked to the series and can be opened again any time. Try the three windows.",
    "steps": [
     "💾 Save: enter title and author, «Save Report».",
     "📂 Open: search saved reports and open one.",
     "📄 PDF: choose title and template, «Export»."
    ],
    "tip": "You also open saved reports in Show Experiment (list next to the report icon, «Go!») and via the report icon in the Backlog.",
    "spots": {
     "save": {
      "n": "1 · Save",
      "d": "Saves the report with a title. For an existing one «Save as New» keeps the old one."
     },
     "open": {
      "n": "2 · Open",
      "d": "Searches by title or author. The bin in the list deletes a report."
     },
     "pdf": {
      "n": "3 · PDF",
      "d": "With title and layout template. Notes on values only when ticked."
     },
     "tpl": {
      "n": "4 · Templates",
      "d": "Save the current layout as a template or apply one."
     },
     "concl": {
      "n": "5 · Conclusion",
      "d": "Shows the conclusions of the series above the charts – also in the PDF."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "How do you see the single trials behind a bar?",
    "a": [
     "Click the bar",
     "Press F5",
     "Right-click the legend",
     "Only in the desktop app"
    ],
    "c": 0,
    "e": "All charts switch to the trials; DRILL shows the way back.",
    "sc": 2
   },
   {
    "q": "How do you add a second series to the report?",
    "a": [
     "+ Compare",
     "+ Image",
     "Templates",
     "Notes"
    ],
    "c": 0,
    "e": "Each series gets its colour and a chip at the top.",
    "sc": 2
   },
   {
    "q": "What does the second level of the X axis (after ›) show?",
    "a": [
     "Each group split up, only tested combinations",
     "A second Y axis",
     "The notes",
     "The conclusion"
    ],
    "c": 0,
    "e": "E.g. each yarn with its jets below it.",
    "sc": 1
   },
   {
    "q": "Are notes on values printed in the PDF?",
    "a": [
     "Only if you tick it when exporting",
     "Always",
     "Never",
     "Only for superusers"
    ],
    "c": 0,
    "e": "Not by default – tick it only for in-house reports.",
    "sc": 3
   },
   {
    "q": "How do you see the drawing of a jet in the report?",
    "a": [
     "Mouse on the jet in the legend",
     "Double-click the title",
     "Via Templates",
     "Not at all"
    ],
    "c": 0,
    "e": "Ctrl+click opens it large in a new tab.",
    "sc": 3
   },
   {
    "q": "Where do you find saved reports of a series?",
    "a": [
     "In Show Experiment and via the report icon in the Backlog",
     "Only in the recycle bin",
     "In Settings",
     "In the bell"
    ],
    "c": 0,
    "e": "And in the report itself via 📂 Open.",
    "sc": 4
   }
  ],
  "app": {
   "lk.link": "Link",
   "lk.reportTip": "Copy a link to this report",
   "nav./backlog": "Backlog",
   "rep.back": "Back to the series",
   "rep.hint": "Same report as in the desktop app – reports saved here also appear there.",
   "rep.open": "Report",
   "rep.openTip": "Open 3D report for this trial series",
   "se.savedReportsTip": "Saved reports of this series – Ctrl+click on Go opens a new tab"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Informe: gráficos de una serie",
   "lead": "El informe muestra los valores de una serie de ensayos como gráficos. Eliges qué va en los ejes, comparas con otras series, entras hasta los ensayos individuales y guardas o imprimes el resultado. Cinco escenas con práctica.",
   "note": "Pantalla redibujada y simplificada con valores inventados. Los botones del informe están en inglés en TrippleT (como en el escritorio) – por eso también aquí. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "nowAxesStart": "Elige arriba otro valor (Y) u otra agrupación (X).",
   "nowAxis": "El gráfico se vuelve a dibujar.",
   "nowTwoLevels": "Dos niveles: cada grupo muestra debajo el segundo nivel – solo combinaciones que existen de verdad.",
   "nowPlus": "En el informe real + añade otro valor al mismo gráfico.",
   "nowCompareStart": "Haz clic en «+ Compare» para añadir una segunda serie. Luego haz clic en una barra.",
   "nowCompared": "La segunda serie está – cada serie tiene su color y una ficha arriba.",
   "nowRemoved": "Serie quitada (✕ en la ficha).",
   "nowDrill": "Drill: ahora ves los ensayos individuales detrás de «{g}». DRILL arriba te lleva de vuelta.",
   "nowBack": "De vuelta al primer nivel.",
   "nowShowStart": "Activa y desactiva ± SD, Min/Max y Notes. Pasa el ratón sobre una boquilla en la leyenda.",
   "now_sd": "± SD: desviación estándar como línea, sí/no.",
   "now_mm": "↕ Min/Max: valor menor y mayor como marca.",
   "now_notes": "Notes: los valores con nota reciben un borde violeta.",
   "drawingNote": "Marcador – en el informe aquí aparece el dibujo real de Manage Jets.",
   "nowSaveStart": "Prueba 💾 Save, 📂 Open y 📄 PDF.",
   "nowSaved": "Guardado – el informe aparece ahora en Show Experiment y en el Backlog.",
   "nowOpened": "Abierto.",
   "nowPdf": "Ahora se crearía el PDF."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "El informe de un vistazo",
    "text": "Abres el informe en Show Experiment con el icono de gráfico. Arriba la barra de herramientas, debajo las tarjetas de gráficos. Haz clic en los números verdes.",
    "steps": [
     "Haz clic en el icono de informe en Show Experiment.",
     "Elige los ejes de cada gráfico.",
     "Haz clic en una barra para llegar a los ensayos."
    ],
    "tip": "Para gráficos de muchas series está Smart Chart – con su propio tutorial.",
    "spots": {
     "web": {
      "n": "1 · Marco de la aplicación web",
      "d": "Volver a la serie y «Enlace» (copia un enlace a este informe). Los informes son los mismos que en el escritorio."
     },
     "show": {
      "n": "2 · Visualización",
      "d": "Número de gráficos, ± SD, Min/Max, Notes y leyenda."
     },
     "series": {
      "n": "3 · Series",
      "d": "Las series del informe como fichas de color, más + Compare y + Image."
     },
     "saveopen": {
      "n": "4 · Guardar y compartir",
      "d": "Save, Open y PDF. Más en la escena 5."
     },
     "axes": {
      "n": "5 · Ejes",
      "d": "Qué valor (Y) y agrupado por qué (X). Escena 2."
     },
     "bars": {
      "n": "6 · Gráfico",
      "d": "Un clic en una barra muestra los ensayos individuales detrás."
     },
     "drill": {
      "n": "7 · DRILL",
      "d": "El camino al ir entrando. Un paso anterior te lleva de vuelta."
     }
    }
   },
   {
    "k": "Ejes",
    "title": "Qué muestra un gráfico (práctica)",
    "text": "Cada tarjeta tiene arriba sus ejes. Y es el valor, X la agrupación. Con el segundo nivel (›) ves p. ej. cada boquilla bajo cada presión.",
    "steps": [
     "Elige Y, p. ej. Stability.",
     "Elige X, p. ej. Jet.",
     "Elige un segundo nivel tras › – «— none —» vuelve atrás."
    ],
    "tip": "Nuevos ejes Y como «FPm effective@0.6cN/dtex» muestran cuántos nudos por metro quedan bajo tensión.",
    "spots": {
     "y": {
      "n": "1 · Eje Y",
      "d": "El valor que se muestra – p. ej. FP/m o estabilidad."
     },
     "plus": {
      "n": "2 · +",
      "d": "Otro valor en el mismo gráfico."
     },
     "x": {
      "n": "3 · Eje X",
      "d": "Por qué se agrupa: ensayo, boquilla, presión …"
     },
     "x2": {
      "n": "4 · Segundo nivel",
      "d": "Divide cada grupo. Solo aparecen combinaciones realmente ensayadas."
     }
    }
   },
   {
    "k": "Comparar y drill",
    "title": "Comparar con otras series, entrar en detalle (práctica)",
    "text": "«+ Compare» añade más series. Un clic en una barra muestra los ensayos detrás. Prueba ambas cosas.",
    "steps": [
     "Haz clic en «+ Compare» – en el informe real busca y elige la serie.",
     "Haz clic en una barra: todos los gráficos cambian a los ensayos individuales.",
     "Haz clic en «All» en DRILL para volver."
    ],
    "tip": "«🎨 Legend» fija el orden y los colores de las series. Quitas la ficha de una serie con ✕.",
    "spots": {
     "compare": {
      "n": "+ Compare",
      "d": "Más series de ensayos en el mismo informe – cada una con su color."
     },
     "drill": {
      "n": "DRILL",
      "d": "Muestra dónde estás. Un clic en un paso anterior te lleva de vuelta."
     }
    }
   },
   {
    "k": "Visualización",
    "title": "Dispersión, notas y dibujo de boquilla (práctica)",
    "text": "Activa y desactiva las visualizaciones. Si pasas el ratón sobre una boquilla en la leyenda, tras un momento aparece su dibujo.",
    "steps": [
     "Activa y desactiva ± SD y ↕ Min/Max.",
     "«Notes»: los valores con nota reciben un borde violeta.",
     "Ratón sobre una boquilla de la leyenda – Ctrl+clic abre el dibujo en grande."
    ],
    "tip": "Las notas solo se imprimen en el PDF si lo marcas expresamente al exportar – solo para informes internos.",
    "spots": {
     "sd": {
      "n": "± SD",
      "d": "Desviación estándar como línea sobre la barra."
     },
     "mm": {
      "n": "↕ Min/Max",
      "d": "Valor medido menor y mayor como marca."
     },
     "notes": {
      "n": "Notes",
      "d": "Muestra notas de Show Experiment: borde violeta, texto al pasar el ratón. Desactivado por defecto."
     },
     "drawing": {
      "n": "Dibujo de boquilla",
      "d": "Solo en la web: al pasar sobre una boquilla de la leyenda se muestra el dibujo guardado en Manage Jets (◀ ▶ si hay varios). Ctrl+clic = grande en pestaña nueva."
     }
    }
   },
   {
    "k": "Guardar y PDF",
    "title": "Guardar, abrir, PDF (práctica)",
    "text": "Un informe guardado está vinculado a la serie y se puede volver a abrir en cualquier momento. Prueba las tres ventanas.",
    "steps": [
     "💾 Save: introduce título y autor, «Save Report».",
     "📂 Open: busca informes guardados y abre uno.",
     "📄 PDF: elige título y plantilla, «Export»."
    ],
    "tip": "Los informes guardados también se abren en Show Experiment (lista junto al icono de informe, «Go!») y con el icono de informe en el Backlog.",
    "spots": {
     "save": {
      "n": "1 · Save",
      "d": "Guarda el informe con un título. Para uno existente «Save as New» conserva el anterior."
     },
     "open": {
      "n": "2 · Open",
      "d": "Busca por título o autor. La papelera de la lista elimina un informe."
     },
     "pdf": {
      "n": "3 · PDF",
      "d": "Con título y plantilla de diseño. Notas de valores solo si se marcan."
     },
     "tpl": {
      "n": "4 · Templates",
      "d": "Guardar el diseño actual como plantilla o aplicar una."
     },
     "concl": {
      "n": "5 · Conclusion",
      "d": "Muestra las conclusiones de las series sobre los gráficos – también en el PDF."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cómo ves los ensayos individuales detrás de una barra?",
    "a": [
     "Haciendo clic en la barra",
     "Pulsando F5",
     "Clic derecho en la leyenda",
     "Solo en el escritorio"
    ],
    "c": 0,
    "e": "Todos los gráficos cambian a los ensayos; DRILL muestra el camino de vuelta.",
    "sc": 2
   },
   {
    "q": "¿Cómo añades una segunda serie al informe?",
    "a": [
     "+ Compare",
     "+ Image",
     "Templates",
     "Notes"
    ],
    "c": 0,
    "e": "Cada serie recibe su color y una ficha arriba.",
    "sc": 2
   },
   {
    "q": "¿Qué muestra el segundo nivel del eje X (tras ›)?",
    "a": [
     "Cada grupo dividido, solo combinaciones ensayadas",
     "Un segundo eje Y",
     "Las notas",
     "La conclusión"
    ],
    "c": 0,
    "e": "P. ej. cada hilo con sus boquillas debajo.",
    "sc": 1
   },
   {
    "q": "¿Se imprimen en el PDF las notas de valores?",
    "a": [
     "Solo si lo marcas al exportar",
     "Siempre",
     "Nunca",
     "Solo para superusuarios"
    ],
    "c": 0,
    "e": "Por defecto no – márcalo solo para informes internos.",
    "sc": 3
   },
   {
    "q": "¿Cómo ves el dibujo de una boquilla en el informe?",
    "a": [
     "Ratón sobre la boquilla en la leyenda",
     "Doble clic en el título",
     "Con Templates",
     "De ninguna forma"
    ],
    "c": 0,
    "e": "Ctrl+clic lo abre en grande en una pestaña nueva.",
    "sc": 3
   },
   {
    "q": "¿Dónde encuentras los informes guardados de una serie?",
    "a": [
     "En Show Experiment y con el icono de informe en el Backlog",
     "Solo en la papelera",
     "En Ajustes",
     "En la campana"
    ],
    "c": 0,
    "e": "Y en el propio informe con 📂 Open.",
    "sc": 4
   }
  ],
  "app": {
   "lk.link": "Enlace",
   "lk.reportTip": "Copiar un enlace a este informe",
   "nav./backlog": "Backlog",
   "rep.back": "Volver a la serie",
   "rep.hint": "El mismo informe que en la aplicación de escritorio: los informes guardados aquí también aparecen allí.",
   "rep.open": "Informe",
   "rep.openTip": "Abrir informe 3D de esta serie",
   "se.savedReportsTip": "Informes guardados de esta serie – Ctrl+clic en Ir abre una pestaña nueva"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "报告：系列的图表",
   "lead": "报告把一个试验系列的数值显示为图表。你可以选择坐标轴的内容、与其他系列比较、逐层点进到单个试验，并保存或打印结果。五个场景，含练习。",
   "note": "按界面重绘并简化，数值均为虚构。TrippleT 中报告的按钮是英文的（与桌面版相同）——这里也一样。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "nowAxesStart": "在上方选择另一个数值（Y）或另一种分组（X）。",
   "nowAxis": "图表重新绘制。",
   "nowTwoLevels": "两级：每组下面显示第二级——只显示实际存在的组合。",
   "nowPlus": "在实际报告中，+ 会在同一图表中添加另一个数值。",
   "nowCompareStart": "点击「+ Compare」加入第二个系列。然后点击一根柱子。",
   "nowCompared": "第二个系列已加入——每个系列有自己的颜色，并在上方显示标签。",
   "nowRemoved": "系列已移除（标签上的 ✕）。",
   "nowDrill": "钻取：现在显示「{g}」背后的单个试验。点击上方 DRILL 可返回。",
   "nowBack": "已返回第一级。",
   "nowShowStart": "开关 ± SD、Min/Max 和 Notes。把鼠标移到图例中的喷嘴名称上。",
   "now_sd": "± SD：以线条显示标准差，开/关。",
   "now_mm": "↕ Min/Max：以标记显示最小值和最大值。",
   "now_notes": "Notes：有备注的数值带紫色边框。",
   "drawingNote": "占位图——实际报告中这里显示 Manage Jets 中的真实图纸。",
   "nowSaveStart": "试试 💾 Save、📂 Open 和 📄 PDF。",
   "nowSaved": "已保存——报告现在会出现在 Show Experiment 和 Backlog 中。",
   "nowOpened": "已打开。",
   "nowPdf": "此时会生成 PDF。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "一眼看清报告",
    "text": "在 Show Experiment 中点击图表图标打开报告。上方是工具栏，下方是图表卡片。点击绿色数字。",
    "steps": [
     "在 Show Experiment 中点击报告图标。",
     "为每个图表选择坐标轴。",
     "点击柱子查看对应的试验。"
    ],
    "tip": "要跨多个系列作图，请使用 Smart Chart——它有自己的教程。",
    "spots": {
     "web": {
      "n": "1 · 网页版框架",
      "d": "返回系列，以及「链接」（复制指向此报告的链接）。报告与桌面版相同。"
     },
     "show": {
      "n": "2 · 显示",
      "d": "图表数量、± SD、Min/Max、Notes 和图例。"
     },
     "series": {
      "n": "3 · 系列",
      "d": "报告中的系列显示为彩色标签，另有 + Compare 和 + Image。"
     },
     "saveopen": {
      "n": "4 · 保存和分享",
      "d": "Save、Open 和 PDF。详见场景 5。"
     },
     "axes": {
      "n": "5 · 坐标轴",
      "d": "显示哪个数值（Y）以及按什么分组（X）。见场景 2。"
     },
     "bars": {
      "n": "6 · 图表",
      "d": "点击柱子会显示其背后的单个试验。"
     },
     "drill": {
      "n": "7 · DRILL",
      "d": "逐层点进的路径。点击之前的步骤即可返回。"
     }
    }
   },
   {
    "k": "坐标轴",
    "title": "图表显示什么（练习）",
    "text": "每张卡片顶部有坐标轴。Y 是数值，X 是分组。通过第二级（›）可以看到例如每个气压下的每个喷嘴。",
    "steps": [
     "选择 Y，例如 Stability。",
     "选择 X，例如 Jet。",
     "在 › 后选择第二级——「— none —」返回。"
    ],
    "tip": "新的 Y 轴如「FPm effective@0.6cN/dtex」表示在张力下每米还剩多少网络结。",
    "spots": {
     "y": {
      "n": "1 · Y 轴",
      "d": "显示的数值——例如 FP/m 或稳定性。"
     },
     "plus": {
      "n": "2 · +",
      "d": "在同一图表中添加另一个数值。"
     },
     "x": {
      "n": "3 · X 轴",
      "d": "分组依据：试验、喷嘴、气压……"
     },
     "x2": {
      "n": "4 · 第二级",
      "d": "细分每个组。只显示实际测试过的组合。"
     }
    }
   },
   {
    "k": "比较和钻取",
    "title": "与其他系列比较、逐层点进（练习）",
    "text": "「+ Compare」加入更多系列。点击柱子会显示其背后的试验。两种都试试。",
    "steps": [
     "点击「+ Compare」——在实际报告中搜索并选择系列。",
     "点击一根柱子：所有图表切换到单个试验。",
     "点击 DRILL 中的「All」返回。"
    ],
    "tip": "「🎨 Legend」设置系列的顺序和颜色。用标签上的 ✕ 移除系列。",
    "spots": {
     "compare": {
      "n": "+ Compare",
      "d": "在同一报告中加入更多试验系列——各有颜色。"
     },
     "drill": {
      "n": "DRILL",
      "d": "显示当前位置。点击之前的步骤即可返回。"
     }
    }
   },
   {
    "k": "显示",
    "title": "离散度、备注和喷嘴图纸（练习）",
    "text": "开关各种显示。在图例中把鼠标移到喷嘴上，片刻后会出现它的图纸。",
    "steps": [
     "开关 ± SD 和 ↕ Min/Max。",
     "「Notes」：有备注的数值带紫色边框。",
     "鼠标移到图例中的喷嘴上——Ctrl+点击可放大打开图纸。"
    ],
    "tip": "只有在导出时明确勾选，备注才会打印到 PDF 中——仅限内部报告。",
    "spots": {
     "sd": {
      "n": "± SD",
      "d": "在柱子上以线条显示标准差。"
     },
     "mm": {
      "n": "↕ Min/Max",
      "d": "以标记显示最小和最大测量值。"
     },
     "notes": {
      "n": "Notes",
      "d": "显示 Show Experiment 中的备注：紫色边框，悬停显示文字。默认关闭。"
     },
     "drawing": {
      "n": "喷嘴图纸",
      "d": "仅限网页版：鼠标悬停在图例中的喷嘴上，会显示 Manage Jets 中保存的图纸（多张时用 ◀ ▶）。Ctrl+点击 = 在新标签页中放大。"
     }
    }
   },
   {
    "k": "保存和 PDF",
    "title": "保存、打开、PDF（练习）",
    "text": "保存的报告与系列关联，随时可以再次打开。试试这三个窗口。",
    "steps": [
     "💾 Save：输入标题和作者，点「Save Report」。",
     "📂 Open：搜索已保存的报告并打开。",
     "📄 PDF：选择标题和模板，点「Export」。"
    ],
    "tip": "已保存的报告也可以在 Show Experiment 中打开（报告图标旁的列表，「Go!」），或通过 Backlog 中的报告图标打开。",
    "spots": {
     "save": {
      "n": "1 · Save",
      "d": "以标题保存报告。对已有报告，「Save as New」会保留旧版本。"
     },
     "open": {
      "n": "2 · Open",
      "d": "按标题或作者搜索。列表中的回收站图标可删除报告。"
     },
     "pdf": {
      "n": "3 · PDF",
      "d": "带标题和版式模板。只有勾选时才包含数值备注。"
     },
     "tpl": {
      "n": "4 · Templates",
      "d": "将当前版式保存为模板，或应用一个模板。"
     },
     "concl": {
      "n": "5 · Conclusion",
      "d": "在图表上方显示各系列的结论——PDF 中也有。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "如何查看柱子背后的单个试验？",
    "a": [
     "点击柱子",
     "按 F5",
     "右键点击图例",
     "只能在桌面版中"
    ],
    "c": 0,
    "e": "所有图表切换到试验；DRILL 显示返回路径。",
    "sc": 2
   },
   {
    "q": "如何在报告中加入第二个系列？",
    "a": [
     "+ Compare",
     "+ Image",
     "Templates",
     "Notes"
    ],
    "c": 0,
    "e": "每个系列有自己的颜色，并在上方显示标签。",
    "sc": 2
   },
   {
    "q": "X 轴的第二级（› 之后）显示什么？",
    "a": [
     "细分每个组，只显示测试过的组合",
     "第二个 Y 轴",
     "备注",
     "结论"
    ],
    "c": 0,
    "e": "例如每种纱线下面显示其喷嘴。",
    "sc": 1
   },
   {
    "q": "数值备注会打印到 PDF 中吗？",
    "a": [
     "只有导出时勾选才会",
     "总是会",
     "从不",
     "仅限超级用户"
    ],
    "c": 0,
    "e": "默认不会——仅在内部报告中勾选。",
    "sc": 3
   },
   {
    "q": "如何在报告中查看喷嘴的图纸？",
    "a": [
     "把鼠标移到图例中的喷嘴上",
     "双击标题",
     "通过 Templates",
     "无法查看"
    ],
    "c": 0,
    "e": "Ctrl+点击会在新标签页中放大打开。",
    "sc": 3
   },
   {
    "q": "在哪里能找到系列已保存的报告？",
    "a": [
     "在 Show Experiment 中以及 Backlog 的报告图标",
     "只在回收站",
     "在设置中",
     "在铃铛中"
    ],
    "c": 0,
    "e": "也可以在报告中通过 📂 Open 打开。",
    "sc": 4
   }
  ],
  "app": {
   "lk.link": "链接",
   "lk.reportTip": "复制此报告的链接",
   "nav./backlog": "待办",
   "rep.back": "返回系列",
   "rep.hint": "与桌面版相同的报告 – 在此保存的报告也会出现在桌面版中。",
   "rep.open": "报告",
   "rep.openTip": "打开该试验系列的 3D 报告",
   "se.savedReportsTip": "此系列已保存的报告 – Ctrl+单击“转到”在新标签页打开"
  }
 }
};
