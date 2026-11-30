window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "All Experiments: alle Serien in einer Liste",
   "lead": "All Experiments zeigt jede Versuchsserie als Zeile einer Tabelle – auch archivierte. Hier filterst du nach Maschine, Name, Experiment-ID und Fazit, sortierst, öffnest und änderst den Status. Sechs Szenen, fast alles zum Ausprobieren.",
   "note": "Nachgebaute Ansicht mit erfundenen Serien. In diesem Tutorial wird nichts geöffnet oder gespeichert. Die Regeln sind dieselben wie in TrippleT.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "you": "Du",
   "nowStatusHere": "Den Status ändern übst du in Szene 4.",
   "nowOpen": "Jetzt würde «{n}» in Show Experiment geöffnet.",
   "nowOpenTab": "Jetzt würde «{n}» in einem neuen Tab geöffnet.",
   "nowFind": "Tippe in die Felder oder klicke eine Maschine an: Liste und Zähler ändern sich sofort.",
   "nowSortStart": "Klicke auf einen Spaltenkopf, um danach zu sortieren. Doppelklick auf eine Zeile öffnet die Serie.",
   "nowSort": "Sortiert nach «{col}». Nochmals klicken dreht die Reihenfolge um.",
   "nowStatus": "Wähle in der Spalte Status einen neuen Status. Es gelten die Regeln des Backlogs.",
   "nowMoved": "«{n}» ist jetzt in «{to}».",
   "ruleOwner": "Nicht erlaubt: Nur der Besitzer der Serie oder ein Superuser darf den Status ändern.",
   "ruleClean": "Nicht erlaubt: Nach «Aufräumen» und zurück dürfen nur Superuser.",
   "ruleArchive": "Nicht erlaubt: Ins Archiv kommen Serien aus «Aufräumen» (ab Zugriffsstufe 2); alles andere nur Superuser.",
   "nowRight": "Rechtsklick auf eine Zeile öffnet das Menü.",
   "nowMenu": "Klicke auf einen Menüpunkt: Er wird rechts erklärt."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Die Liste auf einen Blick",
    "text": "Eine Zeile pro Versuchsserie, die neusten Experimente zuoberst. Oben wählst du die Maschine und filterst. Klicke auf die grünen Nummern.",
    "steps": [
     "Maschine oben wählen oder «Alle» lassen.",
     "In die Filterfelder tippen.",
     "Doppelklick auf eine Zeile öffnet die Serie."
    ],
    "tip": "All Experiments zeigt auch archivierte Serien – im Backlog stehen sie nur im Archiv.",
    "spots": {
     "chips": {
      "n": "1 · Maschinen",
      "d": "Zeigt nur die Serien einer Maschine. «Alle» zeigt alles."
     },
     "filters": {
      "n": "2 · Textfilter",
      "d": "Teil des Seriennamens oder der Experiment-ID eintippen. Beide Filter wirken zusammen mit der Maschine."
     },
     "concl": {
      "n": "3 · Fazit-Filter",
      "d": "Alle, nur mit Fazit, ohne Fazit oder nach Ergebnis (erreicht, teilweise, nicht erreicht, offen)."
     },
     "count": {
      "n": "4 · Zähler",
      "d": "Wie viele Serien die Filter durchlassen – von wie vielen."
     },
     "status": {
      "n": "5 · Status",
      "d": "Der Backlog-Status. Du kannst ihn direkt in der Zeile ändern (Szene 4)."
     },
     "icons": {
      "n": "6 · Symbolspalten",
      "d": "AM = Anhänge, ER = Experiment-Anfrage (Klick öffnet sie), NT = Notizen, RE = gespeicherte Reports (Klick öffnet)."
     },
     "outcome": {
      "n": "7 · Ergebnis und Fazit",
      "d": "Ergebnis mit farbigem Punkt und das Kurzfazit der Serie."
     }
    }
   },
   {
    "k": "Finden",
    "title": "Eine Serie finden (Übung)",
    "text": "Probier es aus: Im Feld für den Seriennamen steht schon «demo». Ändere die Filter oder klicke eine Maschine an.",
    "steps": [
     "Tippe z. B. «knot» in das Feld für den Namen.",
     "Tippe «0110» in das Feld für die Experiment-ID.",
     "Wähle beim Fazit «ohne Fazit»."
    ],
    "tip": "Gross- und Kleinschreibung spielt keine Rolle. Ein Teil des Worts genügt.",
    "spots": {
     "series": {
      "n": "Name der Versuchsserie",
      "d": "Findet jede Serie, deren Name diesen Text enthält."
     },
     "exp": {
      "n": "Experiment-ID",
      "d": "Findet alle Serien eines Experiments, z. B. «0110»."
     },
     "chips": {
      "n": "Maschine",
      "d": "Wählt eine Maschine. Die Filter wirken dann nur noch dort."
     },
     "concl": {
      "n": "Fazit",
      "d": "Praktisch zum Aufräumen: «ohne Fazit» zeigt, wo noch ein Fazit fehlt."
     }
    }
   },
   {
    "k": "Sortieren & Öffnen",
    "title": "Sortieren und öffnen (Übung)",
    "text": "Ein Klick auf einen Spaltenkopf sortiert, ein zweiter dreht die Reihenfolge. Doppelklick auf eine Zeile öffnet die Serie – probier es aus.",
    "steps": [
     "Auf einen Spaltenkopf klicken (z. B. Erstellt am).",
     "Doppelklick auf eine Zeile öffnet Show Experiment.",
     "Strg + Doppelklick oder mittlere Maustaste öffnet einen neuen Tab."
    ],
    "tip": "Ein Klick auf ER oder auf das Report-Symbol öffnet direkt die Anfrage bzw. den Report.",
    "spots": {
     "sort": {
      "n": "Spaltenkopf",
      "d": "▲ = aufsteigend, ▼ = absteigend. Ohne Klick stehen die neusten Experimente oben."
     },
     "er": {
      "n": "ER",
      "d": "Die verknüpfte Experiment-Anfrage. Klick öffnet sie in einem Fenster."
     },
     "re": {
      "n": "RE",
      "d": "Gespeicherte Reports der Serie. Klick öffnet den Report, Strg+Klick in einem neuen Tab."
     },
     "nt": {
      "n": "NT",
      "d": "Die Serie hat Notizen."
     }
    }
   },
   {
    "k": "Status",
    "title": "Den Status direkt ändern (Übung)",
    "text": "In der Spalte Status steht eine Auswahl. Ein neuer Wert wird sofort gespeichert – mit denselben Regeln wie im Backlog. Probier eigene Serien («Du») und fremde («Kim Demo»).",
    "steps": [
     "In der Spalte Status einen neuen Status wählen.",
     "Ist es nicht erlaubt, sagt TrippleT warum.",
     "Archivieren ohne Fazit fragt vorher nach."
    ],
    "tip": "Die Regeln im Detail erklärt das Tutorial «Backlog».",
    "spots": {
     "status": {
      "n": "Spalte Status",
      "d": "Wie das Ziehen einer Karte im Backlog: Aus dem Backlog darf jeder nehmen, sonst Besitzer oder Superuser; Aufräumen und Archiv haben eigene Regeln."
     }
    }
   },
   {
    "k": "Rechtsklick",
    "title": "Das Rechtsklick-Menü",
    "text": "Rechtsklick auf eine Zeile öffnet dasselbe Menü wie im Backlog. Probier es aus und klicke auf die Einträge.",
    "steps": [
     "Rechtsklick auf eine Zeile.",
     "Einen Menüpunkt anklicken: Er wird rechts erklärt.",
     "«Versuchsserie kopieren…» startet eine neue Serie aus dieser."
    ],
    "tip": "Was du darfst, hängt von deinen Rechten ab: Maschine und Garn ändern nur Superuser.",
    "spots": {
     "m_open": {
      "n": "Öffnen",
      "d": "Öffnet die Serie in Show Experiment."
     },
     "m_tab": {
      "n": "In neuem Tab öffnen",
      "d": "Die Serie in einem neuen Browser-Tab, die Liste bleibt offen."
     },
     "m_win": {
      "n": "In neuem Fenster öffnen",
      "d": "Die Serie in einem eigenen Fenster."
     },
     "m_link": {
      "n": "Link kopieren",
      "d": "Ein Link zur Serie für Mail oder Chat."
     },
     "m_prio": {
      "n": "Priorität ändern…",
      "d": "Zahl von 0 bis 999, wie im Backlog."
     },
     "m_status": {
      "n": "Status ändern",
      "d": "Gleich wie die Auswahl in der Spalte Status."
     },
     "m_rename": {
      "n": "Serie umbenennen…",
      "d": "Ab Zugriffsstufe 2."
     },
     "m_copy": {
      "n": "Versuchsserie kopieren…",
      "d": "Öffnet Create Experiment mit den Einstellungen dieser Serie als neue Serie im selben Experiment. Prüfen, anpassen, speichern."
     },
     "m_machine": {
      "n": "Maschine ändern…",
      "d": "Nur für Superuser."
     },
     "m_yarn": {
      "n": "Garn neu zuordnen…",
      "d": "Nur für Superuser."
     },
     "m_delete": {
      "n": "Serie löschen…",
      "d": "Wer die Serie im Backlog verschieben darf. Ein Superuser kann sie 90 Tage lang aus dem Papierkorb holen."
     }
    }
   },
   {
    "k": "Handy",
    "title": "All Experiments auf dem Handy",
    "text": "Auf dem Handy wird die Tabelle zu Karten. Es gibt ein einziges Suchfeld, der Rest liegt hinter «Filter».",
    "steps": [
     "Name oder Experiment-ID ins Suchfeld tippen.",
     "«Filter» öffnet Maschine, Fazit und Sortierung.",
     "Auf eine Karte tippen öffnet die Serie."
    ],
    "tip": "Unten kannst du direkt zu All Experiments springen.",
    "spots": {
     "p_search": {
      "n": "1 · Ein Suchfeld",
      "d": "Sucht im Namen und in der Experiment-ID zugleich."
     },
     "p_filter": {
      "n": "2 · Filter",
      "d": "Maschine, Fazit und Sortierung. Die Zahl zeigt, wie viele Filter aktiv sind."
     },
     "p_cards": {
      "n": "3 · Karten",
      "d": "Eine Karte pro Serie. Ein Tipp öffnet sie, lange drücken öffnet das Menü."
     },
     "p_more": {
      "n": "4 · Weitere anzeigen",
      "d": "Damit das Handy schnell bleibt, kommen die Serien in Hunderterschritten."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wie zeigst du nur die Serien einer Maschine?",
    "a": [
     "Die Maschine oben anklicken",
     "Rechtsklick → Maschine ändern",
     "Nach Maschine sortieren",
     "Mit Strg+F"
    ],
    "c": 0,
    "e": "Die Maschinen-Knöpfe filtern die Liste; «Alle» zeigt wieder alles.",
    "sc": 1
   },
   {
    "q": "Wie findest du Serien, denen noch das Fazit fehlt?",
    "a": [
     "Fazit-Filter «ohne Fazit»",
     "Nach Status sortieren",
     "Spalte NT ansehen",
     "Das geht nur im Backlog"
    ],
    "c": 0,
    "e": "Der Fazit-Filter zeigt Serien mit, ohne oder nach Ergebnis.",
    "sc": 1
   },
   {
    "q": "Was passiert beim zweiten Klick auf denselben Spaltenkopf?",
    "a": [
     "Die Reihenfolge dreht sich um",
     "Die Spalte verschwindet",
     "Die Liste wird gespeichert",
     "Die Serie öffnet sich"
    ],
    "c": 0,
    "e": "▲ aufsteigend, ▼ absteigend.",
    "sc": 2
   },
   {
    "q": "Wie öffnest du eine Serie in einem neuen Tab?",
    "a": [
     "Strg + Doppelklick auf die Zeile",
     "Einfacher Klick",
     "F5",
     "Klick auf den Zähler"
    ],
    "c": 0,
    "e": "Strg + Doppelklick oder die mittlere Maustaste.",
    "sc": 2
   },
   {
    "q": "Du änderst den Status in der Liste. Welche Regeln gelten?",
    "a": [
     "Dieselben wie im Backlog",
     "Keine – alles ist erlaubt",
     "Nur Superuser dürfen",
     "Nur der Ersteller der Anfrage"
    ],
    "c": 0,
    "e": "Die Auswahl in der Spalte Status folgt den Backlog-Regeln.",
    "sc": 3
   },
   {
    "q": "Wie startest du eine neue Serie auf Basis einer bestehenden?",
    "a": [
     "Rechtsklick → «Versuchsserie kopieren…»",
     "Doppelklick auf die Zeile",
     "Fazit-Filter",
     "Zeile in den Papierkorb ziehen"
    ],
    "c": 0,
    "e": "Create Experiment öffnet sich mit den Einstellungen der Serie.",
    "sc": 4
   }
  ],
  "app": {
   "adm.more": "{n} weitere anzeigen",
   "bl.machine.cancel": "Abbrechen",
   "bl.machine.ok": "Verschieben",
   "bl.many.title": "Serien verschieben",
   "cc.archiveQ": "Diese Serie hat noch kein Fazit (Reiter \"Fazit\" in Show Experiment). Trotzdem archivieren?",
   "cc.filterAll": "Fazit: alle",
   "cc.filterAny": "Mit Fazit",
   "cc.filterNone": "Ohne Fazit",
   "cc.o.achieved": "Erreicht",
   "cc.o.not_achieved": "Nicht erreicht",
   "cc.o.open": "Offen",
   "cc.o.partly": "Teilweise",
   "exp.all": "Alle",
   "exp.col.creation_date": "Erstellt am",
   "exp.col.experiment_id": "Experiment-ID",
   "exp.col.experiment_request_id": "ER",
   "exp.col.has_attach": "AM",
   "exp.col.has_notes": "NT",
   "exp.col.machine": "Maschine",
   "exp.col.outcome": "Ergebnis",
   "exp.col.owner": "Besitzer",
   "exp.col.reports": "RE",
   "exp.col.series_name": "Name der Versuchsserie",
   "exp.col.status_id": "Status",
   "exp.col.summary": "Fazit",
   "exp.count": "{shown} von {total} Serien",
   "exp.filterBoth": "Name der Serie oder Experiment-ID…",
   "exp.filterExp": "Experiment-ID filtern…",
   "exp.filterSeries": "Name der Versuchsserie filtern…",
   "exp.filters": "Filter",
   "exp.openTip": "Doppelklick öffnet · Strg+Doppelklick oder Mittelklick = neuer Tab",
   "exp.sort": "Sortieren",
   "exp.tip.experiment_request_id": "Experiment-Anfrage",
   "exp.tip.has_attach": "Anhang (Bild oder PDF)",
   "exp.tip.has_notes": "Notizen",
   "exp.tip.reports": "Gespeicherte Reports",
   "exp.title": "Experimente",
   "lk.copyMenu": "Link kopieren",
   "sa.copySeries": "Versuchsserie kopieren…",
   "sa.delete": "Versuchsserie löschen…",
   "sa.machine": "Maschine ändern…",
   "sa.open": "Öffnen",
   "sa.openTab": "In neuem Tab öffnen",
   "sa.openWindow": "In neuem Fenster öffnen",
   "sa.prio": "Priorität ändern…",
   "sa.rename": "Versuchsserie umbenennen…",
   "sa.status": "Status ändern",
   "sa.yarn": "Garn neu zuordnen…",
   "status.1": "Backlog",
   "status.2": "In Arbeit",
   "status.3": "Erledigt",
   "status.4": "Aufräumen",
   "status.5": "Archiviert"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "All Experiments: every series in one list",
   "lead": "All Experiments shows every trial series as a row of one table – archived ones too. Here you filter by machine, name, experiment ID and conclusion, sort, open and change the status. Six scenes, nearly everything to try out.",
   "note": "Re-drawn screen with invented series. Nothing is opened or saved in this tutorial. The rules are the same as in TrippleT.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "you": "You",
   "nowStatusHere": "You practise changing the status in scene 4.",
   "nowOpen": "Now «{n}» would open in Show Experiment.",
   "nowOpenTab": "Now «{n}» would open in a new tab.",
   "nowFind": "Type into the fields or click a machine: the list and the counter change at once.",
   "nowSortStart": "Click a column header to sort by it. Double-click a row to open the series.",
   "nowSort": "Sorted by «{col}». Click again to reverse the order.",
   "nowStatus": "Choose a new status in the Status column. The Backlog rules apply.",
   "nowMoved": "«{n}» is now in «{to}».",
   "ruleOwner": "Not allowed: only the owner of the series or a superuser may change the status.",
   "ruleClean": "Not allowed: only superusers move series into or out of «To Be Cleaned».",
   "ruleArchive": "Not allowed: series come into the archive from «To Be Cleaned» (access level 2); everything else superusers only.",
   "nowRight": "Right-click a row to open the menu.",
   "nowMenu": "Click a menu entry: it is explained on the right."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "The list at a glance",
    "text": "One row per trial series, newest experiments at the top. At the top you choose the machine and filter. Click the green numbers.",
    "steps": [
     "Choose a machine at the top or leave «All».",
     "Type into the filter fields.",
     "Double-click a row to open the series."
    ],
    "tip": "All Experiments also shows archived series – in the Backlog they are only in the archive.",
    "spots": {
     "chips": {
      "n": "1 · Machines",
      "d": "Shows only the series of one machine. «All» shows everything."
     },
     "filters": {
      "n": "2 · Text filters",
      "d": "Type part of the series name or the experiment ID. Both filters work together with the machine."
     },
     "concl": {
      "n": "3 · Conclusion filter",
      "d": "All, only with conclusion, without conclusion or by outcome (achieved, partly, not achieved, open)."
     },
     "count": {
      "n": "4 · Counter",
      "d": "How many series pass the filters – out of how many."
     },
     "status": {
      "n": "5 · Status",
      "d": "The Backlog status. You can change it right in the row (scene 4)."
     },
     "icons": {
      "n": "6 · Icon columns",
      "d": "AM = attachments, ER = experiment request (click opens it), NT = notes, RE = saved reports (click opens)."
     },
     "outcome": {
      "n": "7 · Outcome and conclusion",
      "d": "Outcome with a coloured dot and the short conclusion of the series."
     }
    }
   },
   {
    "k": "Find",
    "title": "Find a series (practice)",
    "text": "Try it: the series name field already says «demo». Change the filters or click a machine.",
    "steps": [
     "Type e.g. «knot» into the name field.",
     "Type «0110» into the experiment ID field.",
     "Choose «without conclusion» in the conclusion filter."
    ],
    "tip": "Upper or lower case does not matter. Part of a word is enough.",
    "spots": {
     "series": {
      "n": "Trial series name",
      "d": "Finds every series whose name contains this text."
     },
     "exp": {
      "n": "Experiment ID",
      "d": "Finds all series of an experiment, e.g. «0110»."
     },
     "chips": {
      "n": "Machine",
      "d": "Chooses a machine. The filters then only work there."
     },
     "concl": {
      "n": "Conclusion",
      "d": "Handy for tidying up: «without conclusion» shows where a conclusion is still missing."
     }
    }
   },
   {
    "k": "Sort & open",
    "title": "Sort and open (practice)",
    "text": "Clicking a column header sorts, a second click reverses the order. Double-clicking a row opens the series – try it.",
    "steps": [
     "Click a column header (e.g. Creation Date).",
     "Double-click a row to open Show Experiment.",
     "Ctrl + double-click or the middle mouse button opens a new tab."
    ],
    "tip": "Clicking ER or the report icon opens the request or the report directly.",
    "spots": {
     "sort": {
      "n": "Column header",
      "d": "▲ = ascending, ▼ = descending. Without a click the newest experiments are at the top."
     },
     "er": {
      "n": "ER",
      "d": "The linked experiment request. Click to open it in a window."
     },
     "re": {
      "n": "RE",
      "d": "Saved reports of the series. Click opens the report, Ctrl+click in a new tab."
     },
     "nt": {
      "n": "NT",
      "d": "The series has notes."
     }
    }
   },
   {
    "k": "Status",
    "title": "Change the status directly (practice)",
    "text": "The Status column has a drop-down. A new value is saved at once – with the same rules as the Backlog. Try your own series («You») and others («Kim Demo»).",
    "steps": [
     "Choose a new status in the Status column.",
     "If it is not allowed, TrippleT says why.",
     "Archiving without a conclusion asks first."
    ],
    "tip": "The rules in detail are in the «Backlog» tutorial.",
    "spots": {
     "status": {
      "n": "Status column",
      "d": "Like dragging a card in the Backlog: everyone may take from the Backlog, otherwise owner or superuser; To Be Cleaned and Archived have their own rules."
     }
    }
   },
   {
    "k": "Right-click",
    "title": "The right-click menu",
    "text": "Right-clicking a row opens the same menu as in the Backlog. Try it and click the entries.",
    "steps": [
     "Right-click a row.",
     "Click a menu entry: it is explained on the right.",
     "«Copy trial series…» starts a new series from this one."
    ],
    "tip": "What you may do depends on your rights: machine and yarn are for superusers only.",
    "spots": {
     "m_open": {
      "n": "Open",
      "d": "Opens the series in Show Experiment."
     },
     "m_tab": {
      "n": "Open in new tab",
      "d": "The series in a new browser tab, the list stays open."
     },
     "m_win": {
      "n": "Open in new window",
      "d": "The series in its own window."
     },
     "m_link": {
      "n": "Copy link",
      "d": "A link to the series for mail or chat."
     },
     "m_prio": {
      "n": "Change priority…",
      "d": "A number from 0 to 999, as in the Backlog."
     },
     "m_status": {
      "n": "Change status",
      "d": "Same as the drop-down in the Status column."
     },
     "m_rename": {
      "n": "Rename trial series…",
      "d": "Access level 2 or higher."
     },
     "m_copy": {
      "n": "Copy trial series…",
      "d": "Opens Create Experiment with the settings of this series as a new series of the same experiment. Check, adjust, save."
     },
     "m_machine": {
      "n": "Change machine…",
      "d": "Superusers only."
     },
     "m_yarn": {
      "n": "Reassign yarn…",
      "d": "Superusers only."
     },
     "m_delete": {
      "n": "Delete trial series…",
      "d": "Whoever may move the series in the Backlog. A superuser can restore it from the recycle bin for 90 days."
     }
    }
   },
   {
    "k": "Phone",
    "title": "All Experiments on the phone",
    "text": "On the phone the table becomes cards. There is a single search field, the rest is behind «Filter».",
    "steps": [
     "Type a name or experiment ID into the search field.",
     "«Filter» opens machine, conclusion and sorting.",
     "Tap a card to open the series."
    ],
    "tip": "Below you can jump straight to All Experiments.",
    "spots": {
     "p_search": {
      "n": "1 · One search field",
      "d": "Searches the name and the experiment ID at the same time."
     },
     "p_filter": {
      "n": "2 · Filter",
      "d": "Machine, conclusion and sorting. The number shows how many filters are active."
     },
     "p_cards": {
      "n": "3 · Cards",
      "d": "One card per series. A tap opens it, press and hold opens the menu."
     },
     "p_more": {
      "n": "4 · Show more",
      "d": "To keep the phone fast, series come in steps of a hundred."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "How do you show only the series of one machine?",
    "a": [
     "Click the machine at the top",
     "Right-click → Change machine",
     "Sort by machine",
     "With Ctrl+F"
    ],
    "c": 0,
    "e": "The machine buttons filter the list; «All» shows everything again.",
    "sc": 1
   },
   {
    "q": "How do you find series that still lack a conclusion?",
    "a": [
     "Conclusion filter «without conclusion»",
     "Sort by status",
     "Look at the NT column",
     "Only possible in the Backlog"
    ],
    "c": 0,
    "e": "The conclusion filter shows series with, without or by outcome.",
    "sc": 1
   },
   {
    "q": "What happens on the second click on the same column header?",
    "a": [
     "The order is reversed",
     "The column disappears",
     "The list is saved",
     "The series opens"
    ],
    "c": 0,
    "e": "▲ ascending, ▼ descending.",
    "sc": 2
   },
   {
    "q": "How do you open a series in a new tab?",
    "a": [
     "Ctrl + double-click the row",
     "Single click",
     "F5",
     "Click the counter"
    ],
    "c": 0,
    "e": "Ctrl + double-click or the middle mouse button.",
    "sc": 2
   },
   {
    "q": "You change the status in the list. Which rules apply?",
    "a": [
     "The same as in the Backlog",
     "None – everything is allowed",
     "Superusers only",
     "Only the creator of the request"
    ],
    "c": 0,
    "e": "The drop-down in the Status column follows the Backlog rules.",
    "sc": 3
   },
   {
    "q": "How do you start a new series based on an existing one?",
    "a": [
     "Right-click → «Copy trial series…»",
     "Double-click the row",
     "Conclusion filter",
     "Drag the row into the recycle bin"
    ],
    "c": 0,
    "e": "Create Experiment opens with the settings of the series.",
    "sc": 4
   }
  ],
  "app": {
   "adm.more": "Show {n} more",
   "bl.machine.cancel": "Cancel",
   "bl.machine.ok": "Move",
   "bl.many.title": "Move series",
   "cc.archiveQ": "This series has no conclusion yet (tab \"Conclusion\" in Show Experiment). Archive it anyway?",
   "cc.filterAll": "Conclusion: all",
   "cc.filterAny": "With conclusion",
   "cc.filterNone": "Without conclusion",
   "cc.o.achieved": "Achieved",
   "cc.o.not_achieved": "Not achieved",
   "cc.o.open": "Open",
   "cc.o.partly": "Partly",
   "exp.all": "All",
   "exp.col.creation_date": "Creation Date",
   "exp.col.experiment_id": "Experiment ID",
   "exp.col.experiment_request_id": "ER",
   "exp.col.has_attach": "AM",
   "exp.col.has_notes": "NT",
   "exp.col.machine": "Machine",
   "exp.col.outcome": "Outcome",
   "exp.col.owner": "Owner",
   "exp.col.reports": "RE",
   "exp.col.series_name": "Trial Series Name",
   "exp.col.status_id": "Status",
   "exp.col.summary": "Conclusion",
   "exp.count": "{shown} of {total} series",
   "exp.filterBoth": "Series name or experiment ID…",
   "exp.filterExp": "Filter experiment ID…",
   "exp.filterSeries": "Filter trial series name…",
   "exp.filters": "Filter",
   "exp.openTip": "Double-click to open · Ctrl+double-click or middle click = new tab",
   "exp.sort": "Sort",
   "exp.tip.experiment_request_id": "Experiment Request",
   "exp.tip.has_attach": "Attachment (image or PDF)",
   "exp.tip.has_notes": "Notes",
   "exp.tip.reports": "Saved reports",
   "exp.title": "Experiments",
   "lk.copyMenu": "Copy link",
   "sa.copySeries": "Copy trial series…",
   "sa.delete": "Delete trial series…",
   "sa.machine": "Change machine…",
   "sa.open": "Open",
   "sa.openTab": "Open in new tab",
   "sa.openWindow": "Open in new window",
   "sa.prio": "Change priority…",
   "sa.rename": "Rename trial series…",
   "sa.status": "Change status",
   "sa.yarn": "Reassign yarn…",
   "status.1": "Backlog",
   "status.2": "In Progress",
   "status.3": "Done",
   "status.4": "To Be Cleaned",
   "status.5": "Archived"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "All Experiments: todas las series en una lista",
   "lead": "All Experiments muestra cada serie de ensayos como una fila de una tabla – también las archivadas. Aquí filtras por máquina, nombre, ID de experimento y conclusión, ordenas, abres y cambias el estado. Seis escenas, casi todo para probar.",
   "note": "Pantalla redibujada con series inventadas. En este tutorial no se abre ni se guarda nada. Las reglas son las mismas que en TrippleT.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "you": "Tú",
   "nowStatusHere": "Cambiar el estado lo practicas en la escena 4.",
   "nowOpen": "Ahora «{n}» se abriría en Show Experiment.",
   "nowOpenTab": "Ahora «{n}» se abriría en una pestaña nueva.",
   "nowFind": "Escribe en los campos o haz clic en una máquina: la lista y el contador cambian al instante.",
   "nowSortStart": "Haz clic en una cabecera para ordenar por ella. Doble clic en una fila abre la serie.",
   "nowSort": "Ordenado por «{col}». Otro clic invierte el orden.",
   "nowStatus": "Elige un nuevo estado en la columna Estado. Se aplican las reglas del Backlog.",
   "nowMoved": "«{n}» está ahora en «{to}».",
   "ruleOwner": "No permitido: solo el responsable de la serie o un superusuario puede cambiar el estado.",
   "ruleClean": "No permitido: solo los superusuarios mueven series a «Por limpiar» o desde allí.",
   "ruleArchive": "No permitido: al archivo llegan series desde «Por limpiar» (nivel de acceso 2); todo lo demás solo superusuarios.",
   "nowRight": "Clic derecho en una fila abre el menú.",
   "nowMenu": "Haz clic en una opción del menú: se explica a la derecha."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "La lista de un vistazo",
    "text": "Una fila por serie de ensayos, los experimentos más nuevos arriba. Arriba eliges la máquina y filtras. Haz clic en los números verdes.",
    "steps": [
     "Elige una máquina arriba o deja «Todos».",
     "Escribe en los campos de filtro.",
     "Doble clic en una fila abre la serie."
    ],
    "tip": "All Experiments también muestra series archivadas – en el Backlog solo están en el archivo.",
    "spots": {
     "chips": {
      "n": "1 · Máquinas",
      "d": "Muestra solo las series de una máquina. «Todos» muestra todo."
     },
     "filters": {
      "n": "2 · Filtros de texto",
      "d": "Escribe parte del nombre de la serie o del ID de experimento. Ambos filtros funcionan junto con la máquina."
     },
     "concl": {
      "n": "3 · Filtro de conclusión",
      "d": "Todas, solo con conclusión, sin conclusión o por resultado (logrado, en parte, no logrado, abierto)."
     },
     "count": {
      "n": "4 · Contador",
      "d": "Cuántas series pasan los filtros – de cuántas."
     },
     "status": {
      "n": "5 · Estado",
      "d": "El estado del Backlog. Puedes cambiarlo directamente en la fila (escena 4)."
     },
     "icons": {
      "n": "6 · Columnas de iconos",
      "d": "AM = adjuntos, ER = solicitud de experimento (clic la abre), NT = notas, RE = informes guardados (clic abre)."
     },
     "outcome": {
      "n": "7 · Resultado y conclusión",
      "d": "Resultado con punto de color y la conclusión breve de la serie."
     }
    }
   },
   {
    "k": "Buscar",
    "title": "Encontrar una serie (práctica)",
    "text": "Pruébalo: el campo del nombre ya dice «demo». Cambia los filtros o haz clic en una máquina.",
    "steps": [
     "Escribe p. ej. «knot» en el campo del nombre.",
     "Escribe «0110» en el campo del ID de experimento.",
     "Elige «sin conclusión» en el filtro de conclusión."
    ],
    "tip": "Mayúsculas y minúsculas dan igual. Basta con parte de la palabra.",
    "spots": {
     "series": {
      "n": "Nombre de la serie",
      "d": "Encuentra cada serie cuyo nombre contiene este texto."
     },
     "exp": {
      "n": "ID de experimento",
      "d": "Encuentra todas las series de un experimento, p. ej. «0110»."
     },
     "chips": {
      "n": "Máquina",
      "d": "Elige una máquina. Los filtros solo actúan allí."
     },
     "concl": {
      "n": "Conclusión",
      "d": "Útil para ordenar: «sin conclusión» muestra dónde falta aún la conclusión."
     }
    }
   },
   {
    "k": "Ordenar y abrir",
    "title": "Ordenar y abrir (práctica)",
    "text": "Un clic en una cabecera ordena, un segundo invierte el orden. Doble clic en una fila abre la serie – pruébalo.",
    "steps": [
     "Haz clic en una cabecera (p. ej. Fecha de creación).",
     "Doble clic en una fila abre Show Experiment.",
     "Ctrl + doble clic o el botón central abre una pestaña nueva."
    ],
    "tip": "Un clic en ER o en el icono de informe abre directamente la solicitud o el informe.",
    "spots": {
     "sort": {
      "n": "Cabecera",
      "d": "▲ = ascendente, ▼ = descendente. Sin clic los experimentos más nuevos están arriba."
     },
     "er": {
      "n": "ER",
      "d": "La solicitud de experimento vinculada. Un clic la abre en una ventana."
     },
     "re": {
      "n": "RE",
      "d": "Informes guardados de la serie. Un clic abre el informe, Ctrl+clic en una pestaña nueva."
     },
     "nt": {
      "n": "NT",
      "d": "La serie tiene notas."
     }
    }
   },
   {
    "k": "Estado",
    "title": "Cambiar el estado directamente (práctica)",
    "text": "La columna Estado tiene una lista. Un valor nuevo se guarda al instante – con las mismas reglas que el Backlog. Prueba series propias («Tú») y ajenas («Kim Demo»).",
    "steps": [
     "Elige un nuevo estado en la columna Estado.",
     "Si no está permitido, TrippleT dice por qué.",
     "Archivar sin conclusión pregunta antes."
    ],
    "tip": "Las reglas en detalle están en el tutorial «Backlog».",
    "spots": {
     "status": {
      "n": "Columna Estado",
      "d": "Como arrastrar una tarjeta en el Backlog: todos pueden tomar del Backlog, si no el responsable o un superusuario; Por limpiar y Archivado tienen reglas propias."
     }
    }
   },
   {
    "k": "Clic derecho",
    "title": "El menú de clic derecho",
    "text": "Clic derecho en una fila abre el mismo menú que en el Backlog. Pruébalo y haz clic en las opciones.",
    "steps": [
     "Clic derecho en una fila.",
     "Haz clic en una opción: se explica a la derecha.",
     "«Copiar serie de ensayos…» inicia una serie nueva a partir de esta."
    ],
    "tip": "Lo que puedes hacer depende de tus permisos: máquina e hilo solo para superusuarios.",
    "spots": {
     "m_open": {
      "n": "Abrir",
      "d": "Abre la serie en Show Experiment."
     },
     "m_tab": {
      "n": "Abrir en pestaña nueva",
      "d": "La serie en una pestaña nueva del navegador, la lista sigue abierta."
     },
     "m_win": {
      "n": "Abrir en ventana nueva",
      "d": "La serie en su propia ventana."
     },
     "m_link": {
      "n": "Copiar enlace",
      "d": "Un enlace a la serie para correo o chat."
     },
     "m_prio": {
      "n": "Cambiar prioridad…",
      "d": "Un número de 0 a 999, como en el Backlog."
     },
     "m_status": {
      "n": "Cambiar estado",
      "d": "Igual que la lista de la columna Estado."
     },
     "m_rename": {
      "n": "Renombrar serie…",
      "d": "Nivel de acceso 2 o superior."
     },
     "m_copy": {
      "n": "Copiar serie de ensayos…",
      "d": "Abre Create Experiment con los ajustes de esta serie como serie nueva del mismo experimento. Revisar, ajustar, guardar."
     },
     "m_machine": {
      "n": "Cambiar máquina…",
      "d": "Solo superusuarios."
     },
     "m_yarn": {
      "n": "Reasignar hilo…",
      "d": "Solo superusuarios."
     },
     "m_delete": {
      "n": "Eliminar serie…",
      "d": "Quien puede mover la serie en el Backlog. Un superusuario puede recuperarla de la papelera durante 90 días."
     }
    }
   },
   {
    "k": "Móvil",
    "title": "All Experiments en el móvil",
    "text": "En el móvil la tabla se convierte en tarjetas. Hay un solo campo de búsqueda, el resto está detrás de «Filtro».",
    "steps": [
     "Escribe un nombre o ID de experimento en el campo de búsqueda.",
     "«Filtro» abre máquina, conclusión y orden.",
     "Toca una tarjeta para abrir la serie."
    ],
    "tip": "Abajo puedes ir directamente a All Experiments.",
    "spots": {
     "p_search": {
      "n": "1 · Un campo de búsqueda",
      "d": "Busca a la vez en el nombre y en el ID de experimento."
     },
     "p_filter": {
      "n": "2 · Filtro",
      "d": "Máquina, conclusión y orden. El número indica cuántos filtros están activos."
     },
     "p_cards": {
      "n": "3 · Tarjetas",
      "d": "Una tarjeta por serie. Un toque la abre, mantener pulsado abre el menú."
     },
     "p_more": {
      "n": "4 · Mostrar más",
      "d": "Para que el móvil vaya rápido, las series llegan de cien en cien."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cómo muestras solo las series de una máquina?",
    "a": [
     "Haz clic en la máquina arriba",
     "Clic derecho → Cambiar máquina",
     "Ordenar por máquina",
     "Con Ctrl+F"
    ],
    "c": 0,
    "e": "Los botones de máquina filtran la lista; «Todos» vuelve a mostrar todo.",
    "sc": 1
   },
   {
    "q": "¿Cómo encuentras series a las que aún les falta la conclusión?",
    "a": [
     "Filtro de conclusión «sin conclusión»",
     "Ordenar por estado",
     "Mirar la columna NT",
     "Solo en el Backlog"
    ],
    "c": 0,
    "e": "El filtro de conclusión muestra series con, sin o por resultado.",
    "sc": 1
   },
   {
    "q": "¿Qué pasa con el segundo clic en la misma cabecera?",
    "a": [
     "Se invierte el orden",
     "La columna desaparece",
     "La lista se guarda",
     "Se abre la serie"
    ],
    "c": 0,
    "e": "▲ ascendente, ▼ descendente.",
    "sc": 2
   },
   {
    "q": "¿Cómo abres una serie en una pestaña nueva?",
    "a": [
     "Ctrl + doble clic en la fila",
     "Un clic simple",
     "F5",
     "Clic en el contador"
    ],
    "c": 0,
    "e": "Ctrl + doble clic o el botón central del ratón.",
    "sc": 2
   },
   {
    "q": "Cambias el estado en la lista. ¿Qué reglas se aplican?",
    "a": [
     "Las mismas que en el Backlog",
     "Ninguna – todo está permitido",
     "Solo superusuarios",
     "Solo quien creó la solicitud"
    ],
    "c": 0,
    "e": "La lista de la columna Estado sigue las reglas del Backlog.",
    "sc": 3
   },
   {
    "q": "¿Cómo inicias una serie nueva a partir de una existente?",
    "a": [
     "Clic derecho → «Copiar serie de ensayos…»",
     "Doble clic en la fila",
     "Filtro de conclusión",
     "Arrastrar la fila a la papelera"
    ],
    "c": 0,
    "e": "Create Experiment se abre con los ajustes de la serie.",
    "sc": 4
   }
  ],
  "app": {
   "adm.more": "Mostrar {n} más",
   "bl.machine.cancel": "Cancelar",
   "bl.machine.ok": "Mover",
   "bl.many.title": "Mover series",
   "cc.archiveQ": "Esta serie aún no tiene conclusión (pestaña \"Conclusión\" en Show Experiment). ¿Archivarla de todos modos?",
   "cc.filterAll": "Conclusión: todas",
   "cc.filterAny": "Con conclusión",
   "cc.filterNone": "Sin conclusión",
   "cc.o.achieved": "Logrado",
   "cc.o.not_achieved": "No logrado",
   "cc.o.open": "Abierto",
   "cc.o.partly": "Parcialmente",
   "exp.all": "Todas",
   "exp.col.creation_date": "Fecha de creación",
   "exp.col.experiment_id": "ID de experimento",
   "exp.col.experiment_request_id": "ER",
   "exp.col.has_attach": "AM",
   "exp.col.has_notes": "NT",
   "exp.col.machine": "Máquina",
   "exp.col.outcome": "Resultado",
   "exp.col.owner": "Responsable",
   "exp.col.reports": "RE",
   "exp.col.series_name": "Nombre de la serie",
   "exp.col.status_id": "Estado",
   "exp.col.summary": "Conclusión",
   "exp.count": "{shown} de {total} series",
   "exp.filterBoth": "Nombre de la serie o ID del experimento…",
   "exp.filterExp": "Filtrar ID de experimento…",
   "exp.filterSeries": "Filtrar nombre de la serie…",
   "exp.filters": "Filtros",
   "exp.openTip": "Doble clic abre · Ctrl+doble clic o clic central = pestaña nueva",
   "exp.sort": "Ordenar",
   "exp.tip.experiment_request_id": "Solicitud de experimento",
   "exp.tip.has_attach": "Adjunto (imagen o PDF)",
   "exp.tip.has_notes": "Notas",
   "exp.tip.reports": "Informes guardados",
   "exp.title": "Experimentos",
   "lk.copyMenu": "Copiar enlace",
   "sa.copySeries": "Copiar serie de ensayos…",
   "sa.delete": "Eliminar serie de ensayos…",
   "sa.machine": "Cambiar máquina…",
   "sa.open": "Abrir",
   "sa.openTab": "Abrir en pestaña nueva",
   "sa.openWindow": "Abrir en ventana nueva",
   "sa.prio": "Cambiar prioridad…",
   "sa.rename": "Renombrar serie de ensayos…",
   "sa.status": "Cambiar estado",
   "sa.yarn": "Reasignar hilo…",
   "status.1": "Backlog",
   "status.2": "En curso",
   "status.3": "Terminado",
   "status.4": "Por limpiar",
   "status.5": "Archivado"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "All Experiments：所有系列一览表",
   "lead": "All Experiments 把每个试验系列显示为表格中的一行——包括已归档的。在这里可以按机器、名称、试验编号和结论筛选，排序、打开并更改状态。六个场景，几乎都可以动手试。",
   "note": "按界面重绘，系列均为虚构。本教程不会打开或保存任何内容。规则与 TrippleT 中相同。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "you": "你",
   "nowStatusHere": "更改状态请在场景 4 中练习。",
   "nowOpen": "此时会在 Show Experiment 中打开「{n}」。",
   "nowOpenTab": "此时会在新标签页中打开「{n}」。",
   "nowFind": "在字段中输入或点击某台机器：列表和计数会立即变化。",
   "nowSortStart": "点击列标题按该列排序。双击某一行打开系列。",
   "nowSort": "已按「{col}」排序。再次点击可倒序。",
   "nowStatus": "在状态列中选择新状态。适用 Backlog 的规则。",
   "nowMoved": "「{n}」现在位于「{to}」。",
   "ruleOwner": "不允许：只有系列负责人或超级用户可以更改状态。",
   "ruleClean": "不允许：只有超级用户可以移入或移出「待清理」。",
   "ruleArchive": "不允许：系列从「待清理」进入归档（访问级别 2 起）；其他情况仅限超级用户。",
   "nowRight": "右键点击某一行打开菜单。",
   "nowMenu": "点击一个菜单项：右侧会显示说明。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "一眼看清列表",
    "text": "每个试验系列一行，最新的试验在最上面。顶部可选择机器并筛选。点击绿色数字。",
    "steps": [
     "在顶部选择机器，或保持「全部」。",
     "在筛选框中输入。",
     "双击某一行打开系列。"
    ],
    "tip": "All Experiments 也显示已归档的系列——在 Backlog 中它们只在归档里。",
    "spots": {
     "chips": {
      "n": "1 · 机器",
      "d": "只显示某台机器的系列。「全部」显示所有。"
     },
     "filters": {
      "n": "2 · 文本筛选",
      "d": "输入系列名称或试验编号的一部分。两个筛选与机器选择同时生效。"
     },
     "concl": {
      "n": "3 · 结论筛选",
      "d": "全部、仅有结论、无结论，或按结果（已达成、部分达成、未达成、待定）。"
     },
     "count": {
      "n": "4 · 计数",
      "d": "通过筛选的系列数 / 总数。"
     },
     "status": {
      "n": "5 · 状态",
      "d": "Backlog 状态。可以直接在行中修改（场景 4）。"
     },
     "icons": {
      "n": "6 · 图标列",
      "d": "AM = 附件，ER = 试验申请（点击打开），NT = 备注，RE = 已保存的报告（点击打开）。"
     },
     "outcome": {
      "n": "7 · 结果和结论",
      "d": "带彩色圆点的结果和系列的简短结论。"
     }
    }
   },
   {
    "k": "查找",
    "title": "查找系列（练习）",
    "text": "试试看：名称字段中已填入「demo」。修改筛选条件或点击某台机器。",
    "steps": [
     "在名称字段中输入例如「knot」。",
     "在试验编号字段中输入「0110」。",
     "在结论筛选中选择「无结论」。"
    ],
    "tip": "不区分大小写。输入词的一部分即可。",
    "spots": {
     "series": {
      "n": "试验系列名称",
      "d": "查找名称中包含该文字的所有系列。"
     },
     "exp": {
      "n": "试验编号",
      "d": "查找某个试验的所有系列，例如「0110」。"
     },
     "chips": {
      "n": "机器",
      "d": "选择一台机器。筛选只在该机器范围内生效。"
     },
     "concl": {
      "n": "结论",
      "d": "整理时很有用：「无结论」显示哪些系列还缺结论。"
     }
    }
   },
   {
    "k": "排序和打开",
    "title": "排序和打开（练习）",
    "text": "点击列标题排序，再点一次倒序。双击某一行打开系列——试试看。",
    "steps": [
     "点击列标题（例如创建日期）。",
     "双击某一行打开 Show Experiment。",
     "Ctrl + 双击或鼠标中键在新标签页中打开。"
    ],
    "tip": "点击 ER 或报告图标可直接打开申请或报告。",
    "spots": {
     "sort": {
      "n": "列标题",
      "d": "▲ = 升序，▼ = 降序。不点击时最新的试验在最上面。"
     },
     "er": {
      "n": "ER",
      "d": "关联的试验申请。点击在窗口中打开。"
     },
     "re": {
      "n": "RE",
      "d": "系列已保存的报告。点击打开报告，Ctrl+点击在新标签页中打开。"
     },
     "nt": {
      "n": "NT",
      "d": "该系列有备注。"
     }
    }
   },
   {
    "k": "状态",
    "title": "直接更改状态（练习）",
    "text": "状态列中有下拉框。新值会立即保存——规则与 Backlog 相同。试试自己的系列（「你」）和别人的（「Kim Demo」）。",
    "steps": [
     "在状态列中选择新状态。",
     "如果不允许，TrippleT 会说明原因。",
     "没有结论就归档时会先询问。"
    ],
    "tip": "详细规则见「Backlog」教程。",
    "spots": {
     "status": {
      "n": "状态列",
      "d": "与在 Backlog 中拖动卡片相同：任何人都可以从 Backlog 接手，其他情况需负责人或超级用户；待清理和已归档有单独规则。"
     }
    }
   },
   {
    "k": "右键",
    "title": "右键菜单",
    "text": "右键点击某一行，会打开与 Backlog 中相同的菜单。试试看并点击菜单项。",
    "steps": [
     "右键点击某一行。",
     "点击一个菜单项：右侧会显示说明。",
     "「复制试验系列…」以此系列为基础新建系列。"
    ],
    "tip": "你能做什么取决于你的权限：更改机器和纱线仅限超级用户。",
    "spots": {
     "m_open": {
      "n": "打开",
      "d": "在 Show Experiment 中打开系列。"
     },
     "m_tab": {
      "n": "在新标签页中打开",
      "d": "在新的浏览器标签页中打开系列，列表保持打开。"
     },
     "m_win": {
      "n": "在新窗口中打开",
      "d": "在单独的窗口中打开系列。"
     },
     "m_link": {
      "n": "复制链接",
      "d": "系列的链接，可用于邮件或聊天。"
     },
     "m_prio": {
      "n": "更改优先级…",
      "d": "0 到 999 的数字，与 Backlog 相同。"
     },
     "m_status": {
      "n": "更改状态",
      "d": "与状态列中的下拉框相同。"
     },
     "m_rename": {
      "n": "重命名试验系列…",
      "d": "访问级别 2 及以上。"
     },
     "m_copy": {
      "n": "复制试验系列…",
      "d": "打开 Create Experiment，以此系列的设置在同一试验中新建系列。检查、调整、保存。"
     },
     "m_machine": {
      "n": "更改机器…",
      "d": "仅限超级用户。"
     },
     "m_yarn": {
      "n": "重新分配纱线…",
      "d": "仅限超级用户。"
     },
     "m_delete": {
      "n": "删除试验系列…",
      "d": "可以在 Backlog 中移动该系列的人。超级用户可在 90 天内从回收站恢复。"
     }
    }
   },
   {
    "k": "手机",
    "title": "在手机上使用 All Experiments",
    "text": "在手机上，表格变成卡片。只有一个搜索框，其余选项在「筛选」中。",
    "steps": [
     "在搜索框中输入名称或试验编号。",
     "「筛选」打开机器、结论和排序。",
     "点击卡片打开系列。"
    ],
    "tip": "下方可以直接跳转到 All Experiments。",
    "spots": {
     "p_search": {
      "n": "1 · 一个搜索框",
      "d": "同时在名称和试验编号中搜索。"
     },
     "p_filter": {
      "n": "2 · 筛选",
      "d": "机器、结论和排序。数字显示有几个筛选生效。"
     },
     "p_cards": {
      "n": "3 · 卡片",
      "d": "每个系列一张卡片。点一下打开，长按打开菜单。"
     },
     "p_more": {
      "n": "4 · 显示更多",
      "d": "为了让手机保持流畅，系列每次加载一百条。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "如何只显示某台机器的系列？",
    "a": [
     "点击顶部的机器",
     "右键 → 更改机器",
     "按机器排序",
     "按 Ctrl+F"
    ],
    "c": 0,
    "e": "机器按钮会筛选列表；「全部」再次显示所有。",
    "sc": 1
   },
   {
    "q": "如何找到还缺结论的系列？",
    "a": [
     "结论筛选选择「无结论」",
     "按状态排序",
     "查看 NT 列",
     "只能在 Backlog 中"
    ],
    "c": 0,
    "e": "结论筛选可显示有结论、无结论或按结果筛选。",
    "sc": 1
   },
   {
    "q": "再次点击同一列标题会怎样？",
    "a": [
     "顺序倒转",
     "该列消失",
     "列表被保存",
     "打开系列"
    ],
    "c": 0,
    "e": "▲ 升序，▼ 降序。",
    "sc": 2
   },
   {
    "q": "如何在新标签页中打开系列？",
    "a": [
     "Ctrl + 双击该行",
     "单击",
     "F5",
     "点击计数"
    ],
    "c": 0,
    "e": "Ctrl + 双击或鼠标中键。",
    "sc": 2
   },
   {
    "q": "你在列表中更改状态。适用什么规则？",
    "a": [
     "与 Backlog 相同",
     "没有规则 – 都允许",
     "仅限超级用户",
     "仅限申请的创建者"
    ],
    "c": 0,
    "e": "状态列中的下拉框遵循 Backlog 规则。",
    "sc": 3
   },
   {
    "q": "如何以现有系列为基础新建系列？",
    "a": [
     "右键 → 「复制试验系列…」",
     "双击该行",
     "结论筛选",
     "把行拖进回收站"
    ],
    "c": 0,
    "e": "Create Experiment 会带着该系列的设置打开。",
    "sc": 4
   }
  ],
  "app": {
   "adm.more": "再显示 {n} 条",
   "bl.machine.cancel": "取消",
   "bl.machine.ok": "移动",
   "bl.many.title": "移动系列",
   "cc.archiveQ": "该系列尚无结论（Show Experiment 中的\"结论\"选项卡）。仍要归档吗？",
   "cc.filterAll": "结论：全部",
   "cc.filterAny": "有结论",
   "cc.filterNone": "无结论",
   "cc.o.achieved": "已达成",
   "cc.o.not_achieved": "未达成",
   "cc.o.open": "待定",
   "cc.o.partly": "部分达成",
   "exp.all": "全部",
   "exp.col.creation_date": "创建日期",
   "exp.col.experiment_id": "实验编号",
   "exp.col.experiment_request_id": "ER",
   "exp.col.has_attach": "AM",
   "exp.col.has_notes": "NT",
   "exp.col.machine": "机器",
   "exp.col.outcome": "结果",
   "exp.col.owner": "负责人",
   "exp.col.reports": "RE",
   "exp.col.series_name": "试验系列名称",
   "exp.col.status_id": "状态",
   "exp.col.summary": "结论",
   "exp.count": "{total} 个系列中的 {shown} 个",
   "exp.filterBoth": "系列名称或实验 ID…",
   "exp.filterExp": "筛选实验编号…",
   "exp.filterSeries": "筛选试验系列名称…",
   "exp.filters": "筛选",
   "exp.openTip": "双击打开 · Ctrl+双击或中键 = 新标签页",
   "exp.sort": "排序",
   "exp.tip.experiment_request_id": "实验申请",
   "exp.tip.has_attach": "附件（图片或 PDF）",
   "exp.tip.has_notes": "备注",
   "exp.tip.reports": "已保存的报告",
   "exp.title": "实验",
   "lk.copyMenu": "复制链接",
   "sa.copySeries": "复制试验系列…",
   "sa.delete": "删除试验系列…",
   "sa.machine": "更改机器…",
   "sa.open": "打开",
   "sa.openTab": "在新标签页中打开",
   "sa.openWindow": "在新窗口中打开",
   "sa.prio": "更改优先级…",
   "sa.rename": "重命名试验系列…",
   "sa.status": "更改状态",
   "sa.yarn": "重新分配纱线…",
   "status.1": "待办",
   "status.2": "进行中",
   "status.3": "已完成",
   "status.4": "待清理",
   "status.5": "已归档"
  }
 }
};
