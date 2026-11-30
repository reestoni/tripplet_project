window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Manage Jets & Yarn: die Stammdaten",
   "lead": "Manage Jets ist der Katalog aller Düsen mit ihrer Geometrie, Manage Yarn der Katalog aller Garne. Beide sind dieselbe Art Tabelle: suchen, filtern, direkt bearbeiten, speichern. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundenen Düsen, Garnen und Werten – keine echte Geometrie, keine Zeichnungen. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowSort": "Sortiert – nochmals klicken dreht die Reihenfolge.",
   "nowFilter": "Gefiltert – die Filter wirken zusammen.",
   "nowSearch": "Die Suche durchsucht Name und Bemerkungen.",
   "nowDirty": "Gelb = geändert, noch nicht gespeichert.",
   "nowNothing": "Nichts zu speichern.",
   "nowFindStart": "Tippe «C» in die Suche oder «1..1.5» in den Filter von Air bore (danach Enter).",
   "nowEditStart": "Ändere JetType im Dropdown, setze ein Häkchen oder doppelklicke einen Wert. Dann Strg+S oder «Änderungen speichern».",
   "nowSelected": "«{j}» gewählt.",
   "filesDemo": "Demo: 1 Datei (Inhalt hier nicht gezeigt)",
   "usedDemo": "Verwendet in: 3 Versuche in 2 Serien (Demo)",
   "nowCopy": "Kopieren: alle Werte übernommen, nur der Name ist leer.",
   "nowCopySaved": "Neue Düse würde angelegt.",
   "nowFormSaved": "Düse würde gespeichert.",
   "nowFormStart": "Wähle eine Zeile, dann «Kopieren» oder «Im Formular bearbeiten».",
   "nowYarnStart": "Klicke «Neues Garn» und speichere – TrippleT prüft auf Doppelte.",
   "nowUsed": "Die Serien erscheinen unter dem Garn; Doppelklick öffnet eine.",
   "nowColour": "«+ Neue Farbe…» legt eine Farbe an; ist sie einer bestehenden ähnlich, fragt TrippleT nach.",
   "nowDup": "Ein sehr ähnliches Garn gibt es schon – nur die Farbe unterscheidet sich.",
   "nowDupNo": "Nicht gespeichert – vielleicht passt das bestehende Garn.",
   "nowDupYes": "Trotzdem gespeichert.",
   "nowColsStart": "Klicke «Spalten…» und ändere die Reihenfolge.",
   "nowColsSaved": "Layout gespeichert – nur für dich."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Eine Tabelle für die Stammdaten",
    "text": "Düsen und Garne liegen je in einer grossen Tabelle. Oben Suche und Knöpfe, links die feste Namensspalte, darunter die Filterzeile. Klicke auf die Nummern.",
    "steps": [
     "Seitenleiste → Admin → Düsen oder Garne.",
     "Suchen oder filtern.",
     "Bearbeiten und speichern – sofern du darfst."
    ],
    "tip": "Rechte: Düsen ändern nur mit Admin-Recht (sonst nur lesen). Garne bearbeiten und anlegen alle mit Zugriff; MinStock nur Superuser, Löschen nur Admin.",
    "spots": {
     "search": {
      "n": "1 · Suche",
      "d": "Bei Düsen in Name und Bemerkungen, bei Garnen im Namen."
     },
     "buttons": {
      "n": "2 · Knöpfe",
      "d": "Neu laden, Neu, Kopieren, Im Formular bearbeiten, Löschen, Spalten…, Änderungen speichern."
     },
     "frozen": {
      "n": "3 · Feste Spalte",
      "d": "Der Name bleibt links stehen, wenn du nach rechts scrollst."
     },
     "filterrow": {
      "n": "4 · Filterzeile",
      "d": "Ein Feld pro Spalte. Text = enthält, Zahlen auch <5, >=2 oder 1..3."
     },
     "count": {
      "n": "5 · Zähler",
      "d": "Wie viele Zeilen die Filter übrig lassen – von wie vielen."
     }
    }
   },
   {
    "k": "Finden",
    "title": "Suchen, filtern, sortieren (Übung)",
    "text": "Suche, Filterzeile und Sortierung wirken zusammen. Probier: «C» in der Suche, «1..1.5» bei Air bore, ein Klick auf einen Spaltenkopf.",
    "steps": [
     "In die Suche tippen.",
     "Im Filterfeld einer Spalte einen Wert oder Bereich eingeben, Enter.",
     "Spaltenkopf anklicken = sortieren."
    ],
    "tip": "Bei sehr langen Tabellen zeichnet TrippleT nur den sichtbaren Teil – die Browser-Suche (Strg+F) findet dann nicht alles. Nimm die Filterzeile.",
    "spots": {
     "search": {
      "n": "Suche",
      "d": "Ein Teil des Namens genügt."
     },
     "filterrow": {
      "n": "Filterzeile",
      "d": "Zahlen: <5, >5, <=, >=, oder Bereich 1..3. Text: enthält."
     },
     "sort": {
      "n": "Spaltenkopf",
      "d": "Klick = sortieren, nochmals = umgekehrt."
     }
    }
   },
   {
    "k": "Bearbeiten",
    "title": "Direkt in der Tabelle bearbeiten (Übung)",
    "text": "Werte änderst du direkt in der Zelle: Listen als Dropdown, Ja/Nein als Häkchen, Zahlen per Doppelklick. Geänderte Zellen sind gelb, bis du speicherst.",
    "steps": [
     "Wert ändern (Dropdown, Häkchen oder Doppelklick).",
     "Weitere Änderungen – alle bleiben gelb.",
     "«Änderungen speichern» oder Strg+S."
    ],
    "tip": "TrippleT prüft beim Speichern: Listenwerte müssen existieren, Zahlen müssen passen – ganze Zahlen nehmen keine Kommazahl an.",
    "spots": {
     "save": {
      "n": "1 · Änderungen speichern",
      "d": "Speichert alle gelben Zellen. Strg+S geht auch."
     },
     "fk": {
      "n": "2 · Liste",
      "d": "Werte aus einer Stammliste, z. B. Düsentyp – nur gültige Einträge wählbar."
     },
     "bool": {
      "n": "3 · Häkchen",
      "d": "Ja/Nein-Spalten."
     },
     "num": {
      "n": "4 · Zahl",
      "d": "Doppelklick, tippen, Enter. Ein ungültiger Wert wird abgelehnt."
     }
    }
   },
   {
    "k": "Formular & Neu",
    "title": "Formular, neue Düse, kopieren (Übung)",
    "text": "Für neue Düsen oder viele Änderungen ist das Formular bequemer. «Kopieren» übernimmt alle Werte einer ähnlichen Düse – nur der Name ist leer.",
    "steps": [
     "Zeile wählen.",
     "«Kopieren» oder «Im Formular bearbeiten» – oder «Neue Düse».",
     "Werte anpassen und speichern."
    ],
    "tip": "Löschen geht nicht, solange eine Düse noch verwendet wird – TrippleT sagt dann, wo.",
    "spots": {
     "new": {
      "n": "1 · Neue Düse",
      "d": "Leeres Formular."
     },
     "copy": {
      "n": "2 · Kopieren",
      "d": "Alle Werte der gewählten Düse, nur der Name ist leer."
     },
     "form": {
      "n": "3 · Im Formular bearbeiten",
      "d": "Alle Felder einer Düse untereinander, dazu Dateien und «Verwendet in»."
     },
     "del": {
      "n": "4 · Löschen",
      "d": "Gewählte Zeile(n) löschen, nach Rückfrage."
     },
     "files": {
      "n": "Dateien",
      "d": "Bilder, PDFs, Dokumente zur Düse – erst nach dem ersten Speichern. Zeichnungen sind vertraulich."
     },
     "used": {
      "n": "Verwendet in",
      "d": "In welchen Serien und Versuchen die Düse vorkommt."
     }
    }
   },
   {
    "k": "Manage Yarn",
    "title": "Besonderheiten bei Garnen (Übung)",
    "text": "Garne haben ein paar Extras: Prüfung auf Doppelte, neue Farben, Mindestbestand und «Verwendet in». Probier «Neues Garn» und speichere.",
    "steps": [
     "«Neues Garn» und die Werte eintragen.",
     "Speichern – gibt es ein gleiches oder sehr ähnliches Garn, fragt TrippleT.",
     "Bei UsedInTrial sehen, wo ein Garn verwendet wurde."
    ],
    "tip": "Rechtsklick auf Material oder Garntyp → «Mehr in der Knowledge Base» öffnet das passende Faser- oder Prozess-Portrait.",
    "spots": {
     "newyarn": {
      "n": "1 · Neues Garn",
      "d": "Formular für ein neues Garn."
     },
     "minstock": {
      "n": "MinStock",
      "d": "Mindestbestand – nur Superuser. Geht auch in Yarn Stock."
     },
     "usedin": {
      "n": "UsedInTrial",
      "d": "Anzahl Serien mit diesem Garn. Klick klappt sie auf, Doppelklick öffnet eine."
     },
     "colour": {
      "n": "Farbe",
      "d": "«+ Neue Farbe…» – ähnliche Namen werden erkannt, damit es keine Doppelten gibt."
     },
     "dup": {
      "n": "Mögliches Doppel",
      "d": "Gleiches oder sehr ähnliches Garn gefunden. «Ja» speichert trotzdem, «Nein» bricht ab."
     }
    }
   },
   {
    "k": "Spalten",
    "title": "Spalten anordnen und kopieren (Übung)",
    "text": "Die Reihenfolge der Spalten legst du selbst fest. «Layout speichern» merkt sie sich für dich – gleich wie im Desktop.",
    "steps": [
     "«Spalten…» klicken.",
     "Spalten ziehen (oder ▲).",
     "«Layout speichern»."
    ],
    "tip": "Strg+C kopiert gewählte Zellen, z. B. für Excel. Unten kannst du direkt zu Jets oder Yarn springen.",
    "spots": {
     "cols": {
      "n": "1 · Spalten…",
      "d": "Fenster zum Ordnen. Ohne Speichern gilt die Reihenfolge nur bis zum Verlassen der Seite."
     },
     "copytab": {
      "n": "2 · Kopieren",
      "d": "Zellen wählen und Strg+C – sie landen als Tabelle in der Zwischenablage."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wer darf Düsen ändern?",
    "a": [
     "Nur mit Admin-Recht",
     "Alle",
     "Nur Superuser",
     "Niemand"
    ],
    "c": 0,
    "e": "Alle anderen sehen Manage Jets nur zum Lesen.",
    "sc": 0
   },
   {
    "q": "Wie findest du alle Düsen mit Air bore zwischen 1 und 1.5 mm?",
    "a": [
     "Filterzeile: 1..1.5",
     "Strg+F",
     "Nach Name sortieren",
     "Kopieren"
    ],
    "c": 0,
    "e": "Zahlen kennen auch <, >, <=, >=.",
    "sc": 1
   },
   {
    "q": "Was heisst eine gelbe Zelle?",
    "a": [
     "Geändert, noch nicht gespeichert",
     "Fehlerhaft",
     "Gesperrt",
     "Neu angelegt"
    ],
    "c": 0,
    "e": "Strg+S oder «Änderungen speichern».",
    "sc": 2
   },
   {
    "q": "Was macht «Kopieren» bei einer Düse?",
    "a": [
     "Neues Formular mit allen Werten, nur der Name leer",
     "Kopiert die Zeile in Excel",
     "Löscht das Original",
     "Kopiert die Dateien"
    ],
    "c": 0,
    "e": "Praktisch für ähnliche Düsen.",
    "sc": 3
   },
   {
    "q": "Du legst ein Garn an, das es fast gleich schon gibt. Was passiert?",
    "a": [
     "TrippleT fragt, ob du trotzdem speichern willst",
     "Es wird still überschrieben",
     "Es geht nicht",
     "Beide werden gelöscht"
    ],
    "c": 0,
    "e": "Die Prüfung vergleicht Typ, Material, Titer, Filamente und Farbe.",
    "sc": 4
   },
   {
    "q": "Wer darf MinStock ändern?",
    "a": [
     "Nur Superuser",
     "Alle",
     "Nur Admin",
     "Niemand"
    ],
    "c": 0,
    "e": "Geht auch in Yarn Stock.",
    "sc": 4
   }
  ],
  "app": {
   "adm.clear_filters": "Alle Filter löschen",
   "adm.cols_save": "Layout speichern",
   "adm.cols_title": "Spalten anordnen",
   "adm.filter": "Filter",
   "adm.filter_num": "Enthält …, oder <5, >=2, 1..3",
   "mj.columns": "Spalten…",
   "mj.copy": "Kopieren",
   "mj.count": "{n} von {total} Düsen",
   "mj.delete": "Löschen",
   "mj.edit_form": "Im Formular bearbeiten",
   "mj.err.bad_value": "Ungültiger Wert:",
   "mj.f_copy": "Kopie von {name}",
   "mj.f_new": "Neue Düse",
   "mj.f_save": "Düse speichern",
   "mj.file_upload": "Datei hochladen…",
   "mj.files": "Dateien",
   "mj.files_after_save": "Dateien können angehängt werden, sobald die Düse gespeichert ist.",
   "mj.has_files": "Dateien angehängt",
   "mj.new": "Neue Düse",
   "mj.no": "Nein",
   "mj.read_only": "Nur Lesezugriff – du darfst diese Tabelle nicht bearbeiten.",
   "mj.reload": "Neu laden",
   "mj.save": "Änderungen speichern",
   "mj.saved": "{n} Änderung(en) gespeichert.",
   "mj.search": "Düse / Bemerkungen suchen…",
   "mj.title": "Düsen",
   "mj.used_hint": "Versuchsserien anzeigen, die diese Düse verwenden",
   "mj.yes": "Ja",
   "my.colour_add": "+ Neue Farbe…",
   "my.dup_ask": "Trotzdem speichern?",
   "my.dup_similar": "Dieses Garn ist \"{name}\" (ID {id}) sehr ähnlich – nur {diff} ist anders (der Rest stimmt überein: {same}).",
   "my.dup_title": "Mögliches doppeltes Garn",
   "my.minstock_locked": "MinStock dürfen nur Superuser ändern.",
   "my.new": "Neues Garn",
   "my.search": "Nach Name filtern…",
   "my.title": "Garne",
   "my.used_hint": "Versuchsserien anzeigen, die dieses Garn verwenden",
   "nav./admin/jets": "Düsen",
   "nav./admin/yarn": "Garne"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Manage Jets & Yarn: the master data",
   "lead": "Manage Jets is the catalogue of all jets with their geometry, Manage Yarn the catalogue of all yarns. Both are the same kind of table: search, filter, edit directly, save. Six scenes with practice.",
   "note": "Re-drawn screen with invented jets, yarns and values – no real geometry, no drawings. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "nowSort": "Sorted – click again to reverse.",
   "nowFilter": "Filtered – the filters work together.",
   "nowSearch": "The search looks in name and remarks.",
   "nowDirty": "Yellow = changed, not saved yet.",
   "nowNothing": "Nothing to save.",
   "nowFindStart": "Type «C» into the search or «1..1.5» into the Air bore filter (then Enter).",
   "nowEditStart": "Change JetType in the drop-down, tick a box or double-click a value. Then Ctrl+S or «Save Changes».",
   "nowSelected": "«{j}» selected.",
   "filesDemo": "Demo: 1 file (content not shown here)",
   "usedDemo": "Used in: 3 trials in 2 series (demo)",
   "nowCopy": "Copy: all values taken over, only the name is empty.",
   "nowCopySaved": "A new jet would be created.",
   "nowFormSaved": "The jet would be saved.",
   "nowFormStart": "Select a row, then «Copy» or «Edit in Form».",
   "nowYarnStart": "Click «New Yarn» and save – TrippleT checks for duplicates.",
   "nowUsed": "The series appear below the yarn; double-click opens one.",
   "nowColour": "«+ Add new colour…» creates a colour; if it is similar to an existing one, TrippleT asks.",
   "nowDup": "A very similar yarn exists already – only the colour differs.",
   "nowDupNo": "Not saved – maybe the existing yarn fits.",
   "nowDupYes": "Saved anyway.",
   "nowColsStart": "Click «Columns…» and change the order.",
   "nowColsSaved": "Layout saved – only for you."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "One table for the master data",
    "text": "Jets and yarns each sit in one big table. At the top search and buttons, on the left the fixed name column, below the filter row. Click the numbers.",
    "steps": [
     "Sidebar → Admin → Jets or Yarn.",
     "Search or filter.",
     "Edit and save – if you may."
    ],
    "tip": "Rights: changing jets needs admin rights (otherwise read-only). Everyone with access edits and creates yarns; MinStock superusers only, deleting admins only.",
    "spots": {
     "search": {
      "n": "1 · Search",
      "d": "For jets in name and remarks, for yarns in the name."
     },
     "buttons": {
      "n": "2 · Buttons",
      "d": "Reload, New, Copy, Edit in Form, Delete, Columns…, Save Changes."
     },
     "frozen": {
      "n": "3 · Fixed column",
      "d": "The name stays on the left when you scroll right."
     },
     "filterrow": {
      "n": "4 · Filter row",
      "d": "One field per column. Text = contains, numbers also <5, >=2 or 1..3."
     },
     "count": {
      "n": "5 · Counter",
      "d": "How many rows the filters leave – out of how many."
     }
    }
   },
   {
    "k": "Find",
    "title": "Search, filter, sort (practice)",
    "text": "Search, filter row and sorting work together. Try: «C» in the search, «1..1.5» for Air bore, a click on a column header.",
    "steps": [
     "Type into the search.",
     "Enter a value or range in the filter field of a column, Enter.",
     "Click a column header = sort."
    ],
    "tip": "For very long tables TrippleT only draws the visible part – the browser search (Ctrl+F) then does not find everything. Use the filter row.",
    "spots": {
     "search": {
      "n": "Search",
      "d": "Part of the name is enough."
     },
     "filterrow": {
      "n": "Filter row",
      "d": "Numbers: <5, >5, <=, >=, or a range 1..3. Text: contains."
     },
     "sort": {
      "n": "Column header",
      "d": "Click = sort, again = reversed."
     }
    }
   },
   {
    "k": "Edit",
    "title": "Edit directly in the table (practice)",
    "text": "You change values right in the cell: lists as a drop-down, yes/no as a tick box, numbers by double-click. Changed cells are yellow until you save.",
    "steps": [
     "Change a value (drop-down, tick box or double-click).",
     "More changes – all stay yellow.",
     "«Save Changes» or Ctrl+S."
    ],
    "tip": "On saving TrippleT checks: list values must exist, numbers must fit – whole-number columns do not accept decimals.",
    "spots": {
     "save": {
      "n": "1 · Save Changes",
      "d": "Saves all yellow cells. Ctrl+S works too."
     },
     "fk": {
      "n": "2 · List",
      "d": "Values from a master list, e.g. jet type – only valid entries can be chosen."
     },
     "bool": {
      "n": "3 · Tick box",
      "d": "Yes/no columns."
     },
     "num": {
      "n": "4 · Number",
      "d": "Double-click, type, Enter. An invalid value is rejected."
     }
    }
   },
   {
    "k": "Form & new",
    "title": "Form, new jet, copy (practice)",
    "text": "For new jets or many changes the form is more convenient. «Copy» takes over all values of a similar jet – only the name is empty.",
    "steps": [
     "Select a row.",
     "«Copy» or «Edit in Form» – or «New Jet».",
     "Adjust the values and save."
    ],
    "tip": "A jet cannot be deleted while it is still used – TrippleT then says where.",
    "spots": {
     "new": {
      "n": "1 · New Jet",
      "d": "Empty form."
     },
     "copy": {
      "n": "2 · Copy",
      "d": "All values of the selected jet, only the name is empty."
     },
     "form": {
      "n": "3 · Edit in Form",
      "d": "All fields of a jet one below the other, plus files and «Used in»."
     },
     "del": {
      "n": "4 · Delete",
      "d": "Deletes the selected row(s) after a question."
     },
     "files": {
      "n": "Files",
      "d": "Images, PDFs, documents of the jet – only after the first save. Drawings are confidential."
     },
     "used": {
      "n": "Used in",
      "d": "In which series and trials the jet occurs."
     }
    }
   },
   {
    "k": "Manage Yarn",
    "title": "What is special about yarns (practice)",
    "text": "Yarns have a few extras: duplicate check, new colours, minimum stock and «Used in». Try «New Yarn» and save.",
    "steps": [
     "«New Yarn» and enter the values.",
     "Save – if an identical or very similar yarn exists, TrippleT asks.",
     "See in UsedInTrial where a yarn was used."
    ],
    "tip": "Right-click Material or yarn type → «Learn more in Knowledge Base» opens the matching fibre or process portrait.",
    "spots": {
     "newyarn": {
      "n": "1 · New Yarn",
      "d": "Form for a new yarn."
     },
     "minstock": {
      "n": "MinStock",
      "d": "Minimum stock – superusers only. Also possible in Yarn Stock."
     },
     "usedin": {
      "n": "UsedInTrial",
      "d": "Number of series with this yarn. Click expands them, double-click opens one."
     },
     "colour": {
      "n": "Colour",
      "d": "«+ Add new colour…» – similar names are recognised so there are no duplicates."
     },
     "dup": {
      "n": "Possible duplicate",
      "d": "An identical or very similar yarn was found. «Yes» saves anyway, «No» cancels."
     }
    }
   },
   {
    "k": "Columns",
    "title": "Arrange and copy columns (practice)",
    "text": "You decide the order of the columns. «Save layout» keeps it for you – the same as in the desktop app.",
    "steps": [
     "Click «Columns…».",
     "Drag columns (or ▲).",
     "«Save layout»."
    ],
    "tip": "Ctrl+C copies selected cells, e.g. for Excel. Below you can jump straight to Jets or Yarn.",
    "spots": {
     "cols": {
      "n": "1 · Columns…",
      "d": "Window to arrange them. Without saving the order only lasts until you leave the page."
     },
     "copytab": {
      "n": "2 · Copy",
      "d": "Select cells and Ctrl+C – they go to the clipboard as a table."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Who may change jets?",
    "a": [
     "Only with admin rights",
     "Everyone",
     "Only superusers",
     "Nobody"
    ],
    "c": 0,
    "e": "Everyone else sees Manage Jets read-only.",
    "sc": 0
   },
   {
    "q": "How do you find all jets with an air bore between 1 and 1.5 mm?",
    "a": [
     "Filter row: 1..1.5",
     "Ctrl+F",
     "Sort by name",
     "Copy"
    ],
    "c": 0,
    "e": "Numbers also know <, >, <=, >=.",
    "sc": 1
   },
   {
    "q": "What does a yellow cell mean?",
    "a": [
     "Changed, not saved yet",
     "Faulty",
     "Locked",
     "Newly created"
    ],
    "c": 0,
    "e": "Ctrl+S or «Save Changes».",
    "sc": 2
   },
   {
    "q": "What does «Copy» do for a jet?",
    "a": [
     "New form with all values, only the name empty",
     "Copies the row to Excel",
     "Deletes the original",
     "Copies the files"
    ],
    "c": 0,
    "e": "Handy for similar jets.",
    "sc": 3
   },
   {
    "q": "You create a yarn that almost exists already. What happens?",
    "a": [
     "TrippleT asks whether to save anyway",
     "It is silently overwritten",
     "Not possible",
     "Both are deleted"
    ],
    "c": 0,
    "e": "The check compares type, material, titer, filaments and colour.",
    "sc": 4
   },
   {
    "q": "Who may change MinStock?",
    "a": [
     "Only superusers",
     "Everyone",
     "Only admins",
     "Nobody"
    ],
    "c": 0,
    "e": "Also possible in Yarn Stock.",
    "sc": 4
   }
  ],
  "app": {
   "adm.clear_filters": "Clear all filters",
   "adm.cols_save": "Save layout",
   "adm.cols_title": "Reorder columns",
   "adm.filter": "Filter",
   "adm.filter_num": "Contains …, or <5, >=2, 1..3",
   "mj.columns": "Columns…",
   "mj.copy": "Copy",
   "mj.count": "{n} of {total} jets",
   "mj.delete": "Delete",
   "mj.edit_form": "Edit in Form",
   "mj.err.bad_value": "Invalid value:",
   "mj.f_copy": "Copy of {name}",
   "mj.f_new": "New Jet",
   "mj.f_save": "Save Jet",
   "mj.file_upload": "Upload file…",
   "mj.files": "Files",
   "mj.files_after_save": "Files can be added once the jet is saved.",
   "mj.has_files": "Files attached",
   "mj.new": "New Jet",
   "mj.no": "No",
   "mj.read_only": "Read-only access – you don't have permission to edit this table.",
   "mj.reload": "Reload",
   "mj.save": "Save Changes",
   "mj.saved": "Saved {n} update(s).",
   "mj.search": "Search jet / remarks…",
   "mj.title": "Jets",
   "mj.used_hint": "Show the trial series that use this jet",
   "mj.yes": "Yes",
   "my.colour_add": "+ Add new colour…",
   "my.dup_ask": "Save anyway?",
   "my.dup_similar": "This yarn is very similar to \"{name}\" (ID {id}) – only {diff} differs (rest matches: {same}).",
   "my.dup_title": "Possible duplicate yarn",
   "my.minstock_locked": "Only superusers may change MinStock.",
   "my.new": "New Yarn",
   "my.search": "Filter by name…",
   "my.title": "Yarn",
   "my.used_hint": "Show the trial series that use this yarn",
   "nav./admin/jets": "Jets",
   "nav./admin/yarn": "Yarn"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Manage Jets & Yarn: los datos maestros",
   "lead": "Manage Jets es el catálogo de todas las boquillas con su geometría, Manage Yarn el catálogo de todos los hilos. Ambos son el mismo tipo de tabla: buscar, filtrar, editar directamente, guardar. Seis escenas con práctica.",
   "note": "Pantalla redibujada con boquillas, hilos y valores inventados – sin geometría real, sin dibujos. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "nowSort": "Ordenado – otro clic invierte el orden.",
   "nowFilter": "Filtrado – los filtros actúan juntos.",
   "nowSearch": "La búsqueda mira en nombre y observaciones.",
   "nowDirty": "Amarillo = cambiado, aún sin guardar.",
   "nowNothing": "Nada que guardar.",
   "nowFindStart": "Escribe «C» en la búsqueda o «1..1.5» en el filtro de Air bore (luego Enter).",
   "nowEditStart": "Cambia JetType en la lista, marca una casilla o haz doble clic en un valor. Luego Ctrl+S o «Guardar cambios».",
   "nowSelected": "«{j}» elegido.",
   "filesDemo": "Demo: 1 archivo (contenido no mostrado aquí)",
   "usedDemo": "Usado en: 3 ensayos en 2 series (demo)",
   "nowCopy": "Copiar: se toman todos los valores, solo el nombre queda vacío.",
   "nowCopySaved": "Se crearía una boquilla nueva.",
   "nowFormSaved": "La boquilla se guardaría.",
   "nowFormStart": "Elige una fila y luego «Copiar» o «Editar en formulario».",
   "nowYarnStart": "Haz clic en «Nuevo hilo» y guarda – TrippleT comprueba duplicados.",
   "nowUsed": "Las series aparecen bajo el hilo; doble clic abre una.",
   "nowColour": "«+ Nuevo color…» crea un color; si se parece a uno existente, TrippleT pregunta.",
   "nowDup": "Ya existe un hilo muy parecido – solo cambia el color.",
   "nowDupNo": "No guardado – quizá sirve el hilo existente.",
   "nowDupYes": "Guardado de todos modos.",
   "nowColsStart": "Haz clic en «Columnas…» y cambia el orden.",
   "nowColsSaved": "Diseño guardado – solo para ti."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "Una tabla para los datos maestros",
    "text": "Boquillas e hilos están cada uno en una tabla grande. Arriba búsqueda y botones, a la izquierda la columna fija del nombre, debajo la fila de filtros. Haz clic en los números.",
    "steps": [
     "Barra lateral → Admin → Toberas o Hilos.",
     "Buscar o filtrar.",
     "Editar y guardar – si tienes permiso."
    ],
    "tip": "Permisos: cambiar boquillas requiere permiso de administrador (si no, solo lectura). Todos con acceso editan y crean hilos; MinStock solo superusuarios, borrar solo administradores.",
    "spots": {
     "search": {
      "n": "1 · Búsqueda",
      "d": "En boquillas en nombre y observaciones, en hilos en el nombre."
     },
     "buttons": {
      "n": "2 · Botones",
      "d": "Recargar, Nuevo, Copiar, Editar en formulario, Eliminar, Columnas…, Guardar cambios."
     },
     "frozen": {
      "n": "3 · Columna fija",
      "d": "El nombre queda a la izquierda al desplazarte a la derecha."
     },
     "filterrow": {
      "n": "4 · Fila de filtros",
      "d": "Un campo por columna. Texto = contiene, números también <5, >=2 o 1..3."
     },
     "count": {
      "n": "5 · Contador",
      "d": "Cuántas filas dejan los filtros – de cuántas."
     }
    }
   },
   {
    "k": "Buscar",
    "title": "Buscar, filtrar, ordenar (práctica)",
    "text": "Búsqueda, fila de filtros y orden actúan juntos. Prueba: «C» en la búsqueda, «1..1.5» en Air bore, un clic en una cabecera.",
    "steps": [
     "Escribe en la búsqueda.",
     "Introduce un valor o rango en el filtro de una columna, Enter.",
     "Clic en una cabecera = ordenar."
    ],
    "tip": "En tablas muy largas TrippleT solo dibuja la parte visible – la búsqueda del navegador (Ctrl+F) no lo encuentra todo. Usa la fila de filtros.",
    "spots": {
     "search": {
      "n": "Búsqueda",
      "d": "Basta con parte del nombre."
     },
     "filterrow": {
      "n": "Fila de filtros",
      "d": "Números: <5, >5, <=, >=, o rango 1..3. Texto: contiene."
     },
     "sort": {
      "n": "Cabecera",
      "d": "Clic = ordenar, otra vez = invertido."
     }
    }
   },
   {
    "k": "Editar",
    "title": "Editar directamente en la tabla (práctica)",
    "text": "Cambias los valores en la celda: listas como desplegable, sí/no como casilla, números con doble clic. Las celdas cambiadas quedan en amarillo hasta guardar.",
    "steps": [
     "Cambia un valor (desplegable, casilla o doble clic).",
     "Más cambios – todos siguen en amarillo.",
     "«Guardar cambios» o Ctrl+S."
    ],
    "tip": "Al guardar TrippleT comprueba: los valores de lista deben existir, los números deben encajar – las columnas de enteros no aceptan decimales.",
    "spots": {
     "save": {
      "n": "1 · Guardar cambios",
      "d": "Guarda todas las celdas amarillas. Ctrl+S también sirve."
     },
     "fk": {
      "n": "2 · Lista",
      "d": "Valores de una lista maestra, p. ej. tipo de boquilla – solo entradas válidas."
     },
     "bool": {
      "n": "3 · Casilla",
      "d": "Columnas sí/no."
     },
     "num": {
      "n": "4 · Número",
      "d": "Doble clic, escribir, Enter. Un valor no válido se rechaza."
     }
    }
   },
   {
    "k": "Formulario y nuevo",
    "title": "Formulario, boquilla nueva, copiar (práctica)",
    "text": "Para boquillas nuevas o muchos cambios el formulario es más cómodo. «Copiar» toma todos los valores de una boquilla parecida – solo el nombre queda vacío.",
    "steps": [
     "Elige una fila.",
     "«Copiar» o «Editar en formulario» – o «Nueva tobera».",
     "Ajusta los valores y guarda."
    ],
    "tip": "Una boquilla no se puede borrar mientras se use – TrippleT dice dónde.",
    "spots": {
     "new": {
      "n": "1 · Nueva tobera",
      "d": "Formulario vacío."
     },
     "copy": {
      "n": "2 · Copiar",
      "d": "Todos los valores de la boquilla elegida, solo el nombre vacío."
     },
     "form": {
      "n": "3 · Editar en formulario",
      "d": "Todos los campos de una boquilla uno debajo de otro, más archivos y «Usado en»."
     },
     "del": {
      "n": "4 · Eliminar",
      "d": "Elimina las filas elegidas tras confirmar."
     },
     "files": {
      "n": "Archivos",
      "d": "Imágenes, PDF, documentos de la boquilla – solo tras guardarla. Los dibujos son confidenciales."
     },
     "used": {
      "n": "Usado en",
      "d": "En qué series y ensayos aparece la boquilla."
     }
    }
   },
   {
    "k": "Manage Yarn",
    "title": "Lo especial de los hilos (práctica)",
    "text": "Los hilos tienen algunos extras: control de duplicados, colores nuevos, stock mínimo y «Usado en». Prueba «Nuevo hilo» y guarda.",
    "steps": [
     "«Nuevo hilo» e introduce los valores.",
     "Guardar – si existe un hilo igual o muy parecido, TrippleT pregunta.",
     "En UsedInTrial ves dónde se usó un hilo."
    ],
    "tip": "Clic derecho en Material o tipo de hilo → «Más en la Knowledge Base» abre el retrato de la fibra o del proceso.",
    "spots": {
     "newyarn": {
      "n": "1 · Nuevo hilo",
      "d": "Formulario para un hilo nuevo."
     },
     "minstock": {
      "n": "MinStock",
      "d": "Stock mínimo – solo superusuarios. También en Yarn Stock."
     },
     "usedin": {
      "n": "UsedInTrial",
      "d": "Número de series con este hilo. Clic las despliega, doble clic abre una."
     },
     "colour": {
      "n": "Color",
      "d": "«+ Nuevo color…» – se reconocen nombres parecidos para evitar duplicados."
     },
     "dup": {
      "n": "Posible duplicado",
      "d": "Se encontró un hilo igual o muy parecido. «Sí» guarda de todos modos, «No» cancela."
     }
    }
   },
   {
    "k": "Columnas",
    "title": "Ordenar y copiar columnas (práctica)",
    "text": "Tú decides el orden de las columnas. «Guardar diseño» lo recuerda para ti – igual que en el escritorio.",
    "steps": [
     "Haz clic en «Columnas…».",
     "Arrastra columnas (o ▲).",
     "«Guardar diseño»."
    ],
    "tip": "Ctrl+C copia las celdas elegidas, p. ej. para Excel. Abajo puedes ir directamente a Jets o Yarn.",
    "spots": {
     "cols": {
      "n": "1 · Columnas…",
      "d": "Ventana para ordenarlas. Sin guardar, el orden dura hasta salir de la página."
     },
     "copytab": {
      "n": "2 · Copiar",
      "d": "Elige celdas y Ctrl+C – van al portapapeles como tabla."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Quién puede cambiar boquillas?",
    "a": [
     "Solo con permiso de administrador",
     "Todos",
     "Solo superusuarios",
     "Nadie"
    ],
    "c": 0,
    "e": "Los demás ven Manage Jets solo en lectura.",
    "sc": 0
   },
   {
    "q": "¿Cómo encuentras todas las boquillas con Air bore entre 1 y 1.5 mm?",
    "a": [
     "Fila de filtros: 1..1.5",
     "Ctrl+F",
     "Ordenar por nombre",
     "Copiar"
    ],
    "c": 0,
    "e": "Los números también admiten <, >, <=, >=.",
    "sc": 1
   },
   {
    "q": "¿Qué significa una celda amarilla?",
    "a": [
     "Cambiada, aún sin guardar",
     "Errónea",
     "Bloqueada",
     "Recién creada"
    ],
    "c": 0,
    "e": "Ctrl+S o «Guardar cambios».",
    "sc": 2
   },
   {
    "q": "¿Qué hace «Copiar» en una boquilla?",
    "a": [
     "Formulario nuevo con todos los valores, solo el nombre vacío",
     "Copia la fila a Excel",
     "Borra el original",
     "Copia los archivos"
    ],
    "c": 0,
    "e": "Útil para boquillas parecidas.",
    "sc": 3
   },
   {
    "q": "Creas un hilo que casi ya existe. ¿Qué pasa?",
    "a": [
     "TrippleT pregunta si guardar de todos modos",
     "Se sobrescribe sin aviso",
     "No es posible",
     "Se borran ambos"
    ],
    "c": 0,
    "e": "El control compara tipo, material, título, filamentos y color.",
    "sc": 4
   },
   {
    "q": "¿Quién puede cambiar MinStock?",
    "a": [
     "Solo superusuarios",
     "Todos",
     "Solo administradores",
     "Nadie"
    ],
    "c": 0,
    "e": "También en Yarn Stock.",
    "sc": 4
   }
  ],
  "app": {
   "adm.clear_filters": "Borrar todos los filtros",
   "adm.cols_save": "Guardar diseño",
   "adm.cols_title": "Ordenar columnas",
   "adm.filter": "Filtro",
   "adm.filter_num": "Contiene …, o <5, >=2, 1..3",
   "mj.columns": "Columnas…",
   "mj.copy": "Copiar",
   "mj.count": "{n} de {total} toberas",
   "mj.delete": "Eliminar",
   "mj.edit_form": "Editar en formulario",
   "mj.err.bad_value": "Valor no válido:",
   "mj.f_copy": "Copia de {name}",
   "mj.f_new": "Nueva tobera",
   "mj.f_save": "Guardar tobera",
   "mj.file_upload": "Subir archivo…",
   "mj.files": "Archivos",
   "mj.files_after_save": "Se pueden adjuntar archivos cuando la tobera esté guardada.",
   "mj.has_files": "Archivos adjuntos",
   "mj.new": "Nueva tobera",
   "mj.no": "No",
   "mj.read_only": "Solo lectura: no tienes permiso para editar esta tabla.",
   "mj.reload": "Recargar",
   "mj.save": "Guardar cambios",
   "mj.saved": "{n} cambio(s) guardado(s).",
   "mj.search": "Buscar tobera / observaciones…",
   "mj.title": "Toberas",
   "mj.used_hint": "Mostrar las series de ensayo que usan esta tobera",
   "mj.yes": "Sí",
   "my.colour_add": "+ Nuevo color…",
   "my.dup_ask": "¿Guardar de todos modos?",
   "my.dup_similar": "Este hilo es muy parecido a \"{name}\" (ID {id}) – solo cambia {diff} (el resto coincide: {same}).",
   "my.dup_title": "Posible hilo duplicado",
   "my.minstock_locked": "Solo los superusuarios pueden cambiar MinStock.",
   "my.new": "Nuevo hilo",
   "my.search": "Filtrar por nombre…",
   "my.title": "Hilos",
   "my.used_hint": "Mostrar las series de ensayo que usan este hilo",
   "nav./admin/jets": "Toberas",
   "nav./admin/yarn": "Hilos"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "Manage Jets & Yarn：主数据",
   "lead": "Manage Jets 是所有喷嘴及其几何参数的目录，Manage Yarn 是所有纱线的目录。两者是同一种表格：搜索、筛选、直接编辑、保存。六个场景，含练习。",
   "note": "按界面重绘，喷嘴、纱线和数值均为虚构——没有真实几何参数，没有图纸。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "nowSort": "已排序——再次点击可倒序。",
   "nowFilter": "已筛选——各筛选同时生效。",
   "nowSearch": "搜索会查找名称和备注。",
   "nowDirty": "黄色 = 已修改，尚未保存。",
   "nowNothing": "没有需要保存的内容。",
   "nowFindStart": "在搜索框输入「C」，或在 Air bore 筛选中输入「1..1.5」（然后按 Enter）。",
   "nowEditStart": "在下拉框中修改 JetType、勾选复选框或双击某个值。然后按 Ctrl+S 或「保存更改」。",
   "nowSelected": "已选择「{j}」。",
   "filesDemo": "演示：1 个文件（此处不显示内容）",
   "usedDemo": "使用于：2 个系列中的 3 个试验（演示）",
   "nowCopy": "复制：所有数值已带入，只有名称为空。",
   "nowCopySaved": "此时会创建新喷嘴。",
   "nowFormSaved": "此时会保存喷嘴。",
   "nowFormStart": "选择一行，然后点「复制」或「在表单中编辑」。",
   "nowYarnStart": "点击「新纱线」并保存——TrippleT 会检查重复。",
   "nowUsed": "系列显示在纱线下方；双击可打开。",
   "nowColour": "「+ 添加新颜色…」会创建颜色；如果与已有颜色相似，TrippleT 会询问。",
   "nowDup": "已有非常相似的纱线——只有颜色不同。",
   "nowDupNo": "未保存——也许现有纱线就可以用。",
   "nowDupYes": "仍然保存了。",
   "nowColsStart": "点击「列…」并修改顺序。",
   "nowColsSaved": "布局已保存——只对你有效。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "一张表管理主数据",
    "text": "喷嘴和纱线各在一张大表中。上方是搜索和按钮，左侧是固定的名称列，下面是筛选行。点击数字。",
    "steps": [
     "侧边栏 → 管理 → 喷嘴 或 纱线。",
     "搜索或筛选。",
     "编辑并保存——如果你有权限。"
    ],
    "tip": "权限：修改喷嘴需要管理员权限（否则只读）。所有有访问权限的人都可以编辑和新建纱线；MinStock 仅限超级用户，删除仅限管理员。",
    "spots": {
     "search": {
      "n": "1 · 搜索",
      "d": "喷嘴在名称和备注中搜索，纱线在名称中搜索。"
     },
     "buttons": {
      "n": "2 · 按钮",
      "d": "重新加载、新建、复制、在表单中编辑、删除、列…、保存更改。"
     },
     "frozen": {
      "n": "3 · 固定列",
      "d": "向右滚动时名称仍固定在左侧。"
     },
     "filterrow": {
      "n": "4 · 筛选行",
      "d": "每列一个输入框。文本 = 包含，数字还可用 <5、>=2 或 1..3。"
     },
     "count": {
      "n": "5 · 计数",
      "d": "筛选后剩下多少行 / 总行数。"
     }
    }
   },
   {
    "k": "查找",
    "title": "搜索、筛选、排序（练习）",
    "text": "搜索、筛选行和排序同时生效。试试：在搜索中输入「C」、在 Air bore 中输入「1..1.5」、点击列标题。",
    "steps": [
     "在搜索框中输入。",
     "在某列的筛选框中输入值或范围，按 Enter。",
     "点击列标题 = 排序。"
    ],
    "tip": "表格很长时 TrippleT 只绘制可见部分——浏览器搜索（Ctrl+F）就找不全。请使用筛选行。",
    "spots": {
     "search": {
      "n": "搜索",
      "d": "输入名称的一部分即可。"
     },
     "filterrow": {
      "n": "筛选行",
      "d": "数字：<5、>5、<=、>=，或范围 1..3。文本：包含。"
     },
     "sort": {
      "n": "列标题",
      "d": "点击 = 排序，再点 = 倒序。"
     }
    }
   },
   {
    "k": "编辑",
    "title": "直接在表格中编辑（练习）",
    "text": "直接在单元格中修改数值：列表用下拉框，是/否用复选框，数字双击编辑。修改过的单元格在保存前显示为黄色。",
    "steps": [
     "修改一个值（下拉框、复选框或双击）。",
     "继续修改——都保持黄色。",
     "「保存更改」或 Ctrl+S。"
    ],
    "tip": "保存时 TrippleT 会检查：列表值必须存在，数字必须符合——整数列不接受小数。",
    "spots": {
     "save": {
      "n": "1 · 保存更改",
      "d": "保存所有黄色单元格。也可按 Ctrl+S。"
     },
     "fk": {
      "n": "2 · 列表",
      "d": "来自主数据列表的值，例如喷嘴类型——只能选择有效条目。"
     },
     "bool": {
      "n": "3 · 复选框",
      "d": "是/否列。"
     },
     "num": {
      "n": "4 · 数字",
      "d": "双击、输入、Enter。无效值会被拒绝。"
     }
    }
   },
   {
    "k": "表单和新建",
    "title": "表单、新建喷嘴、复制（练习）",
    "text": "新建喷嘴或大量修改时用表单更方便。「复制」会带入相似喷嘴的所有数值——只有名称为空。",
    "steps": [
     "选择一行。",
     "「复制」或「在表单中编辑」——或「新喷嘴」。",
     "调整数值并保存。"
    ],
    "tip": "喷嘴仍在使用时无法删除——TrippleT 会说明在哪里使用。",
    "spots": {
     "new": {
      "n": "1 · 新喷嘴",
      "d": "空白表单。"
     },
     "copy": {
      "n": "2 · 复制",
      "d": "所选喷嘴的全部数值，只有名称为空。"
     },
     "form": {
      "n": "3 · 在表单中编辑",
      "d": "喷嘴的所有字段逐行显示，另有文件和「使用于」。"
     },
     "del": {
      "n": "4 · 删除",
      "d": "确认后删除所选行。"
     },
     "files": {
      "n": "文件",
      "d": "喷嘴的图片、PDF、文档——首次保存后才能添加。图纸属于机密。"
     },
     "used": {
      "n": "使用于",
      "d": "该喷嘴出现在哪些系列和试验中。"
     }
    }
   },
   {
    "k": "Manage Yarn",
    "title": "纱线的特别之处（练习）",
    "text": "纱线有几项额外功能：重复检查、新颜色、最低库存和「使用于」。试试「新纱线」并保存。",
    "steps": [
     "「新纱线」并填写数值。",
     "保存——如果已有相同或非常相似的纱线，TrippleT 会询问。",
     "在 UsedInTrial 中查看纱线在哪里使用过。"
    ],
    "tip": "右键点击 Material 或纱线类型 → 「在知识库中了解更多」会打开相应的纤维或工艺介绍。",
    "spots": {
     "newyarn": {
      "n": "1 · 新纱线",
      "d": "新纱线的表单。"
     },
     "minstock": {
      "n": "MinStock",
      "d": "最低库存——仅限超级用户。也可在 Yarn Stock 中设置。"
     },
     "usedin": {
      "n": "UsedInTrial",
      "d": "使用该纱线的系列数。点击展开，双击打开。"
     },
     "colour": {
      "n": "颜色",
      "d": "「+ 添加新颜色…」——会识别相似名称，避免重复。"
     },
     "dup": {
      "n": "可能重复",
      "d": "找到相同或非常相似的纱线。「是」仍然保存，「否」取消。"
     }
    }
   },
   {
    "k": "列",
    "title": "排列和复制列（练习）",
    "text": "列的顺序由你决定。「保存布局」会为你记住——与桌面版相同。",
    "steps": [
     "点击「列…」。",
     "拖动列（或 ▲）。",
     "「保存布局」。"
    ],
    "tip": "Ctrl+C 复制所选单元格，例如粘贴到 Excel。下方可以直接跳转到 Jets 或 Yarn。",
    "spots": {
     "cols": {
      "n": "1 · 列…",
      "d": "排列列的窗口。不保存时，顺序只在离开页面前有效。"
     },
     "copytab": {
      "n": "2 · 复制",
      "d": "选择单元格并按 Ctrl+C——以表格形式放入剪贴板。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "谁可以修改喷嘴？",
    "a": [
     "只有管理员权限",
     "所有人",
     "仅超级用户",
     "没有人"
    ],
    "c": 0,
    "e": "其他人只能只读查看 Manage Jets。",
    "sc": 0
   },
   {
    "q": "如何找到 Air bore 在 1 到 1.5 mm 之间的所有喷嘴？",
    "a": [
     "筛选行：1..1.5",
     "Ctrl+F",
     "按名称排序",
     "复制"
    ],
    "c": 0,
    "e": "数字也支持 <、>、<=、>=。",
    "sc": 1
   },
   {
    "q": "黄色单元格表示什么？",
    "a": [
     "已修改，尚未保存",
     "有错误",
     "已锁定",
     "新建的"
    ],
    "c": 0,
    "e": "按 Ctrl+S 或「保存更改」。",
    "sc": 2
   },
   {
    "q": "喷嘴的「复制」做什么？",
    "a": [
     "打开带全部数值的新表单，只有名称为空",
     "把行复制到 Excel",
     "删除原记录",
     "复制文件"
    ],
    "c": 0,
    "e": "适合相似的喷嘴。",
    "sc": 3
   },
   {
    "q": "你新建的纱线几乎已经存在。会怎样？",
    "a": [
     "TrippleT 询问是否仍要保存",
     "被悄悄覆盖",
     "无法保存",
     "两个都被删除"
    ],
    "c": 0,
    "e": "检查会比较类型、材料、纤度、单丝数和颜色。",
    "sc": 4
   },
   {
    "q": "谁可以修改 MinStock？",
    "a": [
     "仅超级用户",
     "所有人",
     "仅管理员",
     "没有人"
    ],
    "c": 0,
    "e": "也可在 Yarn Stock 中设置。",
    "sc": 4
   }
  ],
  "app": {
   "adm.clear_filters": "清除所有筛选",
   "adm.cols_save": "保存布局",
   "adm.cols_title": "调整列顺序",
   "adm.filter": "筛选",
   "adm.filter_num": "包含 …，或 <5、>=2、1..3",
   "mj.columns": "列…",
   "mj.copy": "复制",
   "mj.count": "{total} 个喷嘴中的 {n} 个",
   "mj.delete": "删除",
   "mj.edit_form": "在表单中编辑",
   "mj.err.bad_value": "无效值：",
   "mj.f_copy": "{name} 的副本",
   "mj.f_new": "新喷嘴",
   "mj.f_save": "保存喷嘴",
   "mj.file_upload": "上传文件…",
   "mj.files": "文件",
   "mj.files_after_save": "保存喷嘴后即可添加文件。",
   "mj.has_files": "已附加文件",
   "mj.new": "新喷嘴",
   "mj.no": "否",
   "mj.read_only": "只读访问 – 您无权编辑此表。",
   "mj.reload": "重新加载",
   "mj.save": "保存更改",
   "mj.saved": "已保存 {n} 项更新。",
   "mj.search": "搜索喷嘴 / 备注…",
   "mj.title": "喷嘴",
   "mj.used_hint": "显示使用此喷嘴的试验系列",
   "mj.yes": "是",
   "my.colour_add": "+ 添加新颜色…",
   "my.dup_ask": "仍要保存吗？",
   "my.dup_similar": "此纱线与“{name}”（ID {id}）非常相似 – 仅 {diff} 不同（其余相同：{same}）。",
   "my.dup_title": "可能重复的纱线",
   "my.minstock_locked": "只有超级用户可以修改 MinStock。",
   "my.new": "新纱线",
   "my.search": "按名称筛选…",
   "my.title": "纱线",
   "my.used_hint": "显示使用此纱线的试验系列",
   "nav./admin/jets": "喷嘴",
   "nav./admin/yarn": "纱线"
  }
 }
};
