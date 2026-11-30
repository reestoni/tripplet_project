window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Etiketten-Generator",
   "lead": "Mit dem Etiketten-Generator gestaltest du eigene Etiketten – z. B. für Musterspulen oder Probenbeutel – und füllst sie mit Daten einer Versuchsserie. Gedruckt wird als PDF auf einen Etikettenbogen. Fünf Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit der erfundenen Serie 4711 und erfundenen Werten. Hier zeichnet der Browser das Etikett; in TrippleT macht der Server Vorschau und PDF nach denselben Regeln. Nichts wird gespeichert oder gedruckt.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowNotFound": "In der Übung gibt es nur die Serie 4711.",
   "nowLoaded": "Serie 4711 geladen – Versuch 1 ist gewählt. Felder zeigen jetzt echte Werte.",
   "nowTrial": "Versuch {n}: die Felder zeigen seine Werte.",
   "nowDesignLoaded": "Entwurf «{d}» geladen.",
   "nowCleared": "Leere Fläche – neu beginnen.",
   "nowSavedHint": "Gespeicherte Entwürfe sehen alle – auch in der Desktop-App.",
   "nowRange": "Ein Etikett pro Versuch von … bis … – die laufende Nummer zählt pro Etikett.",
   "nowCopies": "Der gewählte Versuch, so oft wie «Kopien».",
   "nowStart": "Start bei Platz {i} – die blauen Plätze werden bedruckt.",
   "nowPdf": "In TrippleT käme jetzt das PDF: {n} Etikett(en) ab Platz {s}.",
   "nowTplSaved": "Die Bogenwerte sind gespeichert.",
   "nowAdd_text": "Text-Element hinzugefügt – rechts den Inhalt eintragen.",
   "nowAdd_logo": "Logo hinzugefügt – im PDF steht dort das Heberlein-Logo.",
   "nowAdd_table": "Tabelle hinzugefügt – jede Zelle hat einen Wert.",
   "nowMoved": "Verschoben – es rastet auf 0.5 mm.",
   "nowCounter": "Laufende Nummer: Start, Schritt und Stellen (z. B. 3 → 001).",
   "nowField": "Datenfeld: kommt aus dem gewählten Versuch.",
   "nowStatic": "Fester Text.",
   "nowUnanchored": "Nicht mehr verankert.",
   "nowAnchored": "Verankert – die beiden bewegen sich jetzt zusammen.",
   "nowElStart": "Ziehe das Element an einen anderen Platz, ziehe die blaue Ecke, oder füge ein Logo hinzu.",
   "nowContentStart": "Suche die Serie 4711. Dann rechts beim Textstück ein Datenfeld wählen und «Textstück hinzufügen».",
   "nowPrintStart": "Wähle den Modus und klicke «PDF erstellen».",
   "nowDesignStart": "Lade einen Entwurf oder speichere deinen eigenen."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Was gehört wohin?",
    "text": "Links stellst du ein, woher die Daten kommen, wie gross das Etikett ist und wie gedruckt wird. Rechts gestaltest du das Etikett. Klicke auf die Nummern.",
    "steps": [
     "Seitenleiste → Werkzeuge → Etiketten-Generator.",
     "Entwurf laden oder neu gestalten.",
     "Serie suchen und PDF erstellen."
    ],
    "tip": "Das Etikett hat ein Raster alle 10 mm mit Lineal; der dunkle Rahmen ist der echte Etikettenrand.",
    "spots": {
     "data": {
      "n": "1 · Daten laden",
      "d": "Serien-ID eingeben und suchen, dann einen Versuch wählen. Die Werte erscheinen darunter."
     },
     "size": {
      "n": "2 · Etikettengrösse",
      "d": "Breite und Höhe eines Etiketts in mm. Der Bogen (Zeilen, Spalten, Ränder) kommt erst beim Drucken."
     },
     "designs": {
      "n": "3 · Entwürfe",
      "d": "Gespeicherte Etiketten laden, eigenes speichern oder neu beginnen."
     },
     "generate": {
      "n": "4 · Erstellen",
      "d": "Modus wählen und PDF erstellen."
     },
     "canvas": {
      "n": "5 · Zeichenfläche",
      "d": "Das Etikett in Originalproportion mit allen Elementen."
     },
     "props": {
      "n": "6 · Eigenschaften",
      "d": "Inhalt, Schrift, Position und Grösse des gewählten Elements."
     }
    }
   },
   {
    "k": "Elemente",
    "title": "Elemente platzieren (Übung)",
    "text": "Ein Etikett besteht aus Elementen: Text, Logo und Tabelle. Du ziehst sie mit der Maus an ihren Platz oder gibst die Masse in mm ein.",
    "steps": [
     "Element hinzufügen.",
     "Ziehen zum Verschieben, blaue Ecke zum Vergrössern.",
     "Feinschliff mit X, Y, W, H in mm."
    ],
    "tip": "Zusammengehörige Elemente verankern («Zusammen verschieben mit»): dann bewegen sie sich gemeinsam. Mit dem Häkchen darunter kommen sie auf die gleiche Höhe.",
    "spots": {
     "add": {
      "n": "1 · Hinzufügen",
      "d": "Text-, Logo- oder Tabellen-Element. Das Logo ist im PDF das Heberlein-Logo."
     },
     "drag": {
      "n": "2 · Ziehen",
      "d": "Ziehen verschiebt, die blaue Ecke ändert die Grösse. Es rastet auf 0.5 mm."
     },
     "geo": {
      "n": "3 · Position / Grösse",
      "d": "X, Y, Breite und Höhe in mm – für genaue Werte."
     },
     "anchor": {
      "n": "4 · Verankern",
      "d": "Mit einem anderen Element verbinden: Verschiebt man eins, kommt das andere mit (grüner Rahmen)."
     },
     "table": {
      "n": "5 · Tabelle",
      "d": "Zeilen × Spalten mit oder ohne Rahmen; jede Zelle hat einen Wert (fest, Feld oder Nummer)."
     }
    }
   },
   {
    "k": "Inhalt",
    "title": "Inhalt: fester Text, Daten, laufende Nummer (Übung)",
    "text": "Ein Text besteht aus Textstücken. Jedes Stück ist fester Text, ein Datenfeld aus dem Versuch oder eine laufende Nummer. So entsteht z. B. «9912.DM V3 · Demo jet A2».",
    "steps": [
     "Serie suchen und Versuch wählen.",
     "Beim Textstück die Art wählen.",
     "Mit «Textstück hinzufügen» weitere Stücke anhängen."
    ],
    "tip": "Datenfelder: Versuchsnummer, Experiment-ID, Serienname, Kopf (Experiment.Serie) und die Machine-Data-Felder der Maschine, z. B. Jet oder Luftdruck. Feldnamen bleiben englisch.",
    "spots": {
     "search": {
      "n": "1 · Serie suchen",
      "d": "Ohne geladene Serie bleiben Datenfelder leer; die Vorschau zeigt dann z. B. {machine_jet}."
     },
     "parts": {
      "n": "2 · Textstück",
      "d": "Fester Text, ein Datenfeld oder eine laufende Nummer (Start, Schritt, Stellen)."
     },
     "addpart": {
      "n": "3 · Textstück hinzufügen",
      "d": "Hängt ein weiteres Stück an – z. B. fester Text « V» und danach das Feld Versuchsnummer."
     },
     "font": {
      "n": "4 · Schrift",
      "d": "Grösse in Punkt, fett und Ausrichtung."
     }
    }
   },
   {
    "k": "Drucken",
    "title": "Als PDF drucken (Übung)",
    "text": "Es gibt zwei Arten: der gewählte Versuch mehrmals, oder ein Etikett pro Versuch einer Serie. Danach wählst du, wo auf dem Bogen das erste Etikett hinkommt.",
    "steps": [
     "Modus wählen: Kopien oder Von/Bis Versuch.",
     "«PDF erstellen».",
     "Startplatz auf dem Bogen anklicken und PDF erstellen."
    ],
    "tip": "Halb gebrauchter Bogen? Einfach den ersten freien Platz anklicken. Gibt es mehr Etiketten als Plätze, hängt TrippleT weitere Seiten an.",
    "spots": {
     "mode": {
      "n": "1 · Modus",
      "d": "«Gewählter Versuch × N Kopien» (bis 500) oder «Ein Etikett pro Versuch der Serie» mit Von/Bis."
     },
     "pdf": {
      "n": "2 · PDF erstellen",
      "d": "Prüft zuerst: gibt es Elemente, eine Serie, Versuche im Bereich? Dann kommt der Druckdialog."
     },
     "trial": {
      "n": "3 · Versuch",
      "d": "Für den Modus Kopien: dieser Versuch füllt die Datenfelder."
     },
     "print": {
      "n": "Druckdialog",
      "d": "Links die Bogenwerte (Seite, Spalten, Zeilen, Ränder, Abstände), rechts der Bogen zum Anklicken. «Bogenwerte speichern» merkt sie sich für das nächste Mal."
     }
    }
   },
   {
    "k": "Entwürfe",
    "title": "Entwürfe speichern und wiederverwenden (Übung)",
    "text": "Ein gutes Etikett gestaltet man einmal und speichert es als Entwurf. Beim nächsten Mal: laden, Serie suchen, drucken.",
    "steps": [
     "«Entwurf speichern als…» und Namen geben.",
     "Später aus der Liste wählen und «Laden».",
     "«Neu / Leeren» beginnt mit einer leeren Fläche."
    ],
    "tip": "Entwürfe sind gemeinsam: Alle sehen sie, auch in der Desktop-App. Gleicher Name = der Entwurf wird überschrieben.",
    "spots": {
     "list": {
      "n": "1 · Entwürfe",
      "d": "Alle gespeicherten Entwürfe."
     },
     "load": {
      "n": "2 · Laden",
      "d": "Ersetzt die Fläche durch den gewählten Entwurf."
     },
     "saveas": {
      "n": "3 · Speichern als…",
      "d": "Speichert alle Elemente unter einem Namen."
     },
     "clear": {
      "n": "4 · Neu / Leeren",
      "d": "Entfernt alle Elemente von der Fläche."
     },
     "width": {
      "n": "5 · Grösse",
      "d": "Die Etikettengrösse wird auch in die Bogenwerte übernommen – passe sie an deinen Bogen an."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Woraus kann ein Textstück bestehen?",
    "a": [
     "Fester Text, Datenfeld oder laufende Nummer",
     "Nur fester Text",
     "Nur Datenfelder",
     "Einem Bild"
    ],
    "c": 0,
    "e": "Mehrere Stücke ergeben zusammen den Text.",
    "sc": 2
   },
   {
    "q": "Die laufende Nummer hat Stellen = 3 und Start = 1. Was steht auf dem ersten Etikett?",
    "a": [
     "001",
     "1",
     "3",
     "100"
    ],
    "c": 0,
    "e": "Stellen füllen vorne mit Nullen auf.",
    "sc": 2
   },
   {
    "q": "Du willst für jeden Versuch einer Serie ein Etikett. Welcher Modus?",
    "a": [
     "Ein Etikett pro Versuch der Serie",
     "Gewählter Versuch × N Kopien",
     "Egal",
     "Geht nicht"
    ],
    "c": 0,
    "e": "Mit Von/Bis Versuch.",
    "sc": 3
   },
   {
    "q": "Der Bogen ist halb gebraucht. Was tust du?",
    "a": [
     "Im Druckdialog den ersten freien Platz anklicken",
     "Einen neuen Bogen nehmen",
     "Die Etikettengrösse ändern",
     "Nichts"
    ],
    "c": 0,
    "e": "Die Etiketten beginnen dann dort.",
    "sc": 3
   },
   {
    "q": "Was bewirkt «Zusammen verschieben mit»?",
    "a": [
     "Verankerte Elemente bewegen sich gemeinsam",
     "Kopiert ein Element",
     "Löscht ein Element",
     "Ändert die Schrift"
    ],
    "c": 0,
    "e": "Grüner Rahmen = verankert.",
    "sc": 1
   },
   {
    "q": "Wer sieht deine gespeicherten Entwürfe?",
    "a": [
     "Alle – auch in der Desktop-App",
     "Nur du",
     "Nur Superuser",
     "Niemand"
    ],
    "c": 0,
    "e": "Gleicher Name überschreibt.",
    "sc": 4
   }
  ],
  "app": {
   "lg.addLogo": "Logo-Element",
   "lg.addPart": "Textstück hinzufügen",
   "lg.addTable": "Tabellen-Element",
   "lg.addText": "Text-Element",
   "lg.al.center": "Mitte",
   "lg.al.left": "Links",
   "lg.al.right": "Rechts",
   "lg.align": "Ausrichtung",
   "lg.alignY": "Beim Verknüpfen auf gleiche Höhe (Y) ausrichten",
   "lg.anchor": "Zusammen verschieben mit",
   "lg.bold": "Fett",
   "lg.borders": "Rahmen zeigen",
   "lg.canvas": "Etiketten-Zeichenfläche",
   "lg.cells": "Zellen (gleichmässiges Raster – je ein Wert):",
   "lg.clear": "Neu / Leeren",
   "lg.cols": "Spalten",
   "lg.content": "Inhalt:",
   "lg.copies": "Kopien",
   "lg.counter": "Laufende Nummer",
   "lg.deleteEl": "Element löschen",
   "lg.designName": "Name des Entwurfs:",
   "lg.designs": "Entwurf speichern / laden",
   "lg.digits": "Stellen",
   "lg.err.empty_range": "Keine Versuche in diesem Bereich.",
   "lg.err.need_trial": "Dieser Entwurf nutzt ein Versuchsfeld – zuerst einen Versuch wählen oder das Feld entfernen, wenn nur fester Text / eine laufende Nummer nötig ist.",
   "lg.err.no_elements": "Zuerst mindestens ein Element hinzufügen.",
   "lg.err.no_series": "Zuerst eine Versuchsserie suchen.",
   "lg.font": "Schrift",
   "lg.from": "Von Versuch",
   "lg.generate": "Erstellen",
   "lg.generatePdf": "PDF erstellen",
   "lg.geometry": "Position / Grösse (mm):",
   "lg.height": "Höhe (mm)",
   "lg.legend": "Element ziehen zum Verschieben, blaue Ecke ziehen zum Ändern der Grösse. Raster alle 10 mm, dunkler Rand = echte Etikettenkante.",
   "lg.load": "Laden",
   "lg.loadData": "Daten laden (Versuchsserie)",
   "lg.loadHint": "Eine Versuchsserie suchen, um Felder mit echten Daten zu füllen.",
   "lg.loaded": "Geladen:",
   "lg.logo": "Logo",
   "lg.mode": "Modus",
   "lg.modeCopies": "Gewählter Versuch × N Kopien",
   "lg.modeRange": "Ein Etikett pro Versuch der Serie",
   "lg.morePages": "Mehr Etiketten als Plätze – weitere Seiten werden angehängt.",
   "lg.noAnchor": "— Nicht verankert —",
   "lg.notFound": "Versuchsserie {id} nicht gefunden. ID prüfen und erneut versuchen.",
   "lg.printTitle": "{n} Etikett(en) drucken",
   "lg.removePart": "Entfernen",
   "lg.rows": "Zeilen",
   "lg.saveAs": "Entwurf speichern als…",
   "lg.saveTpl": "Bogenwerte speichern",
   "lg.saved": "Entwurf gespeichert.",
   "lg.search": "Suchen",
   "lg.selectHint": "Ein Element auf der Zeichenfläche anklicken, um es zu bearbeiten.",
   "lg.seriesId": "Serien-ID",
   "lg.size": "Etikettengrösse",
   "lg.sizeHint": "Das ist die Grösse eines einzelnen Etiketts. Der Bogen (Zeilen/Spalten/Ränder) wird beim Erstellen des PDF eingestellt.",
   "lg.start": "Start",
   "lg.startPos": "Startposition auf dem Bogen (anklicken):",
   "lg.static": "Fester Text",
   "lg.step": "Schritt",
   "lg.table": "Tabelle",
   "lg.textEl": "Text-Element",
   "lg.textPh": "Text…",
   "lg.to": "Bis Versuch",
   "lg.tpl.ColumnCount": "Spalten",
   "lg.tpl.HGapMm": "Abstand waagrecht (mm)",
   "lg.tpl.LabelHeightMm": "Etikettenhöhe (mm)",
   "lg.tpl.LabelWidthMm": "Etikettenbreite (mm)",
   "lg.tpl.MarginLeftMm": "Rand links (mm)",
   "lg.tpl.MarginTopMm": "Rand oben (mm)",
   "lg.tpl.PageHeightMm": "Seitenhöhe (mm)",
   "lg.tpl.PageWidthMm": "Seitenbreite (mm)",
   "lg.tpl.RowCount": "Zeilen",
   "lg.tpl.VGapMm": "Abstand senkrecht (mm)",
   "lg.trial": "Versuch",
   "lg.trialN": "Versuch {n}",
   "lg.width": "Breite (mm)",
   "nav./tools/label-generator": "Etiketten-Generator",
   "sc.cancel": "Abbrechen"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Label Generator",
   "lead": "With the Label Generator you design your own labels – e.g. for sample spools or sample bags – and fill them with data from a trial series. They are printed as a PDF on a label sheet. Five scenes with exercises.",
   "note": "Recreated view with the invented series 4711 and invented values. Here the browser draws the label; in TrippleT the server makes preview and PDF with the same rules. Nothing is saved or printed.",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowNotFound": "In the exercise only series 4711 exists.",
   "nowLoaded": "Series 4711 loaded – trial 1 is selected. Fields now show real values.",
   "nowTrial": "Trial {n}: the fields show its values.",
   "nowDesignLoaded": "Design \"{d}\" loaded.",
   "nowCleared": "Empty canvas – start again.",
   "nowSavedHint": "Everyone sees saved designs – also in the desktop app.",
   "nowRange": "One label per trial from … to … – the running number counts per label.",
   "nowCopies": "The selected trial, as many times as \"Copies\".",
   "nowStart": "Starting at place {i} – the blue places get printed.",
   "nowPdf": "In TrippleT you would now get the PDF: {n} label(s) from place {s}.",
   "nowTplSaved": "The sheet values are saved.",
   "nowAdd_text": "Text element added – enter the content on the right.",
   "nowAdd_logo": "Logo added – in the PDF the Heberlein logo goes there.",
   "nowAdd_table": "Table added – each cell has one value.",
   "nowMoved": "Moved – it snaps to 0.5 mm.",
   "nowCounter": "Running number: start, step and digits (e.g. 3 → 001).",
   "nowField": "Data field: comes from the selected trial.",
   "nowStatic": "Static text.",
   "nowUnanchored": "No longer anchored.",
   "nowAnchored": "Anchored – the two now move together.",
   "nowElStart": "Drag the element to another place, drag the blue corner, or add a logo.",
   "nowContentStart": "Search series 4711. Then choose a data field for the text piece on the right and click \"Add text piece\".",
   "nowPrintStart": "Choose the mode and click \"Generate PDF\".",
   "nowDesignStart": "Load a design or save your own."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "What goes where?",
    "text": "On the left you set where the data comes from, how big the label is and how to print. On the right you design the label. Click the numbers.",
    "steps": [
     "Sidebar → Tools → Label Generator.",
     "Load a design or design a new one.",
     "Search a series and generate the PDF."
    ],
    "tip": "The label has a grid every 10 mm with a ruler; the dark border is the real label edge.",
    "spots": {
     "data": {
      "n": "1 · Load data",
      "d": "Enter the series ID and search, then choose a trial. The values appear below."
     },
     "size": {
      "n": "2 · Label size",
      "d": "Width and height of one label in mm. The sheet (rows, columns, margins) comes when printing."
     },
     "designs": {
      "n": "3 · Designs",
      "d": "Load saved labels, save your own or start again."
     },
     "generate": {
      "n": "4 · Generate",
      "d": "Choose the mode and generate the PDF."
     },
     "canvas": {
      "n": "5 · Canvas",
      "d": "The label in its real proportions with all elements."
     },
     "props": {
      "n": "6 · Properties",
      "d": "Content, font, position and size of the selected element."
     }
    }
   },
   {
    "k": "Elements",
    "title": "Place elements (exercise)",
    "text": "A label is made of elements: text, logo and table. Drag them into place with the mouse or enter the sizes in mm.",
    "steps": [
     "Add an element.",
     "Drag to move, blue corner to resize.",
     "Fine-tune with X, Y, W, H in mm."
    ],
    "tip": "Anchor elements that belong together (\"Move together with\"): then they move as one. The tick box below puts them at the same height.",
    "spots": {
     "add": {
      "n": "1 · Add",
      "d": "Text, logo or table element. In the PDF the logo is the Heberlein logo."
     },
     "drag": {
      "n": "2 · Drag",
      "d": "Dragging moves, the blue corner resizes. It snaps to 0.5 mm."
     },
     "geo": {
      "n": "3 · Position / size",
      "d": "X, Y, width and height in mm – for exact values."
     },
     "anchor": {
      "n": "4 · Anchor",
      "d": "Link with another element: move one and the other comes along (green border)."
     },
     "table": {
      "n": "5 · Table",
      "d": "Rows × columns with or without borders; each cell has one value (static, field or number)."
     }
    }
   },
   {
    "k": "Content",
    "title": "Content: static text, data, running number (exercise)",
    "text": "A text is made of text pieces. Each piece is static text, a data field from the trial or a running number. This gives e.g. \"9912.DM V3 · Demo jet A2\".",
    "steps": [
     "Search the series and choose a trial.",
     "Choose the kind of the text piece.",
     "Append more pieces with \"Add text piece\"."
    ],
    "tip": "Data fields: trial number, experiment ID, series name, header (experiment.series) and the machine data fields of the machine, e.g. Jet or air pressure. Field names stay in English.",
    "spots": {
     "search": {
      "n": "1 · Search a series",
      "d": "Without a loaded series, data fields stay empty; the preview then shows e.g. {machine_jet}."
     },
     "parts": {
      "n": "2 · Text piece",
      "d": "Static text, a data field or a running number (start, step, digits)."
     },
     "addpart": {
      "n": "3 · Add text piece",
      "d": "Appends another piece – e.g. static text \" V\" followed by the field Trial Number."
     },
     "font": {
      "n": "4 · Font",
      "d": "Size in points, bold and alignment."
     }
    }
   },
   {
    "k": "Print",
    "title": "Print as PDF (exercise)",
    "text": "There are two ways: the selected trial several times, or one label per trial of a series. Then you choose where on the sheet the first label goes.",
    "steps": [
     "Choose the mode: copies or from/to trial.",
     "\"Generate PDF\".",
     "Click the start place on the sheet and generate the PDF."
    ],
    "tip": "Sheet half used? Just click the first free place. If there are more labels than places, TrippleT adds further pages.",
    "spots": {
     "mode": {
      "n": "1 · Mode",
      "d": "\"Selected trial × N copies\" (up to 500) or \"One label per trial in series\" with from/to."
     },
     "pdf": {
      "n": "2 · Generate PDF",
      "d": "Checks first: are there elements, a series, trials in the range? Then the print dialog opens."
     },
     "trial": {
      "n": "3 · Trial",
      "d": "For the copies mode: this trial fills the data fields."
     },
     "print": {
      "n": "Print dialog",
      "d": "On the left the sheet values (page, columns, rows, margins, gaps), on the right the sheet to click. \"Save these sheet values\" keeps them for next time."
     }
    }
   },
   {
    "k": "Designs",
    "title": "Save and reuse designs (exercise)",
    "text": "You design a good label once and save it as a design. Next time: load, search the series, print.",
    "steps": [
     "\"Save design as…\" and give a name.",
     "Later pick it from the list and \"Load\".",
     "\"New / Clear\" starts with an empty canvas."
    ],
    "tip": "Designs are shared: everyone sees them, also in the desktop app. Same name = the design is overwritten.",
    "spots": {
     "list": {
      "n": "1 · Designs",
      "d": "All saved designs."
     },
     "load": {
      "n": "2 · Load",
      "d": "Replaces the canvas with the selected design."
     },
     "saveas": {
      "n": "3 · Save as…",
      "d": "Saves all elements under a name."
     },
     "clear": {
      "n": "4 · New / Clear",
      "d": "Removes all elements from the canvas."
     },
     "width": {
      "n": "5 · Size",
      "d": "The label size is also taken into the sheet values – match it to your sheet."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What can a text piece be?",
    "a": [
     "Static text, data field or running number",
     "Only static text",
     "Only data fields",
     "A picture"
    ],
    "c": 0,
    "e": "Several pieces together make the text.",
    "sc": 2
   },
   {
    "q": "The running number has digits = 3 and start = 1. What is on the first label?",
    "a": [
     "001",
     "1",
     "3",
     "100"
    ],
    "c": 0,
    "e": "Digits pad with leading zeros.",
    "sc": 2
   },
   {
    "q": "You want one label for each trial of a series. Which mode?",
    "a": [
     "One label per trial in series",
     "Selected trial × N copies",
     "Either",
     "Not possible"
    ],
    "c": 0,
    "e": "With from/to trial.",
    "sc": 3
   },
   {
    "q": "The sheet is half used. What do you do?",
    "a": [
     "Click the first free place in the print dialog",
     "Take a new sheet",
     "Change the label size",
     "Nothing"
    ],
    "c": 0,
    "e": "The labels then start there.",
    "sc": 3
   },
   {
    "q": "What does \"Move together with\" do?",
    "a": [
     "Anchored elements move together",
     "Copies an element",
     "Deletes an element",
     "Changes the font"
    ],
    "c": 0,
    "e": "Green border = anchored.",
    "sc": 1
   },
   {
    "q": "Who sees your saved designs?",
    "a": [
     "Everyone – also in the desktop app",
     "Only you",
     "Only superusers",
     "Nobody"
    ],
    "c": 0,
    "e": "The same name overwrites.",
    "sc": 4
   }
  ],
  "app": {
   "lg.addLogo": "Logo element",
   "lg.addPart": "Add text piece",
   "lg.addTable": "Table element",
   "lg.addText": "Text element",
   "lg.al.center": "Center",
   "lg.al.left": "Left",
   "lg.al.right": "Right",
   "lg.align": "Align",
   "lg.alignY": "Align to the same height (Y) when linking",
   "lg.anchor": "Move together with",
   "lg.bold": "Bold",
   "lg.borders": "Show borders",
   "lg.canvas": "Label canvas",
   "lg.cells": "Cells (uniform grid – one value each):",
   "lg.clear": "New / Clear",
   "lg.cols": "Cols",
   "lg.content": "Content:",
   "lg.copies": "Copies",
   "lg.counter": "Running number",
   "lg.deleteEl": "Delete element",
   "lg.designName": "Design name:",
   "lg.designs": "Save / load design",
   "lg.digits": "Digits",
   "lg.err.empty_range": "No trials in that range.",
   "lg.err.need_trial": "This design uses a trial data field – pick a trial first, or remove that field if you only need static text / a running number.",
   "lg.err.no_elements": "Add at least one element first.",
   "lg.err.no_series": "Search a Trial Series first.",
   "lg.font": "Font",
   "lg.from": "From trial",
   "lg.generate": "Generate",
   "lg.generatePdf": "Generate PDF",
   "lg.geometry": "Position / size (mm):",
   "lg.height": "Height (mm)",
   "lg.legend": "Drag an element to move it, drag the blue corner to resize. Grid every 10 mm, the dark border marks the actual label edge.",
   "lg.load": "Load",
   "lg.loadData": "Load data (Trial Series)",
   "lg.loadHint": "Search a Trial Series to fill fields with real data.",
   "lg.loaded": "Loaded:",
   "lg.logo": "Logo",
   "lg.mode": "Mode",
   "lg.modeCopies": "Selected trial × N copies",
   "lg.modeRange": "One label per trial in series",
   "lg.morePages": "More labels than places – further pages are added.",
   "lg.noAnchor": "— Not anchored —",
   "lg.notFound": "Trial Series {id} not found. Check the ID and try again.",
   "lg.printTitle": "Print {n} label(s)",
   "lg.removePart": "Remove",
   "lg.rows": "Rows",
   "lg.saveAs": "Save design as…",
   "lg.saveTpl": "Save these sheet values",
   "lg.saved": "Design saved.",
   "lg.search": "Search",
   "lg.selectHint": "Click an element on the canvas to edit it.",
   "lg.seriesId": "Trial Series ID",
   "lg.size": "Label size",
   "lg.sizeHint": "This is the size of a single label. The sheet layout (rows/columns/margins) is set when generating the PDF.",
   "lg.start": "Start",
   "lg.startPos": "Start position on the sheet (click):",
   "lg.static": "Static text",
   "lg.step": "Step",
   "lg.table": "Table",
   "lg.textEl": "Text element",
   "lg.textPh": "Text…",
   "lg.to": "To trial",
   "lg.tpl.ColumnCount": "Columns",
   "lg.tpl.HGapMm": "Horizontal gap (mm)",
   "lg.tpl.LabelHeightMm": "Label height (mm)",
   "lg.tpl.LabelWidthMm": "Label width (mm)",
   "lg.tpl.MarginLeftMm": "Left margin (mm)",
   "lg.tpl.MarginTopMm": "Top margin (mm)",
   "lg.tpl.PageHeightMm": "Page height (mm)",
   "lg.tpl.PageWidthMm": "Page width (mm)",
   "lg.tpl.RowCount": "Rows",
   "lg.tpl.VGapMm": "Vertical gap (mm)",
   "lg.trial": "Trial",
   "lg.trialN": "Trial {n}",
   "lg.width": "Width (mm)",
   "nav./tools/label-generator": "Label Generator",
   "sc.cancel": "Cancel"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Generador de etiquetas",
   "lead": "Con el generador de etiquetas diseñas tus propias etiquetas – p. ej. para bobinas o bolsas de muestras – y las rellenas con datos de una serie de ensayos. Se imprimen como PDF en una hoja de etiquetas. Cinco escenas con ejercicios.",
   "note": "Vista recreada con la serie inventada 4711 y valores inventados. Aquí el navegador dibuja la etiqueta; en TrippleT el servidor genera la vista previa y el PDF con las mismas reglas. No se guarda ni se imprime nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowNotFound": "En el ejercicio solo existe la serie 4711.",
   "nowLoaded": "Serie 4711 cargada – el ensayo 1 está elegido. Los campos muestran ahora valores reales.",
   "nowTrial": "Ensayo {n}: los campos muestran sus valores.",
   "nowDesignLoaded": "Diseño «{d}» cargado.",
   "nowCleared": "Lienzo vacío – empezar de nuevo.",
   "nowSavedHint": "Todos ven los diseños guardados – también en la app de escritorio.",
   "nowRange": "Una etiqueta por ensayo desde … hasta … – el número correlativo cuenta por etiqueta.",
   "nowCopies": "El ensayo elegido, tantas veces como «Copias».",
   "nowStart": "Empieza en la posición {i} – las posiciones azules se imprimen.",
   "nowPdf": "En TrippleT recibirías ahora el PDF: {n} etiqueta(s) desde la posición {s}.",
   "nowTplSaved": "Los valores de la hoja están guardados.",
   "nowAdd_text": "Elemento de texto añadido – escribe el contenido a la derecha.",
   "nowAdd_logo": "Logo añadido – en el PDF va ahí el logo de Heberlein.",
   "nowAdd_table": "Tabla añadida – cada celda tiene un valor.",
   "nowMoved": "Movido – se ajusta a 0.5 mm.",
   "nowCounter": "Número correlativo: inicio, paso y dígitos (p. ej. 3 → 001).",
   "nowField": "Campo de datos: viene del ensayo elegido.",
   "nowStatic": "Texto fijo.",
   "nowUnanchored": "Ya no está anclado.",
   "nowAnchored": "Anclado – los dos se mueven ahora juntos.",
   "nowElStart": "Arrastra el elemento a otro sitio, arrastra la esquina azul o añade un logo.",
   "nowContentStart": "Busca la serie 4711. Luego elige un campo de datos en el fragmento de la derecha y «Añadir fragmento».",
   "nowPrintStart": "Elige el modo y haz clic en «Generar PDF».",
   "nowDesignStart": "Carga un diseño o guarda el tuyo."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "¿Qué va dónde?",
    "text": "A la izquierda ajustas de dónde vienen los datos, el tamaño de la etiqueta y cómo se imprime. A la derecha diseñas la etiqueta. Haz clic en los números.",
    "steps": [
     "Barra lateral → Herramientas → Generador de etiquetas.",
     "Carga un diseño o crea uno nuevo.",
     "Busca una serie y genera el PDF."
    ],
    "tip": "La etiqueta tiene una rejilla cada 10 mm con regla; el borde oscuro es el borde real de la etiqueta.",
    "spots": {
     "data": {
      "n": "1 · Cargar datos",
      "d": "Escribe el ID de la serie y busca, luego elige un ensayo. Los valores aparecen debajo."
     },
     "size": {
      "n": "2 · Tamaño de etiqueta",
      "d": "Ancho y alto de una etiqueta en mm. La hoja (filas, columnas, márgenes) se ajusta al imprimir."
     },
     "designs": {
      "n": "3 · Diseños",
      "d": "Cargar etiquetas guardadas, guardar la tuya o empezar de nuevo."
     },
     "generate": {
      "n": "4 · Generar",
      "d": "Elige el modo y genera el PDF."
     },
     "canvas": {
      "n": "5 · Lienzo",
      "d": "La etiqueta en sus proporciones reales con todos los elementos."
     },
     "props": {
      "n": "6 · Propiedades",
      "d": "Contenido, fuente, posición y tamaño del elemento elegido."
     }
    }
   },
   {
    "k": "Elementos",
    "title": "Colocar elementos (ejercicio)",
    "text": "Una etiqueta se compone de elementos: texto, logo y tabla. Los arrastras a su sitio con el ratón o escribes las medidas en mm.",
    "steps": [
     "Añade un elemento.",
     "Arrastra para mover, esquina azul para cambiar el tamaño.",
     "Ajuste fino con X, Y, W, H en mm."
    ],
    "tip": "Ancla los elementos que van juntos («Mover junto con»): así se mueven a la vez. La casilla de abajo los pone a la misma altura.",
    "spots": {
     "add": {
      "n": "1 · Añadir",
      "d": "Elemento de texto, logo o tabla. En el PDF el logo es el de Heberlein."
     },
     "drag": {
      "n": "2 · Arrastrar",
      "d": "Arrastrar mueve, la esquina azul cambia el tamaño. Se ajusta a 0.5 mm."
     },
     "geo": {
      "n": "3 · Posición / tamaño",
      "d": "X, Y, ancho y alto en mm – para valores exactos."
     },
     "anchor": {
      "n": "4 · Anclar",
      "d": "Une con otro elemento: si mueves uno, el otro le sigue (borde verde)."
     },
     "table": {
      "n": "5 · Tabla",
      "d": "Filas × columnas con o sin bordes; cada celda tiene un valor (fijo, campo o número)."
     }
    }
   },
   {
    "k": "Contenido",
    "title": "Contenido: texto fijo, datos, número correlativo (ejercicio)",
    "text": "Un texto se compone de fragmentos. Cada fragmento es texto fijo, un campo de datos del ensayo o un número correlativo. Así sale p. ej. «9912.DM V3 · Demo jet A2».",
    "steps": [
     "Busca la serie y elige un ensayo.",
     "Elige el tipo del fragmento.",
     "Añade más fragmentos con «Añadir fragmento»."
    ],
    "tip": "Campos de datos: número de ensayo, ID del experimento, nombre de la serie, cabecera (experimento.serie) y los campos de Machine Data de la máquina, p. ej. Jet o presión de aire. Los nombres de campo quedan en inglés.",
    "spots": {
     "search": {
      "n": "1 · Buscar serie",
      "d": "Sin serie cargada, los campos de datos quedan vacíos; la vista previa muestra p. ej. {machine_jet}."
     },
     "parts": {
      "n": "2 · Fragmento",
      "d": "Texto fijo, un campo de datos o un número correlativo (inicio, paso, dígitos)."
     },
     "addpart": {
      "n": "3 · Añadir fragmento",
      "d": "Añade otro fragmento – p. ej. texto fijo « V» seguido del campo Trial Number."
     },
     "font": {
      "n": "4 · Fuente",
      "d": "Tamaño en puntos, negrita y alineación."
     }
    }
   },
   {
    "k": "Imprimir",
    "title": "Imprimir como PDF (ejercicio)",
    "text": "Hay dos modos: el ensayo elegido varias veces, o una etiqueta por ensayo de una serie. Luego eliges dónde va la primera etiqueta en la hoja.",
    "steps": [
     "Elige el modo: copias o desde/hasta ensayo.",
     "«Generar PDF».",
     "Haz clic en la posición inicial de la hoja y genera el PDF."
    ],
    "tip": "¿Hoja medio usada? Haz clic en la primera posición libre. Si hay más etiquetas que posiciones, TrippleT añade más páginas.",
    "spots": {
     "mode": {
      "n": "1 · Modo",
      "d": "«Ensayo elegido × N copias» (hasta 500) o «Una etiqueta por ensayo» con desde/hasta."
     },
     "pdf": {
      "n": "2 · Generar PDF",
      "d": "Primero comprueba: ¿hay elementos, una serie, ensayos en el rango? Luego se abre el diálogo de impresión."
     },
     "trial": {
      "n": "3 · Ensayo",
      "d": "Para el modo copias: este ensayo rellena los campos de datos."
     },
     "print": {
      "n": "Diálogo de impresión",
      "d": "A la izquierda los valores de la hoja (página, columnas, filas, márgenes, separaciones), a la derecha la hoja para hacer clic. «Guardar estos valores de hoja» los recuerda para la próxima vez."
     }
    }
   },
   {
    "k": "Diseños",
    "title": "Guardar y reutilizar diseños (ejercicio)",
    "text": "Una buena etiqueta se diseña una vez y se guarda como diseño. La próxima vez: cargar, buscar la serie, imprimir.",
    "steps": [
     "«Guardar diseño como…» y pon un nombre.",
     "Más tarde elígelo en la lista y «Cargar».",
     "«Nuevo / Vaciar» empieza con un lienzo vacío."
    ],
    "tip": "Los diseños son compartidos: todos los ven, también en la app de escritorio. Mismo nombre = el diseño se sobrescribe.",
    "spots": {
     "list": {
      "n": "1 · Diseños",
      "d": "Todos los diseños guardados."
     },
     "load": {
      "n": "2 · Cargar",
      "d": "Sustituye el lienzo por el diseño elegido."
     },
     "saveas": {
      "n": "3 · Guardar como…",
      "d": "Guarda todos los elementos con un nombre."
     },
     "clear": {
      "n": "4 · Nuevo / Vaciar",
      "d": "Quita todos los elementos del lienzo."
     },
     "width": {
      "n": "5 · Tamaño",
      "d": "El tamaño de etiqueta también pasa a los valores de la hoja – ajústalo a tu hoja."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué puede ser un fragmento de texto?",
    "a": [
     "Texto fijo, campo de datos o número correlativo",
     "Solo texto fijo",
     "Solo campos de datos",
     "Una imagen"
    ],
    "c": 0,
    "e": "Varios fragmentos forman juntos el texto.",
    "sc": 2
   },
   {
    "q": "El número correlativo tiene dígitos = 3 e inicio = 1. ¿Qué pone la primera etiqueta?",
    "a": [
     "001",
     "1",
     "3",
     "100"
    ],
    "c": 0,
    "e": "Los dígitos rellenan con ceros a la izquierda.",
    "sc": 2
   },
   {
    "q": "Quieres una etiqueta por cada ensayo de una serie. ¿Qué modo?",
    "a": [
     "Una etiqueta por ensayo",
     "Ensayo elegido × N copias",
     "Da igual",
     "No es posible"
    ],
    "c": 0,
    "e": "Con desde/hasta ensayo.",
    "sc": 3
   },
   {
    "q": "La hoja está medio usada. ¿Qué haces?",
    "a": [
     "Clic en la primera posición libre del diálogo de impresión",
     "Tomar una hoja nueva",
     "Cambiar el tamaño de etiqueta",
     "Nada"
    ],
    "c": 0,
    "e": "Las etiquetas empiezan entonces ahí.",
    "sc": 3
   },
   {
    "q": "¿Qué hace «Mover junto con»?",
    "a": [
     "Los elementos anclados se mueven juntos",
     "Copia un elemento",
     "Borra un elemento",
     "Cambia la fuente"
    ],
    "c": 0,
    "e": "Borde verde = anclado.",
    "sc": 1
   },
   {
    "q": "¿Quién ve tus diseños guardados?",
    "a": [
     "Todos – también en la app de escritorio",
     "Solo tú",
     "Solo los superusuarios",
     "Nadie"
    ],
    "c": 0,
    "e": "El mismo nombre sobrescribe.",
    "sc": 4
   }
  ],
  "app": {
   "lg.addLogo": "Elemento logo",
   "lg.addPart": "Añadir fragmento",
   "lg.addTable": "Elemento tabla",
   "lg.addText": "Elemento de texto",
   "lg.al.center": "Centro",
   "lg.al.left": "Izquierda",
   "lg.al.right": "Derecha",
   "lg.align": "Alineación",
   "lg.alignY": "Alinear a la misma altura (Y) al enlazar",
   "lg.anchor": "Mover junto con",
   "lg.bold": "Negrita",
   "lg.borders": "Mostrar bordes",
   "lg.canvas": "Lienzo de etiqueta",
   "lg.cells": "Celdas (rejilla uniforme – un valor cada una):",
   "lg.clear": "Nuevo / Vaciar",
   "lg.cols": "Columnas",
   "lg.content": "Contenido:",
   "lg.copies": "Copias",
   "lg.counter": "Número correlativo",
   "lg.deleteEl": "Eliminar elemento",
   "lg.designName": "Nombre del diseño:",
   "lg.designs": "Guardar / cargar diseño",
   "lg.digits": "Dígitos",
   "lg.err.empty_range": "No hay ensayos en ese rango.",
   "lg.err.need_trial": "Este diseño usa un campo del ensayo – elige primero un ensayo o quita ese campo si solo necesitas texto fijo / un número correlativo.",
   "lg.err.no_elements": "Añade primero al menos un elemento.",
   "lg.err.no_series": "Busca primero una serie.",
   "lg.font": "Fuente",
   "lg.from": "Desde ensayo",
   "lg.generate": "Generar",
   "lg.generatePdf": "Generar PDF",
   "lg.geometry": "Posición / tamaño (mm):",
   "lg.height": "Alto (mm)",
   "lg.legend": "Arrastra un elemento para moverlo, la esquina azul para cambiar el tamaño. Rejilla cada 10 mm; el borde oscuro es el borde real.",
   "lg.load": "Cargar",
   "lg.loadData": "Cargar datos (serie)",
   "lg.loadHint": "Busca una serie para rellenar los campos con datos reales.",
   "lg.loaded": "Cargado:",
   "lg.logo": "Logo",
   "lg.mode": "Modo",
   "lg.modeCopies": "Ensayo elegido × N copias",
   "lg.modeRange": "Una etiqueta por ensayo",
   "lg.morePages": "Más etiquetas que posiciones – se añaden más páginas.",
   "lg.noAnchor": "— Sin anclar —",
   "lg.notFound": "Serie {id} no encontrada. Comprueba el ID.",
   "lg.printTitle": "Imprimir {n} etiqueta(s)",
   "lg.removePart": "Quitar",
   "lg.rows": "Filas",
   "lg.saveAs": "Guardar diseño como…",
   "lg.saveTpl": "Guardar estos valores de hoja",
   "lg.saved": "Diseño guardado.",
   "lg.search": "Buscar",
   "lg.selectHint": "Haz clic en un elemento del lienzo para editarlo.",
   "lg.seriesId": "ID de serie",
   "lg.size": "Tamaño de etiqueta",
   "lg.sizeHint": "Es el tamaño de una etiqueta. La hoja (filas/columnas/márgenes) se ajusta al generar el PDF.",
   "lg.start": "Inicio",
   "lg.startPos": "Posición inicial en la hoja (clic):",
   "lg.static": "Texto fijo",
   "lg.step": "Paso",
   "lg.table": "Tabla",
   "lg.textEl": "Elemento de texto",
   "lg.textPh": "Texto…",
   "lg.to": "Hasta ensayo",
   "lg.tpl.ColumnCount": "Columnas",
   "lg.tpl.HGapMm": "Separación horizontal (mm)",
   "lg.tpl.LabelHeightMm": "Alto etiqueta (mm)",
   "lg.tpl.LabelWidthMm": "Ancho etiqueta (mm)",
   "lg.tpl.MarginLeftMm": "Margen izquierdo (mm)",
   "lg.tpl.MarginTopMm": "Margen superior (mm)",
   "lg.tpl.PageHeightMm": "Alto de página (mm)",
   "lg.tpl.PageWidthMm": "Ancho de página (mm)",
   "lg.tpl.RowCount": "Filas",
   "lg.tpl.VGapMm": "Separación vertical (mm)",
   "lg.trial": "Ensayo",
   "lg.trialN": "Ensayo {n}",
   "lg.width": "Ancho (mm)",
   "nav./tools/label-generator": "Generador de etiquetas",
   "sc.cancel": "Cancelar"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "标签生成器",
   "lead": "用标签生成器可以设计自己的标签——例如用于样品线轴或样品袋——并用试验系列的数据填充。标签以 PDF 打印到标签纸上。共五个场景，含练习。",
   "note": "仿制界面，使用虚构的系列 4711 和虚构数值。这里由浏览器绘制标签；在 TrippleT 中，预览和 PDF 由服务器按相同规则生成。不会保存或打印任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowNotFound": "练习中只有系列 4711。",
   "nowLoaded": "已加载系列 4711——已选择试验 1。字段现在显示真实数值。",
   "nowTrial": "试验 {n}：字段显示它的数值。",
   "nowDesignLoaded": "已加载设计「{d}」。",
   "nowCleared": "画布已清空——重新开始。",
   "nowSavedHint": "所有人都能看到已保存的设计——桌面版也可以。",
   "nowRange": "从……到……每个试验一张标签——流水号按标签递增。",
   "nowCopies": "所选试验，打印「份数」那么多张。",
   "nowStart": "从第 {i} 格开始——蓝色格会被打印。",
   "nowPdf": "在 TrippleT 中，你现在会得到 PDF：从第 {s} 格起 {n} 张标签。",
   "nowTplSaved": "版面设置已保存。",
   "nowAdd_text": "已添加文本元素——在右侧填写内容。",
   "nowAdd_logo": "已添加标志——PDF 中此处为 Heberlein 标志。",
   "nowAdd_table": "已添加表格——每个单元格一个值。",
   "nowMoved": "已移动——按 0.5 mm 对齐。",
   "nowCounter": "流水号：起始、步长和位数（例如 3 → 001）。",
   "nowField": "数据字段：来自所选试验。",
   "nowStatic": "固定文本。",
   "nowUnanchored": "已取消锚定。",
   "nowAnchored": "已锚定——两者现在一起移动。",
   "nowElStart": "把元素拖到别处、拖动蓝色角，或添加一个标志。",
   "nowContentStart": "搜索系列 4711。然后在右侧文本片段中选择一个数据字段，并点击「添加文本片段」。",
   "nowPrintStart": "选择模式并点击「生成 PDF」。",
   "nowDesignStart": "加载一个设计，或保存你自己的设计。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "各部分的作用",
    "text": "左侧设置数据来源、标签大小和打印方式。右侧设计标签。请点击编号。",
    "steps": [
     "侧边栏 → 工具 → 标签生成器。",
     "加载设计或新建设计。",
     "搜索系列并生成 PDF。"
    ],
    "tip": "标签每 10 mm 有网格和标尺；深色边框是标签的实际边缘。",
    "spots": {
     "data": {
      "n": "1 · 加载数据",
      "d": "输入系列 ID 并搜索，然后选择试验。数值显示在下方。"
     },
     "size": {
      "n": "2 · 标签尺寸",
      "d": "单张标签的宽和高（mm）。版面（行、列、边距）在打印时设置。"
     },
     "designs": {
      "n": "3 · 设计",
      "d": "加载已保存的标签、保存自己的设计或重新开始。"
     },
     "generate": {
      "n": "4 · 生成",
      "d": "选择模式并生成 PDF。"
     },
     "canvas": {
      "n": "5 · 画布",
      "d": "按实际比例显示标签及其所有元素。"
     },
     "props": {
      "n": "6 · 属性",
      "d": "所选元素的内容、字号、位置和尺寸。"
     }
    }
   },
   {
    "k": "元素",
    "title": "放置元素（练习）",
    "text": "标签由元素组成：文本、标志和表格。用鼠标把它们拖到合适位置，或以 mm 输入尺寸。",
    "steps": [
     "添加元素。",
     "拖动移动，拖动蓝色角调整大小。",
     "用 X、Y、W、H（mm）精确调整。"
    ],
    "tip": "把相关元素锚定在一起（「一起移动」）：它们就会一起移动。下方的勾选项可让它们对齐到同一高度。",
    "spots": {
     "add": {
      "n": "1 · 添加",
      "d": "文本、标志或表格元素。PDF 中的标志是 Heberlein 标志。"
     },
     "drag": {
      "n": "2 · 拖动",
      "d": "拖动可移动，蓝色角可调整大小。按 0.5 mm 对齐。"
     },
     "geo": {
      "n": "3 · 位置 / 尺寸",
      "d": "X、Y、宽和高（mm）——用于精确数值。"
     },
     "anchor": {
      "n": "4 · 锚定",
      "d": "与另一个元素关联：移动一个，另一个也跟着动（绿色边框）。"
     },
     "table": {
      "n": "5 · 表格",
      "d": "行 × 列，可显示或隐藏边框；每个单元格一个值（固定、字段或编号）。"
     }
    }
   },
   {
    "k": "内容",
    "title": "内容：固定文本、数据、流水号（练习）",
    "text": "文本由文本片段组成。每个片段可以是固定文本、试验的数据字段或流水号。例如可组成「9912.DM V3 · Demo jet A2」。",
    "steps": [
     "搜索系列并选择试验。",
     "选择文本片段的类型。",
     "用「添加文本片段」继续添加。"
    ],
    "tip": "数据字段：试验编号、实验 ID、系列名称、标题（实验.系列）以及该机器的 Machine Data 字段，例如 Jet 或气压。字段名称保持英文。",
    "spots": {
     "search": {
      "n": "1 · 搜索系列",
      "d": "未加载系列时，数据字段为空；预览会显示例如 {machine_jet}。"
     },
     "parts": {
      "n": "2 · 文本片段",
      "d": "固定文本、数据字段或流水号（起始、步长、位数）。"
     },
     "addpart": {
      "n": "3 · 添加文本片段",
      "d": "再添加一个片段——例如固定文本「 V」后接 Trial Number 字段。"
     },
     "font": {
      "n": "4 · 字号",
      "d": "字号（磅）、粗体和对齐方式。"
     }
    }
   },
   {
    "k": "打印",
    "title": "打印为 PDF（练习）",
    "text": "有两种方式：所选试验打印多份，或系列中每个试验一张标签。然后选择第一张标签在标签纸上的位置。",
    "steps": [
     "选择模式：份数或从/到试验。",
     "「生成 PDF」。",
     "点击标签纸上的起始位置并生成 PDF。"
    ],
    "tip": "标签纸已用了一半？直接点击第一个空位。标签多于位置时，TrippleT 会追加页面。",
    "spots": {
     "mode": {
      "n": "1 · 模式",
      "d": "「所选试验 × N 份」（最多 500）或「每个试验一张标签」（从/到）。"
     },
     "pdf": {
      "n": "2 · 生成 PDF",
      "d": "先检查：是否有元素、系列、范围内的试验？然后打开打印对话框。"
     },
     "trial": {
      "n": "3 · 试验",
      "d": "份数模式下：由该试验填充数据字段。"
     },
     "print": {
      "n": "打印对话框",
      "d": "左侧是版面设置（页面、列、行、边距、间距），右侧是可点击的标签纸。「保存版面设置」会记住它们供下次使用。"
     }
    }
   },
   {
    "k": "设计",
    "title": "保存并重复使用设计（练习）",
    "text": "好的标签只需设计一次并保存为设计。下次：加载、搜索系列、打印。",
    "steps": [
     "「设计另存为…」并输入名称。",
     "以后从列表中选择并「加载」。",
     "「新建 / 清空」从空白画布开始。"
    ],
    "tip": "设计是共享的：所有人都能看到，桌面版也可以。同名 = 覆盖原设计。",
    "spots": {
     "list": {
      "n": "1 · 设计",
      "d": "所有已保存的设计。"
     },
     "load": {
      "n": "2 · 加载",
      "d": "用所选设计替换画布内容。"
     },
     "saveas": {
      "n": "3 · 另存为…",
      "d": "以一个名称保存所有元素。"
     },
     "clear": {
      "n": "4 · 新建 / 清空",
      "d": "删除画布上的所有元素。"
     },
     "width": {
      "n": "5 · 尺寸",
      "d": "标签尺寸也会写入版面设置——请与你的标签纸一致。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "文本片段可以是什么？",
    "a": [
     "固定文本、数据字段或流水号",
     "只能是固定文本",
     "只能是数据字段",
     "图片"
    ],
    "c": 0,
    "e": "多个片段组成完整文本。",
    "sc": 2
   },
   {
    "q": "流水号位数 = 3、起始 = 1。第一张标签上是什么？",
    "a": [
     "001",
     "1",
     "3",
     "100"
    ],
    "c": 0,
    "e": "位数会在前面补零。",
    "sc": 2
   },
   {
    "q": "你想为系列中的每个试验打印一张标签。选哪个模式？",
    "a": [
     "每个试验一张标签",
     "所选试验 × N 份",
     "都可以",
     "无法实现"
    ],
    "c": 0,
    "e": "使用从/到试验。",
    "sc": 3
   },
   {
    "q": "标签纸已用了一半。你怎么做？",
    "a": [
     "在打印对话框中点击第一个空位",
     "换一张新标签纸",
     "修改标签尺寸",
     "什么都不做"
    ],
    "c": 0,
    "e": "标签会从那里开始。",
    "sc": 3
   },
   {
    "q": "「一起移动」有什么作用？",
    "a": [
     "锚定的元素一起移动",
     "复制元素",
     "删除元素",
     "更改字号"
    ],
    "c": 0,
    "e": "绿色边框 = 已锚定。",
    "sc": 1
   },
   {
    "q": "谁能看到你保存的设计？",
    "a": [
     "所有人——桌面版也可以",
     "只有你",
     "只有超级用户",
     "没有人"
    ],
    "c": 0,
    "e": "同名会覆盖。",
    "sc": 4
   }
  ],
  "app": {
   "lg.addLogo": "标志元素",
   "lg.addPart": "添加文本片段",
   "lg.addTable": "表格元素",
   "lg.addText": "文本元素",
   "lg.al.center": "居中",
   "lg.al.left": "左",
   "lg.al.right": "右",
   "lg.align": "对齐",
   "lg.alignY": "链接时对齐到相同高度 (Y)",
   "lg.anchor": "一起移动",
   "lg.bold": "粗体",
   "lg.borders": "显示边框",
   "lg.canvas": "标签画布",
   "lg.cells": "单元格（均匀网格 – 每格一个值）：",
   "lg.clear": "新建 / 清空",
   "lg.cols": "列",
   "lg.content": "内容：",
   "lg.copies": "份数",
   "lg.counter": "流水号",
   "lg.deleteEl": "删除元素",
   "lg.designName": "设计名称：",
   "lg.designs": "保存 / 加载设计",
   "lg.digits": "位数",
   "lg.err.empty_range": "该范围内没有试验。",
   "lg.err.need_trial": "此设计使用了试验字段 – 请先选择试验，或在只需固定文本/流水号时删除该字段。",
   "lg.err.no_elements": "请先添加至少一个元素。",
   "lg.err.no_series": "请先搜索试验系列。",
   "lg.font": "字号",
   "lg.from": "从试验",
   "lg.generate": "生成",
   "lg.generatePdf": "生成 PDF",
   "lg.geometry": "位置 / 尺寸 (mm)：",
   "lg.height": "高 (mm)",
   "lg.legend": "拖动元素可移动，拖动蓝色角可调整大小。网格每 10 mm，深色边框为标签实际边缘。",
   "lg.load": "加载",
   "lg.loadData": "加载数据（试验系列）",
   "lg.loadHint": "搜索试验系列以用真实数据填充字段。",
   "lg.loaded": "已加载：",
   "lg.logo": "标志",
   "lg.mode": "模式",
   "lg.modeCopies": "所选试验 × N 份",
   "lg.modeRange": "每个试验一张标签",
   "lg.morePages": "标签多于位置 – 将追加页面。",
   "lg.noAnchor": "— 未锚定 —",
   "lg.notFound": "未找到试验系列 {id}，请检查 ID。",
   "lg.printTitle": "打印 {n} 张标签",
   "lg.removePart": "移除",
   "lg.rows": "行",
   "lg.saveAs": "设计另存为…",
   "lg.saveTpl": "保存版面设置",
   "lg.saved": "设计已保存。",
   "lg.search": "搜索",
   "lg.selectHint": "点击画布上的元素进行编辑。",
   "lg.seriesId": "系列 ID",
   "lg.size": "标签尺寸",
   "lg.sizeHint": "这是单个标签的尺寸。版面（行/列/边距）在生成 PDF 时设置。",
   "lg.start": "起始",
   "lg.startPos": "版面起始位置（点击）：",
   "lg.static": "固定文本",
   "lg.step": "步长",
   "lg.table": "表格",
   "lg.textEl": "文本元素",
   "lg.textPh": "文本…",
   "lg.to": "到试验",
   "lg.tpl.ColumnCount": "列数",
   "lg.tpl.HGapMm": "水平间距 (mm)",
   "lg.tpl.LabelHeightMm": "标签高 (mm)",
   "lg.tpl.LabelWidthMm": "标签宽 (mm)",
   "lg.tpl.MarginLeftMm": "左边距 (mm)",
   "lg.tpl.MarginTopMm": "上边距 (mm)",
   "lg.tpl.PageHeightMm": "页高 (mm)",
   "lg.tpl.PageWidthMm": "页宽 (mm)",
   "lg.tpl.RowCount": "行数",
   "lg.tpl.VGapMm": "垂直间距 (mm)",
   "lg.trial": "试验",
   "lg.trialN": "试验 {n}",
   "lg.width": "宽 (mm)",
   "nav./tools/label-generator": "标签生成器",
   "sc.cancel": "取消"
  }
 }
};
