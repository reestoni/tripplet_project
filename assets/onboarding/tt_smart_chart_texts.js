window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Smart Chart & Dashboards",
   "lead": "Smart Chart findet Versuche über alle Serien hinweg – nach Garn, Einstellungen und Laborwerten – und zeigt sie in einem Dashboard wie Power BI: Seiten mit Diagrammen, Karten, Tabellen und Slicern. Auf der Seite Dashboards schauen alle die geteilten Dashboards an. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute, stark vereinfachte Ansicht mit 48 erfundenen Versuchen; Diagramme und Fairness-Prüfung sind nur angedeutet. Die Dashboard-Fläche ist in TrippleT englisch (wie im Desktop), Rahmen und Fenster sind übersetzt – so auch hier. Smart Chart gibt es auf PC und Tablet, nicht auf dem Handy.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowFindStart": "Klicke «+ Filter hinzufügen», wähle z. B. Material → PES, und schau auf die grüne Zahl.",
   "chooseField": "Wähle links ein Feld.",
   "nowField": "Die Zeile unten sagt schon vor dem Hinzufügen, wie viele Versuche übrig bleiben.",
   "nowPick": "Wähle zuerst ein Feld und mindestens einen Wert.",
   "nowAdded": "Filter hinzugefügt – die grüne Zahl ist neu gerechnet.",
   "nowRemoved": "Filter entfernt.",
   "nowBuild": "Wähle eine Art und klicke links Felder an: Sie landen im nächsten freien Feld (X, Y, Legende).",
   "nowType": "Andere Art – dieselben Felder.",
   "nowWell": "«{f}» ist im Visual. Ein Klick auf ein belegtes Feld leert es.",
   "emptyVisual": "Felder hinzufügen",
   "nowSliceStart": "Hake im Slicer eine Maschine an. Klicke dann auf einen Balken.",
   "nowSlicer": "Der Slicer filtert alle Visuals der Seite.",
   "nowClick": "«{g}» angeklickt: Die anderen Visuals zeigen den Rest grau oder nur diesen Wert.",
   "nowUnclick": "Nochmals geklickt – wieder alles.",
   "nowFairStart": "Klicke auf den farbigen Punkt im Titel und auf ⤢.",
   "fairRows": [
    [
     "Material",
     "hoch",
     "hoch",
     "r"
    ],
    [
     "Luftdruck",
     "mittel",
     "mittel",
     "a"
    ],
    [
     "Garnfeinheit",
     "tief",
     "mittel",
     "g"
    ],
    [
     "Düse",
     "tief",
     "hoch",
     "g"
    ]
   ],
   "fairNote": "Ein Warnlicht, kein Beweis: Geprüft werden nur Bedingungen, die in TrippleT erfasst sind.",
   "nowFix": "«Fairer machen» schlägt Filter vor, damit sich die Gruppen weniger unterscheiden.",
   "nowFocus": "Focus: unter dem Visual stehen alle Versuche. Doppelklick öffnet einen Versuch.",
   "nowOpenTrial": "Jetzt würde {t} in Show Experiment geöffnet.",
   "mine": "deins",
   "viewName": "Demo: Stabilität nach Düse",
   "nowSaved": "Gespeichert – die Ansicht speichert die Filter, nicht die Versuchsliste.",
   "nowShared": "Geteilt – die Ansicht erscheint bei den Kollegen unter Dashboards.",
   "nowPdf": "Das PDF würde jetzt erstellt."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Smart Chart auf einen Blick",
    "text": "Oben die Knöpfe, darunter die grüne Zahl der passenden Versuche, in der Mitte die Seite mit den Visuals, rechts Filter, Visualisierungen und Felder. Klicke auf die grünen Nummern.",
    "steps": [
     "Versuche finden: Filter rechts unter «auf allen Seiten».",
     "Visuals bauen: Art wählen, Felder hineinziehen.",
     "Speichern und teilen."
    ],
    "tip": "Für eine einzelne Serie ist der Report einfacher. Smart Chart lohnt sich über viele Serien.",
    "spots": {
     "top": {
      "n": "1 · Knöpfe",
      "d": "Neu (leer, Beispiel, Vorlage), Ansicht öffnen, Ansicht speichern, Teilen, Excel, Neu laden (F5), PDF."
     },
     "count": {
      "n": "2 · Grüne Zahl",
      "d": "Wie viele Versuche zu den Filtern passen, in wie vielen Serien, Maschinen, Düsen. Referenzmuster zählen nie mit."
     },
     "page": {
      "n": "3 · Seite",
      "d": "Die Visuals: Diagramme, Karten, Tabellen, Slicer. Ziehen am Titel verschiebt, die Ecke unten rechts ändert die Grösse."
     },
     "fair": {
      "n": "4 · Fairness-Punkt",
      "d": "Grün, gelb oder rot: Ist der Vergleich fair? Szene 5."
     },
     "tabs": {
      "n": "5 · Seiten",
      "d": "Reiter unten. + neue Seite, Doppelklick benennt um."
     },
     "filters": {
      "n": "6 · Filter",
      "d": "Drei Ebenen wie in Power BI: auf allen Seiten, auf dieser Seite, auf diesem Visual."
     },
     "visfields": {
      "n": "7 · Visualisierungen und Felder",
      "d": "Arten von Visuals und alle Felder, gruppiert (Garn, Düse, Maschine, Labor …) und durchsuchbar."
     }
    }
   },
   {
    "k": "Versuche finden",
    "title": "Versuche finden (Übung)",
    "text": "Filter auf allen Seiten entscheiden, welche Versuche mitmachen. Probier es aus: Füge einen Filter für Material und einen für die Feinheit hinzu.",
    "steps": [
     "«+ Filter hinzufügen».",
     "Feld wählen (Gruppen oder Suche), Werte anhaken oder Von/Bis eingeben.",
     "Hinzufügen – die grüne Zahl rechnet neu. × entfernt einen Filter."
    ],
    "tip": "Das Histogramm zeigt, wie sich die Werte verteilen; grüne Balken liegen in deinem Bereich.",
    "spots": {
     "count": {
      "n": "Grüne Zahl",
      "d": "Passt sich jedem Filter an."
     },
     "add": {
      "n": "+ Filter hinzufügen",
      "d": "Öffnet das Fenster mit allen Feldern. Unten steht, wie viele Versuche übrig bleiben, schon bevor du hinzufügst."
     }
    }
   },
   {
    "k": "Visual bauen",
    "title": "Ein Visual bauen (Übung)",
    "text": "Ein Visual entsteht aus einer Art und Feldern. Klicke links auf Felder: Sie landen im nächsten freien Feld. Probier Balken, Punkte und Karte.",
    "steps": [
     "Art wählen, z. B. Bars.",
     "Felder anklicken oder hineinziehen: X-Achse, Y-Achse, Legende.",
     "Ein belegtes Feld anklicken leert es wieder."
    ],
    "tip": "Im echten Smart Chart gibt es viel mehr: Small multiples, Ziellinien, Analytics (Mittelwert, ± SD), berechnete Felder, Drill-down.",
    "spots": {
     "types": {
      "n": "1 · Art",
      "d": "Balken, Punkte, Karte – und viele mehr (Box, Matrix, Tabelle, Kreis, Radar …)."
     },
     "fields": {
      "n": "2 · Felder",
      "d": "Σ = Zahl, Aa = Text. Im echten Smart Chart gruppiert und mit Suche."
     },
     "wells": {
      "n": "3 · Felder des Visuals",
      "d": "X-Achse, Y-Achse, Legende – je nach Art auch Zeilen, Spalten, Wert."
     },
     "visual": {
      "n": "4 · Visual",
      "d": "Grüner Rahmen = ausgewählt. Die Einstellungen rechts gelten für dieses Visual."
     }
    }
   },
   {
    "k": "Slicer & Klicken",
    "title": "Slicer und Klicken (Übung)",
    "text": "Ein Slicer filtert die ganze Seite. Ein Klick auf einen Balken hebt diesen Wert in allen anderen Visuals hervor. Probier beides.",
    "steps": [
     "Im Slicer eine oder mehrere Maschinen anhaken.",
     "Auf einen Balken klicken: Die anderen Visuals zeigen den Rest grau.",
     "Nochmals klicken hebt es auf."
    ],
    "tip": "Klicks und Slicer wirken nur auf ihrer Seite und werden nicht gespeichert.",
    "spots": {
     "slicer": {
      "n": "1 · Slicer",
      "d": "Liste mit Anzahl pro Wert. Im echten Smart Chart auch als Dropdown, Kacheln, Bereich oder Jahr › Monat."
     },
     "click": {
      "n": "2 · Klick auf einen Balken",
      "d": "Wählt diesen Wert für die ganze Seite."
     },
     "grey": {
      "n": "3 · Grau statt weg",
      "d": "Diagramme behalten alle Versuche und machen den Rest grau – so siehst du, wo der Wert liegt."
     },
     "card": {
      "n": "4 · Karte",
      "d": "Karten, Tabellen und Matrix zeigen nur den angeklickten Wert."
     }
    }
   },
   {
    "k": "Fair vergleichen",
    "title": "Ist der Vergleich fair? Und welche Versuche sind es?",
    "text": "Der farbige Punkt prüft, ob sich die verglichenen Gruppen auch in anderen Bedingungen unterscheiden. ⤢ zeigt das Visual gross mit allen Versuchen. Klicke beides.",
    "steps": [
     "Punkt im Titel: grün = unauffällig, gelb = teilweise, rot = Vorsicht.",
     "Klick auf den Punkt: jede Bedingung mit Ungleichgewicht und Wirkung.",
     "⤢ Focus: Liste der Versuche, Doppelklick öffnet einen."
    ],
    "tip": "Rot heisst: Das Diagramm zeigt vielleicht die Wirkung von Material oder Druck – nicht die der Maschine.",
    "spots": {
     "fair": {
      "n": "1 · Fairness-Punkt",
      "d": "Geprüft werden z. B. Material, Feinheit, Filamente, Maschine, Düse, Luftdruck, Overfeed, Geschwindigkeit."
     },
     "focus": {
      "n": "2 · Focus ⤢",
      "d": "Das Visual gross, darunter alle Versuche mit den verwendeten Feldern."
     }
    }
   },
   {
    "k": "Speichern & Dashboards",
    "title": "Speichern, teilen und Dashboards anschauen (Übung)",
    "text": "Eine Ansicht speichert Seiten, Visuals und Filter. Geteilte Ansichten sehen andere auf der Seite Dashboards – nur zum Anschauen. Probier Speichern, Teilen und PDF.",
    "steps": [
     "«Ansicht speichern»: Name, optional für alle teilen.",
     "«Teilen…»: Personen oder Gruppen, je anschauen oder bearbeiten.",
     "Seite Dashboards: links wählen, Slicer benutzen, PDF."
    ],
    "tip": "Gespeichert werden die Filter, nicht die Versuchsliste – eine Ansicht zeigt immer die heutigen Daten.",
    "spots": {
     "save": {
      "n": "1 · Ansicht speichern",
      "d": "Name eingeben. «Mit allen teilen» macht sie für alle sichtbar."
     },
     "share": {
      "n": "2 · Teilen…",
      "d": "Nur wer die Ansicht erstellt hat, kann sie teilen: mit Personen oder Gruppen, je «Darf ansehen» oder «Darf ansehen und bearbeiten»."
     },
     "pdf": {
      "n": "3 · PDF und Excel",
      "d": "PDF: diese Seite oder alle Seiten. Excel: die Daten jedes Visuals, ein Blatt pro Visual."
     },
     "dash": {
      "n": "4 · Seite Dashboards",
      "d": "Deine und geteilte Dashboards, mit Suche. Anschauen, Slicer und Klicks – nichts davon wird gespeichert."
     },
     "edit": {
      "n": "5 · In Smart Chart bearbeiten",
      "d": "Nur bei eigenen Dashboards und bei solchen, die mit «bearbeiten» geteilt wurden."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was zeigt die grüne Zahl oben?",
    "a": [
     "Wie viele Versuche zu den Filtern passen",
     "Die Anzahl Seiten",
     "Die Anzahl Benutzer",
     "Den Mittelwert"
    ],
    "c": 0,
    "e": "Dazu in wie vielen Serien, Maschinen und Düsen. Referenzmuster zählen nie mit.",
    "sc": 1
   },
   {
    "q": "Wie viele Ebenen haben die Filter?",
    "a": [
     "Drei: alle Seiten, diese Seite, dieses Visual",
     "Eine",
     "Zwei",
     "So viele wie Visuals"
    ],
    "c": 0,
    "e": "Wie in Power BI.",
    "sc": 0
   },
   {
    "q": "Was passiert, wenn du in einem Balkendiagramm auf einen Balken klickst?",
    "a": [
     "Der Wert wird in allen Visuals der Seite hervorgehoben",
     "Der Balken wird gelöscht",
     "Die Ansicht wird gespeichert",
     "Smart Chart schliesst sich"
    ],
    "c": 0,
    "e": "Nochmals klicken hebt es auf.",
    "sc": 3
   },
   {
    "q": "Der Fairness-Punkt ist rot. Was heisst das?",
    "a": [
     "Die Gruppen unterscheiden sich auch in anderen Bedingungen",
     "Die Daten sind falsch",
     "Das Visual ist leer",
     "Nichts Wichtiges"
    ],
    "c": 0,
    "e": "Das Diagramm zeigt vielleicht die Wirkung dieser anderen Bedingungen.",
    "sc": 4
   },
   {
    "q": "Was speichert eine Ansicht?",
    "a": [
     "Seiten, Visuals und Filter – nicht die Versuchsliste",
     "Eine feste Liste der Versuche",
     "Nur ein Bild",
     "Nur die Farben"
    ],
    "c": 0,
    "e": "Darum zeigt sie immer die heutigen Daten.",
    "sc": 5
   },
   {
    "q": "Wo sehen Kollegen ein geteiltes Dashboard?",
    "a": [
     "Auf der Seite Dashboards",
     "Im Backlog",
     "In der Glocke",
     "In den Einstellungen"
    ],
    "c": 0,
    "e": "Dort zum Anschauen; bearbeiten nur mit Recht in Smart Chart.",
    "sc": 5
   }
  ],
  "app": {
   "dsb.edit": "In Smart Chart bearbeiten",
   "dsb.search": "Dashboard oder Besitzer suchen…",
   "nav./tools/dashboards": "Dashboards",
   "nav./tools/smart-chart": "Smart Chart",
   "sc.cancel": "Abbrechen",
   "sc.countHint": "Filter auf allen Seiten gelten für jedes Visual · Referenzmuster ausgenommen",
   "sc.f.add": "Filter hinzufügen",
   "sc.f.anyPly": "gilt für jeden Ply",
   "sc.f.apply": "Übernehmen",
   "sc.f.from": "Von",
   "sc.f.hits": "{n} Versuche mit {what} (von {base}, die deine anderen Filter übrig lassen)",
   "sc.f.scope.all": "auf allen Seiten",
   "sc.f.searchField": "Feld suchen…",
   "sc.f.to": "Bis",
   "sc.fair.fix": "Fairer machen",
   "sc.fair.lv.amber": "prüfen",
   "sc.fair.lv.green": "gut",
   "sc.fair.lv.red": "Problem",
   "sc.fair.title": "Ist dieser Vergleich fair?",
   "sc.fromTemplate": "Aus einer Vorlage starten:",
   "sc.match": "Versuche passen in {s} Serien · {m} Maschinen · {j} Düsen",
   "sc.new": "Neu",
   "sc.newEmpty": "Leere Seite",
   "sc.newExample": "Beispielseite",
   "sc.ok": "OK",
   "sc.openView": "Ansicht öffnen",
   "sc.pdfAll": "Alle {n} Seiten",
   "sc.pdfThis": "Diese Seite",
   "sc.reload": "Neu laden",
   "sc.s.canEdit": "Darf ansehen und bearbeiten",
   "sc.s.canView": "Darf ansehen",
   "sc.s.everybody": "Alle können sie ansehen",
   "sc.s.people": "Personen und Gruppen",
   "sc.save": "Speichern",
   "sc.saveView": "Ansicht speichern",
   "sc.share": "Teilen…",
   "sc.v.by": "von {name}",
   "sc.v.favourites": "Favoriten",
   "sc.v.namePh": "z. B. PES 70–80 dtex: Festigkeit vs. Luftdruck",
   "sc.v.openTitle": "Ansicht öffnen",
   "sc.v.others": "Weitere Ansichten",
   "sc.v.saveHint": "Gespeichert werden die Filter, nicht die Versuchsliste – die Ansicht zeigt immer die heutigen Daten.",
   "sc.v.saveTitle": "Ansicht speichern",
   "sc.v.shareAll": "Mit allen teilen"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Smart Chart & Dashboards",
   "lead": "Smart Chart finds trials across all series – by yarn, settings and lab values – and shows them in a dashboard like Power BI: pages with charts, cards, tables and slicers. On the Dashboards page everybody looks at the shared dashboards. Six scenes with practice.",
   "note": "Re-drawn, strongly simplified screen with 48 invented trials; charts and the fairness check are only sketched. The dashboard surface is English in TrippleT (as in the desktop app), frame and windows are translated – so here too. Smart Chart is on PC and tablet, not on the phone.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "nowFindStart": "Click «+ Add filter», choose e.g. Material → PES and watch the green number.",
   "chooseField": "Choose a field on the left.",
   "nowField": "The line below tells you how many trials are left – before you add it.",
   "nowPick": "Choose a field and at least one value first.",
   "nowAdded": "Filter added – the green number is recalculated.",
   "nowRemoved": "Filter removed.",
   "nowBuild": "Choose a type and click fields on the left: they go into the next free well (X, Y, Legend).",
   "nowType": "Another type – the same fields.",
   "nowWell": "«{f}» is in the visual. Clicking a filled well empties it.",
   "emptyVisual": "Add fields",
   "nowSliceStart": "Tick a machine in the slicer. Then click a bar.",
   "nowSlicer": "The slicer filters all visuals of the page.",
   "nowClick": "«{g}» clicked: the other visuals grey out the rest or show only this value.",
   "nowUnclick": "Clicked again – everything back.",
   "nowFairStart": "Click the coloured dot in the title and ⤢.",
   "fairRows": [
    [
     "Material",
     "high",
     "high",
     "r"
    ],
    [
     "Air pressure",
     "medium",
     "medium",
     "a"
    ],
    [
     "Yarn count",
     "low",
     "medium",
     "g"
    ],
    [
     "Jet",
     "low",
     "high",
     "g"
    ]
   ],
   "fairNote": "A warning light, not a proof: only conditions recorded in TrippleT are checked.",
   "nowFix": "«Make it fairer» suggests filters so the groups differ less.",
   "nowFocus": "Focus: all trials are listed below the visual. Double-click opens a trial.",
   "nowOpenTrial": "Now {t} would open in Show Experiment.",
   "mine": "yours",
   "viewName": "Demo: stability by jet",
   "nowSaved": "Saved – the view stores the filters, not the list of trials.",
   "nowShared": "Shared – the view appears for colleagues under Dashboards.",
   "nowPdf": "The PDF would now be created."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "Smart Chart at a glance",
    "text": "Buttons at the top, below the green number of matching trials, in the middle the page with the visuals, on the right Filters, Visualizations and Fields. Click the green numbers.",
    "steps": [
     "Find trials: filters on the right under «on all pages».",
     "Build visuals: choose a type, drag fields in.",
     "Save and share."
    ],
    "tip": "For one series the report is simpler. Smart Chart pays off across many series.",
    "spots": {
     "top": {
      "n": "1 · Buttons",
      "d": "New (empty, example, template), Open view, Save view, Share, Excel, Reload (F5), PDF."
     },
     "count": {
      "n": "2 · Green number",
      "d": "How many trials match the filters, in how many series, machines, jets. Reference samples never count."
     },
     "page": {
      "n": "3 · Page",
      "d": "The visuals: charts, cards, tables, slicers. Drag the title to move, the lower right corner to resize."
     },
     "fair": {
      "n": "4 · Fairness dot",
      "d": "Green, yellow or red: is the comparison fair? Scene 5."
     },
     "tabs": {
      "n": "5 · Pages",
      "d": "Tabs at the bottom. + new page, double-click renames."
     },
     "filters": {
      "n": "6 · Filters",
      "d": "Three levels like Power BI: on all pages, on this page, on this visual."
     },
     "visfields": {
      "n": "7 · Visualizations and Fields",
      "d": "Types of visuals and all fields, grouped (Yarn, Jet, Machine, Lab …) and searchable."
     }
    }
   },
   {
    "k": "Find trials",
    "title": "Find trials (practice)",
    "text": "Filters on all pages decide which trials take part. Try it: add a filter for material and one for the yarn count.",
    "steps": [
     "«+ Add filter».",
     "Choose a field (groups or search), tick values or enter From/To.",
     "Add – the green number recalculates. × removes a filter."
    ],
    "tip": "The histogram shows how the values are spread; green bars are inside your range.",
    "spots": {
     "count": {
      "n": "Green number",
      "d": "Follows every filter."
     },
     "add": {
      "n": "+ Add filter",
      "d": "Opens the window with all fields. At the bottom it says how many trials are left, before you add."
     }
    }
   },
   {
    "k": "Build a visual",
    "title": "Build a visual (practice)",
    "text": "A visual is made of a type and fields. Click fields on the left: they go into the next free well. Try bars, points and card.",
    "steps": [
     "Choose a type, e.g. Bars.",
     "Click or drag fields: X axis, Y axis, Legend.",
     "Clicking a filled well empties it again."
    ],
    "tip": "The real Smart Chart has much more: small multiples, target lines, Analytics (mean, ± SD), calculated fields, drill-down.",
    "spots": {
     "types": {
      "n": "1 · Type",
      "d": "Bars, points, card – and many more (box, matrix, table, pie, radar …)."
     },
     "fields": {
      "n": "2 · Fields",
      "d": "Σ = number, Aa = text. In the real Smart Chart grouped and with a search."
     },
     "wells": {
      "n": "3 · Wells of the visual",
      "d": "X axis, Y axis, Legend – depending on the type also Rows, Columns, Value."
     },
     "visual": {
      "n": "4 · Visual",
      "d": "Green frame = selected. The settings on the right apply to this visual."
     }
    }
   },
   {
    "k": "Slicer & click",
    "title": "Slicers and clicking (practice)",
    "text": "A slicer filters the whole page. Clicking a bar highlights that value in all other visuals. Try both.",
    "steps": [
     "Tick one or more machines in the slicer.",
     "Click a bar: the other visuals grey out the rest.",
     "Click again to undo."
    ],
    "tip": "Clicks and slicers only act on their own page and are not saved.",
    "spots": {
     "slicer": {
      "n": "1 · Slicer",
      "d": "List with a count per value. In the real Smart Chart also as dropdown, tiles, range or year › month."
     },
     "click": {
      "n": "2 · Click a bar",
      "d": "Selects that value for the whole page."
     },
     "grey": {
      "n": "3 · Grey, not gone",
      "d": "Charts keep all trials and grey out the rest – so you see where the value lies."
     },
     "card": {
      "n": "4 · Card",
      "d": "Cards, tables and the matrix show only the clicked value."
     }
    }
   },
   {
    "k": "Fair comparison",
    "title": "Is the comparison fair? And which trials are they?",
    "text": "The coloured dot checks whether the compared groups also differ in other conditions. ⤢ shows the visual large with all its trials. Click both.",
    "steps": [
     "Dot in the title: green = nothing conspicuous, yellow = partly, red = careful.",
     "Click the dot: every condition with imbalance and effect.",
     "⤢ Focus: list of the trials, double-click opens one."
    ],
    "tip": "Red means: the chart may show the effect of material or pressure – not of the machine.",
    "spots": {
     "fair": {
      "n": "1 · Fairness dot",
      "d": "Checked are e.g. material, count, filaments, machine, jet, air pressure, overfeed, speed."
     },
     "focus": {
      "n": "2 · Focus ⤢",
      "d": "The visual large, below it all trials with the fields used."
     }
    }
   },
   {
    "k": "Save & dashboards",
    "title": "Save, share and look at dashboards (practice)",
    "text": "A view stores pages, visuals and filters. Others see shared views on the Dashboards page – for looking only. Try Save, Share and PDF.",
    "steps": [
     "«Save view»: name, optionally share with everybody.",
     "«Share…»: people or groups, each view or edit.",
     "Dashboards page: choose on the left, use slicers, PDF."
    ],
    "tip": "The filters are saved, not the list of trials – a view always shows today's data.",
    "spots": {
     "save": {
      "n": "1 · Save view",
      "d": "Enter a name. «Share with everybody» makes it visible to all."
     },
     "share": {
      "n": "2 · Share…",
      "d": "Only the creator can share: with people or groups, each «Can view» or «Can view and edit»."
     },
     "pdf": {
      "n": "3 · PDF and Excel",
      "d": "PDF: this page or all pages. Excel: the data of every visual, one sheet each."
     },
     "dash": {
      "n": "4 · Dashboards page",
      "d": "Your and shared dashboards, with search. Look, use slicers and clicks – none of it is saved."
     },
     "edit": {
      "n": "5 · Edit in Smart Chart",
      "d": "Only on your own dashboards and those shared with you to edit."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What does the green number at the top show?",
    "a": [
     "How many trials match the filters",
     "The number of pages",
     "The number of users",
     "The mean"
    ],
    "c": 0,
    "e": "Plus in how many series, machines and jets. Reference samples never count.",
    "sc": 1
   },
   {
    "q": "How many levels do the filters have?",
    "a": [
     "Three: all pages, this page, this visual",
     "One",
     "Two",
     "As many as visuals"
    ],
    "c": 0,
    "e": "Like in Power BI.",
    "sc": 0
   },
   {
    "q": "What happens when you click a bar in a bar chart?",
    "a": [
     "The value is highlighted in all visuals of the page",
     "The bar is deleted",
     "The view is saved",
     "Smart Chart closes"
    ],
    "c": 0,
    "e": "Click again to undo.",
    "sc": 3
   },
   {
    "q": "The fairness dot is red. What does it mean?",
    "a": [
     "The groups also differ in other conditions",
     "The data is wrong",
     "The visual is empty",
     "Nothing important"
    ],
    "c": 0,
    "e": "The chart may show the effect of those other conditions.",
    "sc": 4
   },
   {
    "q": "What does a view save?",
    "a": [
     "Pages, visuals and filters – not the list of trials",
     "A fixed list of trials",
     "Only a picture",
     "Only the colours"
    ],
    "c": 0,
    "e": "That is why it always shows today's data.",
    "sc": 5
   },
   {
    "q": "Where do colleagues see a shared dashboard?",
    "a": [
     "On the Dashboards page",
     "In the Backlog",
     "In the bell",
     "In Settings"
    ],
    "c": 0,
    "e": "There to look at; editing only with the right in Smart Chart.",
    "sc": 5
   }
  ],
  "app": {
   "dsb.edit": "Edit in Smart Chart",
   "dsb.search": "Search a dashboard or owner…",
   "nav./tools/dashboards": "Dashboards",
   "nav./tools/smart-chart": "Smart Chart",
   "sc.cancel": "Cancel",
   "sc.countHint": "filters on all pages apply to every visual · reference samples excluded",
   "sc.f.add": "Add filter",
   "sc.f.anyPly": "applies to any ply",
   "sc.f.apply": "Apply",
   "sc.f.from": "From",
   "sc.f.hits": "{n} trials with {what} (of {base} left by your other filters)",
   "sc.f.scope.all": "on all pages",
   "sc.f.searchField": "Search a field…",
   "sc.f.to": "To",
   "sc.fair.fix": "Make it fairer",
   "sc.fair.lv.amber": "check",
   "sc.fair.lv.green": "fine",
   "sc.fair.lv.red": "problem",
   "sc.fair.title": "Is this comparison fair?",
   "sc.fromTemplate": "Start from a template:",
   "sc.match": "trials match in {s} series · {m} machines · {j} jets",
   "sc.new": "New",
   "sc.newEmpty": "Empty page",
   "sc.newExample": "Example page",
   "sc.ok": "OK",
   "sc.openView": "Open view",
   "sc.pdfAll": "All {n} pages",
   "sc.pdfThis": "This page",
   "sc.reload": "Reload",
   "sc.s.canEdit": "Can view and edit",
   "sc.s.canView": "Can view",
   "sc.s.everybody": "Everybody can view it",
   "sc.s.people": "People and groups",
   "sc.save": "Save",
   "sc.saveView": "Save view",
   "sc.share": "Share…",
   "sc.v.by": "by {name}",
   "sc.v.favourites": "Favourites",
   "sc.v.namePh": "e.g. PES 70–80 dtex: tenacity vs. air pressure",
   "sc.v.openTitle": "Open view",
   "sc.v.others": "Other views",
   "sc.v.saveHint": "The filters are saved, not the list of trials - the view always shows today's data.",
   "sc.v.saveTitle": "Save view",
   "sc.v.shareAll": "Share with everybody"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Smart Chart y Dashboards",
   "lead": "Smart Chart encuentra ensayos de todas las series – por hilo, ajustes y valores de laboratorio – y los muestra en un dashboard como Power BI: páginas con gráficos, tarjetas, tablas y segmentadores. En la página Dashboards todos ven los dashboards compartidos. Seis escenas con práctica.",
   "note": "Pantalla redibujada y muy simplificada con 48 ensayos inventados; los gráficos y la comprobación de equidad solo se insinúan. La superficie del dashboard está en inglés en TrippleT (como en el escritorio), el marco y las ventanas están traducidos – igual aquí. Smart Chart está en PC y tableta, no en el móvil.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "nowFindStart": "Haz clic en «+ Añadir filtro», elige p. ej. Material → PES y mira el número verde.",
   "chooseField": "Elige un campo a la izquierda.",
   "nowField": "La línea de abajo dice cuántos ensayos quedan – antes de añadirlo.",
   "nowPick": "Elige primero un campo y al menos un valor.",
   "nowAdded": "Filtro añadido – el número verde se ha recalculado.",
   "nowRemoved": "Filtro quitado.",
   "nowBuild": "Elige un tipo y haz clic en campos a la izquierda: van al siguiente hueco libre (X, Y, Leyenda).",
   "nowType": "Otro tipo – los mismos campos.",
   "nowWell": "«{f}» está en el visual. Un clic en un hueco ocupado lo vacía.",
   "emptyVisual": "Añadir campos",
   "nowSliceStart": "Marca una máquina en el segmentador. Luego haz clic en una barra.",
   "nowSlicer": "El segmentador filtra todos los visuales de la página.",
   "nowClick": "«{g}» pulsado: los otros visuales muestran el resto en gris o solo este valor.",
   "nowUnclick": "Pulsado otra vez – todo de vuelta.",
   "nowFairStart": "Haz clic en el punto de color del título y en ⤢.",
   "fairRows": [
    [
     "Material",
     "alto",
     "alto",
     "r"
    ],
    [
     "Presión de aire",
     "medio",
     "medio",
     "a"
    ],
    [
     "Título del hilo",
     "bajo",
     "medio",
     "g"
    ],
    [
     "Boquilla",
     "bajo",
     "alto",
     "g"
    ]
   ],
   "fairNote": "Una luz de aviso, no una prueba: solo se comprueban condiciones registradas en TrippleT.",
   "nowFix": "«Hacerlo más justo» propone filtros para que los grupos difieran menos.",
   "nowFocus": "Focus: debajo del visual están todos los ensayos. Doble clic abre uno.",
   "nowOpenTrial": "Ahora {t} se abriría en Show Experiment.",
   "mine": "tuyo",
   "viewName": "Demo: estabilidad por boquilla",
   "nowSaved": "Guardado – la vista guarda los filtros, no la lista de ensayos.",
   "nowShared": "Compartido – la vista aparece para los compañeros en Dashboards.",
   "nowPdf": "Ahora se crearía el PDF."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "Smart Chart de un vistazo",
    "text": "Arriba los botones, debajo el número verde de ensayos que coinciden, en el centro la página con los visuales, a la derecha Filtros, Visualizaciones y Campos. Haz clic en los números verdes.",
    "steps": [
     "Encontrar ensayos: filtros a la derecha en «en todas las páginas».",
     "Crear visuales: elegir tipo, arrastrar campos.",
     "Guardar y compartir."
    ],
    "tip": "Para una sola serie el informe es más sencillo. Smart Chart compensa con muchas series.",
    "spots": {
     "top": {
      "n": "1 · Botones",
      "d": "Nuevo (vacío, ejemplo, plantilla), Abrir vista, Guardar vista, Compartir, Excel, Recargar (F5), PDF."
     },
     "count": {
      "n": "2 · Número verde",
      "d": "Cuántos ensayos cumplen los filtros, en cuántas series, máquinas y boquillas. Las muestras de referencia nunca cuentan."
     },
     "page": {
      "n": "3 · Página",
      "d": "Los visuales: gráficos, tarjetas, tablas, segmentadores. Arrastra el título para mover, la esquina inferior derecha para cambiar el tamaño."
     },
     "fair": {
      "n": "4 · Punto de equidad",
      "d": "Verde, amarillo o rojo: ¿es justa la comparación? Escena 5."
     },
     "tabs": {
      "n": "5 · Páginas",
      "d": "Pestañas abajo. + página nueva, doble clic cambia el nombre."
     },
     "filters": {
      "n": "6 · Filtros",
      "d": "Tres niveles como en Power BI: en todas las páginas, en esta página, en este visual."
     },
     "visfields": {
      "n": "7 · Visualizaciones y campos",
      "d": "Tipos de visuales y todos los campos, agrupados (hilo, boquilla, máquina, laboratorio …) y con búsqueda."
     }
    }
   },
   {
    "k": "Encontrar ensayos",
    "title": "Encontrar ensayos (práctica)",
    "text": "Los filtros en todas las páginas deciden qué ensayos participan. Pruébalo: añade un filtro de material y uno de título.",
    "steps": [
     "«+ Añadir filtro».",
     "Elige un campo (grupos o búsqueda), marca valores o indica Desde/Hasta.",
     "Añadir – el número verde se recalcula. × quita un filtro."
    ],
    "tip": "El histograma muestra cómo se reparten los valores; las barras verdes están dentro de tu rango.",
    "spots": {
     "count": {
      "n": "Número verde",
      "d": "Sigue cada filtro."
     },
     "add": {
      "n": "+ Añadir filtro",
      "d": "Abre la ventana con todos los campos. Abajo dice cuántos ensayos quedan, antes de añadir."
     }
    }
   },
   {
    "k": "Crear un visual",
    "title": "Crear un visual (práctica)",
    "text": "Un visual se compone de un tipo y campos. Haz clic en campos a la izquierda: van al siguiente hueco libre. Prueba barras, puntos y tarjeta.",
    "steps": [
     "Elige un tipo, p. ej. Bars.",
     "Haz clic o arrastra campos: eje X, eje Y, leyenda.",
     "Un clic en un hueco ocupado lo vuelve a vaciar."
    ],
    "tip": "El Smart Chart real tiene mucho más: small multiples, líneas objetivo, Analytics (media, ± SD), campos calculados, drill-down.",
    "spots": {
     "types": {
      "n": "1 · Tipo",
      "d": "Barras, puntos, tarjeta – y muchos más (caja, matriz, tabla, circular, radar …)."
     },
     "fields": {
      "n": "2 · Campos",
      "d": "Σ = número, Aa = texto. En el Smart Chart real agrupados y con búsqueda."
     },
     "wells": {
      "n": "3 · Huecos del visual",
      "d": "Eje X, eje Y, leyenda – según el tipo también filas, columnas, valor."
     },
     "visual": {
      "n": "4 · Visual",
      "d": "Marco verde = seleccionado. Los ajustes de la derecha valen para este visual."
     }
    }
   },
   {
    "k": "Segmentador y clic",
    "title": "Segmentadores y clics (práctica)",
    "text": "Un segmentador filtra toda la página. Un clic en una barra resalta ese valor en todos los demás visuales. Prueba ambas cosas.",
    "steps": [
     "Marca una o varias máquinas en el segmentador.",
     "Haz clic en una barra: los otros visuales muestran el resto en gris.",
     "Otro clic lo deshace."
    ],
    "tip": "Clics y segmentadores solo actúan en su página y no se guardan.",
    "spots": {
     "slicer": {
      "n": "1 · Segmentador",
      "d": "Lista con el número por valor. En el Smart Chart real también desplegable, mosaicos, rango o año › mes."
     },
     "click": {
      "n": "2 · Clic en una barra",
      "d": "Elige ese valor para toda la página."
     },
     "grey": {
      "n": "3 · Gris, no fuera",
      "d": "Los gráficos conservan todos los ensayos y ponen el resto en gris – así ves dónde está el valor."
     },
     "card": {
      "n": "4 · Tarjeta",
      "d": "Tarjetas, tablas y la matriz muestran solo el valor pulsado."
     }
    }
   },
   {
    "k": "Comparación justa",
    "title": "¿Es justa la comparación? ¿Y qué ensayos son?",
    "text": "El punto de color comprueba si los grupos comparados también difieren en otras condiciones. ⤢ muestra el visual en grande con todos sus ensayos. Haz clic en ambos.",
    "steps": [
     "Punto en el título: verde = nada llamativo, amarillo = en parte, rojo = cuidado.",
     "Clic en el punto: cada condición con desequilibrio y efecto.",
     "⤢ Focus: lista de ensayos, doble clic abre uno."
    ],
    "tip": "Rojo significa: el gráfico quizá muestra el efecto del material o de la presión – no el de la máquina.",
    "spots": {
     "fair": {
      "n": "1 · Punto de equidad",
      "d": "Se comprueban p. ej. material, título, filamentos, máquina, boquilla, presión de aire, sobrealimentación, velocidad."
     },
     "focus": {
      "n": "2 · Focus ⤢",
      "d": "El visual en grande y debajo todos los ensayos con los campos usados."
     }
    }
   },
   {
    "k": "Guardar y dashboards",
    "title": "Guardar, compartir y ver dashboards (práctica)",
    "text": "Una vista guarda páginas, visuales y filtros. Otros ven las vistas compartidas en la página Dashboards – solo para mirar. Prueba Guardar, Compartir y PDF.",
    "steps": [
     "«Guardar vista»: nombre, opcionalmente compartir con todos.",
     "«Compartir…»: personas o grupos, cada uno ver o editar.",
     "Página Dashboards: elegir a la izquierda, usar segmentadores, PDF."
    ],
    "tip": "Se guardan los filtros, no la lista de ensayos – una vista siempre muestra los datos de hoy.",
    "spots": {
     "save": {
      "n": "1 · Guardar vista",
      "d": "Introduce un nombre. «Compartir con todos» la hace visible para todos."
     },
     "share": {
      "n": "2 · Compartir…",
      "d": "Solo quien la creó puede compartirla: con personas o grupos, cada uno «Puede ver» o «Puede ver y editar»."
     },
     "pdf": {
      "n": "3 · PDF y Excel",
      "d": "PDF: esta página o todas. Excel: los datos de cada visual, una hoja por visual."
     },
     "dash": {
      "n": "4 · Página Dashboards",
      "d": "Tus dashboards y los compartidos, con búsqueda. Mirar, segmentadores y clics – nada de eso se guarda."
     },
     "edit": {
      "n": "5 · Editar en Smart Chart",
      "d": "Solo en tus propios dashboards y en los compartidos contigo para editar."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué muestra el número verde de arriba?",
    "a": [
     "Cuántos ensayos cumplen los filtros",
     "El número de páginas",
     "El número de usuarios",
     "La media"
    ],
    "c": 0,
    "e": "Además en cuántas series, máquinas y boquillas. Las muestras de referencia nunca cuentan.",
    "sc": 1
   },
   {
    "q": "¿Cuántos niveles tienen los filtros?",
    "a": [
     "Tres: todas las páginas, esta página, este visual",
     "Uno",
     "Dos",
     "Tantos como visuales"
    ],
    "c": 0,
    "e": "Como en Power BI.",
    "sc": 0
   },
   {
    "q": "¿Qué pasa al hacer clic en una barra de un gráfico de barras?",
    "a": [
     "El valor se resalta en todos los visuales de la página",
     "La barra se borra",
     "La vista se guarda",
     "Smart Chart se cierra"
    ],
    "c": 0,
    "e": "Otro clic lo deshace.",
    "sc": 3
   },
   {
    "q": "El punto de equidad está en rojo. ¿Qué significa?",
    "a": [
     "Los grupos también difieren en otras condiciones",
     "Los datos son erróneos",
     "El visual está vacío",
     "Nada importante"
    ],
    "c": 0,
    "e": "El gráfico quizá muestra el efecto de esas otras condiciones.",
    "sc": 4
   },
   {
    "q": "¿Qué guarda una vista?",
    "a": [
     "Páginas, visuales y filtros – no la lista de ensayos",
     "Una lista fija de ensayos",
     "Solo una imagen",
     "Solo los colores"
    ],
    "c": 0,
    "e": "Por eso siempre muestra los datos de hoy.",
    "sc": 5
   },
   {
    "q": "¿Dónde ven los compañeros un dashboard compartido?",
    "a": [
     "En la página Dashboards",
     "En el Backlog",
     "En la campana",
     "En Ajustes"
    ],
    "c": 0,
    "e": "Allí para mirar; editar solo con permiso en Smart Chart.",
    "sc": 5
   }
  ],
  "app": {
   "dsb.edit": "Editar en Smart Chart",
   "dsb.search": "Buscar un dashboard o propietario…",
   "nav./tools/dashboards": "Paneles",
   "nav./tools/smart-chart": "Gráfico inteligente",
   "sc.cancel": "Cancelar",
   "sc.countHint": "los filtros de todas las páginas se aplican a cada visual · sin muestras de referencia",
   "sc.f.add": "Añadir filtro",
   "sc.f.anyPly": "se aplica a cualquier cabo",
   "sc.f.apply": "Aplicar",
   "sc.f.from": "Desde",
   "sc.f.hits": "{n} ensayos con {what} (de {base} que dejan tus otros filtros)",
   "sc.f.scope.all": "en todas las páginas",
   "sc.f.searchField": "Buscar un campo…",
   "sc.f.to": "Hasta",
   "sc.fair.fix": "Hacerlo más justo",
   "sc.fair.lv.amber": "revisar",
   "sc.fair.lv.green": "bien",
   "sc.fair.lv.red": "problema",
   "sc.fair.title": "¿Es justa esta comparación?",
   "sc.fromTemplate": "Empezar desde una plantilla:",
   "sc.match": "ensayos coinciden en {s} series · {m} máquinas · {j} boquillas",
   "sc.new": "Nuevo",
   "sc.newEmpty": "Página vacía",
   "sc.newExample": "Página de ejemplo",
   "sc.ok": "Aceptar",
   "sc.openView": "Abrir vista",
   "sc.pdfAll": "Las {n} páginas",
   "sc.pdfThis": "Esta página",
   "sc.reload": "Recargar",
   "sc.s.canEdit": "Puede ver y editar",
   "sc.s.canView": "Puede ver",
   "sc.s.everybody": "Todos pueden verla",
   "sc.s.people": "Personas y grupos",
   "sc.save": "Guardar",
   "sc.saveView": "Guardar vista",
   "sc.share": "Compartir…",
   "sc.v.by": "de {name}",
   "sc.v.favourites": "Favoritos",
   "sc.v.namePh": "p. ej. PES 70–80 dtex: tenacidad vs. presión de aire",
   "sc.v.openTitle": "Abrir vista",
   "sc.v.others": "Otras vistas",
   "sc.v.saveHint": "Se guardan los filtros, no la lista de ensayos – la vista siempre muestra los datos actuales.",
   "sc.v.saveTitle": "Guardar vista",
   "sc.v.shareAll": "Compartir con todos"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "Smart Chart 和 Dashboards",
   "lead": "Smart Chart 可以跨所有系列查找试验——按纱线、设置和实验室数值——并像 Power BI 一样在仪表板中显示：包含图表、卡片、表格和切片器的页面。在 Dashboards 页面上，大家都可以查看共享的仪表板。六个场景，含练习。",
   "note": "按界面重绘并大幅简化，含 48 个虚构试验；图表和公平性检查只是示意。TrippleT 中仪表板区域是英文的（与桌面版相同），框架和窗口已翻译——这里也一样。Smart Chart 可在电脑和平板上使用，手机上不可用。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "nowFindStart": "点击「+ 添加筛选」，例如选择 Material → PES，然后看绿色数字。",
   "chooseField": "请在左侧选择一个字段。",
   "nowField": "下方这一行会在添加前就告诉你还剩多少个试验。",
   "nowPick": "请先选择一个字段和至少一个值。",
   "nowAdded": "已添加筛选——绿色数字已重新计算。",
   "nowRemoved": "已移除筛选。",
   "nowBuild": "选择一种类型，然后点击左侧的字段：它们会进入下一个空位（X、Y、图例）。",
   "nowType": "换了类型——字段不变。",
   "nowWell": "「{f}」已加入视觉对象。点击已占用的空位可清空。",
   "emptyVisual": "添加字段",
   "nowSliceStart": "在切片器中勾选一台机器。然后点击一根柱子。",
   "nowSlicer": "切片器会筛选页面上的所有视觉对象。",
   "nowClick": "已点击「{g}」：其他视觉对象把其余部分变灰或只显示该值。",
   "nowUnclick": "再次点击——恢复全部。",
   "nowFairStart": "点击标题中的彩色圆点和 ⤢。",
   "fairRows": [
    [
     "材料",
     "高",
     "高",
     "r"
    ],
    [
     "气压",
     "中",
     "中",
     "a"
    ],
    [
     "纱线纤度",
     "低",
     "中",
     "g"
    ],
    [
     "喷嘴",
     "低",
     "高",
     "g"
    ]
   ],
   "fairNote": "这是警示灯，不是证明：只检查 TrippleT 中记录的条件。",
   "nowFix": "「使其更公平」会建议筛选条件，让各组差异更小。",
   "nowFocus": "Focus：视觉对象下方列出所有试验。双击可打开试验。",
   "nowOpenTrial": "此时会在 Show Experiment 中打开 {t}。",
   "mine": "你的",
   "viewName": "演示：按喷嘴看稳定性",
   "nowSaved": "已保存——视图保存的是筛选条件，而不是试验列表。",
   "nowShared": "已共享——同事可在 Dashboards 中看到该视图。",
   "nowPdf": "此时会生成 PDF。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "一眼看清 Smart Chart",
    "text": "顶部是按钮，下面是匹配试验的绿色数字，中间是带视觉对象的页面，右侧是筛选、可视化和字段。点击绿色数字。",
    "steps": [
     "查找试验：右侧「所有页面」下的筛选。",
     "创建视觉对象：选择类型，拖入字段。",
     "保存并共享。"
    ],
    "tip": "只看一个系列时用报告更简单。跨多个系列时 Smart Chart 才更有价值。",
    "spots": {
     "top": {
      "n": "1 · 按钮",
      "d": "新建（空白、示例、模板）、打开视图、保存视图、共享、Excel、重新加载（F5）、PDF。"
     },
     "count": {
      "n": "2 · 绿色数字",
      "d": "符合筛选条件的试验数，以及涉及的系列、机器和喷嘴数。参考样从不计入。"
     },
     "page": {
      "n": "3 · 页面",
      "d": "视觉对象：图表、卡片、表格、切片器。拖动标题可移动，拖动右下角可调整大小。"
     },
     "fair": {
      "n": "4 · 公平性圆点",
      "d": "绿、黄或红：比较是否公平？见场景 5。"
     },
     "tabs": {
      "n": "5 · 页面",
      "d": "底部的标签。+ 新建页面，双击可重命名。"
     },
     "filters": {
      "n": "6 · 筛选",
      "d": "与 Power BI 相同的三个层级：所有页面、本页面、本视觉对象。"
     },
     "visfields": {
      "n": "7 · 可视化和字段",
      "d": "视觉对象类型和所有字段，已分组（纱线、喷嘴、机器、实验室……）并可搜索。"
     }
    }
   },
   {
    "k": "查找试验",
    "title": "查找试验（练习）",
    "text": "所有页面上的筛选决定哪些试验参与。试试看：添加一个材料筛选和一个纤度筛选。",
    "steps": [
     "「+ 添加筛选」。",
     "选择字段（分组或搜索），勾选值或输入从/到。",
     "添加——绿色数字会重新计算。× 移除筛选。"
    ],
    "tip": "直方图显示数值的分布；绿色柱子在你的范围内。",
    "spots": {
     "count": {
      "n": "绿色数字",
      "d": "随每个筛选变化。"
     },
     "add": {
      "n": "+ 添加筛选",
      "d": "打开包含所有字段的窗口。底部在添加前就显示还剩多少个试验。"
     }
    }
   },
   {
    "k": "创建视觉对象",
    "title": "创建视觉对象（练习）",
    "text": "视觉对象由类型和字段组成。点击左侧的字段：它们会进入下一个空位。试试柱状图、点图和卡片。",
    "steps": [
     "选择类型，例如 Bars。",
     "点击或拖入字段：X 轴、Y 轴、图例。",
     "点击已占用的空位可再次清空。"
    ],
    "tip": "实际的 Smart Chart 功能多得多：小倍数图、目标线、分析线（平均值、± SD）、计算字段、向下钻取。",
    "spots": {
     "types": {
      "n": "1 · 类型",
      "d": "柱状图、点图、卡片——还有很多（箱线图、矩阵、表格、饼图、雷达图……）。"
     },
     "fields": {
      "n": "2 · 字段",
      "d": "Σ = 数值，Aa = 文本。实际 Smart Chart 中已分组并带搜索。"
     },
     "wells": {
      "n": "3 · 视觉对象的空位",
      "d": "X 轴、Y 轴、图例——根据类型还有行、列、值。"
     },
     "visual": {
      "n": "4 · 视觉对象",
      "d": "绿框 = 已选中。右侧设置作用于该视觉对象。"
     }
    }
   },
   {
    "k": "切片器和点击",
    "title": "切片器和点击（练习）",
    "text": "切片器会筛选整个页面。点击柱子会在所有其他视觉对象中突出显示该值。两种都试试。",
    "steps": [
     "在切片器中勾选一台或多台机器。",
     "点击一根柱子：其他视觉对象把其余部分变灰。",
     "再次点击即可取消。"
    ],
    "tip": "点击和切片器只作用于所在页面，并且不会保存。",
    "spots": {
     "slicer": {
      "n": "1 · 切片器",
      "d": "列出每个值及其数量。实际 Smart Chart 中也可以是下拉、磁贴、范围或年 › 月。"
     },
     "click": {
      "n": "2 · 点击柱子",
      "d": "为整个页面选中该值。"
     },
     "grey": {
      "n": "3 · 变灰而不是消失",
      "d": "图表保留所有试验，其余变灰——这样能看出该值的位置。"
     },
     "card": {
      "n": "4 · 卡片",
      "d": "卡片、表格和矩阵只显示被点击的值。"
     }
    }
   },
   {
    "k": "公平比较",
    "title": "比较是否公平？是哪些试验？",
    "text": "彩色圆点检查被比较的各组是否在其他条件上也有差异。⤢ 放大显示视觉对象及其所有试验。两个都点点看。",
    "steps": [
     "标题中的圆点：绿 = 无异常，黄 = 部分，红 = 注意。",
     "点击圆点：每个条件的不平衡程度和影响。",
     "⤢ Focus：试验列表，双击可打开。"
    ],
    "tip": "红色表示：图表可能反映的是材料或气压的影响，而不是机器的影响。",
    "spots": {
     "fair": {
      "n": "1 · 公平性圆点",
      "d": "检查的条件例如：材料、纤度、单丝数、机器、喷嘴、气压、超喂、速度。"
     },
     "focus": {
      "n": "2 · Focus ⤢",
      "d": "放大显示视觉对象，下方列出使用这些字段的所有试验。"
     }
    }
   },
   {
    "k": "保存和仪表板",
    "title": "保存、共享和查看仪表板（练习）",
    "text": "视图保存页面、视觉对象和筛选。其他人在 Dashboards 页面查看共享的视图——仅供查看。试试保存、共享和 PDF。",
    "steps": [
     "「保存视图」：名称，可选择与所有人共享。",
     "「共享…」：人员或组，每个可查看或编辑。",
     "Dashboards 页面：在左侧选择，使用切片器，PDF。"
    ],
    "tip": "保存的是筛选条件，而不是试验列表——视图总是显示当天的数据。",
    "spots": {
     "save": {
      "n": "1 · 保存视图",
      "d": "输入名称。「与所有人共享」让所有人可见。"
     },
     "share": {
      "n": "2 · 共享…",
      "d": "只有创建者可以共享：给人员或组，每个设为「可查看」或「可查看和编辑」。"
     },
     "pdf": {
      "n": "3 · PDF 和 Excel",
      "d": "PDF：本页或所有页。Excel：每个视觉对象的数据，各一个工作表。"
     },
     "dash": {
      "n": "4 · Dashboards 页面",
      "d": "你的和共享给你的仪表板，带搜索。查看、切片器和点击——这些都不会保存。"
     },
     "edit": {
      "n": "5 · 在 Smart Chart 中编辑",
      "d": "仅限自己的仪表板以及以「编辑」权限共享给你的仪表板。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "顶部的绿色数字表示什么？",
    "a": [
     "符合筛选条件的试验数",
     "页面数",
     "用户数",
     "平均值"
    ],
    "c": 0,
    "e": "以及涉及的系列、机器和喷嘴数。参考样从不计入。",
    "sc": 1
   },
   {
    "q": "筛选有几个层级？",
    "a": [
     "三个：所有页面、本页面、本视觉对象",
     "一个",
     "两个",
     "与视觉对象一样多"
    ],
    "c": 0,
    "e": "与 Power BI 相同。",
    "sc": 0
   },
   {
    "q": "在柱状图中点击柱子会怎样？",
    "a": [
     "该值在页面所有视觉对象中突出显示",
     "柱子被删除",
     "视图被保存",
     "Smart Chart 关闭"
    ],
    "c": 0,
    "e": "再次点击即可取消。",
    "sc": 3
   },
   {
    "q": "公平性圆点是红色。这表示什么？",
    "a": [
     "各组在其他条件上也有差异",
     "数据错误",
     "视觉对象为空",
     "无关紧要"
    ],
    "c": 0,
    "e": "图表可能反映的是这些其他条件的影响。",
    "sc": 4
   },
   {
    "q": "视图保存了什么？",
    "a": [
     "页面、视觉对象和筛选——不是试验列表",
     "固定的试验列表",
     "只有一张图片",
     "只有颜色"
    ],
    "c": 0,
    "e": "所以它总是显示当天的数据。",
    "sc": 5
   },
   {
    "q": "同事在哪里看到共享的仪表板？",
    "a": [
     "在 Dashboards 页面",
     "在 Backlog 中",
     "在铃铛中",
     "在设置中"
    ],
    "c": 0,
    "e": "在那里查看；编辑需要在 Smart Chart 中有相应权限。",
    "sc": 5
   }
  ],
  "app": {
   "dsb.edit": "在 Smart Chart 中编辑",
   "dsb.search": "搜索仪表板或所有者…",
   "nav./tools/dashboards": "仪表板",
   "nav./tools/smart-chart": "智能图表",
   "sc.cancel": "取消",
   "sc.countHint": "全部页面的筛选适用于每个可视化 · 不含参考样品",
   "sc.f.add": "添加筛选",
   "sc.f.anyPly": "适用于任意股",
   "sc.f.apply": "应用",
   "sc.f.from": "从",
   "sc.f.hits": "{n} 条试验符合 {what}（其他筛选剩余 {base} 条）",
   "sc.f.scope.all": "所有页面",
   "sc.f.searchField": "搜索字段…",
   "sc.f.to": "到",
   "sc.fair.fix": "使其更公平",
   "sc.fair.lv.amber": "需检查",
   "sc.fair.lv.green": "良好",
   "sc.fair.lv.red": "有问题",
   "sc.fair.title": "这个比较公平吗？",
   "sc.fromTemplate": "从模板开始：",
   "sc.match": "条试验匹配，分布于 {s} 个系列 · {m} 台机器 · {j} 个喷嘴",
   "sc.new": "新建",
   "sc.newEmpty": "空白页",
   "sc.newExample": "示例页",
   "sc.ok": "确定",
   "sc.openView": "打开视图",
   "sc.pdfAll": "全部 {n} 页",
   "sc.pdfThis": "本页",
   "sc.reload": "重新加载",
   "sc.s.canEdit": "可查看和编辑",
   "sc.s.canView": "可查看",
   "sc.s.everybody": "所有人可查看",
   "sc.s.people": "人员和组",
   "sc.save": "保存",
   "sc.saveView": "保存视图",
   "sc.share": "共享…",
   "sc.v.by": "由 {name}",
   "sc.v.favourites": "收藏",
   "sc.v.namePh": "例如 PES 70–80 dtex：强度 vs. 气压",
   "sc.v.openTitle": "打开视图",
   "sc.v.others": "其他视图",
   "sc.v.saveHint": "保存的是筛选条件而非试验列表 – 视图始终显示当天数据。",
   "sc.v.saveTitle": "保存视图",
   "sc.v.shareAll": "与所有人共享"
  }
 }
};
