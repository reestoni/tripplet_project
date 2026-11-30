window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Neues Experiment anlegen",
   "lead": "Mit Create Experiment legst du ein neues Experiment, eine weitere Serie, zusätzliche Versuche oder Labormaschinen an. Du arbeitest die Reiter von links nach rechts ab – ein grüner Punkt zeigt, dass ein Reiter vollständig ist. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundenen Garnen, Düsen und Maschinen. In diesem Tutorial wird nichts angelegt oder gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "modesHead": [
    "Was",
    "Wo",
    "Wozu"
   ],
   "modesVia": [
    "Seitenleiste → Neues Experiment",
    "Seitenleiste → Versuchsserie hinzufügen, oder Rechtsklick auf eine Serie → Versuchsserie kopieren…",
    "Show Experiment → Knopf +T",
    "Seitenleiste → Labormaschinen hinzufügen"
   ],
   "modesWhat": [
    "Neues Experiment mit erster Serie und ihren Versuchen",
    "Neue Serie in einem bestehenden Experiment",
    "Weitere Versuche in einer bestehenden Serie",
    "Labormaschinen für gewählte Versuche einer Serie"
   ],
   "platesNote": "Wie viele Versuche? Jede Platte jeder Düsenzeile wird ein Versuch. Zwei Düsen mit je 3 Platten ergeben 6 Versuche.",
   "nowGeneral": "Wähle Produktgruppe und Auftragsart und gib einen Seriennamen ein: Der Punkt am Reiter wird grün.",
   "nowGeneralOk": "Reiter «Allgemein» vollständig – der Punkt ist grün.",
   "nowRequest": "Mit einer Experiment-Anfrage werden passende Felder vorbelegt; das Projekt kommt aus der Anfrage.",
   "nowMaterial": "Wähle links ein Garn (oder suche es), dann «+ Garn hinzufügen».",
   "nowYarn": "«{y}» gewählt. Jetzt Anzahl Enden und Garnverwendung setzen, dann +.",
   "nowPickYarn": "Wähle zuerst links ein Garn.",
   "nowPly": "Die Ply steht jetzt in der Tabelle, mit ihrer Nummer.",
   "nowJetStart": "Wähle Gehäuse und Düse, Anzahl Platten und Druck, dann «+ Düse hinzufügen». Der Zähler zeigt die Versuche.",
   "nowJet": "Jetzt {n} Versuch(e): jede Platte ist ein Versuch.",
   "nowSelRow": "Klicke zuerst eine Zeile an.",
   "nowMachineStart": "Wähle die Maschine: Ihre Felder erscheinen. Dann Labormaschinen hinzufügen und speichern.",
   "nowMachine": "Die Felder der Maschine erscheinen – ausfüllen.",
   "nowJoker": "Joker-Maschine: Die Serie startet immer im Backlog, die echte Maschine wählst du später.",
   "nowSaved": "Alle Punkte grün: Jetzt würde gespeichert und die Experiment-Nummer vergeben.",
   "nowAll": "Alle Versuche gewählt."
  },
  "scenes": [
   {
    "k": "Vier Wege",
    "title": "Vier Wege, ein Bildschirm",
    "text": "Neues Experiment, neue Serie, neue Versuche, neue Labormaschinen: Alles läuft über denselben Bildschirm, nur der Einstieg ist anders. Klicke auf eine Zeile.",
    "steps": [
     "Neues Experiment: ganz neu, mit erster Serie.",
     "Versuchsserie hinzufügen: in ein bestehendes Experiment.",
     "+T und Labormaschinen: eine bestehende Serie ergänzen."
    ],
    "tip": "Am schnellsten zu einer ähnlichen Serie: Rechtsklick auf die Serie → «Versuchsserie kopieren…». Dann ist schon alles vorbelegt.",
    "spots": {
     "m_create": {
      "n": "1 · Neues Experiment",
      "d": "Neues Experiment mit erster Serie und ihren Versuchen. Die Experiment-Nummer wird beim Speichern vergeben."
     },
     "m_series": {
      "n": "2 · Versuchsserie hinzufügen",
      "d": "Neue Serie in einem bestehenden Experiment. Auch über «Versuchsserie kopieren…» im Rechtsklick-Menü."
     },
     "m_trials": {
      "n": "3 · Versuche hinzufügen",
      "d": "In Show Experiment der Knopf +T. Experiment, Serie und Maschine sind fest; neue Versuche kommen hinten dazu."
     },
     "m_lab": {
      "n": "4 · Labormaschinen hinzufügen",
      "d": "Für bestehende Versuche Labortests planen, z. B. Itemat oder Statimat."
     },
     "trialsrule": {
      "n": "Wie viele Versuche?",
      "d": "Jede Platte jeder Düsenzeile wird ein Versuch."
     }
    }
   },
   {
    "k": "Allgemein",
    "title": "Reiter «Allgemein» (Übung)",
    "text": "Hier legst du fest, wozu das Experiment gehört und wie die Serie heisst. Probier es aus: Wähle Produktgruppe und Auftragsart und tippe einen Namen.",
    "steps": [
     "Produktgruppe und Auftragsart wählen.",
     "Optional Experiment-Anfrage und Projekt.",
     "Seriennamen, Backlog-Status und Priorität eintragen."
    ],
    "tip": "Die Experiment-Nummer musst du nicht eintragen – TrippleT vergibt sie beim Speichern.",
    "spots": {
     "tabs": {
      "n": "1 · Reiter mit Punkt",
      "d": "Allgemein, Material, Düse, Maschine, Labormaschinen. Grüner Punkt = vollständig. Erst wenn alle grün sind, geht Speichern."
     },
     "pgot": {
      "n": "2 · Produktgruppe und Auftragsart",
      "d": "Ordnen das Experiment ein; daraus entsteht die Experiment-Nummer."
     },
     "number": {
      "n": "3 · Experiment-Nummer",
      "d": "Wird automatisch vergeben."
     },
     "request": {
      "n": "4 · Experiment-Anfrage",
      "d": "Gehört das Experiment zu einer Anfrage, wähle sie: Passende Felder werden vorbelegt, das Projekt kommt aus der Anfrage."
     },
     "name": {
      "n": "5 · Serienname",
      "d": "Ein kurzer, sprechender Name. Er steht später auf der Backlog-Karte."
     },
     "save": {
      "n": "6 · Speichern",
      "d": "Geht erst, wenn alle Reiter vollständig sind. Sonst sagt TrippleT, was fehlt."
     }
    }
   },
   {
    "k": "Material",
    "title": "Reiter «Material»: Garne als Plies (Übung)",
    "text": "Jedes Garn wird eine Ply. Probier es aus: Klicke links ein Garn an, setze die Enden und klicke «+ Garn hinzufügen».",
    "steps": [
     "Garn im Katalog links wählen – oder oben suchen (alle Gruppen).",
     "Anzahl Enden und Garnverwendung setzen.",
     "«+ Garn hinzufügen»: Die Ply erscheint in der Tabelle."
    ],
    "tip": "Grüne Spule = an Lager (Klick zeigt die Lagerplätze), durchgestrichen = nichts an Lager. Eine Zeile entfernst du mit der Entf-Taste.",
    "spots": {
     "search": {
      "n": "1 · Suche",
      "d": "Sucht in allen Gruppen. Enter wählt den ersten Treffer."
     },
     "tree": {
      "n": "2 · Garnkatalog",
      "d": "Garne nach Art gruppiert. Das Symbol dahinter zeigt, ob Spulen an Lager sind."
     },
     "ends": {
      "n": "3 · Anzahl Enden",
      "d": "Wie oft das Garn verwendet wird."
     },
     "add": {
      "n": "4 · + Garn hinzufügen",
      "d": "Fügt die Ply hinzu. Auf Wunsch wählst du danach die Spule aus dem Lager."
     },
     "trialply": {
      "n": "5 · + Versuch",
      "d": "Nimmt statt eines Katalog-Garns das Ergebnis eines bestehenden Versuchs als Eingang, z. B. ein Halbfabrikat von einer anderen Maschine."
     },
     "plies": {
      "n": "6 · Ply-Tabelle",
      "d": "Die Plies der Serie mit Nummer, Verwendung und Spule."
     }
    }
   },
   {
    "k": "Düsen",
    "title": "Reiter «Düse»: daraus werden Versuche (Übung)",
    "text": "Jede Düsenzeile mit ihren Platten ergibt Versuche. Probier es aus: Füge zwei Düsen hinzu und schau auf den Zähler.",
    "steps": [
     "Gehäuse und Düse wählen (Suche über alle Gruppen).",
     "Anzahl Platten, Plattennummern und Luftdruck eintragen.",
     "«+ Düse hinzufügen». Für weitere Düsen wiederholen."
    ],
    "tip": "Zeilen lassen sich mit der Maus in eine andere Reihenfolge ziehen und mit «Auswahl kopieren» verdoppeln.",
    "spots": {
     "jetrow": {
      "n": "1 · Eingabezeile",
      "d": "Gehäuse, Düse, Anzahl Platten, Plattennummern (z. B. 1, 2) und Luftdruck in bar."
     },
     "addjet": {
      "n": "2 · + Düse hinzufügen",
      "d": "Übernimmt die Zeile in die Tabelle."
     },
     "count": {
      "n": "3 · Versuche",
      "d": "Summe aller Platten aller Zeilen = so viele Versuche entstehen."
     },
     "copysel": {
      "n": "4 · Auswahl kopieren",
      "d": "Verdoppelt die gewählte Zeile, z. B. um nur den Druck zu ändern."
     }
    }
   },
   {
    "k": "Maschine & Labor",
    "title": "Maschine, Labormaschinen und Speichern (Übung)",
    "text": "Wähle die Maschine: Ihre Felder erscheinen. Dann planst du die Labortests. Wenn alle Punkte grün sind, klicke auf Speichern.",
    "steps": [
     "Maschine wählen und ihre Felder ausfüllen.",
     "Labormaschine wählen, falls angeboten Zusatzwert (z. B. Spannung bei Itemat), dann +.",
     "Speichern."
    ],
    "tip": "Joker-Maschine: wenn die echte Maschine noch nicht feststeht. Die Serie startet dann im Backlog; die Maschine wird beim Übernehmen gewählt.",
    "spots": {
     "machine": {
      "n": "1 · Maschine",
      "d": "Bestimmt, welche Felder es gibt. Joker = Platzhalter, wenn noch offen."
     },
     "lab": {
      "n": "2 · Labormaschine",
      "d": "Welche Labortests geplant sind. Für jeden Versuch entsteht eine Zeile in dieser Labortabelle."
     },
     "additional": {
      "n": "3 · Zusatzwert",
      "d": "Z. B. die Spannungen bei Itemat (0.0, 0.3, 0.6 cN/dtex). Die 0.0-Variante kann erst weg, wenn die anderen weg sind."
     },
     "save": {
      "n": "4 · Speichern",
      "d": "Legt alles an und vergibt die Experiment-Nummer. Danach findest du die Serie im Backlog."
     }
    }
   },
   {
    "k": "Ergänzen",
    "title": "Eine bestehende Serie ergänzen",
    "text": "Für «Labormaschinen hinzufügen» wählst du Experiment und Serie, hakst die Versuche an und fügst die Labormaschinen hinzu. Probier «Alle auswählen».",
    "steps": [
     "Experiment und Serie wählen.",
     "Versuche anhaken (oder «Alle auswählen»).",
     "Labormaschinen hinzufügen und speichern."
    ],
    "tip": "Unten kannst du direkt zu «Labormaschinen hinzufügen» springen.",
    "spots": {
     "exp": {
      "n": "1 · Experiment und Serie",
      "d": "Die Serie, die du ergänzen willst."
     },
     "tick": {
      "n": "2 · Versuche wählen",
      "d": "Nur die angehakten Versuche bekommen die Labormaschinen. Schon vorhandene werden übersprungen."
     },
     "addtrials": {
      "n": "3 · Versuche hinzufügen (+T)",
      "d": "Über +T in Show Experiment: Experiment, Serie und Maschine sind fest. Neue Plies kommen nach den bestehenden; ein Garn behält seine Ply-Nummer."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Zwei Düsen mit je 3 Platten: Wie viele Versuche entstehen?",
    "a": [
     "6",
     "2",
     "3",
     "1"
    ],
    "c": 0,
    "e": "Jede Platte jeder Düsenzeile ist ein Versuch: 2 × 3 = 6.",
    "sc": 3
   },
   {
    "q": "Was zeigt der grüne Punkt an einem Reiter?",
    "a": [
     "Der Reiter ist vollständig",
     "Der Reiter ist gespeichert",
     "Es gibt einen Fehler",
     "Der Reiter ist optional"
    ],
    "c": 0,
    "e": "Speichern geht erst, wenn alle Punkte grün sind.",
    "sc": 1
   },
   {
    "q": "Wie kommt die Experiment-Nummer zustande?",
    "a": [
     "TrippleT vergibt sie beim Speichern",
     "Du tippst sie ein",
     "Sie kommt aus dem Garn",
     "Sie ist das Datum"
    ],
    "c": 0,
    "e": "Sie wird automatisch vergeben.",
    "sc": 1
   },
   {
    "q": "Wie fügst du weitere Versuche zu einer bestehenden Serie hinzu?",
    "a": [
     "In Show Experiment auf +T",
     "Neues Experiment anlegen",
     "Im Backlog ziehen",
     "Mit F5"
    ],
    "c": 0,
    "e": "+T öffnet Create Experiment für genau diese Serie.",
    "sc": 0
   },
   {
    "q": "Was bedeutet eine durchgestrichene Spule neben einem Garn?",
    "a": [
     "Nichts an Lager",
     "Garn gesperrt",
     "Garn gelöscht",
     "Garn ist ein Halbfabrikat"
    ],
    "c": 0,
    "e": "Grüne Spule = an Lager, durchgestrichen = keine Spule an Lager.",
    "sc": 2
   },
   {
    "q": "Wann nimmst du die Joker-Maschine?",
    "a": [
     "Wenn die echte Maschine noch nicht feststeht",
     "Immer bei ATY",
     "Für Labortests",
     "Nie"
    ],
    "c": 0,
    "e": "Die Serie startet dann im Backlog; die Maschine wird beim Übernehmen gewählt.",
    "sc": 4
   }
  ],
  "app": {
   "ce.addJet": "Düse hinzufügen",
   "ce.addLab": "Hinzufügen",
   "ce.addTrialsHint": "Experiment, Serie und Maschine stehen fest. Neue Plies zählen nach den Plies der Serie weiter; ein Garn behält seine Ply-Nummer.",
   "ce.addYarn": "Garn hinzufügen",
   "ce.additional": "Zusatzangabe",
   "ce.backlogStatus": "Backlog-Status",
   "ce.copySel": "Markierte kopieren",
   "ce.ends": "Anzahl Enden",
   "ce.existingExp": "Bestehendes Experiment",
   "ce.existingSeries": "Bestehende Versuchsserie",
   "ce.fillAll": "Bitte alle Reiter korrekt ausfüllen.",
   "ce.housing": "Housing",
   "ce.inStockClick": "Spulen am Lager – klicken, um die Lagerplätze zu sehen",
   "ce.jet": "Düse",
   "ce.labMachine": "Labormaschine",
   "ce.machine": "Maschine",
   "ce.material": "Material",
   "ce.nPlates": "Anzahl Platten",
   "ce.notInStock": "Keine Spule am Lager",
   "ce.number": "Experimentnummer",
   "ce.numberAuto": "wird automatisch vergeben (000)",
   "ce.ot": "Bestellungstyp",
   "ce.pg": "Produktgruppe",
   "ce.plates": "Düsenplatte(n)",
   "ce.pressure": "Luftdruck (bar)",
   "ce.prio": "Priorität",
   "ce.project": "Projekt",
   "ce.remove": "Entfernen",
   "ce.request": "Experiment Request",
   "ce.requestNone": "— bitte Experiment Request wählen —",
   "ce.save": "Speichern",
   "ce.searchJet": "Düse suchen (alle Gruppen)…",
   "ce.searchMaterial": "Material suchen (alle Gruppen)…",
   "ce.selectAll": "Alle wählen",
   "ce.seriesName": "Serienname",
   "ce.spool": "Spule",
   "ce.tab.general": "Allgemein",
   "ce.tab.jet": "Düse",
   "ce.tab.lab": "Labormaschinen",
   "ce.tab.machine": "Maschine",
   "ce.tab.material": "Material",
   "ce.tension": "Spannung",
   "ce.title.addlab": "Labormaschinen hinzufügen",
   "ce.title.addseries": "Versuchsserie hinzufügen",
   "ce.title.addtrials": "Versuche hinzufügen",
   "ce.title.create": "Neues Experiment",
   "ce.trialPly": "Versuch",
   "ce.trials": "Versuche",
   "ce.yarnUse": "Garnverwendung",
   "nav./experiments/new": "Neues Experiment",
   "nav./lab-machines/new": "Labormaschinen hinzufügen",
   "nav./series/new": "Versuchsserie hinzufügen",
   "sa.copySeries": "Versuchsserie kopieren…",
   "status.1": "Backlog",
   "status.2": "In Arbeit",
   "tl.addTrials": "Versuche hinzufügen (neue Versuche in dieser Serie)"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Create a new experiment",
   "lead": "With Create Experiment you set up a new experiment, another series, additional trials or lab machines. Work through the tabs from left to right – a green dot shows that a tab is complete. Six scenes with practice.",
   "note": "Re-drawn screen with invented yarns, jets and machines. Nothing is created or saved in this tutorial.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "modesHead": [
    "What",
    "Where",
    "What for"
   ],
   "modesVia": [
    "Sidebar → New Experiment",
    "Sidebar → Add Trial Series, or right-click a series → Copy trial series…",
    "Show Experiment → button +T",
    "Sidebar → Add Lab Machines"
   ],
   "modesWhat": [
    "New experiment with its first series and trials",
    "New series in an existing experiment",
    "More trials in an existing series",
    "Lab machines for chosen trials of a series"
   ],
   "platesNote": "How many trials? Every plate of every jet row becomes one trial. Two jets with 3 plates each give 6 trials.",
   "nowGeneral": "Choose product group and order type and type a series name: the dot on the tab turns green.",
   "nowGeneralOk": "Tab «General» complete – the dot is green.",
   "nowRequest": "With an experiment request matching fields are filled in; the project comes from the request.",
   "nowMaterial": "Choose a yarn on the left (or search for it), then «+ Add yarn».",
   "nowYarn": "«{y}» chosen. Now set the number of ends and the yarn use, then +.",
   "nowPickYarn": "Choose a yarn on the left first.",
   "nowPly": "The ply is now in the table, with its number.",
   "nowJetStart": "Choose housing and jet, number of plates and pressure, then «+ Add jet». The counter shows the trials.",
   "nowJet": "Now {n} trial(s): every plate is one trial.",
   "nowSelRow": "Click a row first.",
   "nowMachineStart": "Choose the machine: its fields appear. Then add lab machines and save.",
   "nowMachine": "The fields of the machine appear – fill them in.",
   "nowJoker": "Joker machine: the series always starts in the Backlog, you choose the real machine later.",
   "nowSaved": "All dots green: now it would be saved and the experiment number assigned.",
   "nowAll": "All trials selected."
  },
  "scenes": [
   {
    "k": "Four ways",
    "title": "Four ways, one screen",
    "text": "New experiment, new series, new trials, new lab machines: all go through the same screen, only the way in differs. Click a row.",
    "steps": [
     "New Experiment: brand new, with its first series.",
     "Add Trial Series: into an existing experiment.",
     "+T and lab machines: extend an existing series."
    ],
    "tip": "Fastest way to a similar series: right-click the series → «Copy trial series…». Everything is already filled in.",
    "spots": {
     "m_create": {
      "n": "1 · New Experiment",
      "d": "New experiment with its first series and trials. The experiment number is assigned on saving."
     },
     "m_series": {
      "n": "2 · Add Trial Series",
      "d": "New series in an existing experiment. Also via «Copy trial series…» in the right-click menu."
     },
     "m_trials": {
      "n": "3 · Add Trials",
      "d": "The +T button in Show Experiment. Experiment, series and machine are fixed; new trials are appended."
     },
     "m_lab": {
      "n": "4 · Add Lab Machines",
      "d": "Plan lab tests for existing trials, e.g. Itemat or Statimat."
     },
     "trialsrule": {
      "n": "How many trials?",
      "d": "Every plate of every jet row becomes one trial."
     }
    }
   },
   {
    "k": "General",
    "title": "Tab «General» (practice)",
    "text": "Here you set what the experiment belongs to and the name of the series. Try it: choose product group and order type and type a name.",
    "steps": [
     "Choose product group and order type.",
     "Optionally experiment request and project.",
     "Enter series name, Backlog status and priority."
    ],
    "tip": "You do not type the experiment number – TrippleT assigns it on saving.",
    "spots": {
     "tabs": {
      "n": "1 · Tabs with dot",
      "d": "General, Material, Jet, Machine, Lab Machines. Green dot = complete. Save only works when all are green."
     },
     "pgot": {
      "n": "2 · Product group and order type",
      "d": "Classify the experiment; the experiment number is built from them."
     },
     "number": {
      "n": "3 · Experiment number",
      "d": "Assigned automatically."
     },
     "request": {
      "n": "4 · Experiment request",
      "d": "If the experiment belongs to a request, choose it: matching fields are filled in, the project comes from the request."
     },
     "name": {
      "n": "5 · Series name",
      "d": "A short, meaningful name. It later shows on the Backlog card."
     },
     "save": {
      "n": "6 · Save",
      "d": "Only works when all tabs are complete. Otherwise TrippleT says what is missing."
     }
    }
   },
   {
    "k": "Material",
    "title": "Tab «Material»: yarns as plies (practice)",
    "text": "Each yarn becomes a ply. Try it: click a yarn on the left, set the ends and click «+ Add yarn».",
    "steps": [
     "Choose a yarn in the catalogue on the left – or search at the top (all groups).",
     "Set number of ends and yarn use.",
     "«+ Add yarn»: the ply appears in the table."
    ],
    "tip": "Green spool = in stock (click shows the locations), crossed out = nothing in stock. Remove a row with the Delete key.",
    "spots": {
     "search": {
      "n": "1 · Search",
      "d": "Searches all groups. Enter picks the first hit."
     },
     "tree": {
      "n": "2 · Yarn catalogue",
      "d": "Yarns grouped by type. The icon behind shows whether spools are in stock."
     },
     "ends": {
      "n": "3 · Number of ends",
      "d": "How many times the yarn is used."
     },
     "add": {
      "n": "4 · + Add yarn",
      "d": "Adds the ply. If you like, you then pick the spool from the store."
     },
     "trialply": {
      "n": "5 · + Trial",
      "d": "Uses the output of an existing trial as input instead of a catalogue yarn, e.g. a semi-finished yarn from another machine."
     },
     "plies": {
      "n": "6 · Ply table",
      "d": "The plies of the series with number, use and spool."
     }
    }
   },
   {
    "k": "Jets",
    "title": "Tab «Jet»: this makes the trials (practice)",
    "text": "Each jet row with its plates gives trials. Try it: add two jets and watch the counter.",
    "steps": [
     "Choose housing and jet (search across all groups).",
     "Enter number of plates, plate numbers and air pressure.",
     "«+ Add jet». Repeat for more jets."
    ],
    "tip": "Rows can be dragged into another order with the mouse and doubled with «Copy selected».",
    "spots": {
     "jetrow": {
      "n": "1 · Input row",
      "d": "Housing, jet, number of plates, plate numbers (e.g. 1, 2) and air pressure in bar."
     },
     "addjet": {
      "n": "2 · + Add jet",
      "d": "Takes the row into the table."
     },
     "count": {
      "n": "3 · Trials",
      "d": "Sum of all plates of all rows = that many trials are created."
     },
     "copysel": {
      "n": "4 · Copy selected",
      "d": "Doubles the selected row, e.g. to change only the pressure."
     }
    }
   },
   {
    "k": "Machine & lab",
    "title": "Machine, lab machines and save (practice)",
    "text": "Choose the machine: its fields appear. Then plan the lab tests. When all dots are green, click Save.",
    "steps": [
     "Choose the machine and fill in its fields.",
     "Choose a lab machine, if offered an additional value (e.g. tension for Itemat), then +.",
     "Save."
    ],
    "tip": "Joker machine: when the real machine is not decided yet. The series then starts in the Backlog; the machine is chosen when someone takes it.",
    "spots": {
     "machine": {
      "n": "1 · Machine",
      "d": "Decides which fields there are. Joker = placeholder while it is open."
     },
     "lab": {
      "n": "2 · Lab machine",
      "d": "Which lab tests are planned. Each trial gets a row in that lab table."
     },
     "additional": {
      "n": "3 · Additional value",
      "d": "E.g. the tensions for Itemat (0.0, 0.3, 0.6 cN/dtex). The 0.0 variant can only go once the others are gone."
     },
     "save": {
      "n": "4 · Save",
      "d": "Creates everything and assigns the experiment number. Then you find the series in the Backlog."
     }
    }
   },
   {
    "k": "Extend",
    "title": "Extend an existing series",
    "text": "For «Add Lab Machines» you choose experiment and series, tick the trials and add the lab machines. Try «Select all».",
    "steps": [
     "Choose experiment and series.",
     "Tick the trials (or «Select all»).",
     "Add lab machines and save."
    ],
    "tip": "Below you can jump straight to «Add Lab Machines».",
    "spots": {
     "exp": {
      "n": "1 · Experiment and series",
      "d": "The series you want to extend."
     },
     "tick": {
      "n": "2 · Choose trials",
      "d": "Only the ticked trials get the lab machines. Existing ones are skipped."
     },
     "addtrials": {
      "n": "3 · Add trials (+T)",
      "d": "Via +T in Show Experiment: experiment, series and machine are fixed. New plies continue after the existing ones; a yarn keeps its ply number."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Two jets with 3 plates each: how many trials are created?",
    "a": [
     "6",
     "2",
     "3",
     "1"
    ],
    "c": 0,
    "e": "Every plate of every jet row is one trial: 2 × 3 = 6.",
    "sc": 3
   },
   {
    "q": "What does the green dot on a tab show?",
    "a": [
     "The tab is complete",
     "The tab is saved",
     "There is an error",
     "The tab is optional"
    ],
    "c": 0,
    "e": "Save only works when all dots are green.",
    "sc": 1
   },
   {
    "q": "Where does the experiment number come from?",
    "a": [
     "TrippleT assigns it on saving",
     "You type it in",
     "It comes from the yarn",
     "It is the date"
    ],
    "c": 0,
    "e": "It is assigned automatically.",
    "sc": 1
   },
   {
    "q": "How do you add more trials to an existing series?",
    "a": [
     "+T in Show Experiment",
     "Create a new experiment",
     "Drag in the Backlog",
     "With F5"
    ],
    "c": 0,
    "e": "+T opens Create Experiment for exactly that series.",
    "sc": 0
   },
   {
    "q": "What does a crossed-out spool next to a yarn mean?",
    "a": [
     "Nothing in stock",
     "Yarn locked",
     "Yarn deleted",
     "Yarn is semi-finished"
    ],
    "c": 0,
    "e": "Green spool = in stock, crossed out = no spool in stock.",
    "sc": 2
   },
   {
    "q": "When do you use the joker machine?",
    "a": [
     "When the real machine is not decided yet",
     "Always for ATY",
     "For lab tests",
     "Never"
    ],
    "c": 0,
    "e": "The series then starts in the Backlog; the machine is chosen when someone takes it.",
    "sc": 4
   }
  ],
  "app": {
   "ce.addJet": "Add jet",
   "ce.addLab": "Add",
   "ce.addTrialsHint": "Experiment, series and machine are fixed. New plies continue after the plies of the series; a yarn keeps its ply number.",
   "ce.addYarn": "Add yarn",
   "ce.additional": "Additional Data",
   "ce.backlogStatus": "Backlog Status",
   "ce.copySel": "Copy selected",
   "ce.ends": "Number of ends",
   "ce.existingExp": "Existing Experiment",
   "ce.existingSeries": "Existing Trial Series",
   "ce.fillAll": "Please fill in all tabs correctly.",
   "ce.housing": "Housing",
   "ce.inStockClick": "Spools in stock – click to see where",
   "ce.jet": "Jet",
   "ce.labMachine": "Lab Machine",
   "ce.machine": "Machine",
   "ce.material": "Material",
   "ce.nPlates": "Number of Plates",
   "ce.notInStock": "No spool in stock",
   "ce.number": "Experiment Number",
   "ce.numberAuto": "assigned automatically (000)",
   "ce.ot": "Order Type",
   "ce.pg": "Product Group",
   "ce.plates": "Jet Plate(s)",
   "ce.pressure": "Air Pressure (bar)",
   "ce.prio": "Priority",
   "ce.project": "Project",
   "ce.remove": "Remove",
   "ce.request": "Experiment Request",
   "ce.requestNone": "— please select experiment request —",
   "ce.save": "Save",
   "ce.searchJet": "Search jet (all groups)…",
   "ce.searchMaterial": "Search material (all groups)…",
   "ce.selectAll": "Select all",
   "ce.seriesName": "Series Name",
   "ce.spool": "Spool",
   "ce.tab.general": "General",
   "ce.tab.jet": "Jet",
   "ce.tab.lab": "Lab Machines",
   "ce.tab.machine": "Machine",
   "ce.tab.material": "Material",
   "ce.tension": "Tension",
   "ce.title.addlab": "Add Lab Machines",
   "ce.title.addseries": "Add Trial Series",
   "ce.title.addtrials": "Add Trials",
   "ce.title.create": "New Experiment",
   "ce.trialPly": "Trial",
   "ce.trials": "Trials",
   "ce.yarnUse": "Yarn Use",
   "nav./experiments/new": "New Experiment",
   "nav./lab-machines/new": "Add Lab Machines",
   "nav./series/new": "Add Trial Series",
   "sa.copySeries": "Copy trial series…",
   "status.1": "Backlog",
   "status.2": "In Progress",
   "tl.addTrials": "Add trials (new trials in this series)"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Crear un experimento nuevo",
   "lead": "Con Create Experiment creas un experimento nuevo, otra serie, ensayos adicionales o máquinas de laboratorio. Trabajas las pestañas de izquierda a derecha – un punto verde indica que una pestaña está completa. Seis escenas con práctica.",
   "note": "Pantalla redibujada con hilos, boquillas y máquinas inventados. En este tutorial no se crea ni se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "modesHead": [
    "Qué",
    "Dónde",
    "Para qué"
   ],
   "modesVia": [
    "Barra lateral → Nuevo experimento",
    "Barra lateral → Añadir serie de ensayos, o clic derecho en una serie → Copiar serie de ensayos…",
    "Show Experiment → botón +T",
    "Barra lateral → Añadir máquinas de laboratorio"
   ],
   "modesWhat": [
    "Experimento nuevo con su primera serie y ensayos",
    "Serie nueva en un experimento existente",
    "Más ensayos en una serie existente",
    "Máquinas de laboratorio para ensayos elegidos de una serie"
   ],
   "platesNote": "¿Cuántos ensayos? Cada placa de cada fila de boquilla es un ensayo. Dos boquillas con 3 placas cada una dan 6 ensayos.",
   "nowGeneral": "Elige grupo de producto y tipo de pedido y escribe un nombre de serie: el punto de la pestaña se vuelve verde.",
   "nowGeneralOk": "Pestaña «General» completa – el punto está verde.",
   "nowRequest": "Con una solicitud de experimento se rellenan campos adecuados; el proyecto viene de la solicitud.",
   "nowMaterial": "Elige un hilo a la izquierda (o búscalo), luego «+ Añadir hilo».",
   "nowYarn": "«{y}» elegido. Ahora indica el número de cabos y el uso del hilo, luego +.",
   "nowPickYarn": "Elige primero un hilo a la izquierda.",
   "nowPly": "El ply ya está en la tabla, con su número.",
   "nowJetStart": "Elige carcasa y boquilla, número de placas y presión, luego «+ Añadir boquilla». El contador muestra los ensayos.",
   "nowJet": "Ahora {n} ensayo(s): cada placa es un ensayo.",
   "nowSelRow": "Haz clic primero en una fila.",
   "nowMachineStart": "Elige la máquina: aparecen sus campos. Luego añade máquinas de laboratorio y guarda.",
   "nowMachine": "Aparecen los campos de la máquina – rellénalos.",
   "nowJoker": "Máquina comodín: la serie siempre empieza en el Backlog, la máquina real se elige después.",
   "nowSaved": "Todos los puntos verdes: ahora se guardaría y se asignaría el número de experimento.",
   "nowAll": "Todos los ensayos elegidos."
  },
  "scenes": [
   {
    "k": "Cuatro caminos",
    "title": "Cuatro caminos, una pantalla",
    "text": "Experimento nuevo, serie nueva, ensayos nuevos, máquinas de laboratorio nuevas: todo pasa por la misma pantalla, solo cambia la entrada. Haz clic en una fila.",
    "steps": [
     "Nuevo experimento: totalmente nuevo, con su primera serie.",
     "Añadir serie de ensayos: en un experimento existente.",
     "+T y máquinas de laboratorio: ampliar una serie existente."
    ],
    "tip": "Lo más rápido para una serie parecida: clic derecho en la serie → «Copiar serie de ensayos…». Todo queda rellenado.",
    "spots": {
     "m_create": {
      "n": "1 · Nuevo experimento",
      "d": "Experimento nuevo con su primera serie y ensayos. El número de experimento se asigna al guardar."
     },
     "m_series": {
      "n": "2 · Añadir serie de ensayos",
      "d": "Serie nueva en un experimento existente. También con «Copiar serie de ensayos…» en el menú de clic derecho."
     },
     "m_trials": {
      "n": "3 · Añadir ensayos",
      "d": "El botón +T en Show Experiment. Experimento, serie y máquina son fijos; los ensayos nuevos se añaden al final."
     },
     "m_lab": {
      "n": "4 · Añadir máquinas de laboratorio",
      "d": "Planificar ensayos de laboratorio para ensayos existentes, p. ej. Itemat o Statimat."
     },
     "trialsrule": {
      "n": "¿Cuántos ensayos?",
      "d": "Cada placa de cada fila de boquilla es un ensayo."
     }
    }
   },
   {
    "k": "General",
    "title": "Pestaña «General» (práctica)",
    "text": "Aquí defines a qué pertenece el experimento y cómo se llama la serie. Pruébalo: elige grupo de producto y tipo de pedido y escribe un nombre.",
    "steps": [
     "Elige grupo de producto y tipo de pedido.",
     "Opcional: solicitud de experimento y proyecto.",
     "Introduce nombre de serie, estado del Backlog y prioridad."
    ],
    "tip": "No escribes el número de experimento – TrippleT lo asigna al guardar.",
    "spots": {
     "tabs": {
      "n": "1 · Pestañas con punto",
      "d": "General, Material, Boquilla, Máquina, Máquinas de laboratorio. Punto verde = completa. Guardar solo funciona si todas están verdes."
     },
     "pgot": {
      "n": "2 · Grupo de producto y tipo de pedido",
      "d": "Clasifican el experimento; de ellos se forma el número de experimento."
     },
     "number": {
      "n": "3 · Número de experimento",
      "d": "Se asigna automáticamente."
     },
     "request": {
      "n": "4 · Solicitud de experimento",
      "d": "Si el experimento pertenece a una solicitud, elígela: se rellenan campos adecuados y el proyecto viene de la solicitud."
     },
     "name": {
      "n": "5 · Nombre de la serie",
      "d": "Un nombre corto y claro. Luego aparece en la tarjeta del Backlog."
     },
     "save": {
      "n": "6 · Guardar",
      "d": "Solo funciona si todas las pestañas están completas. Si no, TrippleT dice qué falta."
     }
    }
   },
   {
    "k": "Material",
    "title": "Pestaña «Material»: hilos como plies (práctica)",
    "text": "Cada hilo se convierte en un ply. Pruébalo: haz clic en un hilo a la izquierda, indica los cabos y pulsa «+ Añadir hilo».",
    "steps": [
     "Elige un hilo en el catálogo de la izquierda – o búscalo arriba (todos los grupos).",
     "Indica número de cabos y uso del hilo.",
     "«+ Añadir hilo»: el ply aparece en la tabla."
    ],
    "tip": "Bobina verde = en stock (un clic muestra las ubicaciones), tachada = nada en stock. Una fila se quita con la tecla Supr.",
    "spots": {
     "search": {
      "n": "1 · Búsqueda",
      "d": "Busca en todos los grupos. Enter elige el primer resultado."
     },
     "tree": {
      "n": "2 · Catálogo de hilos",
      "d": "Hilos agrupados por tipo. El icono indica si hay bobinas en stock."
     },
     "ends": {
      "n": "3 · Número de cabos",
      "d": "Cuántas veces se usa el hilo."
     },
     "add": {
      "n": "4 · + Añadir hilo",
      "d": "Añade el ply. Si quieres, después eliges la bobina del almacén."
     },
     "trialply": {
      "n": "5 · + Ensayo",
      "d": "Usa como entrada el resultado de un ensayo existente en lugar de un hilo del catálogo, p. ej. un semielaborado de otra máquina."
     },
     "plies": {
      "n": "6 · Tabla de plies",
      "d": "Los plies de la serie con número, uso y bobina."
     }
    }
   },
   {
    "k": "Boquillas",
    "title": "Pestaña «Boquilla»: de aquí salen los ensayos (práctica)",
    "text": "Cada fila de boquilla con sus placas da ensayos. Pruébalo: añade dos boquillas y mira el contador.",
    "steps": [
     "Elige carcasa y boquilla (búsqueda en todos los grupos).",
     "Introduce número de placas, números de placa y presión de aire.",
     "«+ Añadir boquilla». Repite para más boquillas."
    ],
    "tip": "Las filas se pueden arrastrar con el ratón a otro orden y duplicar con «Copiar selección».",
    "spots": {
     "jetrow": {
      "n": "1 · Fila de entrada",
      "d": "Carcasa, boquilla, número de placas, números de placa (p. ej. 1, 2) y presión de aire en bar."
     },
     "addjet": {
      "n": "2 · + Añadir boquilla",
      "d": "Pasa la fila a la tabla."
     },
     "count": {
      "n": "3 · Ensayos",
      "d": "Suma de todas las placas de todas las filas = tantos ensayos se crean."
     },
     "copysel": {
      "n": "4 · Copiar selección",
      "d": "Duplica la fila elegida, p. ej. para cambiar solo la presión."
     }
    }
   },
   {
    "k": "Máquina y laboratorio",
    "title": "Máquina, máquinas de laboratorio y guardar (práctica)",
    "text": "Elige la máquina: aparecen sus campos. Luego planificas los ensayos de laboratorio. Cuando todos los puntos estén verdes, pulsa Guardar.",
    "steps": [
     "Elige la máquina y rellena sus campos.",
     "Elige una máquina de laboratorio, si se ofrece un valor adicional (p. ej. tensión en Itemat), luego +.",
     "Guardar."
    ],
    "tip": "Máquina comodín: cuando la máquina real aún no está decidida. La serie empieza entonces en el Backlog; la máquina se elige al tomarla.",
    "spots": {
     "machine": {
      "n": "1 · Máquina",
      "d": "Decide qué campos hay. Comodín = provisional mientras esté abierto."
     },
     "lab": {
      "n": "2 · Máquina de laboratorio",
      "d": "Qué ensayos de laboratorio se planifican. Cada ensayo recibe una fila en esa tabla de laboratorio."
     },
     "additional": {
      "n": "3 · Valor adicional",
      "d": "P. ej. las tensiones de Itemat (0.0, 0.3, 0.6 cN/dtex). La variante 0.0 solo se puede quitar cuando las demás ya no están."
     },
     "save": {
      "n": "4 · Guardar",
      "d": "Crea todo y asigna el número de experimento. Después encuentras la serie en el Backlog."
     }
    }
   },
   {
    "k": "Ampliar",
    "title": "Ampliar una serie existente",
    "text": "Para «Añadir máquinas de laboratorio» eliges experimento y serie, marcas los ensayos y añades las máquinas. Prueba «Seleccionar todo».",
    "steps": [
     "Elige experimento y serie.",
     "Marca los ensayos (o «Seleccionar todo»).",
     "Añade máquinas de laboratorio y guarda."
    ],
    "tip": "Abajo puedes ir directamente a «Añadir máquinas de laboratorio».",
    "spots": {
     "exp": {
      "n": "1 · Experimento y serie",
      "d": "La serie que quieres ampliar."
     },
     "tick": {
      "n": "2 · Elegir ensayos",
      "d": "Solo los ensayos marcados reciben las máquinas. Las ya existentes se omiten."
     },
     "addtrials": {
      "n": "3 · Añadir ensayos (+T)",
      "d": "Con +T en Show Experiment: experimento, serie y máquina son fijos. Los plies nuevos siguen a los existentes; un hilo conserva su número de ply."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Dos boquillas con 3 placas cada una: ¿cuántos ensayos se crean?",
    "a": [
     "6",
     "2",
     "3",
     "1"
    ],
    "c": 0,
    "e": "Cada placa de cada fila de boquilla es un ensayo: 2 × 3 = 6.",
    "sc": 3
   },
   {
    "q": "¿Qué indica el punto verde en una pestaña?",
    "a": [
     "La pestaña está completa",
     "La pestaña está guardada",
     "Hay un error",
     "La pestaña es opcional"
    ],
    "c": 0,
    "e": "Guardar solo funciona si todos los puntos están verdes.",
    "sc": 1
   },
   {
    "q": "¿De dónde sale el número de experimento?",
    "a": [
     "TrippleT lo asigna al guardar",
     "Lo escribes tú",
     "Viene del hilo",
     "Es la fecha"
    ],
    "c": 0,
    "e": "Se asigna automáticamente.",
    "sc": 1
   },
   {
    "q": "¿Cómo añades más ensayos a una serie existente?",
    "a": [
     "+T en Show Experiment",
     "Crear un experimento nuevo",
     "Arrastrar en el Backlog",
     "Con F5"
    ],
    "c": 0,
    "e": "+T abre Create Experiment para esa serie.",
    "sc": 0
   },
   {
    "q": "¿Qué significa una bobina tachada junto a un hilo?",
    "a": [
     "Nada en stock",
     "Hilo bloqueado",
     "Hilo eliminado",
     "El hilo es semielaborado"
    ],
    "c": 0,
    "e": "Bobina verde = en stock, tachada = sin bobina en stock.",
    "sc": 2
   },
   {
    "q": "¿Cuándo usas la máquina comodín?",
    "a": [
     "Cuando la máquina real aún no está decidida",
     "Siempre en ATY",
     "Para ensayos de laboratorio",
     "Nunca"
    ],
    "c": 0,
    "e": "La serie empieza entonces en el Backlog; la máquina se elige al tomarla.",
    "sc": 4
   }
  ],
  "app": {
   "ce.addJet": "Añadir boquilla",
   "ce.addLab": "Añadir",
   "ce.addTrialsHint": "Experimento, serie y máquina son fijos. Los nuevos plies siguen tras los de la serie; un hilo conserva su número de ply.",
   "ce.addYarn": "Añadir hilo",
   "ce.additional": "Dato adicional",
   "ce.backlogStatus": "Estado en el Backlog",
   "ce.copySel": "Copiar marcadas",
   "ce.ends": "Número de cabos",
   "ce.existingExp": "Experimento existente",
   "ce.existingSeries": "Serie de ensayos existente",
   "ce.fillAll": "Rellena correctamente todas las pestañas.",
   "ce.housing": "Housing",
   "ce.inStockClick": "Bobinas en almacén – haz clic para ver dónde",
   "ce.jet": "Boquilla",
   "ce.labMachine": "Máquina de laboratorio",
   "ce.machine": "Máquina",
   "ce.material": "Material",
   "ce.nPlates": "Número de placas",
   "ce.notInStock": "Ninguna bobina en almacén",
   "ce.number": "Número de experimento",
   "ce.numberAuto": "se asigna automáticamente (000)",
   "ce.ot": "Tipo de pedido",
   "ce.pg": "Grupo de producto",
   "ce.plates": "Placa(s) de boquilla",
   "ce.pressure": "Presión de aire (bar)",
   "ce.prio": "Prioridad",
   "ce.project": "Proyecto",
   "ce.remove": "Quitar",
   "ce.request": "Experiment Request",
   "ce.requestNone": "— elige un experiment request —",
   "ce.save": "Guardar",
   "ce.searchJet": "Buscar boquilla (todos los grupos)…",
   "ce.searchMaterial": "Buscar material (todos los grupos)…",
   "ce.selectAll": "Seleccionar todos",
   "ce.seriesName": "Nombre de la serie",
   "ce.spool": "Bobina",
   "ce.tab.general": "General",
   "ce.tab.jet": "Boquilla",
   "ce.tab.lab": "Máquinas de laboratorio",
   "ce.tab.machine": "Máquina",
   "ce.tab.material": "Material",
   "ce.tension": "Tensión",
   "ce.title.addlab": "Añadir máquinas de laboratorio",
   "ce.title.addseries": "Añadir serie de ensayos",
   "ce.title.addtrials": "Añadir ensayos",
   "ce.title.create": "Nuevo experimento",
   "ce.trialPly": "Ensayo",
   "ce.trials": "Ensayos",
   "ce.yarnUse": "Uso del hilo",
   "nav./experiments/new": "Nuevo experimento",
   "nav./lab-machines/new": "Añadir máquinas de laboratorio",
   "nav./series/new": "Añadir serie de ensayos",
   "sa.copySeries": "Copiar serie de ensayos…",
   "status.1": "Backlog",
   "status.2": "En curso",
   "tl.addTrials": "Añadir ensayos (nuevos ensayos en esta serie)"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "新建试验",
   "lead": "通过 Create Experiment 可以新建试验、追加系列、增加试验或实验室设备。从左到右依次填写各标签页——绿点表示该标签页已完整。六个场景，含练习。",
   "note": "按界面重绘，纱线、喷嘴和机器均为虚构。本教程不会创建或保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "modesHead": [
    "内容",
    "入口",
    "用途"
   ],
   "modesVia": [
    "侧边栏 → 新建试验",
    "侧边栏 → 添加试验系列，或右键点击系列 → 复制试验系列…",
    "Show Experiment → +T 按钮",
    "侧边栏 → 添加实验室设备"
   ],
   "modesWhat": [
    "新建试验及其第一个系列和试验",
    "在现有试验中新建系列",
    "在现有系列中增加试验",
    "为系列中选定的试验添加实验室设备"
   ],
   "platesNote": "会产生多少个试验？每一行喷嘴的每一块板都是一个试验。两个喷嘴各 3 块板 = 6 个试验。",
   "nowGeneral": "选择产品组和订单类型，并输入系列名称：标签页上的点会变绿。",
   "nowGeneralOk": "「常规」标签页已完整——点变绿了。",
   "nowRequest": "选择试验申请后会自动填入相应字段；项目来自该申请。",
   "nowMaterial": "在左侧选择纱线（或搜索），然后点击「+ 添加纱线」。",
   "nowYarn": "已选择「{y}」。现在设置根数和纱线用途，然后点 +。",
   "nowPickYarn": "请先在左侧选择纱线。",
   "nowPly": "股线已出现在表格中，并带有编号。",
   "nowJetStart": "选择壳体和喷嘴、板数和气压，然后点击「+ 添加喷嘴」。计数显示试验数量。",
   "nowJet": "现在共 {n} 个试验：每块板是一个试验。",
   "nowSelRow": "请先点击一行。",
   "nowMachineStart": "选择机器：会出现它的字段。然后添加实验室设备并保存。",
   "nowMachine": "机器的字段出现了——请填写。",
   "nowJoker": "Joker 机器：系列总是从 Backlog 开始，实际机器稍后选择。",
   "nowSaved": "所有点都是绿色：此时会保存并分配试验编号。",
   "nowAll": "已选择全部试验。"
  },
  "scenes": [
   {
    "k": "四种方式",
    "title": "四种方式，同一个界面",
    "text": "新建试验、新系列、新试验、新实验室设备：都在同一个界面中完成，只是入口不同。点击某一行。",
    "steps": [
     "新建试验：全新，带第一个系列。",
     "添加试验系列：加入现有试验。",
     "+T 和实验室设备：补充现有系列。"
    ],
    "tip": "最快得到相似系列的方法：右键点击系列 → 「复制试验系列…」，所有内容已预先填好。",
    "spots": {
     "m_create": {
      "n": "1 · 新建试验",
      "d": "新建试验及其第一个系列和试验。保存时分配试验编号。"
     },
     "m_series": {
      "n": "2 · 添加试验系列",
      "d": "在现有试验中新建系列。也可通过右键菜单中的「复制试验系列…」。"
     },
     "m_trials": {
      "n": "3 · 添加试验",
      "d": "Show Experiment 中的 +T 按钮。试验、系列和机器固定；新试验追加在后面。"
     },
     "m_lab": {
      "n": "4 · 添加实验室设备",
      "d": "为现有试验安排实验室测试，例如 Itemat 或 Statimat。"
     },
     "trialsrule": {
      "n": "多少个试验？",
      "d": "每一行喷嘴的每一块板都是一个试验。"
     }
    }
   },
   {
    "k": "常规",
    "title": "「常规」标签页（练习）",
    "text": "在这里确定试验所属类别和系列名称。试试看：选择产品组和订单类型，再输入名称。",
    "steps": [
     "选择产品组和订单类型。",
     "可选：试验申请和项目。",
     "输入系列名称、Backlog 状态和优先级。"
    ],
    "tip": "试验编号不用自己输入——保存时由 TrippleT 分配。",
    "spots": {
     "tabs": {
      "n": "1 · 带点的标签页",
      "d": "常规、材料、喷嘴、机器、实验室设备。绿点 = 已完整。全部变绿后才能保存。"
     },
     "pgot": {
      "n": "2 · 产品组和订单类型",
      "d": "为试验分类；试验编号由此生成。"
     },
     "number": {
      "n": "3 · 试验编号",
      "d": "自动分配。"
     },
     "request": {
      "n": "4 · 试验申请",
      "d": "如果试验属于某个申请，请选择它：相应字段会自动填入，项目来自该申请。"
     },
     "name": {
      "n": "5 · 系列名称",
      "d": "简短、易懂的名称。之后会显示在 Backlog 卡片上。"
     },
     "save": {
      "n": "6 · 保存",
      "d": "所有标签页完整后才能保存。否则 TrippleT 会提示缺少什么。"
     }
    }
   },
   {
    "k": "材料",
    "title": "「材料」标签页：纱线作为股线（练习）",
    "text": "每种纱线成为一股。试试看：在左侧点击一种纱线，设置根数，然后点击「+ 添加纱线」。",
    "steps": [
     "在左侧目录中选择纱线——或在上方搜索（所有分组）。",
     "设置根数和纱线用途。",
     "「+ 添加纱线」：股线出现在表格中。"
    ],
    "tip": "绿色筒子 = 有库存（点击查看库位），划掉 = 无库存。按 Delete 键可删除一行。",
    "spots": {
     "search": {
      "n": "1 · 搜索",
      "d": "在所有分组中搜索。Enter 选择第一条结果。"
     },
     "tree": {
      "n": "2 · 纱线目录",
      "d": "按类型分组的纱线。后面的图标显示是否有库存筒子。"
     },
     "ends": {
      "n": "3 · 根数",
      "d": "该纱线使用的次数。"
     },
     "add": {
      "n": "4 · + 添加纱线",
      "d": "添加股线。如有需要，之后可从库存中选择筒子。"
     },
     "trialply": {
      "n": "5 · + 试验",
      "d": "用现有试验的产出作为输入，代替目录中的纱线，例如来自另一台机器的半成品。"
     },
     "plies": {
      "n": "6 · 股线表",
      "d": "系列的股线，含编号、用途和筒子。"
     }
    }
   },
   {
    "k": "喷嘴",
    "title": "「喷嘴」标签页：试验由此产生（练习）",
    "text": "每一行喷嘴及其板数会产生试验。试试看：添加两个喷嘴并观察计数。",
    "steps": [
     "选择壳体和喷嘴（在所有分组中搜索）。",
     "输入板数、板号和气压。",
     "「+ 添加喷嘴」。如需更多喷嘴，重复操作。"
    ],
    "tip": "可以用鼠标拖动行来调整顺序，并用「复制所选」复制行。",
    "spots": {
     "jetrow": {
      "n": "1 · 输入行",
      "d": "壳体、喷嘴、板数、板号（例如 1, 2）和气压（bar）。"
     },
     "addjet": {
      "n": "2 · + 添加喷嘴",
      "d": "把该行加入表格。"
     },
     "count": {
      "n": "3 · 试验",
      "d": "所有行所有板的总数 = 将产生的试验数量。"
     },
     "copysel": {
      "n": "4 · 复制所选",
      "d": "复制所选行，例如只修改气压。"
     }
    }
   },
   {
    "k": "机器和实验室",
    "title": "机器、实验室设备和保存（练习）",
    "text": "选择机器：会出现它的字段。然后安排实验室测试。所有点都变绿后，点击保存。",
    "steps": [
     "选择机器并填写字段。",
     "选择实验室设备，如有附加值（如 Itemat 的张力）也一并选择，然后点 +。",
     "保存。"
    ],
    "tip": "Joker 机器：实际机器尚未确定时使用。系列会从 Backlog 开始；接手时再选择机器。",
    "spots": {
     "machine": {
      "n": "1 · 机器",
      "d": "决定有哪些字段。Joker = 尚未确定时的占位。"
     },
     "lab": {
      "n": "2 · 实验室设备",
      "d": "计划进行哪些实验室测试。每个试验会在该实验室表中得到一行。"
     },
     "additional": {
      "n": "3 · 附加值",
      "d": "例如 Itemat 的张力（0.0、0.3、0.6 cN/dtex）。只有其他变体删除后才能删除 0.0。"
     },
     "save": {
      "n": "4 · 保存",
      "d": "创建所有内容并分配试验编号。之后可在 Backlog 中找到该系列。"
     }
    }
   },
   {
    "k": "补充",
    "title": "补充现有系列",
    "text": "在「添加实验室设备」中选择试验和系列，勾选试验，然后添加实验室设备。试试「全选」。",
    "steps": [
     "选择试验和系列。",
     "勾选试验（或「全选」）。",
     "添加实验室设备并保存。"
    ],
    "tip": "下方可以直接跳转到「添加实验室设备」。",
    "spots": {
     "exp": {
      "n": "1 · 试验和系列",
      "d": "要补充的系列。"
     },
     "tick": {
      "n": "2 · 选择试验",
      "d": "只有勾选的试验会添加实验室设备。已存在的会跳过。"
     },
     "addtrials": {
      "n": "3 · 添加试验 (+T)",
      "d": "通过 Show Experiment 中的 +T：试验、系列和机器固定。新股线接在现有股线之后；同一纱线保留其股线编号。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "两个喷嘴各 3 块板：会产生多少个试验？",
    "a": [
     "6",
     "2",
     "3",
     "1"
    ],
    "c": 0,
    "e": "每一行喷嘴的每一块板是一个试验：2 × 3 = 6。",
    "sc": 3
   },
   {
    "q": "标签页上的绿点表示什么？",
    "a": [
     "该标签页已完整",
     "该标签页已保存",
     "有错误",
     "该标签页可选"
    ],
    "c": 0,
    "e": "所有点都变绿后才能保存。",
    "sc": 1
   },
   {
    "q": "试验编号从哪里来？",
    "a": [
     "保存时由 TrippleT 分配",
     "由你输入",
     "来自纱线",
     "就是日期"
    ],
    "c": 0,
    "e": "自动分配。",
    "sc": 1
   },
   {
    "q": "如何给现有系列增加试验？",
    "a": [
     "在 Show Experiment 中点 +T",
     "新建试验",
     "在 Backlog 中拖动",
     "按 F5"
    ],
    "c": 0,
    "e": "+T 会为该系列打开 Create Experiment。",
    "sc": 0
   },
   {
    "q": "纱线旁边划掉的筒子表示什么？",
    "a": [
     "无库存",
     "纱线被锁定",
     "纱线已删除",
     "纱线是半成品"
    ],
    "c": 0,
    "e": "绿色筒子 = 有库存，划掉 = 无库存筒子。",
    "sc": 2
   },
   {
    "q": "什么时候使用 Joker 机器？",
    "a": [
     "实际机器尚未确定时",
     "ATY 总是用",
     "用于实验室测试",
     "从不"
    ],
    "c": 0,
    "e": "系列会从 Backlog 开始；接手时再选择机器。",
    "sc": 4
   }
  ],
  "app": {
   "ce.addJet": "添加喷嘴",
   "ce.addLab": "添加",
   "ce.addTrialsHint": "实验、系列和机器已固定。新股在该系列现有股之后继续编号；同一纱线保持其股号。",
   "ce.addYarn": "添加纱线",
   "ce.additional": "附加数据",
   "ce.backlogStatus": "待办状态",
   "ce.copySel": "复制所选",
   "ce.ends": "根数",
   "ce.existingExp": "现有实验",
   "ce.existingSeries": "现有试验系列",
   "ce.fillAll": "请正确填写所有选项卡。",
   "ce.housing": "壳体",
   "ce.inStockClick": "有库存线轴 – 点击查看库位",
   "ce.jet": "喷嘴",
   "ce.labMachine": "实验室设备",
   "ce.machine": "机器",
   "ce.material": "材料",
   "ce.nPlates": "板数",
   "ce.notInStock": "无库存线轴",
   "ce.number": "实验编号",
   "ce.numberAuto": "自动分配 (000)",
   "ce.ot": "订单类型",
   "ce.pg": "产品组",
   "ce.plates": "喷嘴板",
   "ce.pressure": "气压 (bar)",
   "ce.prio": "优先级",
   "ce.project": "项目",
   "ce.remove": "移除",
   "ce.request": "实验申请",
   "ce.requestNone": "— 请选择实验申请 —",
   "ce.save": "保存",
   "ce.searchJet": "搜索喷嘴（所有组）…",
   "ce.searchMaterial": "搜索材料（所有组）…",
   "ce.selectAll": "全选",
   "ce.seriesName": "系列名称",
   "ce.spool": "线轴",
   "ce.tab.general": "常规",
   "ce.tab.jet": "喷嘴",
   "ce.tab.lab": "实验室设备",
   "ce.tab.machine": "机器",
   "ce.tab.material": "材料",
   "ce.tension": "张力",
   "ce.title.addlab": "添加实验室设备",
   "ce.title.addseries": "添加试验系列",
   "ce.title.addtrials": "添加试验",
   "ce.title.create": "新建实验",
   "ce.trialPly": "试验",
   "ce.trials": "试验",
   "ce.yarnUse": "纱线用途",
   "nav./experiments/new": "新建实验",
   "nav./lab-machines/new": "添加实验室设备",
   "nav./series/new": "添加试验系列",
   "sa.copySeries": "复制试验系列…",
   "status.1": "待办",
   "status.2": "进行中",
   "tl.addTrials": "添加试验（在此系列中新建试验）"
  }
 }
};
