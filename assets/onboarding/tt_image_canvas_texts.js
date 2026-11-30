window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Bildvergleich & Canvas",
   "lead": "Der Bildvergleich legt Bilder von Versuchen nebeneinander in ein Raster – zum Vergleichen und Markieren. Canvas ist eine freie Fläche: Bilder und PDFs anordnen, beschriften und als Brett für alle speichern. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht. Die «Bilder» sind erfundene Muster, die diese Seite selbst zeichnet – keine echten Serienbilder. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowNoUndo": "In diesem Feld gibt es nichts rückgängig zu machen.",
   "nowCleared": "Alle Markierungen entfernt – «Rückgängig» holt sie pro Feld zurück.",
   "nowSaveFrame": "In TrippleT käme jetzt ein PNG: das aktive Feld mit allen Markierungen.",
   "nowSaveAll": "In TrippleT käme jetzt ein PNG mit allen sichtbaren Feldern zusammen.",
   "nowSaveProject": "Speichert eine .ttcompare-Datei: Raster, Bilder und Markierungen – zum späteren Weiterarbeiten.",
   "nowLoadProject": "Lädt eine .ttcompare-Datei und stellt alles wieder her.",
   "nowPdf": "«{n}» ist im Feld {f}. Bei PDFs wählst du oben die Seite.",
   "nowPut": "«{n}» ist im Feld {f} – das aktive Feld springt zum nächsten freien.",
   "nowLocal": "Hier wählst du Dateien von deinem Computer: Bilder, VK4, PDF, Excel oder Word. Sie bleiben einen Tag verfügbar.",
   "nowWb": "Ein weisses Feld zum Zeichnen und Beschriften.",
   "nowGrid": "Raster jetzt {c} × {r}. Bilder bleiben, soweit sie Platz haben.",
   "nowSwap": "Felder getauscht.",
   "nowMenu": "Rechtsklick mit «Verschieben»: Farbe, Dicke oder Löschen.",
   "nowErased": "Markierung gelöscht.",
   "nowMarker": "Nummer gesetzt – die nächste zählt weiter.",
   "nowMoved": "Markierung verschoben.",
   "nowDrawn": "Gezeichnet: {t}.",
   "nowRot": "Um 90° gedreht – nur die Ansicht, die Datei bleibt, wie sie ist.",
   "nowPage": "Seite {p} gewählt.",
   "nowFillStart": "Klicke Bilder in der Liste an – oder ziehe sie auf ein Feld. Ziehe die dunkle Leiste eines Felds auf ein anderes zum Tauschen.",
   "nowDrawStart": "Zeichne einen Pfeil auf ein Bild. Probiere auch Nummer, Rechteck und Text.",
   "nowSaveStart": "Rechts liegt ein PDF – wähle oben eine andere Seite.",
   "nowExport": "In TrippleT käme jetzt ein PNG der ganzen Fläche.",
   "nowReset": "Die Ansicht zeigt wieder alles.",
   "nowImport": "Lädt eine alte .ttcanvas-Projektdatei auf dieses Brett.",
   "nowPlaced": "«{n}» liegt jetzt auf der Fläche – ziehe es an seinen Platz.",
   "nowAutosaved": "Gespeichert – Version {v}.",
   "nowCopied": "Als neues Brett gespeichert.",
   "nowFirstSave": "Das Brett ist gespeichert. Ab jetzt speichert TrippleT 4 Sekunden nach der letzten Änderung von selbst.",
   "nowDelete": "Löschen dürfen der Ersteller und Superuser – für alle, endgültig.",
   "nowNew": "Ein neues, leeres Brett.",
   "nowOpened": "«{t}» würde jetzt geöffnet.",
   "nowDragged": "Verschoben.",
   "nowTheirs": "Ihr Stand ist geladen – deine Änderungen sind verworfen.",
   "nowCanvasStart": "Klicke zwei Bilder in der Liste an, ziehe sie zurecht und klicke «Speichern».",
   "nowShareStart": "Klicke «🖼 Brett (2)» – so kommst du aus Show Experiment zu den Brettern der Serie."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Bildvergleich: Bilder nebeneinander",
    "text": "Links die Serien mit ihren Bildern, rechts das Raster mit den Feldern. Oben Rastergrösse, Werkzeuge und Speichern. Klicke auf die Nummern.",
    "steps": [
     "Seitenleiste → Werkzeuge → Bildvergleich.",
     "Bilder ins Raster legen.",
     "Markieren und als Bild speichern."
    ],
    "tip": "Strg+V legt ein Bild aus der Zwischenablage ins aktive Feld – z. B. einen Screenshot.",
    "spots": {
     "list": {
      "n": "1 · Serien und Bilder",
      "d": "Serie aufklappen, Bild anklicken. Die Suche filtert Serien und Bildnamen."
     },
     "local": {
      "n": "2 · Andere Quellen",
      "d": "«Datei vom Computer…» für eigene Dateien (Bild, VK4, PDF, Excel, Word – einen Tag gespeichert). «Whiteboard» = weisses Feld."
     },
     "grid": {
      "n": "3 · Raster",
      "d": "Spalten × Zeilen (je 1–10), dann «Übernehmen»."
     },
     "active": {
      "n": "4 · Aktives Feld",
      "d": "Hierhin kommt das nächste Bild. Klick in ein Feld macht es aktiv (grüner Rahmen)."
     },
     "frame": {
      "n": "5 · Feld",
      "d": "Ein Bild mit seinen Markierungen. Oben die dunkle Leiste: Name, ✕ entfernt das Bild."
     },
     "project": {
      "n": "6 · Projekt",
      "d": "Speichert oder lädt die ganze Zusammenstellung als .ttcompare-Datei."
     }
    }
   },
   {
    "k": "Füllen",
    "title": "Das Raster füllen (Übung)",
    "text": "Ein Klick auf ein Bild legt es ins aktive Feld; danach springt das aktive Feld zum nächsten freien. So füllst du das Raster mit ein paar Klicks.",
    "steps": [
     "Bilder nacheinander anklicken.",
     "Raster ändern und «Übernehmen».",
     "Felder tauschen: dunkle Leiste auf ein anderes Feld ziehen."
    ],
    "tip": "Du kannst ein Bild auch direkt aus der Liste auf ein bestimmtes Feld ziehen.",
    "spots": {
     "item": {
      "n": "1 · Bild",
      "d": "Klick = ins aktive Feld. Ziehen = auf genau dieses Feld."
     },
     "apply": {
      "n": "2 · Übernehmen",
      "d": "Setzt die neue Rastergrösse. Vorhandene Bilder bleiben, soweit Platz ist."
     },
     "wb": {
      "n": "3 · Whiteboard",
      "d": "Ein leeres weisses Feld, z. B. für eine Skizze oder Erklärung."
     }
    }
   },
   {
    "k": "Markieren",
    "title": "Markieren und beschriften (Übung)",
    "text": "Mit den Werkzeugen zeigst du, worauf es ankommt: Pfeil, Ellipse, Rechteck, Freihand, Text, Markieren und Nummern. Farbe und Dicke wählst du daneben.",
    "steps": [
     "Werkzeug, Farbe und Dicke wählen.",
     "Im Bild ziehen (Text und Nummer: klicken).",
     "Fehler? «Rückgängig» oder der Radierer."
    ],
    "tip": "Mit der Hand (🖐): Mausrad zoomt im Feld, Doppelklick dreht die Ansicht um 90°. «Raster» legt Hilfslinien über alle Felder.",
    "spots": {
     "tools": {
      "n": "1 · Werkzeuge",
      "d": "Pfeil, Ellipse, Rechteck, Freihand, Text, Markieren (halbtransparent) – ziehen im Bild."
     },
     "marker": {
      "n": "2 · Nummer",
      "d": "Klick setzt ①, ②, ③ … – praktisch, um Stellen im Text zu nennen."
     },
     "move": {
      "n": "3 · Verschieben",
      "d": "Markierung ziehen. Rechtsklick darauf: Farbe, Dicke, Löschen."
     },
     "undo": {
      "n": "4 · Rückgängig",
      "d": "Letzter Schritt im aktiven Feld, bis zu 10 Schritte. «Alle löschen» entfernt alle Markierungen."
     },
     "gridov": {
      "n": "5 · Raster",
      "d": "Hilfslinien über den Bildern; die Zahl daneben ist die Teilung."
     }
    }
   },
   {
    "k": "Speichern",
    "title": "Speichern, Projekte und andere Dateien",
    "text": "Ein fertiges Bild exportierst du als PNG. Wer später weiterarbeiten will, speichert ein Projekt. PDFs, Excel und VK4 zeigen oben eine Auswahl.",
    "steps": [
     "Ein Feld oder alle als PNG speichern.",
     "Oder «Projekt speichern» für später.",
     "Bei PDF/Word die Seite, bei Excel das Blatt, bei VK4 den Kanal wählen."
    ],
    "tip": "Im Projekt stehen Serienbilder als Verweis. Dateien vom Computer sind nicht drin – sie bleiben beim Laden leer und du legst sie neu hinein. Bei ATY-Bildern blendet ⬠ das ATY-Radar ein.",
    "spots": {
     "pdf": {
      "n": "1 · Seite / Blatt / Kanal",
      "d": "Erscheint, wenn das aktive Feld ein PDF, Word, Excel oder VK4 zeigt."
     },
     "saveframe": {
      "n": "2 · Feld speichern…",
      "d": "Das aktive Feld mit allen Markierungen als PNG."
     },
     "saveall": {
      "n": "3 · Alle speichern…",
      "d": "Alle sichtbaren Felder als ein gemeinsames Bild – z. B. für einen Bericht."
     },
     "project": {
      "n": "4 · Projekt",
      "d": ".ttcompare-Datei mit Raster, Bildern und Markierungen."
     },
     "pan": {
      "n": "5 · Hand",
      "d": "Mausrad zoomt, Ziehen verschiebt, Doppelklick dreht um 90° (nur die Ansicht)."
     }
    }
   },
   {
    "k": "Canvas",
    "title": "Canvas: ein Brett frei gestalten (Übung)",
    "text": "Canvas ist eine grosse freie Fläche. Bilder und PDF-Seiten legst du dorthin, wo sie passen, und beschriftest sie mit denselben Werkzeugen wie im Bildvergleich. Gespeichert wird das Ganze als Brett.",
    "steps": [
     "Bilder oder PDFs in der Liste anklicken.",
     "Mit der Hand verschieben; Strg+Mausrad auf einem Bild skaliert.",
     "«Speichern»: Titel geben, fertig."
    ],
    "tip": "Entf löscht gewählte Bilder, Strg+V fügt ein Bild aus der Zwischenablage ein, Strg+S speichert sofort.",
    "spots": {
     "place": {
      "n": "1 · Auf die Fläche legen",
      "d": "Klick legt das Bild oder die PDF-Seite auf die Fläche."
     },
     "surface": {
      "n": "2 · Fläche",
      "d": "Bilder ziehen; Strg+Mausrad auf einem Bild = grösser/kleiner; Doppelklick dreht um 90°."
     },
     "save": {
      "n": "3 · Speichern",
      "d": "Beim ersten Mal fragt TrippleT nach dem Titel und ob das Brett zur Serie gehört. Danach speichert es 4 s nach der letzten Änderung selbst."
     },
     "status": {
      "n": "4 · Status",
      "d": "«noch nicht gespeichert», «ungespeicherte Änderungen», «speichert…» oder «gespeichert · Version n»."
     },
     "types": {
      "n": "5 · Alle / Bilder / PDFs",
      "d": "Filtert die Liste nach Art der Datei."
     }
    }
   },
   {
    "k": "Gemeinsam",
    "title": "Bretter gemeinsam nutzen",
    "text": "Gespeicherte Bretter sehen alle mit Zugang zu Canvas – auch in der Desktop-App. Ein Brett kann zu einer Serie gehören; dann findest du es direkt in Show Experiment.",
    "steps": [
     "In Show Experiment «🖼 Brett» klicken.",
     "Brett der Serie wählen – oder «Alle Bretter».",
     "Link kopieren und weitergeben."
    ],
    "tip": "Speichern ab Zugriffsstufe 2; Löschen nur Ersteller oder Superuser. Dateien vom Computer werden mit dem Brett gespeichert.",
    "spots": {
     "seriesbtn": {
      "n": "1 · Brett (n)",
      "d": "In Show Experiment: Bretter dieser Serie; die Zahl sagt, wie viele es gibt."
     },
     "boards": {
      "n": "2 · Bretter",
      "d": "Liste mit Titel, Serie, Änderung und Ersteller. Umschalten zwischen dieser Serie und allen Brettern."
     },
     "picker": {
      "n": "Bretter",
      "d": "Klick auf eine Zeile öffnet das Brett."
     },
     "conflict": {
      "n": "3 · Inzwischen gespeichert",
      "d": "Hat jemand anderes das Brett gespeichert, speichert TrippleT deine Änderungen nicht einfach darüber: Lade ihren Stand oder speichere deine Version als Kopie."
     },
     "link": {
      "n": "4 · Link",
      "d": "Kopiert einen Link direkt zu diesem Brett – z. B. für eine Mail oder Teams."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wohin kommt ein Bild, wenn du es in der Liste anklickst?",
    "a": [
     "Ins aktive Feld – danach springt es zum nächsten freien",
     "Immer ins erste Feld",
     "In ein neues Fenster",
     "In die Zwischenablage"
    ],
    "c": 0,
    "e": "Ziehen legt es auf ein bestimmtes Feld.",
    "sc": 1
   },
   {
    "q": "Wie setzt du nummerierte Punkte ①②③?",
    "a": [
     "Werkzeug «Nummer» und klicken",
     "Text tippen",
     "Freihand zeichnen",
     "Gibt es nicht"
    ],
    "c": 0,
    "e": "Jeder Klick zählt weiter.",
    "sc": 2
   },
   {
    "q": "Was macht ein Doppelklick mit der Hand im Bildvergleich?",
    "a": [
     "Dreht die Ansicht um 90° – die Datei bleibt unverändert",
     "Dreht die Datei auf dem Server",
     "Löscht das Bild",
     "Öffnet die Serie"
    ],
    "c": 0,
    "e": "Nur die Ansicht wird gedreht.",
    "sc": 3
   },
   {
    "q": "Was steckt nicht in einer .ttcompare-Projektdatei?",
    "a": [
     "Dateien von deinem Computer",
     "Serienbilder",
     "Markierungen",
     "Rastergrösse"
    ],
    "c": 0,
    "e": "Sie bleiben beim Laden leer – lege sie neu hinein.",
    "sc": 3
   },
   {
    "q": "Wann speichert ein Canvas-Brett von selbst?",
    "a": [
     "4 Sekunden nach der letzten Änderung, sobald es einmal gespeichert ist",
     "Nie",
     "Jede Stunde",
     "Erst beim Verlassen der Seite"
    ],
    "c": 0,
    "e": "Strg+S speichert sofort.",
    "sc": 4
   },
   {
    "q": "Ein Kollege hat das Brett inzwischen gespeichert. Was bietet TrippleT an?",
    "a": [
     "Deren Stand laden oder als Kopie speichern",
     "Still überschreiben",
     "Das Brett löschen",
     "Nichts"
    ],
    "c": 0,
    "e": "So geht keine Arbeit verloren.",
    "sc": 5
   }
  ],
  "app": {
   "cv.allBoards": "Alle Bretter",
   "cv.bgTip": "Hintergrundfarbe",
   "cv.boards": "Bretter",
   "cv.changed": "Geändert",
   "cv.clear": "Leeren",
   "cv.conflict": "{by} hat dieses Brett inzwischen gespeichert. Deine Änderungen wurden nicht gespeichert.",
   "cv.createdBy": "Erstellt von",
   "cv.exportPng": "Als Bild exportieren…",
   "cv.hint": "Mausrad: scrollen · Strg+Mausrad: zoomen · Entf: gewählte Bilder löschen · Strg+V: Bild einfügen",
   "cv.import": "Datei importieren…",
   "cv.itemTip": "Klick: auf die Fläche legen",
   "cv.newBoard": "Neues Brett",
   "cv.notSaved": "noch nicht gespeichert",
   "cv.readOnly": "Du kannst dieses Brett ansehen, aber nicht speichern (Zugriffsstufe 2 nötig).",
   "cv.reload": "Deren Stand laden",
   "cv.reset": "Ansicht zurücksetzen",
   "cv.save": "Speichern",
   "cv.saveCopy": "Als Kopie speichern…",
   "cv.saveNew": "Brett speichern",
   "cv.savedInfo": "gespeichert · Version {v}",
   "cv.saving": "speichert…",
   "cv.seriesBoards": "Brett",
   "cv.seriesCol": "Serie",
   "cv.seriesTip": "Dieses Brett gehört zu dieser Serie",
   "cv.sharedHint": "Gespeicherte Bretter kann jeder mit Canvas öffnen – auch in der Desktop-App. Dateien von deinem Computer werden mit dem Brett abgelegt.",
   "cv.thisSeries": "Serie {s}",
   "cv.tieSeries": "Gehört zur Serie {s}",
   "cv.title": "Canvas",
   "cv.titleLabel": "Titel",
   "cv.toolPan": "Verschieben / Bilder bewegen – Strg+Mausrad auf einem Bild skaliert, Doppelklick dreht",
   "cv.type.all": "Alle",
   "cv.type.img": "Bilder",
   "cv.type.pdf": "PDFs",
   "cv.undoTip": "Letzten Schritt rückgängig (max. 10)",
   "cv.unsaved": "ungespeicherte Änderungen",
   "cv.untitled": "Brett ohne Titel",
   "ic.activeFrame": "Aktives Feld:",
   "ic.annotation": "Beschriftung",
   "ic.apply": "Übernehmen",
   "ic.c.blue": "Blau",
   "ic.c.green": "Grün",
   "ic.c.red": "Rot",
   "ic.c.white": "Weiss",
   "ic.c.yellow": "Gelb",
   "ic.clearAll": "Alle löschen",
   "ic.colour": "Farbe",
   "ic.cols": "Spalten",
   "ic.delete": "Löschen",
   "ic.divisions": "Rasterteilung",
   "ic.dragFrame": "Auf ein anderes Feld ziehen zum Tauschen",
   "ic.drop": "{pos} Bild hierher ziehen",
   "ic.filter": "Serien oder Bilder filtern…",
   "ic.grid": "Raster:",
   "ic.gridOverlay": "Raster",
   "ic.itemTip": "Klick: ins aktive Feld · auf ein Feld ziehen",
   "ic.loadProject": "Projekt laden",
   "ic.local": "Datei vom Computer…",
   "ic.localFiles": "Dateien von diesem Computer (ein Tag gespeichert)",
   "ic.nothing": "In diesem Feld gibt es nichts zu speichern.",
   "ic.page": "Seite",
   "ic.remove": "Aus dem Feld entfernen",
   "ic.rows": "Zeilen",
   "ic.saveAll": "Alle speichern…",
   "ic.saveAllTip": "Alle sichtbaren Felder als ein Bild speichern",
   "ic.saveFrame": "Feld speichern…",
   "ic.saveFrameTip": "Aktives Feld (Bild + Markierungen) als PNG speichern",
   "ic.saveProject": "Projekt speichern",
   "ic.sheet": "Blatt",
   "ic.size2": "Dünn",
   "ic.size4": "Mittel",
   "ic.size8": "Dick",
   "ic.text": "Text…",
   "ic.thickness": "Dicke",
   "ic.title": "Bildvergleich",
   "ic.tool.arrow": "Pfeil",
   "ic.tool.ellipse": "Ellipse",
   "ic.tool.eraser": "Radierer – Klicken/Ziehen löscht Markierungen",
   "ic.tool.free": "Freihand",
   "ic.tool.highlight": "Markieren – halbtransparente Fläche",
   "ic.tool.marker": "Nummer – zählt hoch",
   "ic.tool.move": "Verschieben – ziehen, Rechtsklick zum Ändern",
   "ic.tool.pan": "Verschieben / Zoom – Doppelklick dreht um 90°",
   "ic.tool.rect": "Rechteck",
   "ic.tool.text": "Text",
   "ic.undo": "Rückgängig",
   "ic.undoTip": "Letzten Schritt im aktiven Feld rückgängig (max. 10)",
   "ic.whiteboard": "Whiteboard",
   "lk.boardTip": "Link zu diesem Brett kopieren",
   "lk.copied": "Link kopiert",
   "nav./tools/canvas": "Canvas",
   "nav./tools/image-compare": "Bildvergleich",
   "sc.cancel": "Abbrechen",
   "sc.ok": "OK"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Image Compare & Canvas",
   "lead": "Image Compare puts pictures of trials side by side in a grid – to compare and mark them. Canvas is a free surface: arrange pictures and PDFs, label them and save them as a board for everyone. Six scenes with exercises.",
   "note": "Recreated view. The \"pictures\" are invented patterns drawn by this page – no real series pictures. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowNoUndo": "Nothing to undo in this frame.",
   "nowCleared": "All annotations removed – \"Undo\" brings them back per frame.",
   "nowSaveFrame": "In TrippleT you would now get a PNG: the active frame with all annotations.",
   "nowSaveAll": "In TrippleT you would now get one PNG with all visible frames.",
   "nowSaveProject": "Saves a .ttcompare file: grid, pictures and annotations – to continue later.",
   "nowLoadProject": "Loads a .ttcompare file and restores everything.",
   "nowPdf": "\"{n}\" is in frame {f}. For PDFs you choose the page at the top.",
   "nowPut": "\"{n}\" is in frame {f} – the active frame moves on to the next free one.",
   "nowLocal": "Here you pick files from your computer: pictures, VK4, PDF, Excel or Word. They stay available for one day.",
   "nowWb": "A white frame to draw and write on.",
   "nowGrid": "Grid now {c} × {r}. Pictures stay as far as they fit.",
   "nowSwap": "Frames swapped.",
   "nowMenu": "Right-click with \"Move\": colour, thickness or delete.",
   "nowErased": "Annotation deleted.",
   "nowMarker": "Number placed – the next one counts on.",
   "nowMoved": "Annotation moved.",
   "nowDrawn": "Drawn: {t}.",
   "nowRot": "Rotated by 90° – only the view, the file stays as it is.",
   "nowPage": "Page {p} selected.",
   "nowFillStart": "Click pictures in the list – or drag them onto a frame. Drag the dark bar of a frame onto another one to swap.",
   "nowDrawStart": "Draw an arrow on a picture. Also try number, rectangle and text.",
   "nowSaveStart": "On the right there is a PDF – choose another page at the top.",
   "nowExport": "In TrippleT you would now get a PNG of the whole surface.",
   "nowReset": "The view shows everything again.",
   "nowImport": "Loads an old .ttcanvas project file onto this board.",
   "nowPlaced": "\"{n}\" is on the surface now – drag it to its place.",
   "nowAutosaved": "Saved – version {v}.",
   "nowCopied": "Saved as a new board.",
   "nowFirstSave": "The board is saved. From now on TrippleT saves by itself 4 seconds after the last change.",
   "nowDelete": "The creator and superusers may delete – for everyone, for good.",
   "nowNew": "A new, empty board.",
   "nowOpened": "\"{t}\" would open now.",
   "nowDragged": "Moved.",
   "nowTheirs": "Their version is loaded – your changes are discarded.",
   "nowCanvasStart": "Click two pictures in the list, drag them into place and click \"Save\".",
   "nowShareStart": "Click \"🖼 Board (2)\" – this is how you get from Show Experiment to the boards of the series."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "Image Compare: pictures side by side",
    "text": "On the left the series with their pictures, on the right the grid of frames. At the top grid size, tools and saving. Click the numbers.",
    "steps": [
     "Sidebar → Tools → Image Compare.",
     "Put pictures into the grid.",
     "Mark them and save as a picture."
    ],
    "tip": "Ctrl+V puts a picture from the clipboard into the active frame – e.g. a screenshot.",
    "spots": {
     "list": {
      "n": "1 · Series and pictures",
      "d": "Open a series, click a picture. The filter searches series and picture names."
     },
     "local": {
      "n": "2 · Other sources",
      "d": "\"Local file…\" for your own files (picture, VK4, PDF, Excel, Word – kept one day). \"Whiteboard\" = white frame."
     },
     "grid": {
      "n": "3 · Grid",
      "d": "Columns × rows (1–10 each), then \"Apply\"."
     },
     "active": {
      "n": "4 · Active frame",
      "d": "The next picture goes here. Clicking a frame makes it active (green border)."
     },
     "frame": {
      "n": "5 · Frame",
      "d": "One picture with its annotations. The dark bar on top: name, ✕ removes the picture."
     },
     "project": {
      "n": "6 · Project",
      "d": "Saves or loads the whole arrangement as a .ttcompare file."
     }
    }
   },
   {
    "k": "Fill",
    "title": "Fill the grid (exercise)",
    "text": "A click on a picture puts it into the active frame; then the active frame moves on to the next free one. So you fill the grid with a few clicks.",
    "steps": [
     "Click pictures one after another.",
     "Change the grid and \"Apply\".",
     "Swap frames: drag the dark bar onto another frame."
    ],
    "tip": "You can also drag a picture from the list straight onto a particular frame.",
    "spots": {
     "item": {
      "n": "1 · Picture",
      "d": "Click = into the active frame. Drag = onto exactly this frame."
     },
     "apply": {
      "n": "2 · Apply",
      "d": "Sets the new grid size. Existing pictures stay as far as there is room."
     },
     "wb": {
      "n": "3 · Whiteboard",
      "d": "An empty white frame, e.g. for a sketch or an explanation."
     }
    }
   },
   {
    "k": "Mark",
    "title": "Mark and label (exercise)",
    "text": "With the tools you show what matters: arrow, ellipse, rectangle, freehand, text, highlight and numbers. Colour and thickness are next to them.",
    "steps": [
     "Choose tool, colour and thickness.",
     "Drag in the picture (text and number: click).",
     "Mistake? \"Undo\" or the eraser."
    ],
    "tip": "With the hand (🖐): the mouse wheel zooms in the frame, double-click rotates the view by 90°. \"Grid\" lays guide lines over all frames.",
    "spots": {
     "tools": {
      "n": "1 · Tools",
      "d": "Arrow, ellipse, rectangle, freehand, text, highlight (semi-transparent) – drag in the picture."
     },
     "marker": {
      "n": "2 · Number",
      "d": "A click places ①, ②, ③ … – handy to refer to spots in your text."
     },
     "move": {
      "n": "3 · Move",
      "d": "Drag an annotation. Right-click on it: colour, thickness, delete."
     },
     "undo": {
      "n": "4 · Undo",
      "d": "Last step in the active frame, up to 10 steps. \"Clear all\" removes all annotations."
     },
     "gridov": {
      "n": "5 · Grid",
      "d": "Guide lines over the pictures; the number next to it is the division."
     }
    }
   },
   {
    "k": "Save",
    "title": "Saving, projects and other files",
    "text": "You export a finished picture as PNG. If you want to continue later, save a project. PDFs, Excel and VK4 show a choice at the top.",
    "steps": [
     "Save one frame or all as PNG.",
     "Or \"Save project\" for later.",
     "Choose the page for PDF/Word, the sheet for Excel, the channel for VK4."
    ],
    "tip": "The project refers to series pictures. Files from your computer are not in it – they stay empty when loading and you add them again. For ATY pictures ⬠ shows the ATY radar.",
    "spots": {
     "pdf": {
      "n": "1 · Page / sheet / channel",
      "d": "Appears when the active frame shows a PDF, Word, Excel or VK4 file."
     },
     "saveframe": {
      "n": "2 · Save frame…",
      "d": "The active frame with all annotations as PNG."
     },
     "saveall": {
      "n": "3 · Save all…",
      "d": "All visible frames as one combined picture – e.g. for a report."
     },
     "project": {
      "n": "4 · Project",
      "d": ".ttcompare file with grid, pictures and annotations."
     },
     "pan": {
      "n": "5 · Hand",
      "d": "Mouse wheel zooms, dragging pans, double-click rotates by 90° (view only)."
     }
    }
   },
   {
    "k": "Canvas",
    "title": "Canvas: lay out a board freely (exercise)",
    "text": "Canvas is a large free surface. You put pictures and PDF pages where they fit and label them with the same tools as in Image Compare. The whole thing is saved as a board.",
    "steps": [
     "Click pictures or PDFs in the list.",
     "Move them with the hand; Ctrl+wheel on a picture scales it.",
     "\"Save\": give a title, done."
    ],
    "tip": "Del deletes selected pictures, Ctrl+V pastes a picture from the clipboard, Ctrl+S saves at once.",
    "spots": {
     "place": {
      "n": "1 · Place on the surface",
      "d": "A click puts the picture or PDF page on the surface."
     },
     "surface": {
      "n": "2 · Surface",
      "d": "Drag pictures; Ctrl+wheel on a picture = bigger/smaller; double-click rotates by 90°."
     },
     "save": {
      "n": "3 · Save",
      "d": "The first time TrippleT asks for a title and whether the board belongs to the series. After that it saves by itself 4 s after the last change."
     },
     "status": {
      "n": "4 · Status",
      "d": "\"not saved yet\", \"unsaved changes\", \"saving…\" or \"saved · version n\"."
     },
     "types": {
      "n": "5 · All / Images / PDFs",
      "d": "Filters the list by file type."
     }
    }
   },
   {
    "k": "Together",
    "title": "Using boards together",
    "text": "Saved boards can be seen by everyone with access to Canvas – also in the desktop app. A board can belong to a series; then you find it directly in Show Experiment.",
    "steps": [
     "In Show Experiment click \"🖼 Board\".",
     "Choose a board of the series – or \"All boards\".",
     "Copy the link and pass it on."
    ],
    "tip": "Saving from access level 2; deleting only creator or superuser. Files from your computer are stored with the board.",
    "spots": {
     "seriesbtn": {
      "n": "1 · Board (n)",
      "d": "In Show Experiment: boards of this series; the number says how many there are."
     },
     "boards": {
      "n": "2 · Boards",
      "d": "List with title, series, change and creator. Switch between this series and all boards."
     },
     "picker": {
      "n": "Boards",
      "d": "A click on a row opens the board."
     },
     "conflict": {
      "n": "3 · Saved in the meantime",
      "d": "If someone else saved the board, TrippleT does not just save your changes over it: load their version or save yours as a copy."
     },
     "link": {
      "n": "4 · Link",
      "d": "Copies a link straight to this board – e.g. for an e-mail or Teams."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Where does a picture go when you click it in the list?",
    "a": [
     "Into the active frame – which then moves on to the next free one",
     "Always into the first frame",
     "Into a new window",
     "Into the clipboard"
    ],
    "c": 0,
    "e": "Dragging puts it onto a particular frame.",
    "sc": 1
   },
   {
    "q": "How do you place numbered points ①②③?",
    "a": [
     "Tool \"Number\" and click",
     "Type text",
     "Draw freehand",
     "Not possible"
    ],
    "c": 0,
    "e": "Each click counts on.",
    "sc": 2
   },
   {
    "q": "What does a double-click with the hand do in Image Compare?",
    "a": [
     "Rotates the view by 90° – the file stays unchanged",
     "Rotates the file on the server",
     "Deletes the picture",
     "Opens the series"
    ],
    "c": 0,
    "e": "Only the view is rotated.",
    "sc": 3
   },
   {
    "q": "What is not inside a .ttcompare project file?",
    "a": [
     "Files from your computer",
     "Series pictures",
     "Annotations",
     "Grid size"
    ],
    "c": 0,
    "e": "They stay empty when loading – add them again.",
    "sc": 3
   },
   {
    "q": "When does a Canvas board save by itself?",
    "a": [
     "4 seconds after the last change, once it has been saved",
     "Never",
     "Every hour",
     "Only when leaving the page"
    ],
    "c": 0,
    "e": "Ctrl+S saves at once.",
    "sc": 4
   },
   {
    "q": "A colleague saved the board in the meantime. What does TrippleT offer?",
    "a": [
     "Load their version or save as a copy",
     "Overwrite silently",
     "Delete the board",
     "Nothing"
    ],
    "c": 0,
    "e": "So no work gets lost.",
    "sc": 5
   }
  ],
  "app": {
   "cv.allBoards": "All boards",
   "cv.bgTip": "Background colour",
   "cv.boards": "Boards",
   "cv.changed": "Changed",
   "cv.clear": "Clear",
   "cv.conflict": "{by} saved this board in the meantime. Your changes were not saved.",
   "cv.createdBy": "Created by",
   "cv.exportPng": "Export picture…",
   "cv.hint": "Wheel: scroll · Ctrl+wheel: zoom · Del: delete selected images · Ctrl+V: paste picture",
   "cv.import": "Import file…",
   "cv.itemTip": "Click: place on the canvas",
   "cv.newBoard": "New board",
   "cv.notSaved": "not saved yet",
   "cv.readOnly": "You can look at this board but not save it (access level 2 needed).",
   "cv.reload": "Load their version",
   "cv.reset": "Reset view",
   "cv.save": "Save",
   "cv.saveCopy": "Save as copy…",
   "cv.saveNew": "Save board",
   "cv.savedInfo": "saved · version {v}",
   "cv.saving": "saving…",
   "cv.seriesBoards": "Board",
   "cv.seriesCol": "Series",
   "cv.seriesTip": "This board belongs to this series",
   "cv.sharedHint": "Saved boards can be opened by everyone with Canvas – also in the desktop app. Files from your computer are stored with the board.",
   "cv.thisSeries": "Series {s}",
   "cv.tieSeries": "Belongs to the series {s}",
   "cv.title": "Canvas",
   "cv.titleLabel": "Title",
   "cv.toolPan": "Pan / move images – Ctrl+wheel on an image scales it, double-click rotates",
   "cv.type.all": "All",
   "cv.type.img": "Images",
   "cv.type.pdf": "PDFs",
   "cv.undoTip": "Undo the last step (max. 10)",
   "cv.unsaved": "unsaved changes",
   "cv.untitled": "Untitled board",
   "ic.activeFrame": "Active frame:",
   "ic.annotation": "Annotation",
   "ic.apply": "Apply",
   "ic.c.blue": "Blue",
   "ic.c.green": "Green",
   "ic.c.red": "Red",
   "ic.c.white": "White",
   "ic.c.yellow": "Yellow",
   "ic.clearAll": "Clear all",
   "ic.colour": "Colour",
   "ic.cols": "Columns",
   "ic.delete": "Delete",
   "ic.divisions": "Grid divisions",
   "ic.dragFrame": "Drag onto another frame to swap",
   "ic.drop": "{pos} Drop image here",
   "ic.filter": "Filter series or images…",
   "ic.grid": "Grid:",
   "ic.gridOverlay": "Grid",
   "ic.itemTip": "Click: into the active frame · drag onto a frame",
   "ic.loadProject": "Load project",
   "ic.local": "Local file…",
   "ic.localFiles": "Files from this computer (kept one day)",
   "ic.nothing": "Nothing to save in this frame.",
   "ic.page": "Page",
   "ic.remove": "Remove from the frame",
   "ic.rows": "Rows",
   "ic.saveAll": "Save all…",
   "ic.saveAllTip": "Save all visible frames as one combined image",
   "ic.saveFrame": "Save frame…",
   "ic.saveFrameTip": "Save the active frame (image + annotations) as PNG",
   "ic.saveProject": "Save project",
   "ic.sheet": "Sheet",
   "ic.size2": "Thin",
   "ic.size4": "Medium",
   "ic.size8": "Thick",
   "ic.text": "Text…",
   "ic.thickness": "Thickness",
   "ic.title": "Image Compare",
   "ic.tool.arrow": "Arrow",
   "ic.tool.ellipse": "Ellipse",
   "ic.tool.eraser": "Eraser – click/drag to delete annotations",
   "ic.tool.free": "Freehand",
   "ic.tool.highlight": "Highlight – semi-transparent fill",
   "ic.tool.marker": "Numbered marker – counts up",
   "ic.tool.move": "Move – drag to reposition, right-click to edit",
   "ic.tool.pan": "Pan / zoom – double-click rotates 90°",
   "ic.tool.rect": "Rectangle",
   "ic.tool.text": "Text label",
   "ic.undo": "Undo",
   "ic.undoTip": "Undo the last step in the active frame (max. 10)",
   "ic.whiteboard": "Whiteboard",
   "lk.boardTip": "Copy a link to this board",
   "lk.copied": "Link copied",
   "nav./tools/canvas": "Canvas",
   "nav./tools/image-compare": "Image Compare",
   "sc.cancel": "Cancel",
   "sc.ok": "OK"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Comparar imágenes y Lienzo",
   "lead": "Comparar imágenes pone fotos de ensayos una al lado de otra en una cuadrícula – para compararlas y marcarlas. El Lienzo es una superficie libre: ordenar imágenes y PDF, rotularlos y guardarlos como tablero para todos. Seis escenas con ejercicios.",
   "note": "Vista recreada. Las «imágenes» son patrones inventados que dibuja esta página – no son imágenes reales de series. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowNoUndo": "No hay nada que deshacer en este marco.",
   "nowCleared": "Todas las anotaciones borradas – «Deshacer» las recupera por marco.",
   "nowSaveFrame": "En TrippleT recibirías ahora un PNG: el marco activo con todas las anotaciones.",
   "nowSaveAll": "En TrippleT recibirías ahora un PNG con todos los marcos visibles.",
   "nowSaveProject": "Guarda un archivo .ttcompare: cuadrícula, imágenes y anotaciones – para seguir más tarde.",
   "nowLoadProject": "Carga un archivo .ttcompare y lo restablece todo.",
   "nowPdf": "«{n}» está en el marco {f}. En los PDF eliges la página arriba.",
   "nowPut": "«{n}» está en el marco {f} – el marco activo pasa al siguiente libre.",
   "nowLocal": "Aquí eliges archivos de tu equipo: imágenes, VK4, PDF, Excel o Word. Quedan disponibles un día.",
   "nowWb": "Un marco blanco para dibujar y escribir.",
   "nowGrid": "Cuadrícula ahora {c} × {r}. Las imágenes se quedan mientras quepan.",
   "nowSwap": "Marcos intercambiados.",
   "nowMenu": "Clic derecho con «Mover»: color, grosor o eliminar.",
   "nowErased": "Anotación borrada.",
   "nowMarker": "Número colocado – el siguiente sigue contando.",
   "nowMoved": "Anotación movida.",
   "nowDrawn": "Dibujado: {t}.",
   "nowRot": "Girado 90° – solo la vista, el archivo queda igual.",
   "nowPage": "Página {p} elegida.",
   "nowFillStart": "Haz clic en imágenes de la lista – o arrástralas a un marco. Arrastra la barra oscura de un marco sobre otro para intercambiarlos.",
   "nowDrawStart": "Dibuja una flecha sobre una imagen. Prueba también número, rectángulo y texto.",
   "nowSaveStart": "A la derecha hay un PDF – elige otra página arriba.",
   "nowExport": "En TrippleT recibirías ahora un PNG de toda la superficie.",
   "nowReset": "La vista vuelve a mostrarlo todo.",
   "nowImport": "Carga un archivo de proyecto .ttcanvas antiguo en este tablero.",
   "nowPlaced": "«{n}» está ahora en la superficie – arrástrala a su sitio.",
   "nowAutosaved": "Guardado – versión {v}.",
   "nowCopied": "Guardado como tablero nuevo.",
   "nowFirstSave": "El tablero está guardado. A partir de ahora TrippleT guarda solo 4 segundos después del último cambio.",
   "nowDelete": "Pueden borrar el creador y los superusuarios – para todos, definitivamente.",
   "nowNew": "Un tablero nuevo y vacío.",
   "nowOpened": "«{t}» se abriría ahora.",
   "nowDragged": "Movido.",
   "nowTheirs": "Su versión está cargada – tus cambios se descartan.",
   "nowCanvasStart": "Haz clic en dos imágenes de la lista, colócalas y haz clic en «Guardar».",
   "nowShareStart": "Haz clic en «🖼 Tablero (2)» – así llegas desde Show Experiment a los tableros de la serie."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "Comparar imágenes: una al lado de otra",
    "text": "A la izquierda las series con sus imágenes, a la derecha la cuadrícula de marcos. Arriba el tamaño de la cuadrícula, las herramientas y guardar. Haz clic en los números.",
    "steps": [
     "Barra lateral → Herramientas → Comparar imágenes.",
     "Poner imágenes en la cuadrícula.",
     "Marcarlas y guardar como imagen."
    ],
    "tip": "Ctrl+V pone una imagen del portapapeles en el marco activo – p. ej. una captura de pantalla.",
    "spots": {
     "list": {
      "n": "1 · Series e imágenes",
      "d": "Abre una serie y haz clic en una imagen. El filtro busca en series y nombres de imágenes."
     },
     "local": {
      "n": "2 · Otras fuentes",
      "d": "«Archivo local…» para tus propios archivos (imagen, VK4, PDF, Excel, Word – se guardan un día). «Pizarra» = marco blanco."
     },
     "grid": {
      "n": "3 · Cuadrícula",
      "d": "Columnas × filas (1–10 cada una), luego «Aplicar»."
     },
     "active": {
      "n": "4 · Marco activo",
      "d": "Aquí va la próxima imagen. Un clic en un marco lo activa (borde verde)."
     },
     "frame": {
      "n": "5 · Marco",
      "d": "Una imagen con sus anotaciones. Arriba la barra oscura: nombre, ✕ quita la imagen."
     },
     "project": {
      "n": "6 · Proyecto",
      "d": "Guarda o carga toda la composición como archivo .ttcompare."
     }
    }
   },
   {
    "k": "Llenar",
    "title": "Llenar la cuadrícula (ejercicio)",
    "text": "Un clic en una imagen la pone en el marco activo; luego el marco activo pasa al siguiente libre. Así llenas la cuadrícula con pocos clics.",
    "steps": [
     "Haz clic en las imágenes una tras otra.",
     "Cambia la cuadrícula y «Aplicar».",
     "Intercambiar marcos: arrastra la barra oscura sobre otro marco."
    ],
    "tip": "También puedes arrastrar una imagen de la lista directamente a un marco concreto.",
    "spots": {
     "item": {
      "n": "1 · Imagen",
      "d": "Clic = al marco activo. Arrastrar = a exactamente ese marco."
     },
     "apply": {
      "n": "2 · Aplicar",
      "d": "Fija el nuevo tamaño de la cuadrícula. Las imágenes existentes se quedan mientras haya sitio."
     },
     "wb": {
      "n": "3 · Pizarra",
      "d": "Un marco blanco vacío, p. ej. para un boceto o una explicación."
     }
    }
   },
   {
    "k": "Marcar",
    "title": "Marcar y rotular (ejercicio)",
    "text": "Con las herramientas muestras lo importante: flecha, elipse, rectángulo, mano alzada, texto, resaltar y números. Color y grosor están al lado.",
    "steps": [
     "Elige herramienta, color y grosor.",
     "Arrastra en la imagen (texto y número: clic).",
     "¿Error? «Deshacer» o el borrador."
    ],
    "tip": "Con la mano (🖐): la rueda hace zoom en el marco, doble clic gira la vista 90°. «Rejilla» pone líneas guía sobre todos los marcos.",
    "spots": {
     "tools": {
      "n": "1 · Herramientas",
      "d": "Flecha, elipse, rectángulo, mano alzada, texto, resaltar (semitransparente) – arrastrar en la imagen."
     },
     "marker": {
      "n": "2 · Número",
      "d": "Un clic coloca ①, ②, ③ … – útil para citar puntos en tu texto."
     },
     "move": {
      "n": "3 · Mover",
      "d": "Arrastra una anotación. Clic derecho sobre ella: color, grosor, eliminar."
     },
     "undo": {
      "n": "4 · Deshacer",
      "d": "Último paso en el marco activo, hasta 10 pasos. «Borrar todo» quita todas las anotaciones."
     },
     "gridov": {
      "n": "5 · Rejilla",
      "d": "Líneas guía sobre las imágenes; el número al lado es la división."
     }
    }
   },
   {
    "k": "Guardar",
    "title": "Guardar, proyectos y otros archivos",
    "text": "Una imagen terminada se exporta como PNG. Si quieres seguir más tarde, guarda un proyecto. PDF, Excel y VK4 muestran una selección arriba.",
    "steps": [
     "Guarda un marco o todos como PNG.",
     "O «Guardar proyecto» para más tarde.",
     "Elige la página en PDF/Word, la hoja en Excel, el canal en VK4."
    ],
    "tip": "El proyecto guarda las imágenes de series como referencia. Los archivos de tu equipo no están dentro – al cargar quedan vacíos y los vuelves a poner. En imágenes ATY, ⬠ muestra el radar ATY.",
    "spots": {
     "pdf": {
      "n": "1 · Página / hoja / canal",
      "d": "Aparece cuando el marco activo muestra un PDF, Word, Excel o VK4."
     },
     "saveframe": {
      "n": "2 · Guardar marco…",
      "d": "El marco activo con todas las anotaciones como PNG."
     },
     "saveall": {
      "n": "3 · Guardar todo…",
      "d": "Todos los marcos visibles en una sola imagen – p. ej. para un informe."
     },
     "project": {
      "n": "4 · Proyecto",
      "d": "Archivo .ttcompare con cuadrícula, imágenes y anotaciones."
     },
     "pan": {
      "n": "5 · Mano",
      "d": "La rueda hace zoom, arrastrar desplaza, doble clic gira 90° (solo la vista)."
     }
    }
   },
   {
    "k": "Lienzo",
    "title": "Lienzo: diseñar un tablero libremente (ejercicio)",
    "text": "El Lienzo es una gran superficie libre. Pones imágenes y páginas de PDF donde encajan y las rotulas con las mismas herramientas que en Comparar imágenes. Todo se guarda como tablero.",
    "steps": [
     "Haz clic en imágenes o PDF de la lista.",
     "Muévelas con la mano; Ctrl+rueda sobre una imagen la escala.",
     "«Guardar»: pon un título, listo."
    ],
    "tip": "Supr borra las imágenes elegidas, Ctrl+V pega una imagen del portapapeles, Ctrl+S guarda al instante.",
    "spots": {
     "place": {
      "n": "1 · Colocar en el lienzo",
      "d": "Un clic pone la imagen o la página de PDF en la superficie."
     },
     "surface": {
      "n": "2 · Superficie",
      "d": "Arrastra imágenes; Ctrl+rueda sobre una imagen = más grande/pequeña; doble clic gira 90°."
     },
     "save": {
      "n": "3 · Guardar",
      "d": "La primera vez TrippleT pide un título y si el tablero pertenece a la serie. Después guarda solo 4 s tras el último cambio."
     },
     "status": {
      "n": "4 · Estado",
      "d": "«aún no guardado», «cambios sin guardar», «guardando…» o «guardado · versión n»."
     },
     "types": {
      "n": "5 · Todo / Imágenes / PDF",
      "d": "Filtra la lista por tipo de archivo."
     }
    }
   },
   {
    "k": "Juntos",
    "title": "Usar tableros en equipo",
    "text": "Los tableros guardados los ven todos los que tienen acceso al Lienzo – también en la app de escritorio. Un tablero puede pertenecer a una serie; entonces lo encuentras directamente en Show Experiment.",
    "steps": [
     "En Show Experiment haz clic en «🖼 Tablero».",
     "Elige un tablero de la serie – o «Todos los tableros».",
     "Copia el enlace y compártelo."
    ],
    "tip": "Guardar desde el nivel de acceso 2; borrar solo el creador o un superusuario. Los archivos de tu equipo se guardan con el tablero.",
    "spots": {
     "seriesbtn": {
      "n": "1 · Tablero (n)",
      "d": "En Show Experiment: tableros de esta serie; el número indica cuántos hay."
     },
     "boards": {
      "n": "2 · Tableros",
      "d": "Lista con título, serie, cambio y creador. Cambia entre esta serie y todos los tableros."
     },
     "picker": {
      "n": "Tableros",
      "d": "Un clic en una fila abre el tablero."
     },
     "conflict": {
      "n": "3 · Guardado mientras tanto",
      "d": "Si otra persona guardó el tablero, TrippleT no guarda tus cambios encima sin más: carga su versión o guarda la tuya como copia."
     },
     "link": {
      "n": "4 · Enlace",
      "d": "Copia un enlace directo a este tablero – p. ej. para un correo o Teams."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Adónde va una imagen al hacer clic en ella en la lista?",
    "a": [
     "Al marco activo – que luego pasa al siguiente libre",
     "Siempre al primer marco",
     "A una ventana nueva",
     "Al portapapeles"
    ],
    "c": 0,
    "e": "Arrastrando la pones en un marco concreto.",
    "sc": 1
   },
   {
    "q": "¿Cómo colocas puntos numerados ①②③?",
    "a": [
     "Herramienta «Número» y clic",
     "Escribiendo texto",
     "Dibujando a mano alzada",
     "No es posible"
    ],
    "c": 0,
    "e": "Cada clic sigue contando.",
    "sc": 2
   },
   {
    "q": "¿Qué hace un doble clic con la mano en Comparar imágenes?",
    "a": [
     "Gira la vista 90° – el archivo no cambia",
     "Gira el archivo en el servidor",
     "Borra la imagen",
     "Abre la serie"
    ],
    "c": 0,
    "e": "Solo se gira la vista.",
    "sc": 3
   },
   {
    "q": "¿Qué no está dentro de un archivo de proyecto .ttcompare?",
    "a": [
     "Los archivos de tu equipo",
     "Las imágenes de series",
     "Las anotaciones",
     "El tamaño de la cuadrícula"
    ],
    "c": 0,
    "e": "Al cargar quedan vacíos – vuelve a ponerlos.",
    "sc": 3
   },
   {
    "q": "¿Cuándo se guarda solo un tablero del Lienzo?",
    "a": [
     "4 segundos después del último cambio, una vez guardado por primera vez",
     "Nunca",
     "Cada hora",
     "Solo al salir de la página"
    ],
    "c": 0,
    "e": "Ctrl+S guarda al instante.",
    "sc": 4
   },
   {
    "q": "Un compañero guardó el tablero mientras tanto. ¿Qué ofrece TrippleT?",
    "a": [
     "Cargar su versión o guardar como copia",
     "Sobrescribir sin avisar",
     "Borrar el tablero",
     "Nada"
    ],
    "c": 0,
    "e": "Así no se pierde trabajo.",
    "sc": 5
   }
  ],
  "app": {
   "cv.allBoards": "Todos los tableros",
   "cv.bgTip": "Color de fondo",
   "cv.boards": "Tableros",
   "cv.changed": "Modificado",
   "cv.clear": "Vaciar",
   "cv.conflict": "{by} guardó este tablero mientras tanto. Tus cambios no se guardaron.",
   "cv.createdBy": "Creado por",
   "cv.exportPng": "Exportar imagen…",
   "cv.hint": "Rueda: desplazar · Ctrl+rueda: zoom · Supr: borrar imágenes · Ctrl+V: pegar imagen",
   "cv.import": "Importar archivo…",
   "cv.itemTip": "Clic: colocar en el lienzo",
   "cv.newBoard": "Tablero nuevo",
   "cv.notSaved": "aún no guardado",
   "cv.readOnly": "Puedes ver este tablero pero no guardarlo (se necesita nivel de acceso 2).",
   "cv.reload": "Cargar su versión",
   "cv.reset": "Restablecer vista",
   "cv.save": "Guardar",
   "cv.saveCopy": "Guardar como copia…",
   "cv.saveNew": "Guardar tablero",
   "cv.savedInfo": "guardado · versión {v}",
   "cv.saving": "guardando…",
   "cv.seriesBoards": "Tablero",
   "cv.seriesCol": "Serie",
   "cv.seriesTip": "Este tablero pertenece a esta serie",
   "cv.sharedHint": "Todos los que usan Canvas pueden abrir los tableros guardados – también en la app de escritorio. Los archivos de tu ordenador se guardan con el tablero.",
   "cv.thisSeries": "Serie {s}",
   "cv.tieSeries": "Pertenece a la serie {s}",
   "cv.title": "Lienzo",
   "cv.titleLabel": "Título",
   "cv.toolPan": "Mover / desplazar imágenes – Ctrl+rueda sobre una imagen escala, doble clic gira",
   "cv.type.all": "Todo",
   "cv.type.img": "Imágenes",
   "cv.type.pdf": "PDF",
   "cv.undoTip": "Deshacer el último paso (máx. 10)",
   "cv.unsaved": "cambios sin guardar",
   "cv.untitled": "Tablero sin título",
   "ic.activeFrame": "Marco activo:",
   "ic.annotation": "Anotación",
   "ic.apply": "Aplicar",
   "ic.c.blue": "Azul",
   "ic.c.green": "Verde",
   "ic.c.red": "Rojo",
   "ic.c.white": "Blanco",
   "ic.c.yellow": "Amarillo",
   "ic.clearAll": "Borrar todo",
   "ic.colour": "Color",
   "ic.cols": "Columnas",
   "ic.delete": "Eliminar",
   "ic.divisions": "Divisiones",
   "ic.dragFrame": "Arrastrar a otro marco para intercambiar",
   "ic.drop": "{pos} Suelta una imagen aquí",
   "ic.filter": "Filtrar series o imágenes…",
   "ic.grid": "Cuadrícula:",
   "ic.gridOverlay": "Rejilla",
   "ic.itemTip": "Clic: al marco activo · arrastrar a un marco",
   "ic.loadProject": "Cargar proyecto",
   "ic.local": "Archivo local…",
   "ic.localFiles": "Archivos de este equipo (se guardan un día)",
   "ic.nothing": "No hay nada que guardar en este marco.",
   "ic.page": "Página",
   "ic.remove": "Quitar del marco",
   "ic.rows": "Filas",
   "ic.saveAll": "Guardar todo…",
   "ic.saveAllTip": "Guardar todos los marcos visibles en una imagen",
   "ic.saveFrame": "Guardar marco…",
   "ic.saveFrameTip": "Guardar el marco activo (imagen + anotaciones) como PNG",
   "ic.saveProject": "Guardar proyecto",
   "ic.sheet": "Hoja",
   "ic.size2": "Fino",
   "ic.size4": "Medio",
   "ic.size8": "Grueso",
   "ic.text": "Texto…",
   "ic.thickness": "Grosor",
   "ic.title": "Comparar imágenes",
   "ic.tool.arrow": "Flecha",
   "ic.tool.ellipse": "Elipse",
   "ic.tool.eraser": "Borrador – clic/arrastrar borra anotaciones",
   "ic.tool.free": "Mano alzada",
   "ic.tool.highlight": "Resaltar – relleno semitransparente",
   "ic.tool.marker": "Marcador numerado – se incrementa",
   "ic.tool.move": "Mover – arrastrar, clic derecho para editar",
   "ic.tool.pan": "Mover / zoom – doble clic gira 90°",
   "ic.tool.rect": "Rectángulo",
   "ic.tool.text": "Texto",
   "ic.undo": "Deshacer",
   "ic.undoTip": "Deshacer el último paso del marco activo (máx. 10)",
   "ic.whiteboard": "Pizarra",
   "lk.boardTip": "Copiar un enlace a este tablero",
   "lk.copied": "Enlace copiado",
   "nav./tools/canvas": "Lienzo",
   "nav./tools/image-compare": "Comparar imágenes",
   "sc.cancel": "Cancelar",
   "sc.ok": "Aceptar"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "图像对比与画布",
   "lead": "图像对比把试验图片并排放进网格——用来比较和标注。画布是一块自由的平面：排列图片和 PDF、加上标注，并作为画板保存，供所有人使用。共六个场景，含练习。",
   "note": "仿制界面。「图片」是本页自己画出的虚构图案——不是真实的系列图片。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowNoUndo": "此画框中没有可撤销的内容。",
   "nowCleared": "已删除所有标注——「撤销」可按画框恢复。",
   "nowSaveFrame": "在 TrippleT 中，你现在会得到一个 PNG：当前画框及其所有标注。",
   "nowSaveAll": "在 TrippleT 中，你现在会得到一个包含所有可见画框的 PNG。",
   "nowSaveProject": "保存一个 .ttcompare 文件：网格、图片和标注——以后可继续编辑。",
   "nowLoadProject": "加载 .ttcompare 文件并恢复全部内容。",
   "nowPdf": "「{n}」在画框 {f} 中。PDF 可在上方选择页码。",
   "nowPut": "「{n}」在画框 {f} 中——当前画框会跳到下一个空画框。",
   "nowLocal": "在这里选择你电脑上的文件：图片、VK4、PDF、Excel 或 Word。可保留一天。",
   "nowWb": "一个白色画框，用来绘图和写字。",
   "nowGrid": "网格现在是 {c} × {r}。放得下的图片会保留。",
   "nowSwap": "画框已交换。",
   "nowMenu": "用「移动」右键：颜色、粗细或删除。",
   "nowErased": "标注已删除。",
   "nowMarker": "已放置编号——下一个会继续递增。",
   "nowMoved": "标注已移动。",
   "nowDrawn": "已绘制：{t}。",
   "nowRot": "已旋转 90°——只旋转视图，文件不变。",
   "nowPage": "已选择第 {p} 页。",
   "nowFillStart": "点击列表中的图片——或把它拖到某个画框上。把画框的深色栏拖到另一个画框上即可交换。",
   "nowDrawStart": "在图片上画一个箭头。也试试编号、矩形和文字。",
   "nowSaveStart": "右边是一个 PDF——在上方选择另一页。",
   "nowExport": "在 TrippleT 中，你现在会得到整个平面的 PNG。",
   "nowReset": "视图重新显示全部内容。",
   "nowImport": "把旧的 .ttcanvas 项目文件加载到此画板。",
   "nowPlaced": "「{n}」已放到画布上——把它拖到合适位置。",
   "nowAutosaved": "已保存——版本 {v}。",
   "nowCopied": "已另存为新画板。",
   "nowFirstSave": "画板已保存。从现在起，TrippleT 会在最后一次修改 4 秒后自动保存。",
   "nowDelete": "只有创建者和超级用户可以删除——对所有人生效，无法恢复。",
   "nowNew": "一个新的空画板。",
   "nowOpened": "现在会打开「{t}」。",
   "nowDragged": "已移动。",
   "nowTheirs": "已加载对方版本——你的更改已放弃。",
   "nowCanvasStart": "点击列表中的两张图片，摆好位置，然后点击「保存」。",
   "nowShareStart": "点击「🖼 画板 (2)」——这样就能从 Show Experiment 进入该系列的画板。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "图像对比：图片并排",
    "text": "左边是各系列及其图片，右边是由画框组成的网格。上方是网格大小、工具和保存。请点击编号。",
    "steps": [
     "侧边栏 → 工具 → 图像对比。",
     "把图片放进网格。",
     "标注后保存为图片。"
    ],
    "tip": "Ctrl+V 会把剪贴板中的图片放入当前画框——例如截图。",
    "spots": {
     "list": {
      "n": "1 · 系列与图片",
      "d": "展开系列，点击图片。筛选框可搜索系列和图片名称。"
     },
     "local": {
      "n": "2 · 其他来源",
      "d": "「本地文件…」用于你自己的文件（图片、VK4、PDF、Excel、Word——保留一天）。「白板」= 白色画框。"
     },
     "grid": {
      "n": "3 · 网格",
      "d": "列 × 行（各 1–10），然后点「应用」。"
     },
     "active": {
      "n": "4 · 当前画框",
      "d": "下一张图片会放到这里。点击某个画框即可设为当前（绿色边框）。"
     },
     "frame": {
      "n": "5 · 画框",
      "d": "一张图片及其标注。顶部深色栏：名称，✕ 移除图片。"
     },
     "project": {
      "n": "6 · 项目",
      "d": "把整个组合保存为或加载 .ttcompare 文件。"
     }
    }
   },
   {
    "k": "填充",
    "title": "填充网格（练习）",
    "text": "点击一张图片，它就会放进当前画框；随后当前画框跳到下一个空画框。这样几下就能填满网格。",
    "steps": [
     "依次点击图片。",
     "修改网格并点「应用」。",
     "交换画框：把深色栏拖到另一个画框上。"
    ],
    "tip": "也可以把列表中的图片直接拖到指定画框上。",
    "spots": {
     "item": {
      "n": "1 · 图片",
      "d": "点击 = 放入当前画框。拖动 = 放到这个画框。"
     },
     "apply": {
      "n": "2 · 应用",
      "d": "设置新的网格大小。放得下的现有图片会保留。"
     },
     "wb": {
      "n": "3 · 白板",
      "d": "一个空白画框，例如用于草图或说明。"
     }
    }
   },
   {
    "k": "标注",
    "title": "标注与文字（练习）",
    "text": "用这些工具指出重点：箭头、椭圆、矩形、手绘、文字、高亮和编号。颜色和粗细在旁边选择。",
    "steps": [
     "选择工具、颜色和粗细。",
     "在图片上拖动（文字和编号：点击）。",
     "画错了？「撤销」或橡皮擦。"
    ],
    "tip": "使用手形（🖐）：滚轮在画框内缩放，双击把视图旋转 90°。「网格线」会在所有画框上叠加辅助线。",
    "spots": {
     "tools": {
      "n": "1 · 工具",
      "d": "箭头、椭圆、矩形、手绘、文字、高亮（半透明）——在图片上拖动。"
     },
     "marker": {
      "n": "2 · 编号",
      "d": "点击放置 ①、②、③……——方便在文字中指代位置。"
     },
     "move": {
      "n": "3 · 移动",
      "d": "拖动标注。在标注上右键：颜色、粗细、删除。"
     },
     "undo": {
      "n": "4 · 撤销",
      "d": "撤销当前画框的上一步，最多 10 步。「全部清除」删除所有标注。"
     },
     "gridov": {
      "n": "5 · 网格线",
      "d": "图片上的辅助线；旁边的数字是分割数。"
     }
    }
   },
   {
    "k": "保存",
    "title": "保存、项目和其他文件",
    "text": "完成的图片可导出为 PNG。如果以后还要继续，就保存项目。PDF、Excel 和 VK4 会在上方显示选择项。",
    "steps": [
     "把一个画框或全部保存为 PNG。",
     "或「保存项目」以后再用。",
     "PDF/Word 选页码，Excel 选工作表，VK4 选通道。"
    ],
    "tip": "项目中系列图片以引用方式保存。你电脑上的文件不在其中——加载时为空，需要重新放入。ATY 图片可用 ⬠ 显示 ATY 雷达图。",
    "spots": {
     "pdf": {
      "n": "1 · 页 / 工作表 / 通道",
      "d": "当前画框显示 PDF、Word、Excel 或 VK4 时出现。"
     },
     "saveframe": {
      "n": "2 · 保存画框…",
      "d": "把当前画框及所有标注保存为 PNG。"
     },
     "saveall": {
      "n": "3 · 全部保存…",
      "d": "把所有可见画框合成一张图——例如用于报告。"
     },
     "project": {
      "n": "4 · 项目",
      "d": "包含网格、图片和标注的 .ttcompare 文件。"
     },
     "pan": {
      "n": "5 · 手形",
      "d": "滚轮缩放，拖动平移，双击旋转 90°（仅视图）。"
     }
    }
   },
   {
    "k": "画布",
    "title": "画布：自由布置画板（练习）",
    "text": "画布是一块很大的自由平面。把图片和 PDF 页面放在合适的位置，并用与图像对比相同的工具加标注。整体保存为一个画板。",
    "steps": [
     "点击列表中的图片或 PDF。",
     "用手形移动；在图片上 Ctrl+滚轮可缩放。",
     "「保存」：输入标题即可。"
    ],
    "tip": "Del 删除所选图片，Ctrl+V 粘贴剪贴板中的图片，Ctrl+S 立即保存。",
    "spots": {
     "place": {
      "n": "1 · 放到画布上",
      "d": "点击即可把图片或 PDF 页面放到平面上。"
     },
     "surface": {
      "n": "2 · 平面",
      "d": "拖动图片；在图片上 Ctrl+滚轮 = 放大/缩小；双击旋转 90°。"
     },
     "save": {
      "n": "3 · 保存",
      "d": "第一次保存时，TrippleT 会询问标题以及画板是否属于该系列。之后会在最后一次修改 4 秒后自动保存。"
     },
     "status": {
      "n": "4 · 状态",
      "d": "「尚未保存」「有未保存的更改」「正在保存…」或「已保存 · 版本 n」。"
     },
     "types": {
      "n": "5 · 全部 / 图像 / PDF",
      "d": "按文件类型筛选列表。"
     }
    }
   },
   {
    "k": "共享",
    "title": "共同使用画板",
    "text": "所有能使用画布的人都能看到已保存的画板——桌面版也可以。画板可以属于某个系列；这样你可以直接在 Show Experiment 中找到它。",
    "steps": [
     "在 Show Experiment 中点击「🖼 画板」。",
     "选择该系列的画板——或「全部画板」。",
     "复制链接并分享。"
    ],
    "tip": "访问级别 2 起可保存；只有创建者或超级用户可删除。你电脑上的文件会随画板一起保存。",
    "spots": {
     "seriesbtn": {
      "n": "1 · 画板 (n)",
      "d": "在 Show Experiment 中：该系列的画板；数字表示有几个。"
     },
     "boards": {
      "n": "2 · 画板",
      "d": "列表包含标题、系列、修改时间和创建者。可在本系列和全部画板之间切换。"
     },
     "picker": {
      "n": "画板",
      "d": "点击某一行即可打开画板。"
     },
     "conflict": {
      "n": "3 · 期间已被保存",
      "d": "如果别人已保存了该画板，TrippleT 不会直接覆盖：可加载对方版本，或把你的版本另存为副本。"
     },
     "link": {
      "n": "4 · 链接",
      "d": "复制直达此画板的链接——例如用于邮件或 Teams。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "在列表中点击一张图片后，它会放到哪里？",
    "a": [
     "当前画框——随后跳到下一个空画框",
     "总是第一个画框",
     "新窗口",
     "剪贴板"
    ],
    "c": 0,
    "e": "拖动可放到指定画框。",
    "sc": 1
   },
   {
    "q": "如何放置编号点 ①②③？",
    "a": [
     "选择「编号」工具并点击",
     "输入文字",
     "手绘",
     "无法实现"
    ],
    "c": 0,
    "e": "每次点击都会递增。",
    "sc": 2
   },
   {
    "q": "在图像对比中用手形双击会怎样？",
    "a": [
     "视图旋转 90°——文件不变",
     "在服务器上旋转文件",
     "删除图片",
     "打开系列"
    ],
    "c": 0,
    "e": "只旋转视图。",
    "sc": 3
   },
   {
    "q": ".ttcompare 项目文件中不包含什么？",
    "a": [
     "你电脑上的文件",
     "系列图片",
     "标注",
     "网格大小"
    ],
    "c": 0,
    "e": "加载时为空——需重新放入。",
    "sc": 3
   },
   {
    "q": "画布画板什么时候自动保存？",
    "a": [
     "首次保存后，在最后一次修改 4 秒后",
     "从不",
     "每小时",
     "仅在离开页面时"
    ],
    "c": 0,
    "e": "Ctrl+S 立即保存。",
    "sc": 4
   },
   {
    "q": "同事在此期间保存了画板。TrippleT 提供什么？",
    "a": [
     "加载对方版本或另存为副本",
     "直接覆盖",
     "删除画板",
     "什么都不提供"
    ],
    "c": 0,
    "e": "这样不会丢失工作。",
    "sc": 5
   }
  ],
  "app": {
   "cv.allBoards": "全部画板",
   "cv.bgTip": "背景颜色",
   "cv.boards": "画板",
   "cv.changed": "修改时间",
   "cv.clear": "清空",
   "cv.conflict": "{by} 在此期间保存了此画板。你的更改未保存。",
   "cv.createdBy": "创建者",
   "cv.exportPng": "导出图片…",
   "cv.hint": "滚轮：滚动 · Ctrl+滚轮：缩放 · Del：删除所选图像 · Ctrl+V：粘贴图片",
   "cv.import": "导入文件…",
   "cv.itemTip": "点击：放到画布上",
   "cv.newBoard": "新建画板",
   "cv.notSaved": "尚未保存",
   "cv.readOnly": "你可以查看此画板，但不能保存（需要访问级别 2）。",
   "cv.reload": "加载对方版本",
   "cv.reset": "重置视图",
   "cv.save": "保存",
   "cv.saveCopy": "另存为副本…",
   "cv.saveNew": "保存画板",
   "cv.savedInfo": "已保存 · 版本 {v}",
   "cv.saving": "正在保存…",
   "cv.seriesBoards": "画板",
   "cv.seriesCol": "系列",
   "cv.seriesTip": "此画板属于该系列",
   "cv.sharedHint": "所有可使用 Canvas 的人都能打开已保存的画板 – 桌面版也可以。你电脑上的文件会随画板一起保存。",
   "cv.thisSeries": "系列 {s}",
   "cv.tieSeries": "属于系列 {s}",
   "cv.title": "画布",
   "cv.titleLabel": "标题",
   "cv.toolPan": "平移 / 移动图像 – 在图像上 Ctrl+滚轮缩放，双击旋转",
   "cv.type.all": "全部",
   "cv.type.img": "图像",
   "cv.type.pdf": "PDF",
   "cv.undoTip": "撤销上一步（最多 10 步）",
   "cv.unsaved": "有未保存的更改",
   "cv.untitled": "未命名画板",
   "ic.activeFrame": "当前画框：",
   "ic.annotation": "标注",
   "ic.apply": "应用",
   "ic.c.blue": "蓝",
   "ic.c.green": "绿",
   "ic.c.red": "红",
   "ic.c.white": "白",
   "ic.c.yellow": "黄",
   "ic.clearAll": "全部清除",
   "ic.colour": "颜色",
   "ic.cols": "列",
   "ic.delete": "删除",
   "ic.divisions": "网格分割数",
   "ic.dragFrame": "拖到另一个画框以交换",
   "ic.drop": "{pos} 将图像拖到此处",
   "ic.filter": "筛选系列或图像…",
   "ic.grid": "网格：",
   "ic.gridOverlay": "网格线",
   "ic.itemTip": "点击：放入当前画框 · 拖到画框",
   "ic.loadProject": "加载项目",
   "ic.local": "本地文件…",
   "ic.localFiles": "本机文件（保留一天）",
   "ic.nothing": "此画框中没有可保存的内容。",
   "ic.page": "页",
   "ic.remove": "从画框移除",
   "ic.rows": "行",
   "ic.saveAll": "全部保存…",
   "ic.saveAllTip": "将所有可见画框保存为一张图",
   "ic.saveFrame": "保存画框…",
   "ic.saveFrameTip": "将当前画框（图像 + 标注）保存为 PNG",
   "ic.saveProject": "保存项目",
   "ic.sheet": "工作表",
   "ic.size2": "细",
   "ic.size4": "中",
   "ic.size8": "粗",
   "ic.text": "文字…",
   "ic.thickness": "粗细",
   "ic.title": "图像对比",
   "ic.tool.arrow": "箭头",
   "ic.tool.ellipse": "椭圆",
   "ic.tool.eraser": "橡皮擦 – 点击/拖动删除标注",
   "ic.tool.free": "手绘",
   "ic.tool.highlight": "高亮 – 半透明填充",
   "ic.tool.marker": "编号标记 – 自动递增",
   "ic.tool.move": "移动 – 拖动，右键编辑",
   "ic.tool.pan": "平移 / 缩放 – 双击旋转 90°",
   "ic.tool.rect": "矩形",
   "ic.tool.text": "文字",
   "ic.undo": "撤销",
   "ic.undoTip": "撤销当前画框的上一步（最多 10 步）",
   "ic.whiteboard": "白板",
   "lk.boardTip": "复制此画板的链接",
   "lk.copied": "链接已复制",
   "nav./tools/canvas": "画布",
   "nav./tools/image-compare": "图像对比",
   "sc.cancel": "取消",
   "sc.ok": "确定"
  }
 }
};
