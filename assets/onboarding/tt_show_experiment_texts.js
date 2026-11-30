window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Show Experiment: eine Versuchsserie auf einen Blick",
   "lead": "Show Experiment zeigt alle Versuche einer Serie nebeneinander: Maschineneinstellungen, Laborwerte, Notizen und Fazit. Hier liest du Werte, trägst neue ein und startest Werkzeuge wie den Report. Sechs kurze Szenen zeigen, wie es geht.",
   "note": "Nachgebaute Ansicht mit erfundenen Beispielwerten. In diesem Tutorial wird nichts geladen oder gespeichert. Die Knopf-Namen sind die der Web-App.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht links: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowStart": "Ein Wert ist ausgewählt (blauer Rahmen). Tippe eine Zahl, z. B. 12.",
   "nowSelected": "Ausgewählt. Jetzt einfach lostippen – oder Doppelklick.",
   "nowTyping": "Enter oder Tab übernimmt, Esc bricht ab.",
   "nowCancel": "Abgebrochen – der alte Wert bleibt.",
   "nowDirty": "Gelb = noch nicht gespeichert. Jetzt Strg+S oder «Speichern».",
   "nowUndo": "Rückgängig gemacht.",
   "nowUnusual": "Ein Wert liegt ausserhalb des üblichen Bereichs. Prüfen, dann entscheiden.",
   "nowBack": "Zurück – korrigiere den Wert und speichere nochmals.",
   "nowSaved": "Gespeichert (in der Übung nur zum Schein).",
   "nowMenu": "Klicke auf einen Menüpunkt: Er wird rechts erklärt."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Was zeigt Show Experiment?",
    "text": "Eine Seite pro Versuchsserie. Oben steht, um welche Serie es geht. Darunter die Reiter für die verschiedenen Daten. In der Tabelle ist jeder Versuch eine Spalte (V001, V002 …) und jeder Messwert eine Zeile.",
    "steps": [
     "Klicke auf die grünen Nummern in der Ansicht.",
     "Rechts steht, wofür der Bereich da ist.",
     "Mit den Pfeiltasten ← → wechselst du die Szene."
    ],
    "tip": "Tipp: Mit F1 öffnest du überall die Hilfe zum aktuellen Bildschirm.",
    "spots": {
     "head": {
      "n": "1 · Kopf",
      "d": "Experiment-ID und Serienname, dazu Maschine, Status, Besitzer, Erstelldatum und Anzahl Versuche. Ein Klick auf die TrialSeriesID kopiert sie."
     },
     "actions": {
      "n": "2 · Werkzeuge der Serie",
      "d": "PDF-Import, Messen, Brett (Canvas), Link kopieren, Report und Aktualisieren (F5). Mehr dazu in Szene 6."
     },
     "tabs": {
      "n": "3 · Reiter",
      "d": "Maschinendaten, Laborwerte (z. B. Titer, Statimat, Itemat), R&D, YarnScope, Notizen und Fazit. Es erscheinen nur die Reiter, für die es Daten gibt."
     },
     "tools": {
      "n": "4 · Werkzeuge der Versuche",
      "d": "Versuche hinzufügen (+T), Referenzmuster (+ Ref), Vergleich mit Referenz oder Ziel, Versuche kopieren und Garne."
     },
     "trials": {
      "n": "5 · Versuchsspalten",
      "d": "Jeder Versuch ist eine Spalte. Rechtsklick auf den Spaltenkopf öffnet das Versuchsmenü (Kopieren, Link, Referenz, Retest …)."
     },
     "rows": {
      "n": "6 · Zeilen",
      "d": "Jede Zeile ist ein Feld der Maschine oder ein Messwert. Feldnamen kommen aus der Datenbank und bleiben deshalb englisch."
     },
     "save": {
      "n": "7 · Speichern",
      "d": "Geänderte Werte sind gelb, bis du speicherst. Der Knopf zeigt, wie viele Werte offen sind. Strg+S geht auch."
     }
    }
   },
   {
    "k": "Öffnen",
    "title": "So kommst du zu einer Serie",
    "text": "Es gibt mehrere Wege zu einer Serie. Am häufigsten: Doppelklick auf die Karte im Backlog oder auf die Zeile in All Experiments.",
    "steps": [
     "Doppelklick auf eine Karte im Backlog oder eine Zeile in All Experiments.",
     "Strg + Doppelklick oder mittlere Maustaste öffnet die Serie in einem neuen Tab.",
     "Am Handy und Tablet genügt ein Tipp."
    ],
    "tip": "Unten kannst du direkt ins Backlog oder zu All Experiments springen.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "Das Board mit allen Serien nach Status. Doppelklick auf eine Karte öffnet Show Experiment."
     },
     "all": {
      "n": "All Experiments",
      "d": "Die Liste aller Experimente mit Filtern. Doppelklick auf eine Zeile öffnet die Serie."
     },
     "search": {
      "n": "Schnellsuche",
      "d": "Strg+F oder das Suchfeld oben in der Seitenleiste: Experiment-ID, Serienname oder Fazit eintippen."
     },
     "recent": {
      "n": "Zuletzt geöffnet",
      "d": "Die Uhr neben der Suche zeigt die Serien, die du zuletzt geöffnet hast – dieselbe Liste wie im Desktop."
     },
     "link": {
      "n": "Link",
      "d": "Jemand hat dir einen Link geschickt? Er öffnet die Serie direkt, auf Wunsch mit dem richtigen Reiter und Versuch."
     }
    }
   },
   {
    "k": "Reiter",
    "title": "Die Reiter: welche Daten wo stehen",
    "text": "Jeder Reiter zeigt eine Art von Daten für alle Versuche. Klicke links auf einen Reiter: Die Ansicht wechselt und rechts steht, was drin ist.",
    "steps": [
     "Klicke auf einen Reiter.",
     "In den Maschinendaten wählst du die Ansicht: Einzelne Plies, Kompakt oder Gruppen.",
     "«Schema» zeigt den Fadenlauf der Maschine."
    ],
    "tip": "Ein roter Punkt am Reiter heisst: Hier ist ein Wert markiert. Ein gelber Punkt heisst: Hier ist noch etwas ungespeichert.",
    "spots": {
     "views": {
      "n": "Ansicht",
      "d": "Einzelne Plies: jede Ply getrennt. Kompakt: zusammengefasst. Gruppen: nach Bereichen der Maschine geordnet."
     },
     "schema": {
      "n": "Schema",
      "d": "Zeigt den Weg des Garns durch die Maschine. Klick auf eine Station hebt ihre Zeilen in der Tabelle hervor."
     },
     "tab_machine": {
      "n": "Maschinendaten",
      "d": "Die Einstellungen pro Versuch: Düse, Druck, Geschwindigkeit, Overfeed und alle weiteren Felder der Maschine. Fährst du über die Düse, siehst du ihre Zeichnung."
     },
     "tab_titer": {
      "n": "Titer",
      "d": "Titer-Messung aus dem Labor. Liegt ein Wert ausserhalb der Grenze, ist er rot."
     },
     "tab_stat": {
      "n": "Statimat",
      "d": "Zugversuch: Kraft, Dehnung, Festigkeit. Werte kommen von Hand oder per PDF-Import."
     },
     "tab_itemat": {
      "n": "Itemat",
      "d": "Knoten pro Meter und Knotenstabilität. Auch per PDF-Import."
     },
     "tab_rd": {
      "n": "R&D-Maschinendaten",
      "d": "Zusätzliche Felder der Entwicklung. Der Reiter erscheint nur, wenn die Serie solche Daten hat."
     },
     "tab_yarnscope": {
      "n": "YarnScope",
      "d": "Analyse der Messdatei (TDMS) pro Versuch: Knoten, Abstände, Garnspiegel. Erscheint nur, wenn es Messdateien gibt."
     },
     "tab_notes": {
      "n": "Notizen",
      "d": "Alle Notizen an Werten auf einen Blick, dazu ein Textfeld für die ganze Serie. Es speichert automatisch."
     },
     "tab_conclusion": {
      "n": "Fazit",
      "d": "Ergebnis der Serie: Ziel erreicht, teilweise, nicht erreicht oder offen, mit Kurzfazit, besten Versuchen und Empfehlung."
     }
    }
   },
   {
    "k": "Lesen",
    "title": "Farben und Zeichen in der Tabelle",
    "text": "Farben zeigen dir sofort, worauf du achten musst. Klicke auf die markierten Stellen links.",
    "steps": [
     "Bernsteinfarbene Spalte = Referenzmuster.",
     "Rot und orange = Wert ausserhalb der Grenze.",
     "Violettes Dreieck = Notiz; 🏳 = Retest offen."
    ],
    "tip": "In den Einstellungen (Konto-Menü unten links) kannst du Kontrast, Farbenblind-Farben und Warnsymbole einschalten.",
    "spots": {
     "ref": {
      "n": "Referenzmuster",
      "d": "Diese Spalte ist ein Referenzmuster, kein eigener Versuch. Sie ist bernsteinfarben, damit du sie nicht verwechselst."
     },
     "red": {
      "n": "Rot",
      "d": "Ausserhalb der Grenze: Titer mehr als ±5 % vom Ziel oder CV ab 10."
     },
     "orange": {
      "n": "Orange",
      "d": "Festigkeit eines Versuchs, dessen Titer nicht stimmt. Der Wert ist darum mit Vorsicht zu lesen."
     },
     "note": {
      "n": "Notiz",
      "d": "Das violette Dreieck heisst: An diesem Wert hängt eine Notiz. Rechtsklick auf den Wert zeigt sie."
     },
     "retest": {
      "n": "Retest offen",
      "d": "Ein Versuch soll nochmals geprüft werden. Das Banner nennt den Versuch und den Grund, die Spalte trägt eine 🏳."
     },
     "flag": {
      "n": "Roter Punkt am Reiter",
      "d": "In diesem Reiter ist mindestens ein Wert rot oder orange markiert."
     }
    }
   },
   {
    "k": "Bearbeiten",
    "title": "Werte eintragen und speichern (Übung)",
    "text": "Probier es aus: Hier kannst du tippen. Klicke einen Wert an, tippe eine neue Zahl und drücke Enter. Trage beim Luftdruck z. B. 12 ein, dann siehst du die Warnung für ungewöhnliche Werte.",
    "steps": [
     "Wert anklicken und lostippen (oder Doppelklick).",
     "Enter oder Tab übernimmt, Esc bricht ab. Der Wert wird gelb.",
     "Strg+S oder «Speichern» speichert, Strg+Z macht rückgängig."
    ],
    "tip": "Bearbeiten geht ab Zugriffsstufe 2. Hat jemand anders dieselbe Zelle inzwischen geändert, fragt TrippleT, welche Werte bleiben sollen (Dialog «Inzwischen geändert»).",
    "spots": {
     "hint": {
      "n": "Hinweis",
      "d": "Die Kurzanleitung steht auch in der App unter der Tabelle."
     },
     "savebtn": {
      "n": "Speichern (n)",
      "d": "Speichert alle gelben Werte auf einmal. Vorher prüft TrippleT, ob ein Wert ungewöhnlich ist."
     },
     "undo": {
      "n": "Rückgängig",
      "d": "Nimmt die letzte Änderung zurück, solange sie noch nicht gespeichert ist (Strg+Z)."
     },
     "dirtytab": {
      "n": "Gelber Punkt",
      "d": "Am Reiter heisst er: Hier ist noch etwas ungespeichert. Verlässt du die Seite, fragt TrippleT nach."
     }
    }
   },
   {
    "k": "Mehr",
    "title": "Rechtsklick und Werkzeuge",
    "text": "Viele Funktionen findest du mit Rechtsklick. Rechtsklick auf einen Wert öffnet das Zellen-Menü, Rechtsklick auf einen Versuchskopf (V001 …) das Versuchsmenü. Die Knöpfe oben und über der Tabelle kannst du ebenfalls anklicken.",
    "steps": [
     "Rechtsklick auf einen Wert in der Tabelle.",
     "Rechtsklick auf einen Versuchskopf, z. B. V002.",
     "Menüpunkt oder Knopf anklicken: Er wird rechts erklärt."
    ],
    "tip": "Jetzt du: Öffne eine echte Serie und probiere es aus.",
    "spots": {
     "m_copy": {
      "n": "Kopieren",
      "d": "Kopiert die ausgewählten Werte als Tabelle, z. B. für Excel. Strg+V fügt Werte ein."
     },
     "m_clear": {
      "n": "Leeren",
      "d": "Löscht die ausgewählten Werte (Entf). Erst Speichern macht es endgültig."
     },
     "m_fill": {
      "n": "Zeile füllen…",
      "d": "Trägt einen Wert in mehrere Versuche auf einmal ein, von Versuch bis Versuch."
     },
     "m_note": {
      "n": "Notiz hinzufügen…",
      "d": "Hängt eine Notiz an den Wert. Danach zeigt ein violettes Dreieck sie an."
     },
     "m_history": {
      "n": "Änderungsverlauf…",
      "d": "Wer hat diesen Wert wann von was auf was geändert."
     },
     "t_copy": {
      "n": "Versuche kopieren…",
      "d": "Legt neue Versuche als Kopie an. Du wählst, welche Werte du änderst und welche Labormaschinen mitkommen."
     },
     "t_link": {
      "n": "Link zu V… kopieren",
      "d": "Kopiert einen Link, der genau diesen Versuch öffnet – gut für Mail oder Chat."
     },
     "t_playground": {
      "n": "In der Prozess-Spielwiese öffnen",
      "d": "Spielt mit den Einstellungen dieses Versuchs: Was wäre, wenn …? Nur bei DTY-Maschinen."
     },
     "t_ref": {
      "n": "Als Referenzmuster markieren",
      "d": "Macht die Spalte zum Referenzmuster (bernsteinfarben)."
     },
     "t_retest": {
      "n": "Zum Nachprüfen markieren",
      "d": "Setzt das Retest-Fähnchen mit einem Grund."
     },
     "t_delete": {
      "n": "Versuch löschen",
      "d": "Nur wer die Serie im Backlog verschieben darf. Im Status «To Be Cleaned» nur Superuser."
     },
     "b_addtrials": {
      "n": "+T Versuche hinzufügen",
      "d": "Neue, leere Versuche in dieser Serie anlegen."
     },
     "b_ref": {
      "n": "+ Ref",
      "d": "Ein Referenzmuster zur Serie hinzufügen."
     },
     "b_cmp": {
      "n": "vs Ref / Ziel",
      "d": "Vergleicht alle Versuche mit einem Referenzmuster oder mit eigenen Zielwerten: höher, tiefer oder nahe dran."
     },
     "b_copy": {
      "n": "Versuche kopieren",
      "d": "Gleich wie im Versuchsmenü, für mehrere Versuche."
     },
     "b_yarns": {
      "n": "Garne…",
      "d": "Plies und Garne der Serie ansehen und ändern."
     },
     "b_pdf": {
      "n": "PDF-Import",
      "d": "Liest Statimat- und Itemat-PDFs der Serie ein. Die Art jedes PDFs wird automatisch erkannt."
     },
     "b_measure": {
      "n": "Messen",
      "d": "Misst Versuche mit dem YarnScope-Sensor. Geht nur am Laptop mit der Messbox."
     },
     "b_board": {
      "n": "Brett",
      "d": "Öffnet die Canvas-Bretter dieser Serie (Bilder, PDFs, Notizen auf einer Fläche)."
     },
     "b_link": {
      "n": "Link",
      "d": "Kopiert einen Link zu dieser Serie und dem offenen Reiter."
     },
     "b_report": {
      "n": "Report",
      "d": "Öffnet den 3D-Report mit Diagrammen zu dieser Serie."
     },
     "b_refresh": {
      "n": "Aktualisieren",
      "d": "Lädt alles neu aus der Datenbank (F5)."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wie öffnest du eine Serie aus dem Backlog in einem neuen Tab?",
    "a": [
     "Strg + Doppelklick auf die Karte",
     "Rechtsklick auf die Karte und «Löschen»",
     "F5 drücken",
     "Strg+S drücken"
    ],
    "c": 0,
    "e": "Strg + Doppelklick oder die mittlere Maustaste öffnen einen neuen Tab.",
    "sc": 1
   },
   {
    "q": "Ein Wert ist gelb hinterlegt. Was heisst das?",
    "a": [
     "Er ist geändert, aber noch nicht gespeichert",
     "Er liegt ausserhalb der Grenze",
     "Er gehört zu einem Referenzmuster",
     "Er hat eine Notiz"
    ],
    "c": 0,
    "e": "Gelb = ungespeichert. Mit Strg+S oder «Speichern» wird er gespeichert.",
    "sc": 4
   },
   {
    "q": "Ein Titerwert ist rot. Was bedeutet das?",
    "a": [
     "Er liegt ausserhalb der Grenze (mehr als ±5 % vom Ziel)",
     "Er wurde gerade gespeichert",
     "Er ist ein Referenzmuster",
     "Jemand anders bearbeitet ihn gerade"
    ],
    "c": 0,
    "e": "Rot = ausserhalb der Grenze: Titer mehr als ±5 % vom Ziel oder CV ab 10.",
    "sc": 3
   },
   {
    "q": "Was zeigt ein kleines violettes Dreieck in der Ecke eines Werts?",
    "a": [
     "An dem Wert hängt eine Notiz",
     "Der Wert ist ungespeichert",
     "Der Versuch soll nochmals geprüft werden",
     "Der Wert kommt aus einem PDF"
    ],
    "c": 0,
    "e": "Violett = Notiz. Rechtsklick auf den Wert zeigt sie.",
    "sc": 3
   },
   {
    "q": "Beim Speichern erscheint «Ungewöhnliche Werte». Was tust du?",
    "a": [
     "Werte prüfen, dann «Zurück und prüfen» oder «Trotzdem speichern»",
     "Die Seite schliessen",
     "Den Wert löschen und neu laden",
     "Nichts – es wurde schon gespeichert"
    ],
    "c": 0,
    "e": "Noch ist nichts gespeichert. Ist der Wert richtig, wählst du «Trotzdem speichern».",
    "sc": 4
   },
   {
    "q": "Du willst denselben Wert in V001 bis V004 eintragen. Wie geht es am schnellsten?",
    "a": [
     "Rechtsklick auf den Wert → «Zeile füllen…»",
     "Jeden Wert einzeln eintippen und je speichern",
     "Versuche kopieren",
     "Report öffnen"
    ],
    "c": 0,
    "e": "«Zeile füllen…» trägt einen Wert in mehrere Versuche auf einmal ein.",
    "sc": 5
   }
  ],
  "app": {
   "cc.tab": "Fazit",
   "cm.addNoteMenu": "Notiz hinzufügen…",
   "cm.clear": "Leeren (Entf)",
   "cm.copy": "Kopieren (Strg+C)",
   "cm.deleteTrial": "{trial} löschen…",
   "cm.fillRow": "Zeile füllen…",
   "cm.history": "Änderungsverlauf…",
   "cm.retestMenu": "{trial} zum Nachprüfen markieren…",
   "cm.trialNote": "Notiz zu {trial} hinzufügen…",
   "cv.seriesBoards": "Brett",
   "ed.conflictCancel": "Abbrechen",
   "ed.conflictOverwrite": "Meine trotzdem speichern",
   "ed.conflictTakeTheirs": "Ihre behalten (meine verwerfen)",
   "ed.conflictTitle": "Inzwischen geändert",
   "ed.goBack": "Zurück und prüfen",
   "ed.hint": "Wert anklicken und lostippen (Enter/Tab = übernehmen, Esc = abbrechen). Rechtsklick für mehr.",
   "ed.redo": "Wiederherstellen",
   "ed.save": "Speichern ({n})",
   "ed.saveAnyway": "Trotzdem speichern",
   "ed.saved": "Gespeichert.",
   "ed.undo": "Rückgängig",
   "ed.unsavedTab": "Ungespeicherte Werte in diesem Reiter",
   "ed.unusualText": "Diese Werte liegen ausserhalb des üblichen Bereichs dieser Maschine:",
   "ed.unusualTitle": "Ungewöhnliche Werte",
   "lk.link": "Link",
   "lk.trial": "Link zu {trial} kopieren",
   "md.compact": "Kompakt",
   "md.groups": "Gruppen",
   "md.schema": "Schema",
   "md.show": "Zeigen:",
   "md.single": "Einzelne Plies",
   "ms.btn": "📏 Messen",
   "nt.tab": "Notizen",
   "rep.open": "Report",
   "se.created": "Erstellt",
   "se.machine": "Maschine",
   "se.owner": "Besitzer",
   "se.refreshTip": "Ansicht aktualisieren (F5) – alles neu aus der Datenbank",
   "se.retestBanner": "Retest offen",
   "se.status": "Status",
   "se.trials": "Versuche",
   "status.2": "In Arbeit",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Maschinendaten",
   "tab.rd": "R&D-Maschinendaten",
   "tab.stat": "Statimat M",
   "tab.titer": "Titer",
   "tl.addRef": "Referenzmuster hinzufügen…",
   "tl.addTrials": "Versuche hinzufügen (neue Versuche in dieser Serie)",
   "tl.cmpShort": "vs Ref / Ziel",
   "tl.copyMenu": "Versuche kopieren…",
   "tl.copyShort": "Versuche kopieren",
   "tl.markRef": "{trial} als Referenzmuster markieren…",
   "tl.openPlayground": "{trial} in der Prozess-Spielwiese öffnen…",
   "tl.pdfImport": "PDF-Import",
   "tl.yarns": "Garne…"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Show Experiment: a trial series at a glance",
   "lead": "Show Experiment shows all trials of a series side by side: machine settings, lab values, notes and conclusion. Here you read values, enter new ones and start tools like the report. Six short scenes show how.",
   "note": "Re-drawn screen with invented example values. Nothing is loaded or saved in this tutorial. Button names are those of the web app.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen on the left: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "nowStart": "A value is selected (blue frame). Type a number, e.g. 12.",
   "nowSelected": "Selected. Now just type – or double-click.",
   "nowTyping": "Enter or Tab takes it over, Esc cancels.",
   "nowCancel": "Cancelled – the old value stays.",
   "nowDirty": "Yellow = not saved yet. Now press Ctrl+S or «Save».",
   "nowUndo": "Undone.",
   "nowUnusual": "A value is outside the usual range. Check it, then decide.",
   "nowBack": "Back – correct the value and save again.",
   "nowSaved": "Saved (only pretend in this practice).",
   "nowMenu": "Click a menu entry: it is explained on the right."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "What does Show Experiment show?",
    "text": "One page per trial series. At the top you see which series it is. Below are the tabs for the different data. In the table every trial is a column (V001, V002 …) and every value a row.",
    "steps": [
     "Click the green numbers in the screen.",
     "On the right you read what the area is for.",
     "Use the arrow keys ← → to change the scene."
    ],
    "tip": "Tip: F1 opens the help for the current screen anywhere.",
    "spots": {
     "head": {
      "n": "1 · Header",
      "d": "Experiment ID and series name, plus machine, status, owner, creation date and number of trials. Clicking the TrialSeriesID copies it."
     },
     "actions": {
      "n": "2 · Series tools",
      "d": "PDF import, Measure, Board (Canvas), copy link, Report and Refresh (F5). More in scene 6."
     },
     "tabs": {
      "n": "3 · Tabs",
      "d": "Machine Data, lab values (e.g. Titer, Statimat, Itemat), R&D, YarnScope, Notes and Conclusion. Only tabs with data appear."
     },
     "tools": {
      "n": "4 · Trial tools",
      "d": "Add trials (+T), reference sample (+ Ref), compare with reference or target, copy trials and yarns."
     },
     "trials": {
      "n": "5 · Trial columns",
      "d": "Each trial is a column. Right-click the column header for the trial menu (copy, link, reference, retest …)."
     },
     "rows": {
      "n": "6 · Rows",
      "d": "Each row is a machine field or a measured value. Field names come from the database and therefore stay in English."
     },
     "save": {
      "n": "7 · Save",
      "d": "Changed values are yellow until you save. The button shows how many are open. Ctrl+S works too."
     }
    }
   },
   {
    "k": "Open",
    "title": "How to get to a series",
    "text": "There are several ways to a series. Most common: double-click the card in the Backlog or the row in All Experiments.",
    "steps": [
     "Double-click a card in the Backlog or a row in All Experiments.",
     "Ctrl + double-click or the middle mouse button opens the series in a new tab.",
     "On a phone or tablet a tap is enough."
    ],
    "tip": "Below you can jump straight to the Backlog or All Experiments.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "The board with all series by status. Double-click a card to open Show Experiment."
     },
     "all": {
      "n": "All Experiments",
      "d": "The list of all experiments with filters. Double-click a row to open the series."
     },
     "search": {
      "n": "Quick search",
      "d": "Ctrl+F or the search field at the top of the sidebar: type an experiment ID, series name or conclusion."
     },
     "recent": {
      "n": "Recently opened",
      "d": "The clock next to the search lists the series you opened last – the same list as in the desktop app."
     },
     "link": {
      "n": "Link",
      "d": "Someone sent you a link? It opens the series directly, if wanted with the right tab and trial."
     }
    }
   },
   {
    "k": "Tabs",
    "title": "The tabs: which data is where",
    "text": "Each tab shows one kind of data for all trials. Click a tab on the left: the view changes and the right side tells you what is in it.",
    "steps": [
     "Click a tab.",
     "In Machine Data choose the view: Single Plies, Compact or Groups.",
     "«Schema» shows the yarn path of the machine."
    ],
    "tip": "A red dot on a tab means a value is marked there. A yellow dot means something is not saved yet.",
    "spots": {
     "views": {
      "n": "View",
      "d": "Single Plies: each ply separately. Compact: combined. Groups: ordered by areas of the machine."
     },
     "schema": {
      "n": "Schema",
      "d": "Shows the path of the yarn through the machine. Clicking a station highlights its rows in the table."
     },
     "tab_machine": {
      "n": "Machine Data",
      "d": "The settings per trial: jet, pressure, speed, overfeed and all other fields of the machine. Hover over the jet to see its drawing."
     },
     "tab_titer": {
      "n": "Titer",
      "d": "Titer measurement from the lab. A value outside the limit is red."
     },
     "tab_stat": {
      "n": "Statimat",
      "d": "Tensile test: force, elongation, tenacity. Values are typed in or come from the PDF import."
     },
     "tab_itemat": {
      "n": "Itemat",
      "d": "Knots per metre and knot stability. Also via PDF import."
     },
     "tab_rd": {
      "n": "R&D Machine Data",
      "d": "Extra fields of development. The tab only appears when the series has such data."
     },
     "tab_yarnscope": {
      "n": "YarnScope",
      "d": "Analysis of the measurement file (TDMS) per trial: knots, distances, yarn mirror. Only appears when there are measurement files."
     },
     "tab_notes": {
      "n": "Notes",
      "d": "All notes on values at a glance, plus a text field for the whole series. It saves automatically."
     },
     "tab_conclusion": {
      "n": "Conclusion",
      "d": "Result of the series: achieved, partly, not achieved or open, with a short conclusion, best trials and recommendation."
     }
    }
   },
   {
    "k": "Read",
    "title": "Colours and signs in the table",
    "text": "Colours show you at once what to look at. Click the marked places on the left.",
    "steps": [
     "Amber column = reference sample.",
     "Red and orange = value outside the limit.",
     "Violet triangle = note; 🏳 = retest pending."
    ],
    "tip": "In Settings (account menu bottom left) you can switch on contrast, colour-blind colours and warning symbols.",
    "spots": {
     "ref": {
      "n": "Reference sample",
      "d": "This column is a reference sample, not a trial of its own. It is amber so you don't mix it up."
     },
     "red": {
      "n": "Red",
      "d": "Outside the limit: titer more than ±5 % from target, or CV of 10 or more."
     },
     "orange": {
      "n": "Orange",
      "d": "Tenacity of a trial whose titer is off. Read this value with care."
     },
     "note": {
      "n": "Note",
      "d": "The violet triangle means a note is attached to this value. Right-click the value to see it."
     },
     "retest": {
      "n": "Retest pending",
      "d": "A trial should be tested again. The banner names the trial and the reason, the column has a 🏳."
     },
     "flag": {
      "n": "Red dot on the tab",
      "d": "At least one value in this tab is marked red or orange."
     }
    }
   },
   {
    "k": "Edit",
    "title": "Enter and save values (practice)",
    "text": "Try it: you can type here. Click a value, type a new number and press Enter. Enter e.g. 12 for the air pressure to see the warning for unusual values.",
    "steps": [
     "Click a value and start typing (or double-click).",
     "Enter or Tab takes it over, Esc cancels. The value turns yellow.",
     "Ctrl+S or «Save» saves, Ctrl+Z undoes."
    ],
    "tip": "Editing needs access level 2. If someone else changed the same cell in the meantime, TrippleT asks which values should stay («Changed in the meantime»).",
    "spots": {
     "hint": {
      "n": "Hint",
      "d": "The short guide is also shown in the app below the table."
     },
     "savebtn": {
      "n": "Save (n)",
      "d": "Saves all yellow values at once. Before that TrippleT checks whether a value is unusual."
     },
     "undo": {
      "n": "Undo",
      "d": "Takes back the last change as long as it is not saved (Ctrl+Z)."
     },
     "dirtytab": {
      "n": "Yellow dot",
      "d": "On a tab it means something there is not saved yet. If you leave the page, TrippleT asks."
     }
    }
   },
   {
    "k": "More",
    "title": "Right-click and tools",
    "text": "Many functions are behind a right-click. Right-click a value for the cell menu, right-click a trial header (V001 …) for the trial menu. You can also click the buttons at the top and above the table.",
    "steps": [
     "Right-click a value in the table.",
     "Right-click a trial header, e.g. V002.",
     "Click a menu entry or button: it is explained on the right."
    ],
    "tip": "Your turn: open a real series and try it.",
    "spots": {
     "m_copy": {
      "n": "Copy",
      "d": "Copies the selected values as a table, e.g. for Excel. Ctrl+V pastes values."
     },
     "m_clear": {
      "n": "Clear",
      "d": "Clears the selected values (Delete). Only saving makes it final."
     },
     "m_fill": {
      "n": "Fill row…",
      "d": "Enters one value into several trials at once, from trial to trial."
     },
     "m_note": {
      "n": "Add note…",
      "d": "Attaches a note to the value. A violet triangle then shows it."
     },
     "m_history": {
      "n": "Change history…",
      "d": "Who changed this value when, from what to what."
     },
     "t_copy": {
      "n": "Copy trials…",
      "d": "Creates new trials as copies. You choose which values change and which lab machines come along."
     },
     "t_link": {
      "n": "Copy link to V…",
      "d": "Copies a link that opens exactly this trial – handy for mail or chat."
     },
     "t_playground": {
      "n": "Open in Process Playground",
      "d": "Play with the settings of this trial: what if …? DTY machines only."
     },
     "t_ref": {
      "n": "Mark as reference sample",
      "d": "Turns the column into a reference sample (amber)."
     },
     "t_retest": {
      "n": "Flag for retest",
      "d": "Sets the retest flag with a reason."
     },
     "t_delete": {
      "n": "Delete trial",
      "d": "Only who may move the series in the Backlog. In «To Be Cleaned» superusers only."
     },
     "b_addtrials": {
      "n": "+T Add trials",
      "d": "Create new, empty trials in this series."
     },
     "b_ref": {
      "n": "+ Ref",
      "d": "Add a reference sample to the series."
     },
     "b_cmp": {
      "n": "vs Ref / Target",
      "d": "Compares all trials with a reference sample or your own target values: higher, lower or close."
     },
     "b_copy": {
      "n": "Copy trials",
      "d": "Same as in the trial menu, for several trials."
     },
     "b_yarns": {
      "n": "Yarns…",
      "d": "See and change the plies and yarns of the series."
     },
     "b_pdf": {
      "n": "PDF import",
      "d": "Reads the Statimat and Itemat PDFs of the series. The kind of each PDF is recognised automatically."
     },
     "b_measure": {
      "n": "Measure",
      "d": "Measures trials with the YarnScope sensor. Only on the laptop with the measuring box."
     },
     "b_board": {
      "n": "Board",
      "d": "Opens the Canvas boards of this series (images, PDFs, notes on one surface)."
     },
     "b_link": {
      "n": "Link",
      "d": "Copies a link to this series and the open tab."
     },
     "b_report": {
      "n": "Report",
      "d": "Opens the 3D report with charts for this series."
     },
     "b_refresh": {
      "n": "Refresh",
      "d": "Loads everything again from the database (F5)."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "How do you open a series from the Backlog in a new tab?",
    "a": [
     "Ctrl + double-click the card",
     "Right-click the card and «Delete»",
     "Press F5",
     "Press Ctrl+S"
    ],
    "c": 0,
    "e": "Ctrl + double-click or the middle mouse button open a new tab.",
    "sc": 1
   },
   {
    "q": "A value has a yellow background. What does it mean?",
    "a": [
     "It is changed but not saved yet",
     "It is outside the limit",
     "It belongs to a reference sample",
     "It has a note"
    ],
    "c": 0,
    "e": "Yellow = unsaved. Ctrl+S or «Save» saves it.",
    "sc": 4
   },
   {
    "q": "A titer value is red. What does it mean?",
    "a": [
     "It is outside the limit (more than ±5 % from target)",
     "It was just saved",
     "It is a reference sample",
     "Someone else is editing it"
    ],
    "c": 0,
    "e": "Red = outside the limit: titer more than ±5 % from target, or CV of 10 or more.",
    "sc": 3
   },
   {
    "q": "What does a small violet triangle in the corner of a value show?",
    "a": [
     "A note is attached to the value",
     "The value is unsaved",
     "The trial should be tested again",
     "The value comes from a PDF"
    ],
    "c": 0,
    "e": "Violet = note. Right-click the value to see it.",
    "sc": 3
   },
   {
    "q": "«Unusual values» appears when saving. What do you do?",
    "a": [
     "Check the values, then «Go back and check» or «Save anyway»",
     "Close the page",
     "Delete the value and reload",
     "Nothing – it is already saved"
    ],
    "c": 0,
    "e": "Nothing is saved yet. If the value is right, choose «Save anyway».",
    "sc": 4
   },
   {
    "q": "You want the same value in V001 to V004. What is fastest?",
    "a": [
     "Right-click the value → «Fill row…»",
     "Type every value and save each time",
     "Copy trials",
     "Open the report"
    ],
    "c": 0,
    "e": "«Fill row…» enters one value into several trials at once.",
    "sc": 5
   }
  ],
  "app": {
   "cc.tab": "Conclusion",
   "cm.addNoteMenu": "Add note…",
   "cm.clear": "Clear (Delete)",
   "cm.copy": "Copy (Ctrl+C)",
   "cm.deleteTrial": "Delete {trial}…",
   "cm.fillRow": "Fill row…",
   "cm.history": "Change history…",
   "cm.retestMenu": "Flag {trial} for retest…",
   "cm.trialNote": "Add note to {trial}…",
   "cv.seriesBoards": "Board",
   "ed.conflictCancel": "Cancel",
   "ed.conflictOverwrite": "Save mine anyway",
   "ed.conflictTakeTheirs": "Keep theirs (drop mine)",
   "ed.conflictTitle": "Changed in the meantime",
   "ed.goBack": "Go back and check",
   "ed.hint": "Click a value and type to change it (Enter/Tab = take over, Esc = cancel). Right-click for more.",
   "ed.redo": "Redo",
   "ed.save": "Save ({n})",
   "ed.saveAnyway": "Save anyway",
   "ed.saved": "Saved.",
   "ed.undo": "Undo",
   "ed.unsavedTab": "Unsaved values in this tab",
   "ed.unusualText": "These values are outside the usual range for this machine:",
   "ed.unusualTitle": "Unusual values",
   "lk.link": "Link",
   "lk.trial": "Copy link to {trial}",
   "md.compact": "Compact",
   "md.groups": "Groups",
   "md.schema": "Schema",
   "md.show": "Show:",
   "md.single": "Single Plies",
   "ms.btn": "📏 Measure",
   "nt.tab": "Notes",
   "rep.open": "Report",
   "se.created": "Created",
   "se.machine": "Machine",
   "se.owner": "Owner",
   "se.refreshTip": "Refresh the screen (F5) – everything from the database again",
   "se.retestBanner": "Retest pending",
   "se.status": "Status",
   "se.trials": "Trials",
   "status.2": "In Progress",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Machine Data",
   "tab.rd": "R&D Machine Data",
   "tab.stat": "Statimat M",
   "tab.titer": "Titer",
   "tl.addRef": "Add reference sample…",
   "tl.addTrials": "Add trials (new trials in this series)",
   "tl.cmpShort": "vs Ref / Target",
   "tl.copyMenu": "Copy trials…",
   "tl.copyShort": "Copy trials",
   "tl.markRef": "Mark {trial} as reference sample…",
   "tl.openPlayground": "Open {trial} in Process Playground…",
   "tl.pdfImport": "PDF import",
   "tl.yarns": "Yarns…"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Show Experiment: una serie de ensayos de un vistazo",
   "lead": "Show Experiment muestra todos los ensayos de una serie uno al lado del otro: ajustes de máquina, valores de laboratorio, notas y conclusión. Aquí lees valores, introduces nuevos y abres herramientas como el informe. Seis escenas cortas muestran cómo.",
   "note": "Pantalla redibujada con valores de ejemplo inventados. En este tutorial no se carga ni se guarda nada. Los nombres de los botones son los de la aplicación web.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla de la izquierda: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "nowStart": "Hay un valor seleccionado (marco azul). Escribe un número, p. ej. 12.",
   "nowSelected": "Seleccionado. Ahora simplemente escribe – o haz doble clic.",
   "nowTyping": "Enter o Tab lo aceptan, Esc cancela.",
   "nowCancel": "Cancelado – se mantiene el valor anterior.",
   "nowDirty": "Amarillo = aún no guardado. Ahora Ctrl+S o «Guardar».",
   "nowUndo": "Deshecho.",
   "nowUnusual": "Un valor está fuera del rango habitual. Revísalo y luego decide.",
   "nowBack": "Volver – corrige el valor y guarda de nuevo.",
   "nowSaved": "Guardado (en esta práctica solo en apariencia).",
   "nowMenu": "Haz clic en una opción del menú: se explica a la derecha."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "¿Qué muestra Show Experiment?",
    "text": "Una página por serie de ensayos. Arriba ves de qué serie se trata. Debajo están las pestañas con los distintos datos. En la tabla cada ensayo es una columna (V001, V002 …) y cada valor una fila.",
    "steps": [
     "Haz clic en los números verdes de la pantalla.",
     "A la derecha lees para qué sirve cada zona.",
     "Con las flechas ← → cambias de escena."
    ],
    "tip": "Consejo: F1 abre en cualquier lugar la ayuda de la pantalla actual.",
    "spots": {
     "head": {
      "n": "1 · Cabecera",
      "d": "ID del experimento y nombre de la serie, además máquina, estado, responsable, fecha de creación y número de ensayos. Un clic en el TrialSeriesID lo copia."
     },
     "actions": {
      "n": "2 · Herramientas de la serie",
      "d": "Importar PDF, Medir, Tablero (Canvas), copiar enlace, Informe y Actualizar (F5). Más en la escena 6."
     },
     "tabs": {
      "n": "3 · Pestañas",
      "d": "Datos de máquina, valores de laboratorio (p. ej. Título, Statimat, Itemat), I+D, YarnScope, Notas y Conclusión. Solo aparecen las pestañas con datos."
     },
     "tools": {
      "n": "4 · Herramientas de ensayos",
      "d": "Añadir ensayos (+T), muestra de referencia (+ Ref), comparar con referencia u objetivo, copiar ensayos e hilos."
     },
     "trials": {
      "n": "5 · Columnas de ensayos",
      "d": "Cada ensayo es una columna. Clic derecho en la cabecera abre el menú del ensayo (copiar, enlace, referencia, repetición …)."
     },
     "rows": {
      "n": "6 · Filas",
      "d": "Cada fila es un campo de la máquina o un valor medido. Los nombres vienen de la base de datos y por eso quedan en inglés."
     },
     "save": {
      "n": "7 · Guardar",
      "d": "Los valores cambiados quedan en amarillo hasta que guardas. El botón muestra cuántos hay pendientes. Ctrl+S también sirve."
     }
    }
   },
   {
    "k": "Abrir",
    "title": "Cómo llegar a una serie",
    "text": "Hay varios caminos a una serie. El más habitual: doble clic en la tarjeta del Backlog o en la fila de All Experiments.",
    "steps": [
     "Doble clic en una tarjeta del Backlog o en una fila de All Experiments.",
     "Ctrl + doble clic o el botón central del ratón abren la serie en una pestaña nueva.",
     "En el móvil o la tableta basta un toque."
    ],
    "tip": "Abajo puedes ir directamente al Backlog o a All Experiments.",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "El tablero con todas las series por estado. Doble clic en una tarjeta abre Show Experiment."
     },
     "all": {
      "n": "All Experiments",
      "d": "La lista de todos los experimentos con filtros. Doble clic en una fila abre la serie."
     },
     "search": {
      "n": "Búsqueda rápida",
      "d": "Ctrl+F o el campo de búsqueda arriba en la barra lateral: escribe ID de experimento, nombre de serie o conclusión."
     },
     "recent": {
      "n": "Abiertos recientemente",
      "d": "El reloj junto a la búsqueda muestra las series que abriste últimamente – la misma lista que en el escritorio."
     },
     "link": {
      "n": "Enlace",
      "d": "¿Te han enviado un enlace? Abre la serie directamente, si se desea con la pestaña y el ensayo correctos."
     }
    }
   },
   {
    "k": "Pestañas",
    "title": "Las pestañas: qué datos hay dónde",
    "text": "Cada pestaña muestra un tipo de datos para todos los ensayos. Haz clic en una pestaña a la izquierda: la vista cambia y a la derecha se explica su contenido.",
    "steps": [
     "Haz clic en una pestaña.",
     "En Datos de máquina eliges la vista: Plies individuales, Compacto o Grupos.",
     "«Esquema» muestra el recorrido del hilo en la máquina."
    ],
    "tip": "Un punto rojo en una pestaña indica un valor marcado. Un punto amarillo indica algo sin guardar.",
    "spots": {
     "views": {
      "n": "Vista",
      "d": "Plies individuales: cada ply por separado. Compacto: agrupado. Grupos: ordenado por zonas de la máquina."
     },
     "schema": {
      "n": "Esquema",
      "d": "Muestra el recorrido del hilo por la máquina. Un clic en una estación resalta sus filas en la tabla."
     },
     "tab_machine": {
      "n": "Datos de máquina",
      "d": "Los ajustes por ensayo: boquilla, presión, velocidad, sobrealimentación y todos los demás campos de la máquina. Al pasar sobre la boquilla ves su dibujo."
     },
     "tab_titer": {
      "n": "Título",
      "d": "Medición del título en el laboratorio. Un valor fuera del límite aparece en rojo."
     },
     "tab_stat": {
      "n": "Statimat",
      "d": "Ensayo de tracción: fuerza, alargamiento, tenacidad. Los valores se introducen a mano o con la importación de PDF."
     },
     "tab_itemat": {
      "n": "Itemat",
      "d": "Nudos por metro y estabilidad de los nudos. También por importación de PDF."
     },
     "tab_rd": {
      "n": "Datos de máquina I+D",
      "d": "Campos adicionales de desarrollo. La pestaña solo aparece si la serie tiene esos datos."
     },
     "tab_yarnscope": {
      "n": "YarnScope",
      "d": "Análisis del archivo de medición (TDMS) por ensayo: nudos, distancias, espejo del hilo. Solo aparece si hay archivos de medición."
     },
     "tab_notes": {
      "n": "Notas",
      "d": "Todas las notas de los valores de un vistazo, más un campo de texto para toda la serie. Se guarda automáticamente."
     },
     "tab_conclusion": {
      "n": "Conclusión",
      "d": "Resultado de la serie: logrado, en parte, no logrado o abierto, con conclusión breve, mejores ensayos y recomendación."
     }
    }
   },
   {
    "k": "Leer",
    "title": "Colores y signos en la tabla",
    "text": "Los colores te muestran enseguida a qué prestar atención. Haz clic en los lugares marcados a la izquierda.",
    "steps": [
     "Columna ámbar = muestra de referencia.",
     "Rojo y naranja = valor fuera del límite.",
     "Triángulo violeta = nota; 🏳 = repetición pendiente."
    ],
    "tip": "En Ajustes (menú de cuenta abajo a la izquierda) puedes activar contraste, colores para daltónicos y símbolos de aviso.",
    "spots": {
     "ref": {
      "n": "Muestra de referencia",
      "d": "Esta columna es una muestra de referencia, no un ensayo propio. Es ámbar para que no la confundas."
     },
     "red": {
      "n": "Rojo",
      "d": "Fuera del límite: título a más de ±5 % del objetivo o CV de 10 o más."
     },
     "orange": {
      "n": "Naranja",
      "d": "Tenacidad de un ensayo cuyo título no es correcto. Lee este valor con cuidado."
     },
     "note": {
      "n": "Nota",
      "d": "El triángulo violeta indica que el valor tiene una nota. Clic derecho en el valor para verla."
     },
     "retest": {
      "n": "Repetición pendiente",
      "d": "Un ensayo debe volver a medirse. El aviso nombra el ensayo y el motivo, la columna lleva una 🏳."
     },
     "flag": {
      "n": "Punto rojo en la pestaña",
      "d": "En esta pestaña hay al menos un valor marcado en rojo o naranja."
     }
    }
   },
   {
    "k": "Editar",
    "title": "Introducir y guardar valores (práctica)",
    "text": "Pruébalo: aquí puedes escribir. Haz clic en un valor, escribe un número nuevo y pulsa Enter. Introduce p. ej. 12 en la presión de aire para ver el aviso de valores inusuales.",
    "steps": [
     "Haz clic en un valor y empieza a escribir (o doble clic).",
     "Enter o Tab lo aceptan, Esc cancela. El valor se vuelve amarillo.",
     "Ctrl+S o «Guardar» guarda, Ctrl+Z deshace."
    ],
    "tip": "Editar requiere el nivel de acceso 2. Si otra persona cambió la misma celda mientras tanto, TrippleT pregunta qué valores se quedan («Cambiado mientras tanto»).",
    "spots": {
     "hint": {
      "n": "Indicación",
      "d": "La guía breve también aparece en la aplicación debajo de la tabla."
     },
     "savebtn": {
      "n": "Guardar (n)",
      "d": "Guarda todos los valores amarillos a la vez. Antes TrippleT comprueba si hay valores inusuales."
     },
     "undo": {
      "n": "Deshacer",
      "d": "Anula el último cambio mientras no esté guardado (Ctrl+Z)."
     },
     "dirtytab": {
      "n": "Punto amarillo",
      "d": "En una pestaña indica que algo no está guardado. Si sales de la página, TrippleT pregunta."
     }
    }
   },
   {
    "k": "Más",
    "title": "Clic derecho y herramientas",
    "text": "Muchas funciones están en el clic derecho. Clic derecho en un valor abre el menú de celda, clic derecho en la cabecera de un ensayo (V001 …) el menú del ensayo. También puedes hacer clic en los botones de arriba y encima de la tabla.",
    "steps": [
     "Clic derecho en un valor de la tabla.",
     "Clic derecho en la cabecera de un ensayo, p. ej. V002.",
     "Haz clic en una opción o un botón: se explica a la derecha."
    ],
    "tip": "Ahora tú: abre una serie real y pruébalo.",
    "spots": {
     "m_copy": {
      "n": "Copiar",
      "d": "Copia los valores seleccionados como tabla, p. ej. para Excel. Ctrl+V pega valores."
     },
     "m_clear": {
      "n": "Vaciar",
      "d": "Borra los valores seleccionados (Supr). Solo al guardar es definitivo."
     },
     "m_fill": {
      "n": "Rellenar fila…",
      "d": "Introduce un valor en varios ensayos a la vez, de un ensayo a otro."
     },
     "m_note": {
      "n": "Añadir nota…",
      "d": "Añade una nota al valor. Después la muestra un triángulo violeta."
     },
     "m_history": {
      "n": "Historial de cambios…",
      "d": "Quién cambió este valor, cuándo, y de qué a qué."
     },
     "t_copy": {
      "n": "Copiar ensayos…",
      "d": "Crea ensayos nuevos como copia. Eliges qué valores cambian y qué máquinas de laboratorio se copian."
     },
     "t_link": {
      "n": "Copiar enlace a V…",
      "d": "Copia un enlace que abre justo este ensayo – útil para correo o chat."
     },
     "t_playground": {
      "n": "Abrir en el simulador de proceso",
      "d": "Juega con los ajustes de este ensayo: ¿qué pasaría si …? Solo máquinas DTY."
     },
     "t_ref": {
      "n": "Marcar como muestra de referencia",
      "d": "Convierte la columna en muestra de referencia (ámbar)."
     },
     "t_retest": {
      "n": "Marcar para repetir",
      "d": "Pone la bandera de repetición con un motivo."
     },
     "t_delete": {
      "n": "Eliminar ensayo",
      "d": "Solo quien puede mover la serie en el Backlog. En «To Be Cleaned» solo superusuarios."
     },
     "b_addtrials": {
      "n": "+T Añadir ensayos",
      "d": "Crear ensayos nuevos y vacíos en esta serie."
     },
     "b_ref": {
      "n": "+ Ref",
      "d": "Añadir una muestra de referencia a la serie."
     },
     "b_cmp": {
      "n": "vs Ref / Objetivo",
      "d": "Compara todos los ensayos con una muestra de referencia o con tus propios objetivos: más alto, más bajo o cerca."
     },
     "b_copy": {
      "n": "Copiar ensayos",
      "d": "Igual que en el menú del ensayo, para varios ensayos."
     },
     "b_yarns": {
      "n": "Hilos…",
      "d": "Ver y cambiar los plies e hilos de la serie."
     },
     "b_pdf": {
      "n": "Importar PDF",
      "d": "Lee los PDF de Statimat e Itemat de la serie. El tipo de cada PDF se reconoce automáticamente."
     },
     "b_measure": {
      "n": "Medir",
      "d": "Mide ensayos con el sensor YarnScope. Solo en el portátil con la caja de medición."
     },
     "b_board": {
      "n": "Tablero",
      "d": "Abre los tableros Canvas de esta serie (imágenes, PDF, notas en una superficie)."
     },
     "b_link": {
      "n": "Enlace",
      "d": "Copia un enlace a esta serie y a la pestaña abierta."
     },
     "b_report": {
      "n": "Informe",
      "d": "Abre el informe 3D con gráficos de esta serie."
     },
     "b_refresh": {
      "n": "Actualizar",
      "d": "Vuelve a cargar todo desde la base de datos (F5)."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cómo abres una serie del Backlog en una pestaña nueva?",
    "a": [
     "Ctrl + doble clic en la tarjeta",
     "Clic derecho en la tarjeta y «Eliminar»",
     "Pulsar F5",
     "Pulsar Ctrl+S"
    ],
    "c": 0,
    "e": "Ctrl + doble clic o el botón central del ratón abren una pestaña nueva.",
    "sc": 1
   },
   {
    "q": "Un valor tiene fondo amarillo. ¿Qué significa?",
    "a": [
     "Está cambiado pero aún no guardado",
     "Está fuera del límite",
     "Pertenece a una muestra de referencia",
     "Tiene una nota"
    ],
    "c": 0,
    "e": "Amarillo = sin guardar. Con Ctrl+S o «Guardar» se guarda.",
    "sc": 4
   },
   {
    "q": "Un valor de título está en rojo. ¿Qué significa?",
    "a": [
     "Está fuera del límite (más de ±5 % del objetivo)",
     "Se acaba de guardar",
     "Es una muestra de referencia",
     "Otra persona lo está editando"
    ],
    "c": 0,
    "e": "Rojo = fuera del límite: título a más de ±5 % del objetivo o CV de 10 o más.",
    "sc": 3
   },
   {
    "q": "¿Qué indica un pequeño triángulo violeta en la esquina de un valor?",
    "a": [
     "El valor tiene una nota",
     "El valor no está guardado",
     "El ensayo debe repetirse",
     "El valor viene de un PDF"
    ],
    "c": 0,
    "e": "Violeta = nota. Clic derecho en el valor para verla.",
    "sc": 3
   },
   {
    "q": "Al guardar aparece «Valores inusuales». ¿Qué haces?",
    "a": [
     "Revisar los valores y luego «Volver y revisar» o «Guardar de todos modos»",
     "Cerrar la página",
     "Borrar el valor y recargar",
     "Nada – ya está guardado"
    ],
    "c": 0,
    "e": "Todavía no se ha guardado nada. Si el valor es correcto, elige «Guardar de todos modos».",
    "sc": 4
   },
   {
    "q": "Quieres el mismo valor en V001 a V004. ¿Qué es lo más rápido?",
    "a": [
     "Clic derecho en el valor → «Rellenar fila…»",
     "Escribir cada valor y guardar cada vez",
     "Copiar ensayos",
     "Abrir el informe"
    ],
    "c": 0,
    "e": "«Rellenar fila…» introduce un valor en varios ensayos a la vez.",
    "sc": 5
   }
  ],
  "app": {
   "cc.tab": "Conclusión",
   "cm.addNoteMenu": "Añadir nota…",
   "cm.clear": "Vaciar (Supr)",
   "cm.copy": "Copiar (Ctrl+C)",
   "cm.deleteTrial": "Eliminar {trial}…",
   "cm.fillRow": "Rellenar fila…",
   "cm.history": "Historial de cambios…",
   "cm.retestMenu": "Marcar {trial} para repetir ensayo…",
   "cm.trialNote": "Añadir nota a {trial}…",
   "cv.seriesBoards": "Tablero",
   "ed.conflictCancel": "Cancelar",
   "ed.conflictOverwrite": "Guardar los míos de todos modos",
   "ed.conflictTakeTheirs": "Mantener los suyos (descartar los míos)",
   "ed.conflictTitle": "Cambiado mientras tanto",
   "ed.goBack": "Volver y revisar",
   "ed.hint": "Haz clic en un valor y escribe (Enter/Tab = aceptar, Esc = cancelar). Clic derecho para más.",
   "ed.redo": "Rehacer",
   "ed.save": "Guardar ({n})",
   "ed.saveAnyway": "Guardar de todos modos",
   "ed.saved": "Guardado.",
   "ed.undo": "Deshacer",
   "ed.unsavedTab": "Valores sin guardar en esta pestaña",
   "ed.unusualText": "Estos valores están fuera del rango habitual de esta máquina:",
   "ed.unusualTitle": "Valores inusuales",
   "lk.link": "Enlace",
   "lk.trial": "Copiar enlace a {trial}",
   "md.compact": "Compacto",
   "md.groups": "Grupos",
   "md.schema": "Esquema",
   "md.show": "Mostrar:",
   "md.single": "Plies individuales",
   "ms.btn": "📏 Medir",
   "nt.tab": "Notas",
   "rep.open": "Informe",
   "se.created": "Creado",
   "se.machine": "Máquina",
   "se.owner": "Responsable",
   "se.refreshTip": "Actualizar la pantalla (F5) – todo de nuevo desde la base de datos",
   "se.retestBanner": "Repetición pendiente",
   "se.status": "Estado",
   "se.trials": "Ensayos",
   "status.2": "En curso",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "Datos de máquina",
   "tab.rd": "Datos de máquina I+D",
   "tab.stat": "Statimat M",
   "tab.titer": "Título",
   "tl.addRef": "Añadir muestra de referencia…",
   "tl.addTrials": "Añadir ensayos (nuevos ensayos en esta serie)",
   "tl.cmpShort": "vs Ref / Objetivo",
   "tl.copyMenu": "Copiar ensayos…",
   "tl.copyShort": "Copiar ensayos",
   "tl.markRef": "Marcar {trial} como muestra de referencia…",
   "tl.openPlayground": "Abrir {trial} en el simulador de proceso…",
   "tl.pdfImport": "Importar PDF",
   "tl.yarns": "Hilos…"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "Show Experiment：一眼看清整个试验系列",
   "lead": "Show Experiment 把一个系列的所有试验并排显示：机器设置、实验室数值、备注和结论。在这里查看数值、录入新值，并打开报告等工具。六个简短场景演示操作方法。",
   "note": "按界面重绘，示例数值均为虚构。本教程不会加载或保存任何数据。按钮名称与网页版一致。",
   "scenes": "场景",
   "clickHint": "点击左侧界面中的某个区域，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "nowStart": "已选中一个数值（蓝色框）。输入一个数字，例如 12。",
   "nowSelected": "已选中。直接输入即可，或双击。",
   "nowTyping": "Enter 或 Tab 确认，Esc 取消。",
   "nowCancel": "已取消 – 保留原值。",
   "nowDirty": "黄色 = 尚未保存。现在按 Ctrl+S 或点击「保存」。",
   "nowUndo": "已撤销。",
   "nowUnusual": "有数值超出常用范围。请检查后再决定。",
   "nowBack": "已返回 – 修改数值后再次保存。",
   "nowSaved": "已保存（练习中仅为模拟）。",
   "nowMenu": "点击一个菜单项：右侧会显示说明。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "Show Experiment 显示什么？",
    "text": "每个试验系列一页。顶部显示是哪个系列，下面是不同数据的标签页。表格中每个试验是一列（V001、V002 …），每个数值是一行。",
    "steps": [
     "点击界面中的绿色数字。",
     "右侧会说明该区域的用途。",
     "用方向键 ← → 切换场景。"
    ],
    "tip": "提示：在任何界面按 F1 都会打开当前界面的帮助。",
    "spots": {
     "head": {
      "n": "1 · 标题栏",
      "d": "试验编号和系列名称，以及机器、状态、负责人、创建日期和试验数量。点击 TrialSeriesID 可复制。"
     },
     "actions": {
      "n": "2 · 系列工具",
      "d": "PDF 导入、测量、画板（Canvas）、复制链接、报告和刷新（F5）。详见场景 6。"
     },
     "tabs": {
      "n": "3 · 标签页",
      "d": "机器数据、实验室数值（如纤度、Statimat、Itemat）、研发、YarnScope、备注和结论。只显示有数据的标签页。"
     },
     "tools": {
      "n": "4 · 试验工具",
      "d": "添加试验（+T）、参考样（+ Ref）、与参考样或目标对比、复制试验和纱线。"
     },
     "trials": {
      "n": "5 · 试验列",
      "d": "每个试验是一列。右键点击列标题打开试验菜单（复制、链接、参考样、复测 …）。"
     },
     "rows": {
      "n": "6 · 行",
      "d": "每行是一个机器字段或测量值。字段名称来自数据库，因此保持英文。"
     },
     "save": {
      "n": "7 · 保存",
      "d": "修改过的数值在保存前显示为黄色。按钮显示待保存的数量。也可以按 Ctrl+S。"
     }
    }
   },
   {
    "k": "打开",
    "title": "如何打开一个系列",
    "text": "有多种方式打开系列。最常用：在 Backlog 中双击卡片，或在 All Experiments 中双击某一行。",
    "steps": [
     "在 Backlog 中双击卡片，或在 All Experiments 中双击某一行。",
     "Ctrl + 双击或鼠标中键会在新标签页中打开系列。",
     "在手机或平板上点一下即可。"
    ],
    "tip": "下方可以直接跳转到 Backlog 或 All Experiments。",
    "spots": {
     "backlog": {
      "n": "Backlog",
      "d": "按状态显示所有系列的看板。双击卡片打开 Show Experiment。"
     },
     "all": {
      "n": "All Experiments",
      "d": "带筛选的全部试验列表。双击某一行打开系列。"
     },
     "search": {
      "n": "快速搜索",
      "d": "Ctrl+F 或侧边栏顶部的搜索框：输入试验编号、系列名称或结论。"
     },
     "recent": {
      "n": "最近打开",
      "d": "搜索旁的时钟列出你最近打开的系列 – 与桌面版相同的列表。"
     },
     "link": {
      "n": "链接",
      "d": "有人发给你一个链接？它会直接打开系列，可附带正确的标签页和试验。"
     }
    }
   },
   {
    "k": "标签页",
    "title": "标签页：数据分别在哪里",
    "text": "每个标签页显示所有试验的一类数据。点击左侧的标签页：视图会切换，右侧说明其内容。",
    "steps": [
     "点击一个标签页。",
     "在机器数据中选择视图：单股、紧凑或分组。",
     "「流程图」显示纱线在机器中的路径。"
    ],
    "tip": "标签页上的红点表示其中有被标记的数值，黄点表示有未保存的内容。",
    "spots": {
     "views": {
      "n": "视图",
      "d": "单股：每股分开显示。紧凑：合并显示。分组：按机器区域排列。"
     },
     "schema": {
      "n": "流程图",
      "d": "显示纱线穿过机器的路径。点击某个工位会在表格中高亮其对应行。"
     },
     "tab_machine": {
      "n": "机器数据",
      "d": "每个试验的设置：喷嘴、气压、速度、超喂以及机器的其他所有字段。鼠标悬停在喷嘴上可看到其图纸。"
     },
     "tab_titer": {
      "n": "纤度",
      "d": "实验室的纤度测量。超出限值的数值显示为红色。"
     },
     "tab_stat": {
      "n": "Statimat",
      "d": "拉伸测试：强力、伸长、强度。数值可手动录入或通过 PDF 导入。"
     },
     "tab_itemat": {
      "n": "Itemat",
      "d": "每米网络结数和网络结稳定性。也可通过 PDF 导入。"
     },
     "tab_rd": {
      "n": "研发机器数据",
      "d": "研发的附加字段。只有系列中有此类数据时才显示该标签页。"
     },
     "tab_yarnscope": {
      "n": "YarnScope",
      "d": "按试验分析测量文件（TDMS）：网络结、间距、纱线镜像。只有存在测量文件时才显示。"
     },
     "tab_notes": {
      "n": "备注",
      "d": "一览所有数值上的备注，另有整个系列的文本框，会自动保存。"
     },
     "tab_conclusion": {
      "n": "结论",
      "d": "系列结果：已达成、部分达成、未达成或待定，并附简短结论、最佳试验和建议。"
     }
    }
   },
   {
    "k": "查看",
    "title": "表格中的颜色和标记",
    "text": "颜色能让你立刻看到需要注意的地方。点击左侧被标记的位置。",
    "steps": [
     "琥珀色列 = 参考样。",
     "红色和橙色 = 数值超出限值。",
     "紫色三角 = 备注；🏳 = 待重测。"
    ],
    "tip": "在设置（左下角账户菜单）中可以开启高对比度、色盲配色和警告符号。",
    "spots": {
     "ref": {
      "n": "参考样",
      "d": "此列是参考样，不是独立的试验。用琥珀色显示，避免混淆。"
     },
     "red": {
      "n": "红色",
      "d": "超出限值：纤度偏离目标超过 ±5 %，或 CV 达到 10 及以上。"
     },
     "orange": {
      "n": "橙色",
      "d": "纤度不合格的试验的强度值。阅读此值时需谨慎。"
     },
     "note": {
      "n": "备注",
      "d": "紫色三角表示该数值附有备注。右键点击数值即可查看。"
     },
     "retest": {
      "n": "待重测",
      "d": "某个试验需要重新测试。横幅显示试验和原因，该列带有 🏳。"
     },
     "flag": {
      "n": "标签页上的红点",
      "d": "该标签页中至少有一个数值被标为红色或橙色。"
     }
    }
   },
   {
    "k": "编辑",
    "title": "录入和保存数值（练习）",
    "text": "试试看：这里可以输入。点击一个数值，输入新数字后按 Enter。例如在气压中输入 12，就能看到异常数值的警告。",
    "steps": [
     "点击数值后直接输入（或双击）。",
     "Enter 或 Tab 确认，Esc 取消。数值变为黄色。",
     "Ctrl+S 或「保存」进行保存，Ctrl+Z 撤销。"
    ],
    "tip": "编辑需要访问级别 2。如果其他人在此期间修改了同一单元格，TrippleT 会询问保留哪些数值（「期间已被修改」）。",
    "spots": {
     "hint": {
      "n": "提示",
      "d": "应用中表格下方也会显示这段简短说明。"
     },
     "savebtn": {
      "n": "保存 (n)",
      "d": "一次保存所有黄色数值。保存前 TrippleT 会检查是否有异常数值。"
     },
     "undo": {
      "n": "撤销",
      "d": "在保存之前撤回上一次修改（Ctrl+Z）。"
     },
     "dirtytab": {
      "n": "黄点",
      "d": "标签页上的黄点表示有内容尚未保存。离开页面时 TrippleT 会提醒你。"
     }
    }
   },
   {
    "k": "更多",
    "title": "右键菜单和工具",
    "text": "许多功能在右键菜单中。右键点击数值打开单元格菜单，右键点击试验列标题（V001 …）打开试验菜单。也可以点击顶部和表格上方的按钮。",
    "steps": [
     "右键点击表格中的一个数值。",
     "右键点击一个试验列标题，例如 V002。",
     "点击菜单项或按钮：右侧会显示说明。"
    ],
    "tip": "轮到你了：打开一个真实的系列试一试。",
    "spots": {
     "m_copy": {
      "n": "复制",
      "d": "将选中的数值作为表格复制，例如粘贴到 Excel。Ctrl+V 粘贴数值。"
     },
     "m_clear": {
      "n": "清空",
      "d": "清除选中的数值（Delete）。保存后才最终生效。"
     },
     "m_fill": {
      "n": "填充整行…",
      "d": "一次将一个数值填入多个试验，从某个试验到另一个试验。"
     },
     "m_note": {
      "n": "添加备注…",
      "d": "为数值添加备注，之后会显示紫色三角。"
     },
     "m_history": {
      "n": "修改历史…",
      "d": "谁在何时把这个数值从什么改成了什么。"
     },
     "t_copy": {
      "n": "复制试验…",
      "d": "以复制方式新建试验。你可以选择修改哪些数值、带上哪些实验室设备。"
     },
     "t_link": {
      "n": "复制 V… 的链接",
      "d": "复制一个正好打开该试验的链接 – 方便用于邮件或聊天。"
     },
     "t_playground": {
      "n": "在工艺模拟中打开",
      "d": "用该试验的设置做假设推演：如果……会怎样？仅限 DTY 机器。"
     },
     "t_ref": {
      "n": "标记为参考样",
      "d": "将该列设为参考样（琥珀色）。"
     },
     "t_retest": {
      "n": "标记需复测",
      "d": "设置复测旗标并注明原因。"
     },
     "t_delete": {
      "n": "删除试验",
      "d": "只有可以在 Backlog 中移动该系列的人才能删除。处于「To Be Cleaned」状态时仅限超级用户。"
     },
     "b_addtrials": {
      "n": "+T 添加试验",
      "d": "在此系列中新建空白试验。"
     },
     "b_ref": {
      "n": "+ Ref",
      "d": "为系列添加参考样。"
     },
     "b_cmp": {
      "n": "对比参考/目标",
      "d": "将所有试验与参考样或自定目标值比较：更高、更低或接近。"
     },
     "b_copy": {
      "n": "复制试验",
      "d": "与试验菜单中的相同，可用于多个试验。"
     },
     "b_yarns": {
      "n": "纱线…",
      "d": "查看和修改系列的股线和纱线。"
     },
     "b_pdf": {
      "n": "PDF 导入",
      "d": "读取系列中的 Statimat 和 Itemat PDF，自动识别每个 PDF 的类型。"
     },
     "b_measure": {
      "n": "测量",
      "d": "用 YarnScope 传感器测量试验。只能在连接测量盒的笔记本电脑上使用。"
     },
     "b_board": {
      "n": "画板",
      "d": "打开此系列的 Canvas 画板（图片、PDF、备注放在同一画面上）。"
     },
     "b_link": {
      "n": "链接",
      "d": "复制指向此系列及当前标签页的链接。"
     },
     "b_report": {
      "n": "报告",
      "d": "打开此系列的 3D 报告和图表。"
     },
     "b_refresh": {
      "n": "刷新",
      "d": "从数据库重新加载全部内容（F5）。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "如何在新标签页中从 Backlog 打开一个系列？",
    "a": [
     "Ctrl + 双击卡片",
     "右键点击卡片并选择「删除」",
     "按 F5",
     "按 Ctrl+S"
    ],
    "c": 0,
    "e": "Ctrl + 双击或鼠标中键会打开新标签页。",
    "sc": 1
   },
   {
    "q": "某个数值的背景是黄色。这表示什么？",
    "a": [
     "已修改但尚未保存",
     "超出限值",
     "属于参考样",
     "附有备注"
    ],
    "c": 0,
    "e": "黄色 = 未保存。按 Ctrl+S 或「保存」即可保存。",
    "sc": 4
   },
   {
    "q": "某个纤度值显示为红色。这表示什么？",
    "a": [
     "超出限值（偏离目标超过 ±5 %）",
     "刚刚保存过",
     "是参考样",
     "其他人正在编辑"
    ],
    "c": 0,
    "e": "红色 = 超出限值：纤度偏离目标超过 ±5 %，或 CV 达到 10 及以上。",
    "sc": 3
   },
   {
    "q": "数值角落的紫色小三角表示什么？",
    "a": [
     "该数值附有备注",
     "该数值未保存",
     "该试验需要重测",
     "该数值来自 PDF"
    ],
    "c": 0,
    "e": "紫色 = 备注。右键点击数值即可查看。",
    "sc": 3
   },
   {
    "q": "保存时出现「异常数值」。你该怎么做？",
    "a": [
     "检查数值，然后选择「返回检查」或「仍然保存」",
     "关闭页面",
     "删除数值并重新加载",
     "什么都不做 – 已经保存了"
    ],
    "c": 0,
    "e": "此时还没有保存。如果数值正确，选择「仍然保存」。",
    "sc": 4
   },
   {
    "q": "你想在 V001 到 V004 中填入相同的数值。最快的方法是？",
    "a": [
     "右键点击数值 → 「填充整行…」",
     "逐个输入并每次保存",
     "复制试验",
     "打开报告"
    ],
    "c": 0,
    "e": "「填充整行…」一次将一个数值填入多个试验。",
    "sc": 5
   }
  ],
  "app": {
   "cc.tab": "结论",
   "cm.addNoteMenu": "添加备注…",
   "cm.clear": "清空 (Delete)",
   "cm.copy": "复制 (Ctrl+C)",
   "cm.deleteTrial": "删除 {trial}…",
   "cm.fillRow": "填充整行…",
   "cm.history": "修改历史…",
   "cm.retestMenu": "标记 {trial} 需复测…",
   "cm.trialNote": "为 {trial} 添加备注…",
   "cv.seriesBoards": "画板",
   "ed.conflictCancel": "取消",
   "ed.conflictOverwrite": "仍然保存我的值",
   "ed.conflictTakeTheirs": "保留对方的值（放弃我的）",
   "ed.conflictTitle": "期间已被修改",
   "ed.goBack": "返回检查",
   "ed.hint": "单击数值直接输入（Enter/Tab = 确认，Esc = 取消）。右键查看更多。",
   "ed.redo": "重做",
   "ed.save": "保存 ({n})",
   "ed.saveAnyway": "仍然保存",
   "ed.saved": "已保存。",
   "ed.undo": "撤销",
   "ed.unsavedTab": "此标签页有未保存的值",
   "ed.unusualText": "这些数值超出该机器的常用范围：",
   "ed.unusualTitle": "异常数值",
   "lk.link": "链接",
   "lk.trial": "复制 {trial} 的链接",
   "md.compact": "紧凑",
   "md.groups": "分组",
   "md.schema": "流程图",
   "md.show": "显示：",
   "md.single": "单股",
   "ms.btn": "📏 测量",
   "nt.tab": "备注",
   "rep.open": "报告",
   "se.created": "创建于",
   "se.machine": "机器",
   "se.owner": "负责人",
   "se.refreshTip": "刷新界面（F5）– 从数据库重新加载全部数据",
   "se.retestBanner": "待重测",
   "se.status": "状态",
   "se.trials": "试验",
   "status.2": "进行中",
   "tab.itemat": "Itemat Lab",
   "tab.machine": "机器数据",
   "tab.rd": "研发机器数据",
   "tab.stat": "Statimat M",
   "tab.titer": "纤度",
   "tl.addRef": "添加参考样…",
   "tl.addTrials": "添加试验（在此系列中新建试验）",
   "tl.cmpShort": "对比参考/目标",
   "tl.copyMenu": "复制试验…",
   "tl.copyShort": "复制试验",
   "tl.markRef": "将 {trial} 标记为参考样…",
   "tl.openPlayground": "在工艺模拟中打开 {trial}…",
   "tl.pdfImport": "PDF 导入",
   "tl.yarns": "纱线…"
  }
 }
};
