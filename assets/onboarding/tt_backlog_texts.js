window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Backlog: alle Serien nach Status",
   "lead": "Das Backlog ist das Board aller Versuchsserien. Jede Serie ist eine Karte, jede Spalte ein Status. Wer eine Karte von Backlog nach «In Arbeit» zieht, übernimmt die Serie. Sechs Szenen zeigen Karten, Ziehen, Regeln, Rechtsklick und Suche.",
   "note": "Nachgebaute Ansicht mit erfundenen Serien. In diesem Tutorial wird nichts verschoben oder gespeichert. Die Regeln sind dieselben wie in TrippleT.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "you": "Du",
   "asSu": "als Superuser üben",
   "nowSu": "Du übst jetzt als Superuser: Aufräumen und Archiv sind offen.",
   "nowNoSu": "Du übst als normaler Benutzer (Zugriffsstufe 2).",
   "nowDrag": "Ziehe eine Karte mit der Maus in eine andere Spalte. Grün = erlaubt, rot = nicht erlaubt.",
   "nowMoved": "«{n}» ist jetzt in «{to}».",
   "nowCancel": "Abgebrochen – die Karte bleibt, wo sie war.",
   "nowJoker": "Diese Serie hat noch eine Platzhalter-Maschine (Joker). Wähle die echte Maschine.",
   "ruleOwner": "Nicht erlaubt: Nur der Besitzer der Serie oder ein Superuser darf den Status ändern.",
   "ruleClean": "Nicht erlaubt: Nach «Aufräumen» und zurück dürfen nur Superuser.",
   "ruleArchive": "Nicht erlaubt: Ins Archiv kommen Serien aus «Aufräumen» (ab Zugriffsstufe 2); alles andere nur Superuser.",
   "nowSel": "Strg+Klick wählt einzelne Karten dazu, Umschalt+Klick einen ganzen Bereich.",
   "nowMenu": "Klicke auf einen Menüpunkt: Er wird rechts erklärt.",
   "rulesHead": [
    "Verschieben",
    "Wer darf"
   ],
   "rules": [
    [
     "Backlog → irgendeine andere Spalte",
     "Alle (du wirst Besitzer)"
    ],
    [
     "Jede andere Statusänderung",
     "Besitzer der Serie oder Superuser"
    ],
    [
     "→ Aufräumen, oder wieder heraus",
     "Nur Superuser"
    ],
    [
     "Aufräumen → Archiviert",
     "Ab Zugriffsstufe 2"
    ],
    [
     "Jede andere Bewegung ins oder aus dem Archiv",
     "Nur Superuser"
    ]
   ],
   "retestLine": "Markiert ein Superuser einen Laborwert zum Nachprüfen, kommt die Serie mit höchster Priorität zurück ins Backlog."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Das Board auf einen Blick",
    "text": "Fünf Spalten, eine pro Status. Eine Serie wandert von links nach rechts: geplant, in Arbeit, erledigt, aufgeräumt, archiviert.",
    "steps": [
     "Klicke auf die grünen Nummern über den Spalten.",
     "Jede Spalte hat ein eigenes Suchfeld.",
     "⤢ zeigt eine Spalte allein, über die ganze Breite."
    ],
    "tip": "Das Backlog aktualisiert sich selbst: Verschiebt jemand anders eine Karte, siehst du es nach spätestens 30 Sekunden.",
    "spots": {
     "col1": {
      "n": "1 · Backlog",
      "d": "Geplante Serien, die noch niemand begonnen hat. Alle dürfen eine Karte von hier nehmen."
     },
     "col2": {
      "n": "2 · In Arbeit",
      "d": "Serien, an denen gearbeitet wird. Der farbige Streifen zeigt den Besitzer."
     },
     "col3": {
      "n": "3 · Erledigt",
      "d": "Fertige Serien. Jetzt ist der richtige Moment für das Fazit."
     },
     "col4": {
      "n": "4 · Aufräumen",
      "d": "Ein Superuser prüft und räumt die Serie auf. Offene Retests werden hier geschlossen."
     },
     "col5": {
      "n": "5 · Archiviert",
      "d": "Abgeschlossene Serien, nach Jahr und Experiment-Nummer gruppiert, mit eigener Suche."
     },
     "search": {
      "n": "Suchfeld der Spalte",
      "d": "Jedes Wort muss vorkommen (Name, Experiment-ID …). Der Zähler zeigt Treffer / alle."
     },
     "expand": {
      "n": "⤢ Spalte gross",
      "d": "Zeigt nur diese Spalte über die ganze Breite. ✕ führt zurück."
     },
     "welcome": {
      "n": "Begrüssung",
      "d": "Deine Begrüssung. Den Text änderst du in den Einstellungen."
     }
    }
   },
   {
    "k": "Karte",
    "title": "Was eine Karte zeigt",
    "text": "Auf jeder Karte stehen die wichtigsten Angaben einer Serie. Kleine Symbole zeigen, was es zur Serie schon gibt. Klicke auf die Buchstaben.",
    "steps": [
     "Doppelklick auf eine Karte öffnet Show Experiment.",
     "Strg + Doppelklick oder mittlere Maustaste öffnet einen neuen Tab.",
     "Fährst du mit der Maus über die Karte, siehst du Retest und Fazit."
    ],
    "tip": "Ein Symbol anklicken öffnet direkt den Report oder die Experiment-Anfrage (Strg+Klick = neuer Tab).",
    "spots": {
     "stripe": {
      "n": "A · Farbiger Streifen",
      "d": "Die Farbe des Besitzers (in «In Arbeit» und «Erledigt»)."
     },
     "name": {
      "n": "B · Serienname",
      "d": "Der Name der Versuchsserie."
     },
     "sub": {
      "n": "C · Zweite Zeile",
      "d": "Experiment-ID, Maschine, Status, Priorität und Besitzer."
     },
     "retest": {
      "n": "D · RETEST",
      "d": "Ein Laborwert soll nochmals geprüft werden. Maus darüber zeigt, welcher Versuch."
     },
     "report": {
      "n": "E · Report",
      "d": "Es gibt einen gespeicherten Report. Klick öffnet ihn."
     },
     "notes": {
      "n": "F · Notizen",
      "d": "Die Serie hat Notizen."
     },
     "attach": {
      "n": "G · Anhänge",
      "d": "Bilder oder PDFs sind angehängt."
     },
     "er": {
      "n": "H · ER",
      "d": "Verknüpfte Experiment-Anfrage. Klick öffnet sie."
     },
     "ring": {
      "n": "I · Gestrichelter Ring",
      "d": "Erledigt, aber noch ohne Fazit."
     },
     "dot": {
      "n": "J · Farbiger Punkt",
      "d": "Das Fazit ist geschrieben. Die Farbe zeigt das Ergebnis (z. B. grün = erreicht)."
     }
    }
   },
   {
    "k": "Ziehen",
    "title": "Karten ziehen (Übung)",
    "text": "Der Status ändert sich, indem du die Karte in eine andere Spalte ziehst. Probier es aus: Ziehe «Demo series A» nach «In Arbeit» – sie hat noch eine Joker-Maschine.",
    "steps": [
     "Karte mit der Maus packen und in eine andere Spalte ziehen.",
     "Grüner Rahmen = erlaubt, roter Rahmen = nicht erlaubt.",
     "Aus dem Backlog gezogen, wirst du Besitzer der Serie."
    ],
    "tip": "Archivierst du eine Serie ohne Fazit, fragt TrippleT nach. Probier auch «als Superuser üben».",
    "spots": {
     "su": {
      "n": "Als Superuser üben",
      "d": "Superuser dürfen mehr: Aufräumen, Archiv, fremde Karten. Nur in dieser Übung – deine echten Rechte ändern sich nicht."
     }
    }
   },
   {
    "k": "Regeln",
    "title": "Wer darf wohin?",
    "text": "Nicht jede Bewegung ist für alle erlaubt. So bleibt klar, wer für eine Serie zuständig ist. Klicke auf eine Zeile.",
    "steps": [
     "Aus dem Backlog nehmen: alle.",
     "Danach: der Besitzer oder ein Superuser.",
     "Aufräumen und Archiv: siehe Tabelle."
    ],
    "tip": "Darf eine Karte nicht verschoben werden, sagt TrippleT warum. Bei mehreren Karten zeigt es, welche nicht durften.",
    "spots": {
     "r1": {
      "n": "Backlog → andere Spalte",
      "d": "Alle dürfen eine Serie übernehmen. Wer zieht, wird Besitzer."
     },
     "r2": {
      "n": "Andere Statusänderung",
      "d": "Nur wer die Serie besitzt, oder ein Superuser."
     },
     "r3": {
      "n": "Aufräumen",
      "d": "Hinein und heraus nur für Superuser. Dabei werden offene Retests geschlossen."
     },
     "r4": {
      "n": "Aufräumen → Archiviert",
      "d": "Ab Zugriffsstufe 2. Ohne Fazit fragt TrippleT nach."
     },
     "r5": {
      "n": "Archiv sonst",
      "d": "Andere Bewegungen ins oder aus dem Archiv nur für Superuser, z. B. eine Serie zurück nach «Erledigt» holen."
     },
     "retest": {
      "n": "Retest",
      "d": "Die Serie kommt mit höchster Priorität zurück ins Backlog und zeigt RETEST. Das Fähnchen schliesst sich beim Verschieben nach «Aufräumen»."
     }
    }
   },
   {
    "k": "Mehrere & Rechtsklick",
    "title": "Mehrere Karten und das Rechtsklick-Menü",
    "text": "Mit Strg oder Umschalt wählst du mehrere Karten. Ziehst du eine davon, wandern alle mit. Rechtsklick auf eine Karte öffnet das Menü. Probier beides.",
    "steps": [
     "Strg+Klick auf mehrere Karten (Umschalt+Klick = ganzer Bereich).",
     "Rechtsklick auf eine Karte.",
     "Menüpunkt anklicken: Er wird rechts erklärt."
    ],
    "tip": "Praktisch, um viele Serien auf einmal von «Aufräumen» nach «Archiviert» zu schieben.",
    "spots": {
     "m_open": {
      "n": "Öffnen",
      "d": "Öffnet die Serie in Show Experiment."
     },
     "m_tab": {
      "n": "In neuem Tab öffnen",
      "d": "Die Serie in einem neuen Browser-Tab, das Backlog bleibt offen."
     },
     "m_win": {
      "n": "In neuem Fenster öffnen",
      "d": "Die Serie in einem eigenen Fenster, z. B. für den zweiten Bildschirm."
     },
     "m_link": {
      "n": "Link kopieren",
      "d": "Ein Link zur Serie, zum Einfügen in Mail oder Chat."
     },
     "m_prio": {
      "n": "Priorität ändern…",
      "d": "Zahl von 0 bis 999. Sie steht auf der Karte als «Prio n»."
     },
     "m_status": {
      "n": "Status ändern",
      "d": "Wie Ziehen, nur ohne Maus. Es gelten dieselben Regeln."
     },
     "m_rename": {
      "n": "Serie umbenennen…",
      "d": "Ab Zugriffsstufe 2."
     },
     "m_copy": {
      "n": "Versuchsserie kopieren…",
      "d": "Neue Serie im selben Experiment mit den Düsen dieser Serie (wie Add Trial Series)."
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
      "d": "Wer die Karte verschieben darf (in «Aufräumen» nur Superuser). Ein Superuser kann sie 90 Tage lang aus dem Papierkorb holen."
     }
    }
   },
   {
    "k": "Suchen & Archiv",
    "title": "Suchen, Archiv und unterwegs",
    "text": "Jede Spalte hat ihr eigenes Suchfeld. Das Archiv ist nach Jahr und Experiment-Nummer gruppiert. Klicke auf «▸ 2026», um es aufzuklappen.",
    "steps": [
     "In das Suchfeld einer Spalte tippen.",
     "Im Archiv Jahr und Experiment aufklappen, dann Doppelklick auf die Serie.",
     "⤢ zeigt eine Spalte allein."
    ],
    "tip": "Auf dem Handy wählst du die Spalte oben über Reiter. Eine Karte lange drücken und auf einen Reiter ziehen ändert den Status.",
    "spots": {
     "colsearch": {
      "n": "1 · Suche in der Spalte",
      "d": "Hier steht «B»: nur passende Karten bleiben sichtbar. Der Zähler zeigt Treffer / alle."
     },
     "archive": {
      "n": "2 · Archiv",
      "d": "Gruppiert nach Jahr und Experiment-Nummer, mit eigener Suche."
     },
     "expand": {
      "n": "3 · Spalte gross",
      "d": "Probier es: ⤢ zeigt nur diese Spalte, ✕ führt zurück."
     },
     "live": {
      "n": "4 · Selbst aktuell",
      "d": "Das Backlog prüft alle 30 Sekunden, ob sich etwas geändert hat, und lädt nur dann neu – nicht während du ziehst."
     },
     "phone": {
      "n": "5 · Auf dem Handy",
      "d": "Statt Spalten nebeneinander: Reiter pro Status. Lange drücken und auf einen Reiter ziehen."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wie übernimmst du eine Serie aus dem Backlog?",
    "a": [
     "Karte nach «In Arbeit» ziehen",
     "Karte doppelklicken",
     "Rechtsklick → Link kopieren",
     "F5 drücken"
    ],
    "c": 0,
    "e": "Wer die Karte aus dem Backlog zieht, wird Besitzer der Serie.",
    "sc": 2
   },
   {
    "q": "Wer darf eine Serie nach «Aufräumen» verschieben?",
    "a": [
     "Nur Superuser",
     "Alle",
     "Nur der Besitzer",
     "Ab Zugriffsstufe 2"
    ],
    "c": 0,
    "e": "Hinein und heraus aus «Aufräumen» dürfen nur Superuser.",
    "sc": 3
   },
   {
    "q": "Was zeigt der farbige Streifen links an einer Karte?",
    "a": [
     "Den Besitzer der Serie",
     "Die Priorität",
     "Ob ein Fazit fehlt",
     "Die Maschine"
    ],
    "c": 0,
    "e": "Jeder Besitzer hat seine Farbe.",
    "sc": 1
   },
   {
    "q": "Eine Karte in «Erledigt» hat einen gestrichelten Ring. Was fehlt?",
    "a": [
     "Das Fazit",
     "Der Report",
     "Die Maschine",
     "Ein Anhang"
    ],
    "c": 0,
    "e": "Gestrichelter Ring = erledigt, aber noch ohne Fazit.",
    "sc": 1
   },
   {
    "q": "Wie verschiebst du mehrere Karten auf einmal?",
    "a": [
     "Mit Strg+Klick wählen, dann eine davon ziehen",
     "Jede Karte einzeln doppelklicken",
     "Mit F1",
     "Das geht nicht"
    ],
    "c": 0,
    "e": "Alle gewählten Karten wandern mit; die Regeln gelten für jede.",
    "sc": 4
   },
   {
    "q": "Was bedeutet RETEST auf einer Karte?",
    "a": [
     "Ein Laborwert soll nochmals geprüft werden",
     "Die Serie ist gelöscht",
     "Das Fazit ist negativ",
     "Die Serie ist archiviert"
    ],
    "c": 0,
    "e": "Die Serie kommt mit höchster Priorität zurück ins Backlog.",
    "sc": 3
   }
  ],
  "app": {
   "bl.cardTip": "Doppelklick öffnet · Strg+Doppelklick oder Mittelklick = neuer Tab · Strg/Umschalt+Klick wählt mehrere Karten",
   "bl.collapse": "Zurück zu allen Spalten",
   "bl.expand": "Diese Spalte als Vollbild zeigen",
   "bl.hint": "Karte auf eine andere Spalte ziehen, um den Status zu ändern.",
   "bl.machine.cancel": "Abbrechen",
   "bl.machine.ok": "Verschieben",
   "bl.machine.text": "{series} hat eine Platzhalter-Maschine (Joker). Auf welcher Maschine läuft sie tatsächlich?",
   "bl.machine.title": "Maschine wählen",
   "bl.many.ask": "{n} Serien nach \"{status}\" verschieben?",
   "bl.many.title": "Serien verschieben",
   "bl.retest": "RETEST",
   "bl.searchArchived": "Archiv durchsuchen…",
   "bl.searchColumn": "{col} durchsuchen…",
   "bl.selected": "{n} gewählt",
   "bl.title": "Backlog",
   "bl.welcome": "Willkommen, {name}",
   "cc.archiveQ": "Diese Serie hat noch kein Fazit (Reiter \"Fazit\" in Show Experiment). Trotzdem archivieren?",
   "cc.doneMissing": "Done – noch kein Fazit",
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
   "h1": "Backlog: all series by status",
   "lead": "The Backlog is the board of all trial series. Each series is a card, each column a status. Whoever drags a card from Backlog to «In Progress» takes over the series. Six scenes show cards, dragging, rules, the right-click menu and search.",
   "note": "Re-drawn screen with invented series. Nothing is moved or saved in this tutorial. The rules are the same as in TrippleT.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "you": "You",
   "asSu": "practise as superuser",
   "nowSu": "You now practise as superuser: To Be Cleaned and Archived are open.",
   "nowNoSu": "You practise as a normal user (access level 2).",
   "nowDrag": "Drag a card into another column with the mouse. Green = allowed, red = not allowed.",
   "nowMoved": "«{n}» is now in «{to}».",
   "nowCancel": "Cancelled – the card stays where it was.",
   "nowJoker": "This series still has a placeholder machine (joker). Choose the real machine.",
   "ruleOwner": "Not allowed: only the owner of the series or a superuser may change the status.",
   "ruleClean": "Not allowed: only superusers move series into or out of «To Be Cleaned».",
   "ruleArchive": "Not allowed: series come into the archive from «To Be Cleaned» (access level 2); everything else superusers only.",
   "nowSel": "Ctrl+click adds single cards, Shift+click a whole range.",
   "nowMenu": "Click a menu entry: it is explained on the right.",
   "rulesHead": [
    "Move",
    "Who may"
   ],
   "rules": [
    [
     "Backlog → any other column",
     "Everyone (you become the owner)"
    ],
    [
     "Any other status change",
     "Owner of the series or a superuser"
    ],
    [
     "→ To Be Cleaned, or back out",
     "Superusers only"
    ],
    [
     "To Be Cleaned → Archived",
     "Access level 2 or higher"
    ],
    [
     "Any other move into or out of Archived",
     "Superusers only"
    ]
   ],
   "retestLine": "If a superuser flags a lab value for retesting, the series comes back into the Backlog with top priority."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "The board at a glance",
    "text": "Five columns, one per status. A series moves from left to right: planned, in progress, done, cleaned up, archived.",
    "steps": [
     "Click the green numbers above the columns.",
     "Every column has its own search field.",
     "⤢ shows one column alone, across the full width."
    ],
    "tip": "The Backlog updates itself: if someone else moves a card, you see it within 30 seconds.",
    "spots": {
     "col1": {
      "n": "1 · Backlog",
      "d": "Planned series nobody has started yet. Everyone may take a card from here."
     },
     "col2": {
      "n": "2 · In Progress",
      "d": "Series being worked on. The coloured stripe shows the owner."
     },
     "col3": {
      "n": "3 · Done",
      "d": "Finished series. Now is the right moment for the conclusion."
     },
     "col4": {
      "n": "4 · To Be Cleaned",
      "d": "A superuser reviews and tidies up the series. Open retests are closed here."
     },
     "col5": {
      "n": "5 · Archived",
      "d": "Completed series, grouped by year and experiment number, with their own search."
     },
     "search": {
      "n": "Column search",
      "d": "Every word must appear (name, experiment ID …). The counter shows hits / all."
     },
     "expand": {
      "n": "⤢ Column large",
      "d": "Shows only this column across the full width. ✕ goes back."
     },
     "welcome": {
      "n": "Welcome",
      "d": "Your welcome message. You change the text in Settings."
     }
    }
   },
   {
    "k": "Card",
    "title": "What a card shows",
    "text": "Each card shows the key facts of a series. Small icons show what already exists for it. Click the letters.",
    "steps": [
     "Double-click a card to open Show Experiment.",
     "Ctrl + double-click or the middle mouse button opens a new tab.",
     "Hover over the card to see retest and conclusion."
    ],
    "tip": "Clicking an icon opens the report or the experiment request directly (Ctrl+click = new tab).",
    "spots": {
     "stripe": {
      "n": "A · Coloured stripe",
      "d": "The owner's colour (in «In Progress» and «Done»)."
     },
     "name": {
      "n": "B · Series name",
      "d": "The name of the trial series."
     },
     "sub": {
      "n": "C · Second line",
      "d": "Experiment ID, machine, status, priority and owner."
     },
     "retest": {
      "n": "D · RETEST",
      "d": "A lab value should be tested again. Hover to see which trial."
     },
     "report": {
      "n": "E · Report",
      "d": "A saved report exists. Click to open it."
     },
     "notes": {
      "n": "F · Notes",
      "d": "The series has notes."
     },
     "attach": {
      "n": "G · Attachments",
      "d": "Images or PDFs are attached."
     },
     "er": {
      "n": "H · ER",
      "d": "Linked experiment request. Click to open it."
     },
     "ring": {
      "n": "I · Dashed ring",
      "d": "Done, but no conclusion yet."
     },
     "dot": {
      "n": "J · Coloured dot",
      "d": "The conclusion is written. The colour shows the result (e.g. green = achieved)."
     }
    }
   },
   {
    "k": "Drag",
    "title": "Drag cards (practice)",
    "text": "You change the status by dragging the card into another column. Try it: drag «Demo series A» to «In Progress» – it still has a joker machine.",
    "steps": [
     "Grab a card with the mouse and drag it into another column.",
     "Green frame = allowed, red frame = not allowed.",
     "Dragged out of the Backlog, you become the owner of the series."
    ],
    "tip": "If you archive a series without a conclusion, TrippleT asks. Also try «practise as superuser».",
    "spots": {
     "su": {
      "n": "Practise as superuser",
      "d": "Superusers may do more: To Be Cleaned, Archived, other people's cards. Only in this practice – your real rights do not change."
     }
    }
   },
   {
    "k": "Rules",
    "title": "Who may move where?",
    "text": "Not every move is allowed for everyone. This keeps it clear who is responsible for a series. Click a row.",
    "steps": [
     "Taking from the Backlog: everyone.",
     "After that: the owner or a superuser.",
     "To Be Cleaned and Archived: see the table."
    ],
    "tip": "If a card may not be moved, TrippleT says why. With several cards it lists the ones that were not allowed.",
    "spots": {
     "r1": {
      "n": "Backlog → other column",
      "d": "Everyone may take over a series. Whoever drags it becomes the owner."
     },
     "r2": {
      "n": "Other status change",
      "d": "Only the owner of the series or a superuser."
     },
     "r3": {
      "n": "To Be Cleaned",
      "d": "In and out for superusers only. Open retests are closed on the way in."
     },
     "r4": {
      "n": "To Be Cleaned → Archived",
      "d": "Access level 2 or higher. Without a conclusion TrippleT asks first."
     },
     "r5": {
      "n": "Archive otherwise",
      "d": "Other moves into or out of the archive for superusers only, e.g. bringing a series back to «Done»."
     },
     "retest": {
      "n": "Retest",
      "d": "The series comes back into the Backlog with top priority and shows RETEST. The flag closes when it is moved to «To Be Cleaned»."
     }
    }
   },
   {
    "k": "Several & right-click",
    "title": "Several cards and the right-click menu",
    "text": "With Ctrl or Shift you select several cards. Drag one of them and all move along. Right-click a card for the menu. Try both.",
    "steps": [
     "Ctrl+click several cards (Shift+click = a whole range).",
     "Right-click a card.",
     "Click a menu entry: it is explained on the right."
    ],
    "tip": "Handy for moving many series from «To Be Cleaned» to «Archived» at once.",
    "spots": {
     "m_open": {
      "n": "Open",
      "d": "Opens the series in Show Experiment."
     },
     "m_tab": {
      "n": "Open in new tab",
      "d": "The series in a new browser tab, the Backlog stays open."
     },
     "m_win": {
      "n": "Open in new window",
      "d": "The series in its own window, e.g. for a second screen."
     },
     "m_link": {
      "n": "Copy link",
      "d": "A link to the series, to paste into mail or chat."
     },
     "m_prio": {
      "n": "Change priority…",
      "d": "A number from 0 to 999. It shows on the card as «Prio n»."
     },
     "m_status": {
      "n": "Change status",
      "d": "Like dragging, without the mouse. The same rules apply."
     },
     "m_rename": {
      "n": "Rename trial series…",
      "d": "Access level 2 or higher."
     },
     "m_copy": {
      "n": "Copy trial series…",
      "d": "New series in the same experiment with the jets of this one (like Add Trial Series)."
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
      "d": "Whoever may move the card (in «To Be Cleaned» superusers only). A superuser can restore it from the recycle bin for 90 days."
     }
    }
   },
   {
    "k": "Search & archive",
    "title": "Search, archive and on the go",
    "text": "Every column has its own search field. The archive is grouped by year and experiment number. Click «▸ 2026» to open it.",
    "steps": [
     "Type into the search field of a column.",
     "In the archive open the year and experiment, then double-click the series.",
     "⤢ shows one column alone."
    ],
    "tip": "On the phone you choose the column with tabs at the top. Press and hold a card and drag it onto a tab to change the status.",
    "spots": {
     "colsearch": {
      "n": "1 · Search in the column",
      "d": "It says «B» here: only matching cards stay visible. The counter shows hits / all."
     },
     "archive": {
      "n": "2 · Archive",
      "d": "Grouped by year and experiment number, with its own search."
     },
     "expand": {
      "n": "3 · Column large",
      "d": "Try it: ⤢ shows only this column, ✕ goes back."
     },
     "live": {
      "n": "4 · Stays up to date",
      "d": "Every 30 seconds the Backlog checks for changes and only reloads then – not while you drag."
     },
     "phone": {
      "n": "5 · On the phone",
      "d": "Instead of columns side by side: one tab per status. Press and hold, then drag onto a tab."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "How do you take over a series from the Backlog?",
    "a": [
     "Drag the card to «In Progress»",
     "Double-click the card",
     "Right-click → Copy link",
     "Press F5"
    ],
    "c": 0,
    "e": "Whoever drags the card out of the Backlog becomes the owner.",
    "sc": 2
   },
   {
    "q": "Who may move a series to «To Be Cleaned»?",
    "a": [
     "Superusers only",
     "Everyone",
     "Only the owner",
     "Access level 2 or higher"
    ],
    "c": 0,
    "e": "Only superusers move series into or out of «To Be Cleaned».",
    "sc": 3
   },
   {
    "q": "What does the coloured stripe on the left of a card show?",
    "a": [
     "The owner of the series",
     "The priority",
     "Whether a conclusion is missing",
     "The machine"
    ],
    "c": 0,
    "e": "Each owner has their own colour.",
    "sc": 1
   },
   {
    "q": "A card in «Done» has a dashed ring. What is missing?",
    "a": [
     "The conclusion",
     "The report",
     "The machine",
     "An attachment"
    ],
    "c": 0,
    "e": "Dashed ring = done, but no conclusion yet.",
    "sc": 1
   },
   {
    "q": "How do you move several cards at once?",
    "a": [
     "Select them with Ctrl+click, then drag one",
     "Double-click each card",
     "With F1",
     "Not possible"
    ],
    "c": 0,
    "e": "All selected cards move along; the rules apply to each.",
    "sc": 4
   },
   {
    "q": "What does RETEST on a card mean?",
    "a": [
     "A lab value should be tested again",
     "The series is deleted",
     "The conclusion is negative",
     "The series is archived"
    ],
    "c": 0,
    "e": "The series comes back into the Backlog with top priority.",
    "sc": 3
   }
  ],
  "app": {
   "bl.cardTip": "Double-click to open · Ctrl+double-click or middle click = new tab · Ctrl/Shift+click selects several cards",
   "bl.collapse": "Back to all columns",
   "bl.expand": "Show this column full screen",
   "bl.hint": "Drag a card onto another column to change its status.",
   "bl.machine.cancel": "Cancel",
   "bl.machine.ok": "Move",
   "bl.machine.text": "{series} has a placeholder (joker) machine. On which machine will it actually run?",
   "bl.machine.title": "Choose the machine",
   "bl.many.ask": "Move {n} series to \"{status}\"?",
   "bl.many.title": "Move series",
   "bl.retest": "RETEST",
   "bl.searchArchived": "Search archived…",
   "bl.searchColumn": "Search {col}…",
   "bl.selected": "{n} selected",
   "bl.title": "Backlog",
   "bl.welcome": "Welcome, {name}",
   "cc.archiveQ": "This series has no conclusion yet (tab \"Conclusion\" in Show Experiment). Archive it anyway?",
   "cc.doneMissing": "Done – no conclusion yet",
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
   "h1": "Backlog: todas las series por estado",
   "lead": "El Backlog es el tablero de todas las series de ensayos. Cada serie es una tarjeta, cada columna un estado. Quien arrastra una tarjeta del Backlog a «En curso» se hace cargo de la serie. Seis escenas muestran tarjetas, arrastrar, reglas, el menú de clic derecho y la búsqueda.",
   "note": "Pantalla redibujada con series inventadas. En este tutorial no se mueve ni se guarda nada. Las reglas son las mismas que en TrippleT.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "you": "Tú",
   "asSu": "practicar como superusuario",
   "nowSu": "Ahora practicas como superusuario: Por limpiar y Archivado están abiertos.",
   "nowNoSu": "Practicas como usuario normal (nivel de acceso 2).",
   "nowDrag": "Arrastra una tarjeta con el ratón a otra columna. Verde = permitido, rojo = no permitido.",
   "nowMoved": "«{n}» está ahora en «{to}».",
   "nowCancel": "Cancelado – la tarjeta se queda donde estaba.",
   "nowJoker": "Esta serie aún tiene una máquina provisional (comodín). Elige la máquina real.",
   "ruleOwner": "No permitido: solo el responsable de la serie o un superusuario puede cambiar el estado.",
   "ruleClean": "No permitido: solo los superusuarios mueven series a «Por limpiar» o desde allí.",
   "ruleArchive": "No permitido: al archivo llegan series desde «Por limpiar» (nivel de acceso 2); todo lo demás solo superusuarios.",
   "nowSel": "Ctrl+clic añade tarjetas sueltas, Mayús+clic un rango entero.",
   "nowMenu": "Haz clic en una opción del menú: se explica a la derecha.",
   "rulesHead": [
    "Mover",
    "Quién puede"
   ],
   "rules": [
    [
     "Backlog → cualquier otra columna",
     "Todos (pasas a ser responsable)"
    ],
    [
     "Cualquier otro cambio de estado",
     "Responsable de la serie o superusuario"
    ],
    [
     "→ Por limpiar, o salir de allí",
     "Solo superusuarios"
    ],
    [
     "Por limpiar → Archivado",
     "Nivel de acceso 2 o superior"
    ],
    [
     "Cualquier otro movimiento hacia o desde Archivado",
     "Solo superusuarios"
    ]
   ],
   "retestLine": "Si un superusuario marca un valor de laboratorio para repetir, la serie vuelve al Backlog con máxima prioridad."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "El tablero de un vistazo",
    "text": "Cinco columnas, una por estado. Una serie avanza de izquierda a derecha: planificada, en curso, terminada, limpiada, archivada.",
    "steps": [
     "Haz clic en los números verdes sobre las columnas.",
     "Cada columna tiene su propio campo de búsqueda.",
     "⤢ muestra una sola columna a todo el ancho."
    ],
    "tip": "El Backlog se actualiza solo: si otra persona mueve una tarjeta, lo ves en 30 segundos como máximo.",
    "spots": {
     "col1": {
      "n": "1 · Backlog",
      "d": "Series planificadas que nadie ha empezado. Todos pueden tomar una tarjeta de aquí."
     },
     "col2": {
      "n": "2 · En curso",
      "d": "Series en las que se trabaja. La franja de color muestra el responsable."
     },
     "col3": {
      "n": "3 · Terminado",
      "d": "Series terminadas. Es el momento adecuado para la conclusión."
     },
     "col4": {
      "n": "4 · Por limpiar",
      "d": "Un superusuario revisa y ordena la serie. Aquí se cierran las repeticiones abiertas."
     },
     "col5": {
      "n": "5 · Archivado",
      "d": "Series cerradas, agrupadas por año y número de experimento, con búsqueda propia."
     },
     "search": {
      "n": "Búsqueda de la columna",
      "d": "Cada palabra debe aparecer (nombre, ID de experimento …). El contador muestra resultados / total."
     },
     "expand": {
      "n": "⤢ Columna grande",
      "d": "Muestra solo esta columna a todo el ancho. ✕ vuelve."
     },
     "welcome": {
      "n": "Bienvenida",
      "d": "Tu mensaje de bienvenida. El texto se cambia en Ajustes."
     }
    }
   },
   {
    "k": "Tarjeta",
    "title": "Qué muestra una tarjeta",
    "text": "Cada tarjeta muestra los datos clave de una serie. Pequeños iconos indican lo que ya existe. Haz clic en las letras.",
    "steps": [
     "Doble clic en una tarjeta abre Show Experiment.",
     "Ctrl + doble clic o el botón central abre una pestaña nueva.",
     "Al pasar el ratón ves la repetición y la conclusión."
    ],
    "tip": "Un clic en un icono abre directamente el informe o la solicitud de experimento (Ctrl+clic = pestaña nueva).",
    "spots": {
     "stripe": {
      "n": "A · Franja de color",
      "d": "El color del responsable (en «En curso» y «Terminado»)."
     },
     "name": {
      "n": "B · Nombre de la serie",
      "d": "El nombre de la serie de ensayos."
     },
     "sub": {
      "n": "C · Segunda línea",
      "d": "ID de experimento, máquina, estado, prioridad y responsable."
     },
     "retest": {
      "n": "D · RETEST",
      "d": "Un valor de laboratorio debe repetirse. Al pasar el ratón ves qué ensayo."
     },
     "report": {
      "n": "E · Informe",
      "d": "Existe un informe guardado. Un clic lo abre."
     },
     "notes": {
      "n": "F · Notas",
      "d": "La serie tiene notas."
     },
     "attach": {
      "n": "G · Adjuntos",
      "d": "Hay imágenes o PDF adjuntos."
     },
     "er": {
      "n": "H · ER",
      "d": "Solicitud de experimento vinculada. Un clic la abre."
     },
     "ring": {
      "n": "I · Anillo discontinuo",
      "d": "Terminado, pero aún sin conclusión."
     },
     "dot": {
      "n": "J · Punto de color",
      "d": "La conclusión está escrita. El color muestra el resultado (p. ej. verde = logrado)."
     }
    }
   },
   {
    "k": "Arrastrar",
    "title": "Arrastrar tarjetas (práctica)",
    "text": "El estado cambia al arrastrar la tarjeta a otra columna. Pruébalo: arrastra «Demo series A» a «En curso» – aún tiene una máquina comodín.",
    "steps": [
     "Coge una tarjeta con el ratón y arrástrala a otra columna.",
     "Marco verde = permitido, marco rojo = no permitido.",
     "Al sacarla del Backlog pasas a ser responsable de la serie."
    ],
    "tip": "Si archivas una serie sin conclusión, TrippleT pregunta. Prueba también «practicar como superusuario».",
    "spots": {
     "su": {
      "n": "Practicar como superusuario",
      "d": "Los superusuarios pueden más: Por limpiar, Archivado, tarjetas ajenas. Solo en esta práctica – tus permisos reales no cambian."
     }
    }
   },
   {
    "k": "Reglas",
    "title": "¿Quién puede mover a dónde?",
    "text": "No todos los movimientos están permitidos para todos. Así queda claro quién es responsable de una serie. Haz clic en una fila.",
    "steps": [
     "Tomar del Backlog: todos.",
     "Después: el responsable o un superusuario.",
     "Por limpiar y Archivado: ver la tabla."
    ],
    "tip": "Si una tarjeta no se puede mover, TrippleT dice por qué. Con varias tarjetas indica cuáles no estaban permitidas.",
    "spots": {
     "r1": {
      "n": "Backlog → otra columna",
      "d": "Todos pueden hacerse cargo de una serie. Quien la arrastra pasa a ser responsable."
     },
     "r2": {
      "n": "Otro cambio de estado",
      "d": "Solo el responsable de la serie o un superusuario."
     },
     "r3": {
      "n": "Por limpiar",
      "d": "Entrar y salir solo para superusuarios. Al entrar se cierran las repeticiones abiertas."
     },
     "r4": {
      "n": "Por limpiar → Archivado",
      "d": "Nivel de acceso 2 o superior. Sin conclusión TrippleT pregunta antes."
     },
     "r5": {
      "n": "Archivo en otros casos",
      "d": "Otros movimientos hacia o desde el archivo solo para superusuarios, p. ej. devolver una serie a «Terminado»."
     },
     "retest": {
      "n": "Repetición",
      "d": "La serie vuelve al Backlog con máxima prioridad y muestra RETEST. La bandera se cierra al moverla a «Por limpiar»."
     }
    }
   },
   {
    "k": "Varias y clic derecho",
    "title": "Varias tarjetas y el menú de clic derecho",
    "text": "Con Ctrl o Mayús eliges varias tarjetas. Si arrastras una, se mueven todas. Clic derecho en una tarjeta abre el menú. Prueba ambas cosas.",
    "steps": [
     "Ctrl+clic en varias tarjetas (Mayús+clic = un rango entero).",
     "Clic derecho en una tarjeta.",
     "Haz clic en una opción: se explica a la derecha."
    ],
    "tip": "Útil para mover muchas series de «Por limpiar» a «Archivado» a la vez.",
    "spots": {
     "m_open": {
      "n": "Abrir",
      "d": "Abre la serie en Show Experiment."
     },
     "m_tab": {
      "n": "Abrir en pestaña nueva",
      "d": "La serie en una pestaña nueva del navegador, el Backlog sigue abierto."
     },
     "m_win": {
      "n": "Abrir en ventana nueva",
      "d": "La serie en su propia ventana, p. ej. para una segunda pantalla."
     },
     "m_link": {
      "n": "Copiar enlace",
      "d": "Un enlace a la serie para pegar en un correo o chat."
     },
     "m_prio": {
      "n": "Cambiar prioridad…",
      "d": "Un número de 0 a 999. Aparece en la tarjeta como «Prio n»."
     },
     "m_status": {
      "n": "Cambiar estado",
      "d": "Como arrastrar, pero sin ratón. Se aplican las mismas reglas."
     },
     "m_rename": {
      "n": "Renombrar serie…",
      "d": "Nivel de acceso 2 o superior."
     },
     "m_copy": {
      "n": "Copiar serie de ensayos…",
      "d": "Nueva serie en el mismo experimento con las boquillas de esta (como Add Trial Series)."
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
      "d": "Quien puede mover la tarjeta (en «Por limpiar» solo superusuarios). Un superusuario puede recuperarla de la papelera durante 90 días."
     }
    }
   },
   {
    "k": "Buscar y archivo",
    "title": "Buscar, archivo y en movimiento",
    "text": "Cada columna tiene su propio campo de búsqueda. El archivo está agrupado por año y número de experimento. Haz clic en «▸ 2026» para abrirlo.",
    "steps": [
     "Escribe en el campo de búsqueda de una columna.",
     "En el archivo abre año y experimento, luego doble clic en la serie.",
     "⤢ muestra una sola columna."
    ],
    "tip": "En el móvil eliges la columna con pestañas arriba. Mantén pulsada una tarjeta y arrástrala a una pestaña para cambiar el estado.",
    "spots": {
     "colsearch": {
      "n": "1 · Búsqueda en la columna",
      "d": "Aquí pone «B»: solo quedan visibles las tarjetas que coinciden. El contador muestra resultados / total."
     },
     "archive": {
      "n": "2 · Archivo",
      "d": "Agrupado por año y número de experimento, con búsqueda propia."
     },
     "expand": {
      "n": "3 · Columna grande",
      "d": "Pruébalo: ⤢ muestra solo esta columna, ✕ vuelve."
     },
     "live": {
      "n": "4 · Siempre al día",
      "d": "Cada 30 segundos el Backlog comprueba si hay cambios y solo entonces recarga – no mientras arrastras."
     },
     "phone": {
      "n": "5 · En el móvil",
      "d": "En lugar de columnas: una pestaña por estado. Mantén pulsado y arrastra a una pestaña."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cómo te haces cargo de una serie del Backlog?",
    "a": [
     "Arrastrar la tarjeta a «En curso»",
     "Doble clic en la tarjeta",
     "Clic derecho → Copiar enlace",
     "Pulsar F5"
    ],
    "c": 0,
    "e": "Quien saca la tarjeta del Backlog pasa a ser responsable.",
    "sc": 2
   },
   {
    "q": "¿Quién puede mover una serie a «Por limpiar»?",
    "a": [
     "Solo superusuarios",
     "Todos",
     "Solo el responsable",
     "Nivel de acceso 2 o superior"
    ],
    "c": 0,
    "e": "Solo los superusuarios mueven series a «Por limpiar» o desde allí.",
    "sc": 3
   },
   {
    "q": "¿Qué muestra la franja de color a la izquierda de una tarjeta?",
    "a": [
     "El responsable de la serie",
     "La prioridad",
     "Si falta la conclusión",
     "La máquina"
    ],
    "c": 0,
    "e": "Cada responsable tiene su color.",
    "sc": 1
   },
   {
    "q": "Una tarjeta en «Terminado» tiene un anillo discontinuo. ¿Qué falta?",
    "a": [
     "La conclusión",
     "El informe",
     "La máquina",
     "Un adjunto"
    ],
    "c": 0,
    "e": "Anillo discontinuo = terminado, pero aún sin conclusión.",
    "sc": 1
   },
   {
    "q": "¿Cómo mueves varias tarjetas a la vez?",
    "a": [
     "Elegirlas con Ctrl+clic y arrastrar una",
     "Doble clic en cada tarjeta",
     "Con F1",
     "No es posible"
    ],
    "c": 0,
    "e": "Todas las tarjetas elegidas se mueven; las reglas valen para cada una.",
    "sc": 4
   },
   {
    "q": "¿Qué significa RETEST en una tarjeta?",
    "a": [
     "Un valor de laboratorio debe repetirse",
     "La serie está eliminada",
     "La conclusión es negativa",
     "La serie está archivada"
    ],
    "c": 0,
    "e": "La serie vuelve al Backlog con máxima prioridad.",
    "sc": 3
   }
  ],
  "app": {
   "bl.cardTip": "Doble clic abre · Ctrl+doble clic o clic central = pestaña nueva · Ctrl/Mayús+clic selecciona varias tarjetas",
   "bl.collapse": "Volver a todas las columnas",
   "bl.expand": "Mostrar esta columna a pantalla completa",
   "bl.hint": "Arrastra una tarjeta a otra columna para cambiar su estado.",
   "bl.machine.cancel": "Cancelar",
   "bl.machine.ok": "Mover",
   "bl.machine.text": "{series} tiene una máquina provisional (comodín). ¿En qué máquina se ejecutará realmente?",
   "bl.machine.title": "Elegir la máquina",
   "bl.many.ask": "¿Mover {n} series a \"{status}\"?",
   "bl.many.title": "Mover series",
   "bl.retest": "REPETIR",
   "bl.searchArchived": "Buscar en el archivo…",
   "bl.searchColumn": "Buscar en {col}…",
   "bl.selected": "{n} seleccionadas",
   "bl.title": "Backlog",
   "bl.welcome": "Bienvenido/a, {name}",
   "cc.archiveQ": "Esta serie aún no tiene conclusión (pestaña \"Conclusión\" en Show Experiment). ¿Archivarla de todos modos?",
   "cc.doneMissing": "Done – aún sin conclusión",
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
   "h1": "Backlog：按状态查看所有系列",
   "lead": "Backlog 是所有试验系列的看板。每个系列是一张卡片，每一列是一个状态。把卡片从 Backlog 拖到「进行中」的人就接手了该系列。六个场景介绍卡片、拖动、规则、右键菜单和搜索。",
   "note": "按界面重绘，系列均为虚构。本教程不会移动或保存任何内容。规则与 TrippleT 中相同。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "you": "你",
   "asSu": "以超级用户身份练习",
   "nowSu": "你正在以超级用户身份练习：待清理和已归档已开放。",
   "nowNoSu": "你正在以普通用户身份练习（访问级别 2）。",
   "nowDrag": "用鼠标把卡片拖到另一列。绿色 = 允许，红色 = 不允许。",
   "nowMoved": "「{n}」现在位于「{to}」。",
   "nowCancel": "已取消 – 卡片留在原处。",
   "nowJoker": "此系列仍使用占位机器（Joker）。请选择实际机器。",
   "ruleOwner": "不允许：只有系列负责人或超级用户可以更改状态。",
   "ruleClean": "不允许：只有超级用户可以移入或移出「待清理」。",
   "ruleArchive": "不允许：系列从「待清理」进入归档（访问级别 2 起）；其他情况仅限超级用户。",
   "nowSel": "Ctrl+点击可逐张添加卡片，Shift+点击可选择一整段。",
   "nowMenu": "点击一个菜单项：右侧会显示说明。",
   "rulesHead": [
    "移动",
    "谁可以"
   ],
   "rules": [
    [
     "Backlog → 任意其他列",
     "所有人（你成为负责人）"
    ],
    [
     "其他任何状态更改",
     "系列负责人或超级用户"
    ],
    [
     "→ 待清理，或从中移出",
     "仅限超级用户"
    ],
    [
     "待清理 → 已归档",
     "访问级别 2 及以上"
    ],
    [
     "其他移入或移出归档的操作",
     "仅限超级用户"
    ]
   ],
   "retestLine": "如果超级用户将某个实验室数值标记为需复测，该系列会以最高优先级回到 Backlog。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "一眼看清看板",
    "text": "五列，每列一个状态。系列从左到右流转：计划中、进行中、已完成、已清理、已归档。",
    "steps": [
     "点击列上方的绿色数字。",
     "每一列都有自己的搜索框。",
     "⤢ 可单独全宽显示某一列。"
    ],
    "tip": "Backlog 会自动更新：如果别人移动了卡片，最多 30 秒后你就能看到。",
    "spots": {
     "col1": {
      "n": "1 · 待办",
      "d": "尚无人开始的计划系列。所有人都可以从这里接手卡片。"
     },
     "col2": {
      "n": "2 · 进行中",
      "d": "正在进行的系列。彩色条显示负责人。"
     },
     "col3": {
      "n": "3 · 已完成",
      "d": "已完成的系列。此时适合填写结论。"
     },
     "col4": {
      "n": "4 · 待清理",
      "d": "由超级用户检查并整理系列。未完成的复测在此关闭。"
     },
     "col5": {
      "n": "5 · 已归档",
      "d": "已结束的系列，按年份和试验编号分组，有单独的搜索。"
     },
     "search": {
      "n": "列搜索框",
      "d": "每个词都必须出现（名称、试验编号…）。计数显示命中数 / 总数。"
     },
     "expand": {
      "n": "⤢ 放大列",
      "d": "全宽只显示这一列。✕ 返回。"
     },
     "welcome": {
      "n": "欢迎语",
      "d": "你的欢迎语，可在设置中修改。"
     }
    }
   },
   {
    "k": "卡片",
    "title": "卡片上显示什么",
    "text": "每张卡片显示一个系列的关键信息。小图标表示该系列已有哪些内容。点击字母查看说明。",
    "steps": [
     "双击卡片打开 Show Experiment。",
     "Ctrl + 双击或鼠标中键在新标签页中打开。",
     "鼠标悬停在卡片上可查看复测和结论。"
    ],
    "tip": "点击图标可直接打开报告或试验申请（Ctrl+点击 = 新标签页）。",
    "spots": {
     "stripe": {
      "n": "A · 彩色条",
      "d": "负责人的颜色（在「进行中」和「已完成」中）。"
     },
     "name": {
      "n": "B · 系列名称",
      "d": "试验系列的名称。"
     },
     "sub": {
      "n": "C · 第二行",
      "d": "试验编号、机器、状态、优先级和负责人。"
     },
     "retest": {
      "n": "D · RETEST",
      "d": "某个实验室数值需要重测。悬停可查看是哪个试验。"
     },
     "report": {
      "n": "E · 报告",
      "d": "已有保存的报告。点击打开。"
     },
     "notes": {
      "n": "F · 备注",
      "d": "该系列有备注。"
     },
     "attach": {
      "n": "G · 附件",
      "d": "附有图片或 PDF。"
     },
     "er": {
      "n": "H · ER",
      "d": "关联的试验申请。点击打开。"
     },
     "ring": {
      "n": "I · 虚线圆圈",
      "d": "已完成，但还没有结论。"
     },
     "dot": {
      "n": "J · 彩色圆点",
      "d": "结论已填写。颜色表示结果（例如绿色 = 已达成）。"
     }
    }
   },
   {
    "k": "拖动",
    "title": "拖动卡片（练习）",
    "text": "把卡片拖到另一列即可更改状态。试试看：把「Demo series A」拖到「进行中」– 它仍使用 Joker 机器。",
    "steps": [
     "用鼠标抓住卡片，拖到另一列。",
     "绿色框 = 允许，红色框 = 不允许。",
     "从 Backlog 拖出后，你就成为该系列的负责人。"
    ],
    "tip": "归档没有结论的系列时，TrippleT 会询问。也可以试试「以超级用户身份练习」。",
    "spots": {
     "su": {
      "n": "以超级用户身份练习",
      "d": "超级用户权限更多：待清理、已归档、他人的卡片。仅限本练习 – 你的实际权限不会改变。"
     }
    }
   },
   {
    "k": "规则",
    "title": "谁可以移到哪里？",
    "text": "并非每个人都能进行所有移动。这样可以明确谁对系列负责。点击某一行。",
    "steps": [
     "从 Backlog 接手：所有人。",
     "之后：负责人或超级用户。",
     "待清理和已归档：见表格。"
    ],
    "tip": "如果卡片不能移动，TrippleT 会说明原因。移动多张卡片时会列出不允许的那些。",
    "spots": {
     "r1": {
      "n": "Backlog → 其他列",
      "d": "所有人都可以接手系列。拖动的人成为负责人。"
     },
     "r2": {
      "n": "其他状态更改",
      "d": "仅限系列负责人或超级用户。"
     },
     "r3": {
      "n": "待清理",
      "d": "移入和移出仅限超级用户。移入时会关闭未完成的复测。"
     },
     "r4": {
      "n": "待清理 → 已归档",
      "d": "访问级别 2 及以上。没有结论时 TrippleT 会先询问。"
     },
     "r5": {
      "n": "其他归档操作",
      "d": "其他移入或移出归档的操作仅限超级用户，例如把系列移回「已完成」。"
     },
     "retest": {
      "n": "复测",
      "d": "系列以最高优先级回到 Backlog 并显示 RETEST。移到「待清理」时旗标关闭。"
     }
    }
   },
   {
    "k": "多选和右键",
    "title": "多张卡片和右键菜单",
    "text": "按住 Ctrl 或 Shift 可以选择多张卡片。拖动其中一张，所有选中的都会一起移动。右键点击卡片打开菜单。两种都试试。",
    "steps": [
     "Ctrl+点击多张卡片（Shift+点击 = 一整段）。",
     "右键点击一张卡片。",
     "点击菜单项：右侧会显示说明。"
    ],
    "tip": "适合一次把很多系列从「待清理」移到「已归档」。",
    "spots": {
     "m_open": {
      "n": "打开",
      "d": "在 Show Experiment 中打开系列。"
     },
     "m_tab": {
      "n": "在新标签页中打开",
      "d": "在新的浏览器标签页中打开系列，Backlog 保持打开。"
     },
     "m_win": {
      "n": "在新窗口中打开",
      "d": "在单独的窗口中打开系列，例如用于第二块屏幕。"
     },
     "m_link": {
      "n": "复制链接",
      "d": "系列的链接，可粘贴到邮件或聊天中。"
     },
     "m_prio": {
      "n": "更改优先级…",
      "d": "0 到 999 的数字，在卡片上显示为「Prio n」。"
     },
     "m_status": {
      "n": "更改状态",
      "d": "与拖动相同，只是不用鼠标。适用相同规则。"
     },
     "m_rename": {
      "n": "重命名试验系列…",
      "d": "访问级别 2 及以上。"
     },
     "m_copy": {
      "n": "复制试验系列…",
      "d": "在同一试验中新建系列，使用本系列的喷嘴（同 Add Trial Series）。"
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
      "d": "可以移动该卡片的人（在「待清理」中仅限超级用户）。超级用户可在 90 天内从回收站恢复。"
     }
    }
   },
   {
    "k": "搜索和归档",
    "title": "搜索、归档和移动端",
    "text": "每一列都有自己的搜索框。归档按年份和试验编号分组。点击「▸ 2026」展开。",
    "steps": [
     "在某一列的搜索框中输入。",
     "在归档中展开年份和试验，然后双击系列。",
     "⤢ 单独显示某一列。"
    ],
    "tip": "在手机上通过顶部的标签选择列。长按卡片并拖到某个标签上即可更改状态。",
    "spots": {
     "colsearch": {
      "n": "1 · 列内搜索",
      "d": "这里输入了「B」：只显示匹配的卡片。计数显示命中数 / 总数。"
     },
     "archive": {
      "n": "2 · 归档",
      "d": "按年份和试验编号分组，有单独的搜索。"
     },
     "expand": {
      "n": "3 · 放大列",
      "d": "试试看：⤢ 只显示这一列，✕ 返回。"
     },
     "live": {
      "n": "4 · 自动更新",
      "d": "Backlog 每 30 秒检查一次是否有变化，只有变化时才重新加载 – 拖动时不会。"
     },
     "phone": {
      "n": "5 · 在手机上",
      "d": "不再并排显示列，而是每个状态一个标签。长按后拖到标签上。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "如何从 Backlog 接手一个系列？",
    "a": [
     "把卡片拖到「进行中」",
     "双击卡片",
     "右键 → 复制链接",
     "按 F5"
    ],
    "c": 0,
    "e": "把卡片从 Backlog 拖出的人成为负责人。",
    "sc": 2
   },
   {
    "q": "谁可以把系列移到「待清理」？",
    "a": [
     "仅限超级用户",
     "所有人",
     "仅负责人",
     "访问级别 2 及以上"
    ],
    "c": 0,
    "e": "只有超级用户可以移入或移出「待清理」。",
    "sc": 3
   },
   {
    "q": "卡片左侧的彩色条表示什么？",
    "a": [
     "系列的负责人",
     "优先级",
     "是否缺少结论",
     "机器"
    ],
    "c": 0,
    "e": "每位负责人都有自己的颜色。",
    "sc": 1
   },
   {
    "q": "「已完成」中的卡片带有虚线圆圈。缺少什么？",
    "a": [
     "结论",
     "报告",
     "机器",
     "附件"
    ],
    "c": 0,
    "e": "虚线圆圈 = 已完成，但还没有结论。",
    "sc": 1
   },
   {
    "q": "如何一次移动多张卡片？",
    "a": [
     "用 Ctrl+点击选择，然后拖动其中一张",
     "逐张双击",
     "按 F1",
     "无法实现"
    ],
    "c": 0,
    "e": "所有选中的卡片会一起移动；每张都适用规则。",
    "sc": 4
   },
   {
    "q": "卡片上的 RETEST 是什么意思？",
    "a": [
     "某个实验室数值需要重测",
     "系列已删除",
     "结论为负面",
     "系列已归档"
    ],
    "c": 0,
    "e": "系列会以最高优先级回到 Backlog。",
    "sc": 3
   }
  ],
  "app": {
   "bl.cardTip": "双击打开 · Ctrl+双击或中键 = 新标签页 · Ctrl/Shift+单击可多选卡片",
   "bl.collapse": "返回所有列",
   "bl.expand": "全屏显示此列",
   "bl.hint": "将卡片拖到其他列即可更改状态。",
   "bl.machine.cancel": "取消",
   "bl.machine.ok": "移动",
   "bl.machine.text": "{series} 使用的是占位（Joker）机器。它实际在哪台机器上运行？",
   "bl.machine.title": "选择机器",
   "bl.many.ask": "将 {n} 个系列移至“{status}”？",
   "bl.many.title": "移动系列",
   "bl.retest": "需复测",
   "bl.searchArchived": "搜索归档…",
   "bl.searchColumn": "在{col}中搜索…",
   "bl.selected": "已选 {n} 个",
   "bl.title": "待办",
   "bl.welcome": "欢迎，{name}",
   "cc.archiveQ": "该系列尚无结论（Show Experiment 中的\"结论\"选项卡）。仍要归档吗？",
   "cc.doneMissing": "Done – 尚无结论",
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
