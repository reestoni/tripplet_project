window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Garnlager & Inventur",
   "lead": "Im Garnlager siehst du, welches Garn in welcher Batch auf welchen Spulen wo liegt – und ob genug da ist. Neue Lieferungen bekommen Etiketten, und mit der Inventur prüft ihr Platz für Platz, ob alles stimmt. Sieben Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundenen Garnen, Batches, Spulen und Lagerplätzen. Nichts wird gespeichert oder gedruckt.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowDirty": "Gelb = geändert, noch nicht gespeichert.",
   "nowSearch": "Die Suche prüft Garnname und Batch.",
   "nowStatus": "Nur noch Garne mit Status «{s}».",
   "nowAll": "Wieder alle Status.",
   "nowExcel": "In TrippleT käme jetzt eine Excel-Datei – genau die Zeilen, die du siehst.",
   "nowReload": "Neu geladen – z. B. wenn jemand anderes gerade etwas geändert hat.",
   "nowSaved": "Gespeichert – jede Änderung steht im Verlauf der Spule.",
   "nowUsed": "Hier siehst du, in welchen Versuchen die Spule steckt.",
   "hist1": "Neu angelegt (Demo)",
   "hist2": "Lagerplatz C04 → C03 (Demo)",
   "nowHist": "Jede Änderung mit wem und wann. Ohne Auswahl: die ganze Batch, auch ausgebuchte Spulen.",
   "nowDiscarded": "Ausgebucht: Die Spulen verschwinden aus der Liste, bleiben aber in der Datenbank (Verlauf, Versuche).",
   "nowCreatedQ": "Angelegt und in die Etiketten-Warteschlange gelegt – unten bei «Etiketten-Warteschlange».",
   "nowCreated": "Angelegt, ohne Etiketten.",
   "printed": "Demo: {n} Etikett(en) ab Feld {c} – im echten TrippleT kommt jetzt das PDF.",
   "nowPrinted": "Gedruckte Etiketten verlassen die Warteschlange.",
   "nowGotoNo": "Diese Nummer gibt es in der Übung nicht. Versuche 203 oder 241.",
   "nowGoto": "Spule #{id} gefunden: {y} / {b} – sie ist unten markiert.",
   "nowRack": "Alle Spulen, deren Lagerplatz so beginnt.",
   "nowStk": "Öffnet die Inventur (eigene Seite) – siehe die nächsten zwei Szenen.",
   "nowSelected": "{y} / {b}: {n} Spule(n) – unten in «Spulen».",
   "nowFindStart": "Wähle bei «Alle Status» den Status «Knapp» – oder tippe «PA» in die Suche.",
   "nowEditStart": "Ändere ein Gewicht oder einen Lagerplatz und klicke «Änderungen speichern».",
   "nowNewStart": "Klicke «Neue Spule(n)», speichere, dann «Etiketten drucken…».",
   "nowWhereStart": "Tippe 203 bei «Zu Spule #» und Enter – oder «C» bei der Gestell-Suche.",
   "nowTile": "{l} geprüft (Demo).",
   "nowExclude": "Rechtsklick: Platz auslassen oder wieder aufnehmen (Superuser).",
   "nowResults": "Alle Ergebnisse der Runde – mit Häkchen nur die Abweichungen.",
   "nowSingle": "Einen Platz prüfen geht auch ohne Runde – z. B. nach dem Aufräumen eines Gestells.",
   "nowRoundStart": "Klicke auf einen grauen Platz – oder mit Rechtsklick auf einen Platz.",
   "nowKept": "Die fehlenden Spulen bleiben im Bestand – nichts geändert.",
   "nowDiscardMissing": "Die fehlenden Spulen werden ausgebucht – erst jetzt, mit diesem Klick.",
   "nowAllFound": "Alles gefunden – der Platz wird grün.",
   "nowScanStart": "Tippe 221 und Enter, dann 212 (liegt laut TrippleT woanders) – oder doppelklicke eine Spule."
  },
  "scenes": [
   {
    "k": "Überblick",
    "title": "Was liegt wo?",
    "text": "Oben die Übersicht: eine Zeile pro Garn und Batch, gefärbt nach Status. Klickst du eine Zeile, erscheinen darunter ihre Spulen. Klicke auf die Nummern.",
    "steps": [
     "Seitenleiste → Werkzeuge → Garnlager.",
     "Zeile in der Übersicht anklicken.",
     "Unten die Spulen ansehen oder bearbeiten."
    ],
    "tip": "Lesen dürfen alle mit Zugang. Ändern ab Zugriffsstufe 2 – sonst steht bei den Spulen «Nur ansehen».",
    "spots": {
     "goto": {
      "n": "1 · Zu Spule #",
      "d": "Spulennummer tippen oder den QR-Code einer Etikette scannen – TrippleT springt direkt zur Spule."
     },
     "row": {
      "n": "2 · Garn / Batch",
      "d": "Eine Zeile pro Garn und Batch: Hersteller, Anzahl Spulen, kg dieser Batch, kg des ganzen Garns, Mindestbestand, Status, Lagerplätze."
     },
     "status": {
      "n": "3 · Farbe = Status",
      "d": "Grün OK, orange Knapp (unter dem Mindestbestand), rot Leer (0 kg). Der Status gilt für das ganze Garn über alle Batches."
     },
     "search": {
      "n": "4 · Suche",
      "d": "Sucht in Garnname und Batch."
     },
     "spools": {
      "n": "5 · Spulen",
      "d": "Die Spulen der gewählten Zeile: Nummer, Gewicht, Lagerplatz, Hülsenfarbe, Hersteller, Eingang."
     },
     "buttons": {
      "n": "6 · Knöpfe",
      "d": "Neue Spule(n), Verwendet in…, Verlauf…, In Etiketten-Warteschlange, Ausbuchen, Änderungen speichern."
     }
    }
   },
   {
    "k": "Finden",
    "title": "Garn finden und Bestand prüfen (Übung)",
    "text": "Mit Suche und Status-Filter findest du schnell, was knapp wird. Klicke eine Zeile an, um ihre Spulen zu sehen.",
    "steps": [
     "Status-Filter auf «Knapp» oder «Leer».",
     "Zeile anklicken.",
     "Bei Bedarf nach Excel exportieren."
    ],
    "tip": "Wird ein Garn knapp oder leer, bekommen die Superuser eine Meldung in der Glocke. Ist es wieder OK, verschwindet sie.",
    "spots": {
     "filter": {
      "n": "1 · Status-Filter",
      "d": "Alle Status, OK, Knapp oder Leer."
     },
     "yarntotal": {
      "n": "2 · Garn total",
      "d": "Summe über alle Batches dieses Garns. Danach richtet sich der Status."
     },
     "minstock": {
      "n": "3 · Mindestbestand",
      "d": "Mindestmenge für das ganze Garn. Ändern nur Superuser (Doppelklick). Leer = kein Minimum."
     },
     "locs": {
      "n": "4 · Lagerplätze",
      "d": "Wo die Spulen dieser Batch liegen."
     },
     "excel": {
      "n": "5 · Excel",
      "d": "Exportiert die Übersicht – mit Suche und Filter, die gerade gelten."
     }
    }
   },
   {
    "k": "Spulen",
    "title": "Spulen bearbeiten (Übung)",
    "text": "Gewicht, Lagerplatz, Hülsenfarbe und Hersteller änderst du direkt in der Tabelle. Gelb heisst: noch nicht gespeichert.",
    "steps": [
     "Wert in der Spulen-Tabelle ändern.",
     "«Änderungen speichern» klicken.",
     "Für Verwendet in, Verlauf oder Ausbuchen zuerst Spulen anhaken."
    ],
    "tip": "Batch oder Hersteller falsch? Doppelklick in der Übersicht korrigiert die ganze Batch auf einmal.",
    "spots": {
     "weight": {
      "n": "1 · Direkt ändern",
      "d": "Klicke ins Feld und tippe. Gewicht in kg, 0 oder mehr."
     },
     "save": {
      "n": "2 · Änderungen speichern",
      "d": "Speichert alle gelben Felder; die Zahl zeigt, wie viele es sind. Jede Änderung kommt in den Verlauf."
     },
     "tick": {
      "n": "3 · Häkchen",
      "d": "Wählt Spulen für die Knöpfe aus. «Alle auswählen» hakt alle an."
     },
     "used": {
      "n": "4 · Verwendet in…",
      "d": "Zeigt Experiment, Serie und Versuch, in denen die Spule verwendet wurde."
     },
     "hist": {
      "n": "5 · Verlauf…",
      "d": "Wer hat wann was geändert. Ohne Häkchen: die ganze Batch, auch ausgebuchte Spulen."
     },
     "discard": {
      "n": "6 · Ausbuchen",
      "d": "Spule ist leer oder weg: Sie verschwindet aus dem Bestand, bleibt aber in der Datenbank. Nur angehakte Spulen."
     }
    }
   },
   {
    "k": "Lieferung",
    "title": "Neue Lieferung und Etiketten (Übung)",
    "text": "Kommt Garn an, legst du alle Spulen auf einmal an. Ihre Etiketten landen in der Warteschlange und werden auf einem Bogen gedruckt.",
    "steps": [
     "«Neue Spule(n)»: Garn, Batch, Gewicht pro Spule, Anzahl, Lagerplatz.",
     "Häkchen für die Etiketten-Warteschlange lassen.",
     "«Etiketten drucken…» und das erste freie Feld des Bogens wählen."
    ],
    "tip": "Halb gebrauchter Bogen? Einfach auf das erste freie Feld klicken – die Etiketten beginnen dort.",
    "spots": {
     "new": {
      "n": "1 · Neue Spule(n)",
      "d": "Legt 1 bis 500 Spulen mit gleichem Gewicht an. Jede bekommt eine eigene Nummer."
     },
     "newdlg": {
      "n": "Neue Spule(n)",
      "d": "Garn, Batch, Gewicht pro Spule, Anzahl, Lagerplatz, Hülsenfarbe, Hersteller. Fehlt der Hersteller: «Neuer Hersteller…»."
     },
     "queue": {
      "n": "2 · Etiketten-Warteschlange",
      "d": "Spulen, deren Etikett noch gedruckt werden muss. «Ausgewählte entfernen» nimmt welche heraus."
     },
     "print": {
      "n": "3 · Etiketten drucken…",
      "d": "Zeigt den Bogen. Du klickst das erste freie Feld, TrippleT macht ein PDF und markiert die Etiketten als gedruckt."
     },
     "sheet": {
      "n": "Bogen",
      "d": "Graue Felder = schon gebraucht (hier Demo). Fahre über ein Feld: Blau zeigt, wo die Etiketten landen."
     },
     "addq": {
      "n": "4 · In Etiketten-Warteschlange",
      "d": "Etikett verloren? Spule anhaken und nochmals in die Warteschlange legen."
     }
    }
   },
   {
    "k": "Wo?",
    "title": "Spule und Gestell finden (Übung)",
    "text": "Du hast eine Spule in der Hand oder willst wissen, was in einem Gestell liegt? Dafür gibt es zwei schnelle Wege.",
    "steps": [
     "Spulennummer bei «Zu Spule #» tippen oder scannen.",
     "Gestell-Buchstaben bei der Gestell-Suche eingeben.",
     "Von dort geht es auch zur Inventur."
    ],
    "tip": "Mit dem Scanner: ins Feld klicken und die Etikette scannen – der Scanner tippt den Code für dich.",
    "spots": {
     "goto": {
      "n": "1 · Zu Spule #",
      "d": "Springt zur Spule und markiert sie. Bei einer ausgebuchten Spule sagt TrippleT es dir."
     },
     "rack": {
      "n": "2 · Gestell-Suche",
      "d": "Zeigt alle Garne und Batches mit Lagerplatz, der so beginnt (z. B. «C» = ganzes Gestell C). Auch als Excel."
     },
     "stocktake": {
      "n": "3 · Inventur…",
      "d": "Öffnet die Inventur. Ist ein Gestell eingetippt, ist es dort vorgeschlagen. Ab Zugriffsstufe 2."
     }
    }
   },
   {
    "k": "Inventur",
    "title": "Inventur: der Überblick über eine Runde (Übung)",
    "text": "Eine Inventur-Runde zeigt jeden Lagerplatz als Kachel. So seht ihr sofort, was schon geprüft ist und was noch fehlt – auch wenn mehrere gleichzeitig zählen.",
    "steps": [
     "Ein Superuser startet die Runde.",
     "Platz anklicken und prüfen (nächste Szene).",
     "Am Schluss schliesst der Superuser die Runde."
    ],
    "tip": "Ein Gestell ausgeräumt? Superuser lassen Plätze beim Start oder per Rechtsklick aus. «Aktualisieren» holt, was Kollegen gerade prüfen.",
    "spots": {
     "tile": {
      "n": "1 · Kachel = Lagerplatz",
      "d": "Klick = diesen Platz prüfen. Rechtsklick = mehr: Ergebnisse, nochmals prüfen, auslassen."
     },
     "legend": {
      "n": "2 · Farben",
      "d": "Grau offen, grün geprüft und alles gut, orange geprüft mit Abweichungen, gestrichelt ausgelassen."
     },
     "progress": {
      "n": "3 · Fortschritt",
      "d": "Wie viele Plätze geprüft sind und wie viele ausgelassen."
     },
     "su": {
      "n": "4 · Für Superuser",
      "d": "Neue Runde starten…, Runde abschliessen… (danach nur noch lesen und Excel). «Lagerplatz ohne Runde prüfen…» geht für alle."
     },
     "tabres": {
      "n": "5 · Ergebnisse",
      "d": "Jede Spule mit Ergebnis: gefunden, umgelagert, fehlt … Häkchen «Nur Abweichungen»."
     },
     "results": {
      "n": "Ergebnisliste",
      "d": "Orange = Abweichung. «von Hand markiert» heisst: ohne Scan als gefunden markiert."
     }
    }
   },
   {
    "k": "Prüfen",
    "title": "Einen Platz prüfen (Übung)",
    "text": "Am Platz scannst du jede Spule, die du findest. TrippleT vergleicht mit dem, was dort sein sollte, und fragt nach, wenn etwas nicht passt.",
    "steps": [
     "Platz laden.",
     "Jede Spule scannen (oder Nummer tippen + Enter).",
     "«Inventur abschliessen…» und entscheiden, was mit fehlenden Spulen passiert."
    ],
    "tip": "Auf dem Handy gibt es «📷 Mit Kamera scannen». Umlagern und Wieder-Einlagern werden sofort gespeichert; fehlende Spulen werden nur beim Abschluss ausgebucht – und nur, wenn du es anklickst.",
    "spots": {
     "scan": {
      "n": "1 · Scannen",
      "d": "Etikette scannen oder Nummer tippen, dann Enter."
     },
     "expected": {
      "n": "2 · Erwartet",
      "d": "Was laut TrippleT hier liegt. Etikette fehlt? Doppelklick = von Hand gefunden, Rechtsklick = rückgängig."
     },
     "feedback": {
      "n": "3 · Rückmeldung",
      "d": "Grün gefunden, orange Hinweis, rot unbekannte Nummer."
     },
     "move": {
      "n": "Liegt woanders",
      "d": "Die Spule ist anderswo registriert. Gib den richtigen Platz ein, um sie umzulagern – oder lass sie unverändert."
     },
     "finish": {
      "n": "4 · Inventur abschliessen…",
      "d": "Zeigt, was fehlt. «Fehlende ausbuchen» oder «Behalten (nichts ändern)». Danach ist der Platz grün oder orange."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wann ist ein Garn «Knapp»?",
    "a": [
     "Wenn alle Batches zusammen unter dem Mindestbestand liegen",
     "Wenn eine Batch weniger als 1 kg hat",
     "Wenn es lange nicht gebraucht wurde",
     "Wenn nur noch eine Spule da ist"
    ],
    "c": 0,
    "e": "Der Status gilt für das ganze Garn (Garn total).",
    "sc": 0
   },
   {
    "q": "Wer darf den Mindestbestand ändern?",
    "a": [
     "Nur Superuser",
     "Alle",
     "Nur wer das Garn angelegt hat",
     "Niemand"
    ],
    "c": 0,
    "e": "Per Doppelklick in der Übersicht.",
    "sc": 1
   },
   {
    "q": "Was macht «Ausbuchen»?",
    "a": [
     "Die Spule verschwindet aus dem Bestand, bleibt aber in der Datenbank",
     "Sie wird endgültig gelöscht",
     "Sie wird an einen anderen Platz verschoben",
     "Sie wird gedruckt"
    ],
    "c": 0,
    "e": "Verlauf und Verwendung in Versuchen bleiben erhalten.",
    "sc": 2
   },
   {
    "q": "Der Etikettenbogen ist schon halb gebraucht. Was tust du?",
    "a": [
     "Beim Drucken das erste freie Feld anklicken",
     "Einen neuen Bogen nehmen",
     "Die Etiketten einzeln drucken",
     "Nichts – TrippleT weiss es"
    ],
    "c": 0,
    "e": "Die Etiketten beginnen dann dort.",
    "sc": 3
   },
   {
    "q": "Du willst wissen, was im Gestell C liegt. Wo?",
    "a": [
     "Gestell-Suche: «C»",
     "Zu Spule #: «C»",
     "Status-Filter",
     "Verlauf…"
    ],
    "c": 0,
    "e": "Zeigt alle Lagerplätze, die mit C beginnen.",
    "sc": 4
   },
   {
    "q": "Bei der Inventur fehlen zwei Spulen. Wann werden sie ausgebucht?",
    "a": [
     "Erst beim Abschluss, wenn du «Fehlende ausbuchen» klickst",
     "Sofort beim Laden des Platzes",
     "Automatisch nach einer Woche",
     "Nie"
    ],
    "c": 0,
    "e": "Mit «Behalten (nichts ändern)» bleiben sie im Bestand.",
    "sc": 6
   }
  ],
  "app": {
   "mj.cancel": "Abbrechen",
   "mj.close": "Schliessen",
   "mj.reload": "Neu laden",
   "mj.save": "Änderungen speichern",
   "nav./tools/yarn-stock": "Garnlager",
   "st.add_queue": "In Etiketten-Warteschlange",
   "st.all_incl_discarded": "alle Spulen inkl. ausgebuchter",
   "st.all_statuses": "Alle Status",
   "st.c.batch": "Batch",
   "st.c.location": "Lagerplatz",
   "st.c.locations": "Lagerplätze",
   "st.c.minstock": "Mindestbestand (kg)",
   "st.c.producer": "Hersteller",
   "st.c.received": "Eingang",
   "st.c.spool": "Spule",
   "st.c.spools": "Spulen",
   "st.c.status": "Status",
   "st.c.total": "Total (kg)",
   "st.c.tube": "Hülsenfarbe",
   "st.c.weight": "Gewicht (kg)",
   "st.c.yarn": "Garn",
   "st.c.yarn_total": "Garn total (kg)",
   "st.change": "Änderung",
   "st.count": "{n} von {total} Zeilen",
   "st.created": "{n} Spule(n) angelegt.",
   "st.discard": "Ausbuchen",
   "st.discard_ask": "{n} Spule(n) als ausgebucht markieren?",
   "st.discarded": "{n} Spule(n) ausgebucht.",
   "st.err.bad_new_spool": "Anzahl Spulen 1–500, Gewicht 0 kg oder mehr.",
   "st.err.bad_spool_input": "Bitte eine Spulennummer (z. B. 213) eingeben oder ein Spulenetikett scannen.",
   "st.err.bad_weight": "Spule #{id}: das Gewicht muss eine Zahl in kg sein (0 oder mehr).",
   "st.err.queue_empty": "Die Etiketten-Warteschlange ist leer.",
   "st.err.spool_not_found": "Spule #{id} nicht gefunden.",
   "st.excel": "Nach Excel exportieren",
   "st.experiment": "Experiment",
   "st.go": "Los",
   "st.goto": "Zu Spule #:",
   "st.goto_ph": "213 oder Etikett scannen",
   "st.history": "Verlauf…",
   "st.history_title": "Spulen-Verlauf",
   "st.new_spools": "Neue Spule(n)",
   "st.no_changes": "Keine Änderungen.",
   "st.number": "Anzahl Spulen",
   "st.overview": "Übersicht — Garn / Batch",
   "st.print": "Etiketten drucken…",
   "st.print_info": "{n} Etikett(en) zu drucken. Die erste freie Zelle auf dem Bogen anklicken (für angebrochene Bögen). Die Etiketten im PDF gelten danach als gedruckt.",
   "st.print_title": "Etiketten drucken",
   "st.queue": "Etiketten-Warteschlange",
   "st.queued": "{n} Spule(n) in die Etiketten-Warteschlange gelegt.",
   "st.rack": "Gestell-Suche",
   "st.rack_empty": "Keine Spulen im Gestell '{rack}'.",
   "st.rack_first": "Bitte zuerst einen Gestell-Buchstaben eingeben.",
   "st.rack_label": "Gestell (z. B. \"C\"):",
   "st.remove_selected": "Ausgewählte entfernen",
   "st.saved": "{n} Spulen-Feld(er) gespeichert.",
   "st.search": "Garn / Batch suchen…",
   "st.select_all": "Alle auswählen",
   "st.select_first": "Bitte zuerst Garn/Batch oder Spulen wählen.",
   "st.select_group": "oben Garn/Batch wählen",
   "st.series": "Serie",
   "st.spools": "Spulen",
   "st.status.Empty": "Leer",
   "st.status.Low": "Knapp",
   "st.status.OK": "OK",
   "st.stocktake": "Inventur…",
   "st.tick_one": "Bitte mindestens eine Spule anhaken.",
   "st.tick_or_select": "Bitte mindestens eine Spule anhaken oder markieren.",
   "st.title": "Garnlager",
   "st.to_queue": "Neue Spulen in die Etiketten-Warteschlange",
   "st.trial": "Versuch",
   "st.used_in": "Verwendet in…",
   "st.used_in_title": "Verwendet in",
   "st.user": "Benutzer",
   "st.weight_per": "Gewicht pro Spule (kg)",
   "st.when": "Wann",
   "stk.again_ask": "{loc} wurde schon {when} von {by} geprüft. Nochmals prüfen? Das neue Ergebnis ersetzt das alte.",
   "stk.ask_move": "Spule #{id} ({desc}) ist bei {old} registriert, wurde aber hier gefunden. Den tatsächlichen Platz eingeben, um sie umzulagern, oder unverändert lassen:",
   "stk.back_scan": "Zurück zum Scannen",
   "stk.batch_x": "Batch {b}",
   "stk.by_hand": "von Hand",
   "stk.by_hand_n": "({n} von Hand)",
   "stk.by_hand_note": "von Hand markiert (nicht gescannt)",
   "stk.check_title": "Inventur",
   "stk.checked_by": "Geprüft von",
   "stk.close": "Runde abschliessen…",
   "stk.close_after": "Nach dem Abschliessen kann die Runde nur noch angesehen (und exportiert), nicht mehr geändert werden.",
   "stk.detail": "Detail",
   "stk.discard_missing": "Fehlende ausbuchen",
   "stk.expected_exact": "{n} Spule(n) sind bei {loc} registriert. Jede Spule scannen, die dort liegt.",
   "stk.expected_head": "Erwartet an diesem Platz",
   "stk.expected_hint": "(laut TrippleT) – kein Etikett? Doppelklick markiert eine Spule von Hand als gefunden, Rechtsklick macht es rückgängig.",
   "stk.fb_already": "Spule #{id} wurde schon gescannt.",
   "stk.fb_already_found": "#{id} ist schon als gefunden markiert.",
   "stk.fb_by_hand": "#{id} von Hand als gefunden markiert – {desc}.",
   "stk.fb_confirmed": "#{id} gescannt – war von Hand markiert, jetzt bestätigt.",
   "stk.fb_found": "#{id} gefunden – {desc}, {loc}",
   "stk.fb_left": "#{id} ist bei {old} registriert – unverändert gelassen.",
   "stk.fb_moved": "#{id} von {old} nach {loc} umgelagert.",
   "stk.fb_not_spool": "'{text}' ist keine Spulennummer und kein Spulenetikett.",
   "stk.fb_ready": "Bereit – erste Spule scannen.",
   "stk.fb_undone": "#{id} gilt nicht mehr als gefunden.",
   "stk.fb_unknown": "Spule #{id} gibt es in TrippleT nicht. Etikett prüfen.",
   "stk.finish": "Inventur abschliessen…",
   "stk.finish_all": "Alle erwarteten Spulen wurden gefunden.",
   "stk.finish_found": "Lagerplatz {loc}: {n} von {total} erwarteten Spulen gefunden.",
   "stk.finish_missing": "Fehlend ({n}): {ids}",
   "stk.finish_title": "Inventur abschliessen",
   "stk.finish_what": "Was soll mit den fehlenden Spulen passieren?",
   "stk.found": "Gefunden",
   "stk.found_n": "{n} von {total} erwarteten Spulen gefunden",
   "stk.keep_missing": "Behalten (nichts ändern)",
   "stk.leave_out_checked": "{loc} wurde schon geprüft. Trotzdem auslassen? Das Ergebnis bleibt in der Liste.",
   "stk.leave_unchanged": "Unverändert lassen",
   "stk.left_out_info": "{loc} ist in dieser Runde ausgelassen.",
   "stk.left_out_n": "{n} ausgelassen",
   "stk.load": "Laden",
   "stk.loc_label": "Lagerplatz (Gestell oder Fach):",
   "stk.locations": "Lagerplätze",
   "stk.n_spools": "{n} Spule(n)",
   "stk.not_checked": "nicht geprüft",
   "stk.only_dev": "Nur Abweichungen",
   "stk.open": "offen",
   "stk.others_head": "Weitere Scans (hier nicht erwartet)",
   "stk.progress": "{done} von {total} Lagerplätzen geprüft",
   "stk.r_elsewhere": "Anderswo registriert – nicht geändert",
   "stk.r_moved": "Umgelagert nach {loc}",
   "stk.rack": "Gestell {rack}",
   "stk.rack_done": "{done}/{todo} geprüft",
   "stk.res.found": "Gefunden",
   "stk.res.missing_discarded": "Fehlt – ausgebucht",
   "stk.res.moved_here": "Hier gefunden, hierher umgelagert",
   "stk.result": "Ergebnis",
   "stk.results": "Ergebnisse",
   "stk.round": "Runde:",
   "stk.scan_label": "Spule # scannen oder tippen:",
   "stk.scan_ph": "Etikett scannen oder Nummer tippen, dann Enter",
   "stk.single": "Lagerplatz ohne Runde prüfen…",
   "stk.st.deviation": "geprüft, mit Abweichungen",
   "stk.st.excluded": "ausgelassen",
   "stk.st.ok": "geprüft, alles gut",
   "stk.st.open": "offen",
   "stk.start": "Neue Runde starten…",
   "stk.started_open": "Gestartet {when} von {by} · offen.",
   "stk.sum_checked": "{done} von {total} Lagerplätzen geprüft",
   "stk.sum_found": "{n} Spulen am erwarteten Platz gefunden",
   "stk.tile_hint": "Lagerplatz anklicken zum Prüfen · Rechtsklick für mehr",
   "stk.title": "Inventur"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Yarn Stock & stock take",
   "lead": "Yarn Stock shows which yarn, in which batch, is on which spools and where – and whether there is enough. New deliveries get labels, and with a stock take you check location by location that everything is right. Seven scenes with exercises.",
   "note": "Recreated view with invented yarns, batches, spools and locations. Nothing is saved or printed.",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowDirty": "Yellow = changed, not saved yet.",
   "nowSearch": "The search looks at yarn name and batch.",
   "nowStatus": "Only yarns with status \"{s}\".",
   "nowAll": "All statuses again.",
   "nowExcel": "In TrippleT you would now get an Excel file – exactly the rows you see.",
   "nowReload": "Reloaded – e.g. when someone else just changed something.",
   "nowSaved": "Saved – every change is in the spool's history.",
   "nowUsed": "Here you see which trials the spool was used in.",
   "hist1": "Created (demo)",
   "hist2": "Location C04 → C03 (demo)",
   "nowHist": "Every change with who and when. Nothing ticked: the whole batch, including discarded spools.",
   "nowDiscarded": "Discarded: the spools disappear from the list but stay in the database (history, trials).",
   "nowCreatedQ": "Created and added to the label queue – see \"Label queue\" below.",
   "nowCreated": "Created, without labels.",
   "printed": "Demo: {n} label(s) from cell {c} – in real TrippleT the PDF opens now.",
   "nowPrinted": "Printed labels leave the queue.",
   "nowGotoNo": "This number does not exist in the exercise. Try 203 or 241.",
   "nowGoto": "Spool #{id} found: {y} / {b} – it is highlighted below.",
   "nowRack": "All spools whose location starts like this.",
   "nowStk": "Opens the stock take (its own page) – see the next two scenes.",
   "nowSelected": "{y} / {b}: {n} spool(s) – below under \"Spools\".",
   "nowFindStart": "Choose \"Low\" under \"All statuses\" – or type \"PA\" in the search.",
   "nowEditStart": "Change a weight or a location and click \"Save Changes\".",
   "nowNewStart": "Click \"New spool(s)\", save, then \"Print Labels…\".",
   "nowWhereStart": "Type 203 at \"Go to spool #\" and Enter – or \"C\" in the rack lookup.",
   "nowTile": "{l} checked (demo).",
   "nowExclude": "Right-click: leave a location out or include it again (superusers).",
   "nowResults": "All results of the round – tick the box for differences only.",
   "nowSingle": "You can also check a location without a round – e.g. after tidying up a rack.",
   "nowRoundStart": "Click a grey location – or right-click a location.",
   "nowKept": "The missing spools stay in stock – nothing changed.",
   "nowDiscardMissing": "The missing spools are discarded – only now, with this click.",
   "nowAllFound": "All found – the location turns green.",
   "nowScanStart": "Type 221 and Enter, then 212 (registered elsewhere in TrippleT) – or double-click a spool."
  },
  "scenes": [
   {
    "k": "Overview",
    "title": "What is where?",
    "text": "At the top the overview: one row per yarn and batch, coloured by status. Click a row and its spools appear below. Click the numbers.",
    "steps": [
     "Sidebar → Tools → Yarn Stock.",
     "Click a row in the overview.",
     "View or edit the spools below."
    ],
    "tip": "Everyone with access can read. Changing needs access level 2 – otherwise the spools say \"View only\".",
    "spots": {
     "goto": {
      "n": "1 · Go to spool #",
      "d": "Type a spool number or scan the QR code on a label – TrippleT jumps straight to the spool."
     },
     "row": {
      "n": "2 · Yarn / batch",
      "d": "One row per yarn and batch: producer, number of spools, kg of this batch, kg of the whole yarn, minimum stock, status, locations."
     },
     "status": {
      "n": "3 · Colour = status",
      "d": "Green OK, orange Low (below the minimum stock), red Empty (0 kg). The status is for the whole yarn over all batches."
     },
     "search": {
      "n": "4 · Search",
      "d": "Searches yarn name and batch."
     },
     "spools": {
      "n": "5 · Spools",
      "d": "The spools of the selected row: number, weight, location, tube colour, producer, received."
     },
     "buttons": {
      "n": "6 · Buttons",
      "d": "New spool(s), Used in…, History…, Add to label queue, Discard, Save Changes."
     }
    }
   },
   {
    "k": "Find",
    "title": "Find a yarn and check the stock (exercise)",
    "text": "With search and the status filter you quickly find what is running low. Click a row to see its spools.",
    "steps": [
     "Set the status filter to \"Low\" or \"Empty\".",
     "Click a row.",
     "Export to Excel if needed."
    ],
    "tip": "When a yarn gets low or empty, superusers get a message in the bell. When it is OK again, the message goes away.",
    "spots": {
     "filter": {
      "n": "1 · Status filter",
      "d": "All statuses, OK, Low or Empty."
     },
     "yarntotal": {
      "n": "2 · Yarn total",
      "d": "Sum over all batches of this yarn. The status is based on it."
     },
     "minstock": {
      "n": "3 · Min. stock",
      "d": "Minimum for the whole yarn. Only superusers change it (double-click). Empty = no minimum."
     },
     "locs": {
      "n": "4 · Locations",
      "d": "Where the spools of this batch are."
     },
     "excel": {
      "n": "5 · Excel",
      "d": "Exports the overview – with the search and filter that apply right now."
     }
    }
   },
   {
    "k": "Spools",
    "title": "Edit spools (exercise)",
    "text": "You change weight, location, tube colour and producer directly in the table. Yellow means: not saved yet.",
    "steps": [
     "Change a value in the spool table.",
     "Click \"Save Changes\".",
     "For Used in, History or Discard, tick spools first."
    ],
    "tip": "Wrong batch or producer? Double-click in the overview corrects the whole batch at once.",
    "spots": {
     "weight": {
      "n": "1 · Edit directly",
      "d": "Click into the field and type. Weight in kg, 0 or more."
     },
     "save": {
      "n": "2 · Save Changes",
      "d": "Saves all yellow fields; the number shows how many. Every change goes into the history."
     },
     "tick": {
      "n": "3 · Tick boxes",
      "d": "Select spools for the buttons. \"Select all\" ticks all of them."
     },
     "used": {
      "n": "4 · Used in…",
      "d": "Shows the experiment, series and trial the spool was used in."
     },
     "hist": {
      "n": "5 · History…",
      "d": "Who changed what and when. Nothing ticked: the whole batch, including discarded spools."
     },
     "discard": {
      "n": "6 · Discard",
      "d": "Spool is empty or gone: it leaves the stock but stays in the database. Ticked spools only."
     }
    }
   },
   {
    "k": "Delivery",
    "title": "New delivery and labels (exercise)",
    "text": "When yarn arrives, you create all spools at once. Their labels go into the queue and are printed on a sheet.",
    "steps": [
     "\"New spool(s)\": yarn, batch, weight per spool, number, location.",
     "Leave the label queue box ticked.",
     "\"Print Labels…\" and choose the first free cell of the sheet."
    ],
    "tip": "Sheet half used? Just click the first free cell – the labels start there.",
    "spots": {
     "new": {
      "n": "1 · New spool(s)",
      "d": "Creates 1 to 500 spools with the same weight. Each gets its own number."
     },
     "newdlg": {
      "n": "New spool(s)",
      "d": "Yarn, batch, weight per spool, number, location, tube colour, producer. Producer missing: \"New producer…\"."
     },
     "queue": {
      "n": "2 · Label queue",
      "d": "Spools whose label still has to be printed. \"Remove selected\" takes some out."
     },
     "print": {
      "n": "3 · Print Labels…",
      "d": "Shows the sheet. You click the first free cell, TrippleT makes a PDF and marks the labels as printed."
     },
     "sheet": {
      "n": "Sheet",
      "d": "Grey cells = already used (demo here). Hover over a cell: blue shows where the labels go."
     },
     "addq": {
      "n": "4 · Add to label queue",
      "d": "Label lost? Tick the spool and put it into the queue again."
     }
    }
   },
   {
    "k": "Where?",
    "title": "Find a spool and a rack (exercise)",
    "text": "You have a spool in your hand or want to know what is in a rack? There are two quick ways.",
    "steps": [
     "Type or scan the spool number at \"Go to spool #\".",
     "Enter the rack letter in the rack lookup.",
     "From there you can also go to the stock take."
    ],
    "tip": "With a scanner: click into the field and scan the label – the scanner types the code for you.",
    "spots": {
     "goto": {
      "n": "1 · Go to spool #",
      "d": "Jumps to the spool and highlights it. If the spool is discarded, TrippleT tells you."
     },
     "rack": {
      "n": "2 · Rack lookup",
      "d": "Shows all yarns and batches with a location starting like this (e.g. \"C\" = whole rack C). Also as Excel."
     },
     "stocktake": {
      "n": "3 · Stock take…",
      "d": "Opens the stock take. If a rack is typed in, it is suggested there. From access level 2."
     }
    }
   },
   {
    "k": "Stock take",
    "title": "Stock take: overview of a round (exercise)",
    "text": "A stock take round shows every location as a tile. You see at once what is checked and what is still open – even when several people count at the same time.",
    "steps": [
     "A superuser starts the round.",
     "Click a location and check it (next scene).",
     "At the end the superuser closes the round."
    ],
    "tip": "A rack cleared out? Superusers leave locations out when starting or by right-click. \"Refresh\" shows what colleagues are checking right now.",
    "spots": {
     "tile": {
      "n": "1 · Tile = location",
      "d": "Click = check this location. Right-click = more: results, check again, leave out."
     },
     "legend": {
      "n": "2 · Colours",
      "d": "Grey open, green checked and all fine, orange checked with differences, dashed left out."
     },
     "progress": {
      "n": "3 · Progress",
      "d": "How many locations are checked and how many are left out."
     },
     "su": {
      "n": "4 · For superusers",
      "d": "Start new round…, Close round… (after that read only and Excel). \"Check a location without a round…\" is for everyone."
     },
     "tabres": {
      "n": "5 · Results",
      "d": "Every spool with its result: found, moved, missing … Tick \"Only differences\"."
     },
     "results": {
      "n": "Result list",
      "d": "Orange = difference. \"marked by hand\" means: marked as found without scanning."
     }
    }
   },
   {
    "k": "Check",
    "title": "Check a location (exercise)",
    "text": "At the location you scan every spool you find. TrippleT compares with what should be there and asks when something does not fit.",
    "steps": [
     "Load the location.",
     "Scan every spool (or type the number + Enter).",
     "\"Finish stock take…\" and decide what happens to missing spools."
    ],
    "tip": "On the phone there is \"📷 Scan with camera\". Moves and put-backs are saved immediately; missing spools are only discarded when finishing – and only if you click it.",
    "spots": {
     "scan": {
      "n": "1 · Scan",
      "d": "Scan the label or type the number, then Enter."
     },
     "expected": {
      "n": "2 · Expected",
      "d": "What TrippleT says is here. No label? Double-click = found by hand, right-click = undo."
     },
     "feedback": {
      "n": "3 · Feedback",
      "d": "Green found, orange note, red unknown number."
     },
     "move": {
      "n": "Registered elsewhere",
      "d": "The spool is registered somewhere else. Enter the right location to move it – or leave it unchanged."
     },
     "finish": {
      "n": "4 · Finish stock take…",
      "d": "Shows what is missing. \"Discard missing spools\" or \"Keep them (no change)\". Then the location turns green or orange."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "When is a yarn \"Low\"?",
    "a": [
     "When all batches together are below the minimum stock",
     "When one batch has less than 1 kg",
     "When it has not been used for a long time",
     "When only one spool is left"
    ],
    "c": 0,
    "e": "The status is for the whole yarn (yarn total).",
    "sc": 0
   },
   {
    "q": "Who may change the minimum stock?",
    "a": [
     "Superusers only",
     "Everyone",
     "Only whoever created the yarn",
     "Nobody"
    ],
    "c": 0,
    "e": "By double-click in the overview.",
    "sc": 1
   },
   {
    "q": "What does \"Discard\" do?",
    "a": [
     "The spool leaves the stock but stays in the database",
     "It is deleted for good",
     "It is moved to another location",
     "It is printed"
    ],
    "c": 0,
    "e": "History and use in trials are kept.",
    "sc": 2
   },
   {
    "q": "The label sheet is already half used. What do you do?",
    "a": [
     "Click the first free cell when printing",
     "Take a new sheet",
     "Print the labels one by one",
     "Nothing – TrippleT knows"
    ],
    "c": 0,
    "e": "The labels then start there.",
    "sc": 3
   },
   {
    "q": "You want to know what is in rack C. Where?",
    "a": [
     "Rack lookup: \"C\"",
     "Go to spool #: \"C\"",
     "Status filter",
     "History…"
    ],
    "c": 0,
    "e": "Shows all locations starting with C.",
    "sc": 4
   },
   {
    "q": "Two spools are missing in the stock take. When are they discarded?",
    "a": [
     "Only when finishing, if you click \"Discard missing spools\"",
     "As soon as the location is loaded",
     "Automatically after a week",
     "Never"
    ],
    "c": 0,
    "e": "With \"Keep them (no change)\" they stay in stock.",
    "sc": 6
   }
  ],
  "app": {
   "mj.cancel": "Cancel",
   "mj.close": "Close",
   "mj.reload": "Reload",
   "mj.save": "Save Changes",
   "nav./tools/yarn-stock": "Yarn Stock",
   "st.add_queue": "Add to label queue",
   "st.all_incl_discarded": "all spools incl. discarded",
   "st.all_statuses": "All statuses",
   "st.c.batch": "Batch",
   "st.c.location": "Location",
   "st.c.locations": "Locations",
   "st.c.minstock": "Min. stock (kg)",
   "st.c.producer": "Producer",
   "st.c.received": "Received",
   "st.c.spool": "Spool",
   "st.c.spools": "Spools",
   "st.c.status": "Status",
   "st.c.total": "Total (kg)",
   "st.c.tube": "Tube Colour",
   "st.c.weight": "Weight (kg)",
   "st.c.yarn": "Yarn",
   "st.c.yarn_total": "Yarn total (kg)",
   "st.change": "Change",
   "st.count": "{n} of {total} rows",
   "st.created": "{n} spool(s) created.",
   "st.discard": "Discard",
   "st.discard_ask": "Mark {n} spool(s) as discarded?",
   "st.discarded": "{n} spool(s) discarded.",
   "st.err.bad_new_spool": "Number of spools 1–500, weight 0 kg or more.",
   "st.err.bad_spool_input": "Please enter a spool number (e.g. 213) or scan a spool label.",
   "st.err.bad_weight": "Spool #{id}: the weight must be a number of kg (0 or more).",
   "st.err.queue_empty": "The label queue is empty.",
   "st.err.spool_not_found": "Spool #{id} not found.",
   "st.excel": "Export to Excel",
   "st.experiment": "Experiment",
   "st.go": "Go",
   "st.goto": "Go to spool #:",
   "st.goto_ph": "213 or scan label",
   "st.history": "History…",
   "st.history_title": "Spool history",
   "st.new_spools": "New spool(s)",
   "st.no_changes": "No changes.",
   "st.number": "Number of spools",
   "st.overview": "Overview — yarn / batch",
   "st.print": "Print Labels…",
   "st.print_info": "{n} label(s) to print. Click the first free cell on the sheet (useful for partially used sheets). The labels in the PDF are then marked as printed.",
   "st.print_title": "Print labels",
   "st.queue": "Label queue",
   "st.queued": "{n} spool(s) added to the label queue.",
   "st.rack": "Rack lookup",
   "st.rack_empty": "No spools found in rack '{rack}'.",
   "st.rack_first": "Please enter a rack letter first.",
   "st.rack_label": "Rack (e.g. \"C\"):",
   "st.remove_selected": "Remove selected",
   "st.saved": "{n} spool field(s) updated.",
   "st.search": "Search yarn / batch…",
   "st.select_all": "Select all",
   "st.select_first": "Please select a yarn/batch or spools first.",
   "st.select_group": "select yarn/batch above",
   "st.series": "Series",
   "st.spools": "Spools",
   "st.status.Empty": "Empty",
   "st.status.Low": "Low",
   "st.status.OK": "OK",
   "st.stocktake": "Stock take…",
   "st.tick_one": "Please tick at least one spool.",
   "st.tick_or_select": "Please tick or select at least one spool.",
   "st.title": "Yarn Stock",
   "st.to_queue": "Add new spools to the label queue",
   "st.trial": "Trial",
   "st.used_in": "Used in…",
   "st.used_in_title": "Used in",
   "st.user": "User",
   "st.weight_per": "Weight per spool (kg)",
   "st.when": "When",
   "stk.again_ask": "{loc} was already checked {when} by {by}. Check it again? The new result replaces the old one.",
   "stk.ask_move": "Spool #{id} ({desc}) is registered at {old}, but was found here. Enter the location where it actually is to move it, or leave it unchanged:",
   "stk.back_scan": "Back to scanning",
   "stk.batch_x": "batch {b}",
   "stk.by_hand": "by hand",
   "stk.by_hand_n": "({n} by hand)",
   "stk.by_hand_note": "marked by hand (not scanned)",
   "stk.check_title": "Stock take",
   "stk.checked_by": "Checked by",
   "stk.close": "Close round…",
   "stk.close_after": "After closing, the round can only be viewed (and exported), not changed.",
   "stk.detail": "Detail",
   "stk.discard_missing": "Discard missing spools",
   "stk.expected_exact": "{n} spool(s) are registered at {loc}. Scan every spool you find there.",
   "stk.expected_head": "Expected at this location",
   "stk.expected_hint": "(according to TrippleT) – no label? Double-click a spool to mark it as found by hand, right-click to undo.",
   "stk.fb_already": "Spool #{id} was already scanned.",
   "stk.fb_already_found": "#{id} is already marked as found.",
   "stk.fb_by_hand": "#{id} marked as found by hand – {desc}.",
   "stk.fb_confirmed": "#{id} scanned – was marked by hand before, now confirmed.",
   "stk.fb_found": "Found #{id} – {desc}, {loc}",
   "stk.fb_left": "#{id} is registered at {old} – left unchanged.",
   "stk.fb_moved": "#{id} moved from {old} to {loc}.",
   "stk.fb_not_spool": "'{text}' is not a spool number or spool label.",
   "stk.fb_ready": "Ready – scan the first spool.",
   "stk.fb_undone": "#{id} is not found any more.",
   "stk.fb_unknown": "Spool #{id} does not exist in TrippleT. Check the label.",
   "stk.finish": "Finish stock take…",
   "stk.finish_all": "All expected spools were found.",
   "stk.finish_found": "Location {loc}: found {n} of {total} expected spool(s).",
   "stk.finish_missing": "Missing ({n}): {ids}",
   "stk.finish_title": "Finish stock take",
   "stk.finish_what": "What should happen with the missing spools?",
   "stk.found": "Found",
   "stk.found_n": "Found {n} of {total} expected spool(s)",
   "stk.keep_missing": "Keep them (no change)",
   "stk.leave_out_checked": "{loc} was already checked. Leave it out anyway? Its result stays in the list.",
   "stk.leave_unchanged": "Leave unchanged",
   "stk.left_out_info": "{loc} is left out of this round.",
   "stk.left_out_n": "{n} left out",
   "stk.load": "Load",
   "stk.loc_label": "Location (rack or slot):",
   "stk.locations": "Locations",
   "stk.n_spools": "{n} spool(s)",
   "stk.not_checked": "not checked",
   "stk.only_dev": "Only differences",
   "stk.open": "open",
   "stk.others_head": "Other scans (not expected here)",
   "stk.progress": "{done} of {total} locations checked",
   "stk.r_elsewhere": "Registered elsewhere – not changed",
   "stk.r_moved": "Moved to {loc}",
   "stk.rack": "Rack {rack}",
   "stk.rack_done": "{done}/{todo} checked",
   "stk.res.found": "Found",
   "stk.res.missing_discarded": "Missing – discarded",
   "stk.res.moved_here": "Found here, moved here",
   "stk.result": "Result",
   "stk.results": "Results",
   "stk.round": "Round:",
   "stk.scan_label": "Scan or type spool #:",
   "stk.scan_ph": "Scan the label or type the number, then press Enter",
   "stk.single": "Check a location without a round…",
   "stk.st.deviation": "checked, with differences",
   "stk.st.excluded": "left out",
   "stk.st.ok": "checked, all fine",
   "stk.st.open": "open",
   "stk.start": "Start new round…",
   "stk.started_open": "Started {when} by {by} · open.",
   "stk.sum_checked": "{done} of {total} locations checked",
   "stk.sum_found": "{n} spools found where expected",
   "stk.tile_hint": "Click a location to check it · right-click for more",
   "stk.title": "Stock take"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Almacén de hilo e inventario",
   "lead": "En el almacén de hilo ves qué hilo, de qué lote, está en qué bobinas y dónde – y si hay suficiente. Las entregas nuevas reciben etiquetas, y con el inventario revisáis ubicación por ubicación que todo esté bien. Siete escenas con ejercicios.",
   "note": "Vista recreada con hilos, lotes, bobinas y ubicaciones inventados. No se guarda ni se imprime nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowDirty": "Amarillo = cambiado, aún no guardado.",
   "nowSearch": "La búsqueda mira el nombre del hilo y el lote.",
   "nowStatus": "Solo hilos con estado «{s}».",
   "nowAll": "De nuevo todos los estados.",
   "nowExcel": "En TrippleT recibirías ahora un archivo Excel – exactamente las filas que ves.",
   "nowReload": "Recargado – p. ej. si otra persona acaba de cambiar algo.",
   "nowSaved": "Guardado – cada cambio queda en el historial de la bobina.",
   "nowUsed": "Aquí ves en qué ensayos se usó la bobina.",
   "hist1": "Creada (demo)",
   "hist2": "Ubicación C04 → C03 (demo)",
   "nowHist": "Cada cambio con quién y cuándo. Sin marcar nada: todo el lote, también las bobinas dadas de baja.",
   "nowDiscarded": "Dadas de baja: las bobinas desaparecen de la lista pero quedan en la base de datos (historial, ensayos).",
   "nowCreatedQ": "Creadas y añadidas a la cola de etiquetas – abajo en «Cola de etiquetas».",
   "nowCreated": "Creadas, sin etiquetas.",
   "printed": "Demo: {n} etiqueta(s) desde la casilla {c} – en TrippleT real se abre ahora el PDF.",
   "nowPrinted": "Las etiquetas impresas salen de la cola.",
   "nowGotoNo": "Este número no existe en el ejercicio. Prueba 203 o 241.",
   "nowGoto": "Bobina #{id} encontrada: {y} / {b} – está marcada abajo.",
   "nowRack": "Todas las bobinas cuya ubicación empieza así.",
   "nowStk": "Abre el inventario (página propia) – mira las dos escenas siguientes.",
   "nowSelected": "{y} / {b}: {n} bobina(s) – abajo en «Bobinas».",
   "nowFindStart": "Elige «Bajo» en «Todos los estados» – o escribe «PA» en la búsqueda.",
   "nowEditStart": "Cambia un peso o una ubicación y haz clic en «Guardar cambios».",
   "nowNewStart": "Haz clic en «Nueva(s) bobina(s)», guarda y luego «Imprimir etiquetas…».",
   "nowWhereStart": "Escribe 203 en «Ir a bobina #» y Enter – o «C» en la búsqueda de estantería.",
   "nowTile": "{l} revisada (demo).",
   "nowExclude": "Clic derecho: omitir una ubicación o volver a incluirla (superusuarios).",
   "nowResults": "Todos los resultados de la ronda – con la casilla, solo las diferencias.",
   "nowSingle": "También puedes revisar una ubicación sin ronda – p. ej. tras ordenar una estantería.",
   "nowRoundStart": "Haz clic en una ubicación gris – o clic derecho en una ubicación.",
   "nowKept": "Las bobinas que faltan siguen en stock – nada cambiado.",
   "nowDiscardMissing": "Las bobinas que faltan se dan de baja – solo ahora, con este clic.",
   "nowAllFound": "Todo encontrado – la ubicación se pone verde.",
   "nowScanStart": "Escribe 221 y Enter, luego 212 (registrada en otro lugar en TrippleT) – o haz doble clic en una bobina."
  },
  "scenes": [
   {
    "k": "Resumen",
    "title": "¿Qué está dónde?",
    "text": "Arriba el resumen: una fila por hilo y lote, coloreada según el estado. Haz clic en una fila y abajo aparecen sus bobinas. Haz clic en los números.",
    "steps": [
     "Barra lateral → Herramientas → Almacén de hilo.",
     "Clic en una fila del resumen.",
     "Ver o editar las bobinas abajo."
    ],
    "tip": "Todos con acceso pueden leer. Para cambiar hace falta el nivel de acceso 2 – si no, las bobinas dicen «Solo lectura».",
    "spots": {
     "goto": {
      "n": "1 · Ir a bobina #",
      "d": "Escribe un número de bobina o escanea el código QR de una etiqueta – TrippleT salta directamente a la bobina."
     },
     "row": {
      "n": "2 · Hilo / lote",
      "d": "Una fila por hilo y lote: fabricante, número de bobinas, kg de este lote, kg de todo el hilo, stock mínimo, estado, ubicaciones."
     },
     "status": {
      "n": "3 · Color = estado",
      "d": "Verde OK, naranja Bajo (por debajo del stock mínimo), rojo Vacío (0 kg). El estado vale para todo el hilo, sumando todos los lotes."
     },
     "search": {
      "n": "4 · Búsqueda",
      "d": "Busca en el nombre del hilo y el lote."
     },
     "spools": {
      "n": "5 · Bobinas",
      "d": "Las bobinas de la fila elegida: número, peso, ubicación, color del tubo, fabricante, recepción."
     },
     "buttons": {
      "n": "6 · Botones",
      "d": "Nueva(s) bobina(s), Usado en…, Historial…, Añadir a la cola de etiquetas, Dar de baja, Guardar cambios."
     }
    }
   },
   {
    "k": "Buscar",
    "title": "Buscar un hilo y revisar el stock (ejercicio)",
    "text": "Con la búsqueda y el filtro de estado encuentras rápido lo que se está acabando. Haz clic en una fila para ver sus bobinas.",
    "steps": [
     "Pon el filtro de estado en «Bajo» o «Vacío».",
     "Clic en una fila.",
     "Si hace falta, exportar a Excel."
    ],
    "tip": "Cuando un hilo queda bajo o vacío, los superusuarios reciben un aviso en la campana. Cuando vuelve a OK, el aviso desaparece.",
    "spots": {
     "filter": {
      "n": "1 · Filtro de estado",
      "d": "Todos los estados, OK, Bajo o Vacío."
     },
     "yarntotal": {
      "n": "2 · Total del hilo",
      "d": "Suma de todos los lotes de este hilo. El estado se basa en ella."
     },
     "minstock": {
      "n": "3 · Stock mín.",
      "d": "Mínimo para todo el hilo. Solo los superusuarios lo cambian (doble clic). Vacío = sin mínimo."
     },
     "locs": {
      "n": "4 · Ubicaciones",
      "d": "Dónde están las bobinas de este lote."
     },
     "excel": {
      "n": "5 · Excel",
      "d": "Exporta el resumen – con la búsqueda y el filtro que valen ahora."
     }
    }
   },
   {
    "k": "Bobinas",
    "title": "Editar bobinas (ejercicio)",
    "text": "Peso, ubicación, color del tubo y fabricante se cambian directamente en la tabla. Amarillo significa: aún no guardado.",
    "steps": [
     "Cambia un valor en la tabla de bobinas.",
     "Haz clic en «Guardar cambios».",
     "Para Usado en, Historial o Dar de baja, marca antes las bobinas."
    ],
    "tip": "¿Lote o fabricante incorrecto? Un doble clic en el resumen corrige todo el lote de una vez.",
    "spots": {
     "weight": {
      "n": "1 · Cambiar directamente",
      "d": "Haz clic en el campo y escribe. Peso en kg, 0 o más."
     },
     "save": {
      "n": "2 · Guardar cambios",
      "d": "Guarda todos los campos amarillos; el número indica cuántos son. Cada cambio va al historial."
     },
     "tick": {
      "n": "3 · Casillas",
      "d": "Eligen bobinas para los botones. «Seleccionar todo» las marca todas."
     },
     "used": {
      "n": "4 · Usado en…",
      "d": "Muestra el experimento, la serie y el ensayo en que se usó la bobina."
     },
     "hist": {
      "n": "5 · Historial…",
      "d": "Quién cambió qué y cuándo. Sin marcar nada: todo el lote, también las bobinas dadas de baja."
     },
     "discard": {
      "n": "6 · Dar de baja",
      "d": "La bobina está vacía o ya no está: sale del stock pero queda en la base de datos. Solo bobinas marcadas."
     }
    }
   },
   {
    "k": "Entrega",
    "title": "Entrega nueva y etiquetas (ejercicio)",
    "text": "Cuando llega hilo, creas todas las bobinas de una vez. Sus etiquetas van a la cola y se imprimen en una hoja.",
    "steps": [
     "«Nueva(s) bobina(s)»: hilo, lote, peso por bobina, cantidad, ubicación.",
     "Deja marcada la casilla de la cola de etiquetas.",
     "«Imprimir etiquetas…» y elige la primera casilla libre de la hoja."
    ],
    "tip": "¿Hoja medio usada? Haz clic en la primera casilla libre – las etiquetas empiezan ahí.",
    "spots": {
     "new": {
      "n": "1 · Nueva(s) bobina(s)",
      "d": "Crea de 1 a 500 bobinas con el mismo peso. Cada una recibe su propio número."
     },
     "newdlg": {
      "n": "Nueva(s) bobina(s)",
      "d": "Hilo, lote, peso por bobina, cantidad, ubicación, color del tubo, fabricante. ¿Falta el fabricante? «Nuevo fabricante…»."
     },
     "queue": {
      "n": "2 · Cola de etiquetas",
      "d": "Bobinas cuya etiqueta aún hay que imprimir. «Quitar seleccionadas» saca algunas."
     },
     "print": {
      "n": "3 · Imprimir etiquetas…",
      "d": "Muestra la hoja. Haces clic en la primera casilla libre, TrippleT crea un PDF y marca las etiquetas como impresas."
     },
     "sheet": {
      "n": "Hoja",
      "d": "Casillas grises = ya usadas (aquí demo). Pasa el ratón sobre una casilla: el azul muestra dónde irán las etiquetas."
     },
     "addq": {
      "n": "4 · Añadir a la cola de etiquetas",
      "d": "¿Etiqueta perdida? Marca la bobina y vuelve a ponerla en la cola."
     }
    }
   },
   {
    "k": "¿Dónde?",
    "title": "Encontrar una bobina y una estantería (ejercicio)",
    "text": "¿Tienes una bobina en la mano o quieres saber qué hay en una estantería? Hay dos caminos rápidos.",
    "steps": [
     "Escribe o escanea el número en «Ir a bobina #».",
     "Introduce la letra de la estantería en la búsqueda de estantería.",
     "Desde ahí también se va al inventario."
    ],
    "tip": "Con escáner: haz clic en el campo y escanea la etiqueta – el escáner escribe el código por ti.",
    "spots": {
     "goto": {
      "n": "1 · Ir a bobina #",
      "d": "Salta a la bobina y la marca. Si la bobina está dada de baja, TrippleT te lo dice."
     },
     "rack": {
      "n": "2 · Buscar estantería",
      "d": "Muestra todos los hilos y lotes con ubicación que empieza así (p. ej. «C» = toda la estantería C). También en Excel."
     },
     "stocktake": {
      "n": "3 · Inventario…",
      "d": "Abre el inventario. Si hay una estantería escrita, se propone allí. Desde el nivel de acceso 2."
     }
    }
   },
   {
    "k": "Inventario",
    "title": "Inventario: resumen de una ronda (ejercicio)",
    "text": "Una ronda de inventario muestra cada ubicación como una ficha. Veis enseguida qué está revisado y qué falta – aunque cuenten varias personas a la vez.",
    "steps": [
     "Un superusuario inicia la ronda.",
     "Clic en una ubicación y revisarla (escena siguiente).",
     "Al final el superusuario cierra la ronda."
    ],
    "tip": "¿Estantería vaciada? Los superusuarios omiten ubicaciones al iniciar o con clic derecho. «Actualizar» muestra lo que los compañeros están revisando.",
    "spots": {
     "tile": {
      "n": "1 · Ficha = ubicación",
      "d": "Clic = revisar esta ubicación. Clic derecho = más: resultados, revisar de nuevo, omitir."
     },
     "legend": {
      "n": "2 · Colores",
      "d": "Gris abierta, verde revisada y todo bien, naranja revisada con diferencias, discontinua omitida."
     },
     "progress": {
      "n": "3 · Progreso",
      "d": "Cuántas ubicaciones están revisadas y cuántas omitidas."
     },
     "su": {
      "n": "4 · Para superusuarios",
      "d": "Iniciar nueva ronda…, Cerrar ronda… (después solo lectura y Excel). «Revisar una ubicación sin ronda…» es para todos."
     },
     "tabres": {
      "n": "5 · Resultados",
      "d": "Cada bobina con su resultado: encontrada, movida, falta … Casilla «Solo diferencias»."
     },
     "results": {
      "n": "Lista de resultados",
      "d": "Naranja = diferencia. «marcada a mano» significa: marcada como encontrada sin escanear."
     }
    }
   },
   {
    "k": "Revisar",
    "title": "Revisar una ubicación (ejercicio)",
    "text": "En la ubicación escaneas cada bobina que encuentras. TrippleT compara con lo que debería haber y pregunta cuando algo no cuadra.",
    "steps": [
     "Cargar la ubicación.",
     "Escanear cada bobina (o escribir el número + Enter).",
     "«Terminar inventario…» y decidir qué pasa con las bobinas que faltan."
    ],
    "tip": "En el móvil está «📷 Escanear con la cámara». Mover y volver a poner en stock se guardan al instante; las bobinas que faltan solo se dan de baja al terminar – y solo si haces clic.",
    "spots": {
     "scan": {
      "n": "1 · Escanear",
      "d": "Escanea la etiqueta o escribe el número, luego Enter."
     },
     "expected": {
      "n": "2 · Esperadas",
      "d": "Lo que según TrippleT está aquí. ¿Sin etiqueta? Doble clic = encontrada a mano, clic derecho = deshacer."
     },
     "feedback": {
      "n": "3 · Respuesta",
      "d": "Verde encontrada, naranja aviso, rojo número desconocido."
     },
     "move": {
      "n": "Registrada en otro lugar",
      "d": "La bobina está registrada en otra ubicación. Escribe la ubicación correcta para moverla – o déjala sin cambios."
     },
     "finish": {
      "n": "4 · Terminar inventario…",
      "d": "Muestra lo que falta. «Dar de baja las que faltan» o «Mantenerlas (sin cambios)». Luego la ubicación se pone verde o naranja."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Cuándo está un hilo en «Bajo»?",
    "a": [
     "Cuando todos los lotes juntos están por debajo del stock mínimo",
     "Cuando un lote tiene menos de 1 kg",
     "Cuando hace mucho que no se usa",
     "Cuando solo queda una bobina"
    ],
    "c": 0,
    "e": "El estado vale para todo el hilo (total del hilo).",
    "sc": 0
   },
   {
    "q": "¿Quién puede cambiar el stock mínimo?",
    "a": [
     "Solo los superusuarios",
     "Todos",
     "Solo quien creó el hilo",
     "Nadie"
    ],
    "c": 0,
    "e": "Con doble clic en el resumen.",
    "sc": 1
   },
   {
    "q": "¿Qué hace «Dar de baja»?",
    "a": [
     "La bobina sale del stock pero queda en la base de datos",
     "Se borra para siempre",
     "Se mueve a otra ubicación",
     "Se imprime"
    ],
    "c": 0,
    "e": "El historial y el uso en ensayos se conservan.",
    "sc": 2
   },
   {
    "q": "La hoja de etiquetas ya está medio usada. ¿Qué haces?",
    "a": [
     "Al imprimir, clic en la primera casilla libre",
     "Tomar una hoja nueva",
     "Imprimir las etiquetas una a una",
     "Nada – TrippleT lo sabe"
    ],
    "c": 0,
    "e": "Las etiquetas empiezan entonces ahí.",
    "sc": 3
   },
   {
    "q": "Quieres saber qué hay en la estantería C. ¿Dónde?",
    "a": [
     "Buscar estantería: «C»",
     "Ir a bobina #: «C»",
     "Filtro de estado",
     "Historial…"
    ],
    "c": 0,
    "e": "Muestra todas las ubicaciones que empiezan por C.",
    "sc": 4
   },
   {
    "q": "En el inventario faltan dos bobinas. ¿Cuándo se dan de baja?",
    "a": [
     "Solo al terminar, si haces clic en «Dar de baja las que faltan»",
     "En cuanto se carga la ubicación",
     "Automáticamente tras una semana",
     "Nunca"
    ],
    "c": 0,
    "e": "Con «Mantenerlas (sin cambios)» siguen en stock.",
    "sc": 6
   }
  ],
  "app": {
   "mj.cancel": "Cancelar",
   "mj.close": "Cerrar",
   "mj.reload": "Recargar",
   "mj.save": "Guardar cambios",
   "nav./tools/yarn-stock": "Almacén de hilo",
   "st.add_queue": "Añadir a la cola de etiquetas",
   "st.all_incl_discarded": "todas las bobinas incl. dadas de baja",
   "st.all_statuses": "Todos los estados",
   "st.c.batch": "Lote",
   "st.c.location": "Ubicación",
   "st.c.locations": "Ubicaciones",
   "st.c.minstock": "Stock mín. (kg)",
   "st.c.producer": "Fabricante",
   "st.c.received": "Recibido",
   "st.c.spool": "Bobina",
   "st.c.spools": "Bobinas",
   "st.c.status": "Estado",
   "st.c.total": "Total (kg)",
   "st.c.tube": "Color del tubo",
   "st.c.weight": "Peso (kg)",
   "st.c.yarn": "Hilo",
   "st.c.yarn_total": "Total del hilo (kg)",
   "st.change": "Cambio",
   "st.count": "{n} de {total} filas",
   "st.created": "{n} bobina(s) creada(s).",
   "st.discard": "Dar de baja",
   "st.discard_ask": "¿Marcar {n} bobina(s) como dadas de baja?",
   "st.discarded": "{n} bobina(s) dada(s) de baja.",
   "st.err.bad_new_spool": "Número de bobinas 1–500, peso 0 kg o más.",
   "st.err.bad_spool_input": "Introduce un número de bobina (p. ej. 213) o escanea una etiqueta.",
   "st.err.bad_weight": "Bobina #{id}: el peso debe ser un número de kg (0 o más).",
   "st.err.queue_empty": "La cola de etiquetas está vacía.",
   "st.err.spool_not_found": "No se encontró la bobina #{id}.",
   "st.excel": "Exportar a Excel",
   "st.experiment": "Experimento",
   "st.go": "Ir",
   "st.goto": "Ir a bobina #:",
   "st.goto_ph": "213 o escanear etiqueta",
   "st.history": "Historial…",
   "st.history_title": "Historial de bobinas",
   "st.new_spools": "Nueva(s) bobina(s)",
   "st.no_changes": "Sin cambios.",
   "st.number": "Número de bobinas",
   "st.overview": "Resumen — hilo / lote",
   "st.print": "Imprimir etiquetas…",
   "st.print_info": "{n} etiqueta(s) por imprimir. Haz clic en la primera celda libre de la hoja (útil para hojas ya empezadas). Después, las etiquetas del PDF se marcan como impresas.",
   "st.print_title": "Imprimir etiquetas",
   "st.queue": "Cola de etiquetas",
   "st.queued": "{n} bobina(s) añadida(s) a la cola de etiquetas.",
   "st.rack": "Buscar estantería",
   "st.rack_empty": "No hay bobinas en la estantería '{rack}'.",
   "st.rack_first": "Introduce primero la letra de la estantería.",
   "st.rack_label": "Estantería (p. ej. \"C\"):",
   "st.remove_selected": "Quitar seleccionadas",
   "st.saved": "{n} campo(s) de bobina actualizado(s).",
   "st.search": "Buscar hilo / lote…",
   "st.select_all": "Seleccionar todo",
   "st.select_first": "Primero elige un hilo/lote o bobinas.",
   "st.select_group": "elige hilo/lote arriba",
   "st.series": "Serie",
   "st.spools": "Bobinas",
   "st.status.Empty": "Vacío",
   "st.status.Low": "Bajo",
   "st.status.OK": "OK",
   "st.stocktake": "Inventario…",
   "st.tick_one": "Marca al menos una bobina.",
   "st.tick_or_select": "Marca o selecciona al menos una bobina.",
   "st.title": "Stock de hilo",
   "st.to_queue": "Añadir las bobinas nuevas a la cola de etiquetas",
   "st.trial": "Ensayo",
   "st.used_in": "Usado en…",
   "st.used_in_title": "Usado en",
   "st.user": "Usuario",
   "st.weight_per": "Peso por bobina (kg)",
   "st.when": "Cuándo",
   "stk.again_ask": "{loc} ya fue revisada {when} por {by}. ¿Revisarla de nuevo? El resultado nuevo sustituye al anterior.",
   "stk.ask_move": "La bobina #{id} ({desc}) está registrada en {old}, pero se encontró aquí. Introduce dónde está realmente para trasladarla, o déjala sin cambios:",
   "stk.back_scan": "Volver a escanear",
   "stk.batch_x": "lote {b}",
   "stk.by_hand": "a mano",
   "stk.by_hand_n": "({n} a mano)",
   "stk.by_hand_note": "marcada a mano (no escaneada)",
   "stk.check_title": "Inventario",
   "stk.checked_by": "Revisado por",
   "stk.close": "Cerrar ronda…",
   "stk.close_after": "Tras cerrarla, la ronda solo se puede ver (y exportar), no cambiar.",
   "stk.detail": "Detalle",
   "stk.discard_missing": "Dar de baja las que faltan",
   "stk.expected_exact": "{n} bobina(s) registrada(s) en {loc}. Escanea cada bobina que encuentres allí.",
   "stk.expected_head": "Esperadas en esta ubicación",
   "stk.expected_hint": "(según TrippleT) – ¿sin etiqueta? Doble clic marca una bobina a mano como encontrada, clic derecho lo deshace.",
   "stk.fb_already": "La bobina #{id} ya se escaneó.",
   "stk.fb_already_found": "#{id} ya está marcada como encontrada.",
   "stk.fb_by_hand": "#{id} marcada a mano como encontrada – {desc}.",
   "stk.fb_confirmed": "#{id} escaneada – estaba marcada a mano, ahora confirmada.",
   "stk.fb_found": "Encontrada #{id} – {desc}, {loc}",
   "stk.fb_left": "#{id} está registrada en {old} – sin cambios.",
   "stk.fb_moved": "#{id} trasladada de {old} a {loc}.",
   "stk.fb_not_spool": "'{text}' no es un número ni una etiqueta de bobina.",
   "stk.fb_ready": "Listo – escanea la primera bobina.",
   "stk.fb_undone": "#{id} ya no cuenta como encontrada.",
   "stk.fb_unknown": "La bobina #{id} no existe en TrippleT. Revisa la etiqueta.",
   "stk.finish": "Terminar inventario…",
   "stk.finish_all": "Se encontraron todas las bobinas esperadas.",
   "stk.finish_found": "Ubicación {loc}: encontradas {n} de {total} bobinas esperadas.",
   "stk.finish_missing": "Faltan ({n}): {ids}",
   "stk.finish_title": "Terminar inventario",
   "stk.finish_what": "¿Qué hacer con las bobinas que faltan?",
   "stk.found": "Encontrada",
   "stk.found_n": "Encontradas {n} de {total} bobinas esperadas",
   "stk.keep_missing": "Mantenerlas (sin cambios)",
   "stk.leave_out_checked": "{loc} ya fue revisada. ¿Omitirla de todos modos? Su resultado sigue en la lista.",
   "stk.leave_unchanged": "Dejar sin cambios",
   "stk.left_out_info": "{loc} está omitida en esta ronda.",
   "stk.left_out_n": "{n} omitidas",
   "stk.load": "Cargar",
   "stk.loc_label": "Ubicación (estantería o hueco):",
   "stk.locations": "Ubicaciones",
   "stk.n_spools": "{n} bobina(s)",
   "stk.not_checked": "no revisada",
   "stk.only_dev": "Solo diferencias",
   "stk.open": "abierta",
   "stk.others_head": "Otros escaneos (no esperados aquí)",
   "stk.progress": "{done} de {total} ubicaciones revisadas",
   "stk.r_elsewhere": "Registrada en otro lugar – sin cambios",
   "stk.r_moved": "Trasladada a {loc}",
   "stk.rack": "Estantería {rack}",
   "stk.rack_done": "{done}/{todo} revisadas",
   "stk.res.found": "Encontrada",
   "stk.res.missing_discarded": "Falta – dada de baja",
   "stk.res.moved_here": "Encontrada aquí, trasladada aquí",
   "stk.result": "Resultado",
   "stk.results": "Resultados",
   "stk.round": "Ronda:",
   "stk.scan_label": "Escanea o escribe la bobina #:",
   "stk.scan_ph": "Escanea la etiqueta o escribe el número y pulsa Intro",
   "stk.single": "Revisar una ubicación sin ronda…",
   "stk.st.deviation": "revisada, con diferencias",
   "stk.st.excluded": "omitida",
   "stk.st.ok": "revisada, todo bien",
   "stk.st.open": "abierta",
   "stk.start": "Iniciar nueva ronda…",
   "stk.started_open": "Iniciada {when} por {by} · abierta.",
   "stk.sum_checked": "{done} de {total} ubicaciones revisadas",
   "stk.sum_found": "{n} bobinas encontradas donde se esperaban",
   "stk.tile_hint": "Haz clic en una ubicación para revisarla · clic derecho para más",
   "stk.title": "Inventario"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "纱线库存与盘点",
   "lead": "在纱线库存中，你能看到哪种纱线、哪个批次在哪些线轴上、放在哪里——以及数量是否足够。新到货的线轴会打印标签，盘点时则逐个库位核对。共七个场景，含练习。",
   "note": "仿制界面，纱线、批次、线轴和库位均为虚构。不会保存或打印任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowDirty": "黄色 = 已修改，尚未保存。",
   "nowSearch": "搜索范围是纱线名称和批次。",
   "nowStatus": "只显示状态为「{s}」的纱线。",
   "nowAll": "重新显示所有状态。",
   "nowExcel": "在 TrippleT 中，你现在会得到一个 Excel 文件——正好是你看到的行。",
   "nowReload": "已重新加载——例如别人刚刚改过内容时。",
   "nowSaved": "已保存——每次修改都记录在线轴的历史中。",
   "nowUsed": "这里显示线轴用于哪些试验。",
   "hist1": "新建（演示）",
   "hist2": "库位 C04 → C03（演示）",
   "nowHist": "每次修改：谁、何时。未勾选任何线轴：整个批次，包括已报废的线轴。",
   "nowDiscarded": "已报废：线轴从列表中消失，但仍保留在数据库中（历史、试验）。",
   "nowCreatedQ": "已创建并加入标签队列——见下方「标签队列」。",
   "nowCreated": "已创建，不打印标签。",
   "printed": "演示：从第 {c} 格起 {n} 个标签——在真正的 TrippleT 中现在会打开 PDF。",
   "nowPrinted": "已打印的标签会离开队列。",
   "nowGotoNo": "练习中没有这个编号。试试 203 或 241。",
   "nowGoto": "找到线轴 #{id}：{y} / {b}——已在下方标出。",
   "nowRack": "库位以此开头的所有线轴。",
   "nowStk": "打开盘点（单独页面）——见后面两个场景。",
   "nowSelected": "{y} / {b}：{n} 个线轴——在下方「线轴」中。",
   "nowFindStart": "在「所有状态」中选择「偏低」——或在搜索中输入「PA」。",
   "nowEditStart": "修改一个重量或库位，然后点击「保存更改」。",
   "nowNewStart": "点击「新线轴」，保存，然后点击「打印标签…」。",
   "nowWhereStart": "在「转到线轴 #」输入 203 并回车——或在货架查询中输入「C」。",
   "nowTile": "{l} 已检查（演示）。",
   "nowExclude": "右键：排除某个库位或重新纳入（超级用户）。",
   "nowResults": "本轮的所有结果——勾选后只显示差异。",
   "nowSingle": "不按轮次也可以检查单个库位——例如整理完一个货架后。",
   "nowRoundStart": "点击一个灰色库位——或右键点击库位。",
   "nowKept": "缺失的线轴保留在库存中——没有更改。",
   "nowDiscardMissing": "缺失的线轴被报废——只有现在、点击之后才会报废。",
   "nowAllFound": "全部找到——库位变为绿色。",
   "nowScanStart": "输入 221 并回车，然后输入 212（在 TrippleT 中登记在别处）——或双击一个线轴。"
  },
  "scenes": [
   {
    "k": "概览",
    "title": "什么在哪里？",
    "text": "上方是概览：每种纱线和批次一行，按状态着色。点击一行，下方就会显示它的线轴。请点击编号。",
    "steps": [
     "侧边栏 → 工具 → 纱线库存。",
     "点击概览中的一行。",
     "在下方查看或编辑线轴。"
    ],
    "tip": "有访问权限的人都可以查看。修改需要访问级别 2——否则线轴处会显示「仅查看」。",
    "spots": {
     "goto": {
      "n": "1 · 转到线轴 #",
      "d": "输入线轴编号或扫描标签上的二维码——TrippleT 会直接跳到该线轴。"
     },
     "row": {
      "n": "2 · 纱线 / 批次",
      "d": "每种纱线和批次一行：生产商、线轴数、该批次 kg、整种纱线 kg、最低库存、状态、库位。"
     },
     "status": {
      "n": "3 · 颜色 = 状态",
      "d": "绿色 OK，橙色偏低（低于最低库存），红色空（0 kg）。状态针对整种纱线，汇总所有批次。"
     },
     "search": {
      "n": "4 · 搜索",
      "d": "在纱线名称和批次中搜索。"
     },
     "spools": {
      "n": "5 · 线轴",
      "d": "所选行的线轴：编号、重量、库位、管颜色、生产商、入库日期。"
     },
     "buttons": {
      "n": "6 · 按钮",
      "d": "新线轴、用于…、历史…、加入标签队列、报废、保存更改。"
     }
    }
   },
   {
    "k": "查找",
    "title": "查找纱线并检查库存（练习）",
    "text": "通过搜索和状态筛选，可以快速找到快用完的纱线。点击一行查看它的线轴。",
    "steps": [
     "把状态筛选设为「偏低」或「空」。",
     "点击一行。",
     "需要时导出到 Excel。"
    ],
    "tip": "纱线偏低或为空时，超级用户会在铃铛中收到提醒。恢复 OK 后，提醒会消失。",
    "spots": {
     "filter": {
      "n": "1 · 状态筛选",
      "d": "所有状态、OK、偏低或空。"
     },
     "yarntotal": {
      "n": "2 · 纱线合计",
      "d": "该纱线所有批次的总和。状态依据这个值。"
     },
     "minstock": {
      "n": "3 · 最低库存",
      "d": "整种纱线的最低量。只有超级用户可以修改（双击）。空 = 没有最低量。"
     },
     "locs": {
      "n": "4 · 库位",
      "d": "该批次线轴所在的位置。"
     },
     "excel": {
      "n": "5 · Excel",
      "d": "导出概览——按当前的搜索和筛选。"
     }
    }
   },
   {
    "k": "线轴",
    "title": "编辑线轴（练习）",
    "text": "重量、库位、管颜色和生产商可以直接在表格中修改。黄色表示：尚未保存。",
    "steps": [
     "在线轴表中修改一个值。",
     "点击「保存更改」。",
     "使用「用于」「历史」或「报废」前，先勾选线轴。"
    ],
    "tip": "批次或生产商错了？在概览中双击，可一次更正整个批次。",
    "spots": {
     "weight": {
      "n": "1 · 直接修改",
      "d": "点击字段并输入。重量单位 kg，0 或以上。"
     },
     "save": {
      "n": "2 · 保存更改",
      "d": "保存所有黄色字段；数字表示有几个。每次修改都会记入历史。"
     },
     "tick": {
      "n": "3 · 勾选框",
      "d": "为按钮选择线轴。「全选」勾选全部。"
     },
     "used": {
      "n": "4 · 用于…",
      "d": "显示该线轴用于哪个实验、系列和试验。"
     },
     "hist": {
      "n": "5 · 历史…",
      "d": "谁在何时改了什么。未勾选时：整个批次，包括已报废的线轴。"
     },
     "discard": {
      "n": "6 · 报废",
      "d": "线轴已空或不见了：它离开库存，但保留在数据库中。只针对已勾选的线轴。"
     }
    }
   },
   {
    "k": "到货",
    "title": "新到货与标签（练习）",
    "text": "纱线到货时，一次创建所有线轴。它们的标签进入队列，并打印在标签纸上。",
    "steps": [
     "「新线轴」：纱线、批次、每轴重量、数量、库位。",
     "保持标签队列的勾选。",
     "「打印标签…」并选择标签纸上第一个空格。"
    ],
    "tip": "标签纸已用了一半？直接点击第一个空格——标签从那里开始。",
    "spots": {
     "new": {
      "n": "1 · 新线轴",
      "d": "创建 1 到 500 个重量相同的线轴。每个线轴有自己的编号。"
     },
     "newdlg": {
      "n": "新线轴",
      "d": "纱线、批次、每轴重量、数量、库位、管颜色、生产商。缺少生产商：「新生产商…」。"
     },
     "queue": {
      "n": "2 · 标签队列",
      "d": "标签尚待打印的线轴。「移除所选」可移出一些。"
     },
     "print": {
      "n": "3 · 打印标签…",
      "d": "显示标签纸。你点击第一个空格，TrippleT 生成 PDF，并把标签标记为已打印。"
     },
     "sheet": {
      "n": "标签纸",
      "d": "灰色格 = 已用过（此处为演示）。把鼠标移到某格上：蓝色表示标签会落在哪里。"
     },
     "addq": {
      "n": "4 · 加入标签队列",
      "d": "标签丢了？勾选线轴，再次放入队列。"
     }
    }
   },
   {
    "k": "在哪？",
    "title": "查找线轴和货架（练习）",
    "text": "手里拿着一个线轴，或想知道某个货架上有什么？有两条快捷路径。",
    "steps": [
     "在「转到线轴 #」输入或扫描线轴编号。",
     "在货架查询中输入货架字母。",
     "从那里也可以进入盘点。"
    ],
    "tip": "使用扫码枪：点击字段后扫描标签——扫码枪会替你输入编码。",
    "spots": {
     "goto": {
      "n": "1 · 转到线轴 #",
      "d": "跳到该线轴并标出。如果线轴已报废，TrippleT 会告诉你。"
     },
     "rack": {
      "n": "2 · 货架查询",
      "d": "显示库位以此开头的所有纱线和批次（例如「C」= 整个货架 C）。也可导出 Excel。"
     },
     "stocktake": {
      "n": "3 · 盘点…",
      "d": "打开盘点。如果已输入货架，会在那里预选。需要访问级别 2。"
     }
    }
   },
   {
    "k": "盘点",
    "title": "盘点：一轮的概览（练习）",
    "text": "一轮盘点把每个库位显示为一个方块。你们能立刻看到哪些已检查、哪些还没——即使多人同时盘点。",
    "steps": [
     "由超级用户开始一轮。",
     "点击库位并检查（下一个场景）。",
     "最后由超级用户结束这一轮。"
    ],
    "tip": "货架已清空？超级用户可在开始时或用右键排除库位。「刷新」可看到同事正在检查的内容。",
    "spots": {
     "tile": {
      "n": "1 · 方块 = 库位",
      "d": "点击 = 检查此库位。右键 = 更多：结果、再次检查、排除。"
     },
     "legend": {
      "n": "2 · 颜色",
      "d": "灰色未检查，绿色已检查且正常，橙色已检查有差异，虚线已排除。"
     },
     "progress": {
      "n": "3 · 进度",
      "d": "已检查多少库位，排除了多少。"
     },
     "su": {
      "n": "4 · 超级用户",
      "d": "开始新轮次…、结束轮次…（之后只能查看和导出 Excel）。「不按轮次检查库位…」所有人都可用。"
     },
     "tabres": {
      "n": "5 · 结果",
      "d": "每个线轴及其结果：找到、移位、缺失……勾选「仅显示差异」。"
     },
     "results": {
      "n": "结果列表",
      "d": "橙色 = 差异。「手动标记」表示：未扫描，手动标记为找到。"
     }
    }
   },
   {
    "k": "检查",
    "title": "检查一个库位（练习）",
    "text": "在库位前扫描你找到的每个线轴。TrippleT 会与应在此处的线轴比较，不一致时会询问。",
    "steps": [
     "加载库位。",
     "扫描每个线轴（或输入编号 + 回车）。",
     "「完成盘点…」并决定缺失线轴如何处理。"
    ],
    "tip": "手机上有「📷 用相机扫描」。移位和重新入库会立即保存；缺失的线轴只在完成时、且你点击后才会报废。",
    "spots": {
     "scan": {
      "n": "1 · 扫描",
      "d": "扫描标签或输入编号，然后回车。"
     },
     "expected": {
      "n": "2 · 预期",
      "d": "TrippleT 认为在这里的线轴。没有标签？双击 = 手动找到，右键 = 撤销。"
     },
     "feedback": {
      "n": "3 · 反馈",
      "d": "绿色找到，橙色提示，红色未知编号。"
     },
     "move": {
      "n": "登记在别处",
      "d": "该线轴登记在其他库位。输入正确库位即可移位——或保持不变。"
     },
     "finish": {
      "n": "4 · 完成盘点…",
      "d": "显示缺失的线轴。「报废缺失线轴」或「保留（不更改）」。之后库位变为绿色或橙色。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "纱线什么时候是「偏低」？",
    "a": [
     "所有批次合计低于最低库存时",
     "某个批次少于 1 kg 时",
     "很久没用时",
     "只剩一个线轴时"
    ],
    "c": 0,
    "e": "状态针对整种纱线（纱线合计）。",
    "sc": 0
   },
   {
    "q": "谁可以修改最低库存？",
    "a": [
     "仅超级用户",
     "所有人",
     "只有创建该纱线的人",
     "没有人"
    ],
    "c": 0,
    "e": "在概览中双击修改。",
    "sc": 1
   },
   {
    "q": "「报废」做什么？",
    "a": [
     "线轴离开库存，但保留在数据库中",
     "被永久删除",
     "被移到其他库位",
     "被打印"
    ],
    "c": 0,
    "e": "历史和试验中的使用记录都会保留。",
    "sc": 2
   },
   {
    "q": "标签纸已经用了一半。你怎么做？",
    "a": [
     "打印时点击第一个空格",
     "换一张新标签纸",
     "逐个打印标签",
     "什么都不做——TrippleT 知道"
    ],
    "c": 0,
    "e": "标签会从那里开始。",
    "sc": 3
   },
   {
    "q": "你想知道货架 C 上有什么。在哪里查？",
    "a": [
     "货架查询：「C」",
     "转到线轴 #：「C」",
     "状态筛选",
     "历史…"
    ],
    "c": 0,
    "e": "显示所有以 C 开头的库位。",
    "sc": 4
   },
   {
    "q": "盘点时缺了两个线轴。什么时候会被报废？",
    "a": [
     "只在完成时，且你点击「报废缺失线轴」",
     "加载库位时立即",
     "一周后自动",
     "从不"
    ],
    "c": 0,
    "e": "选择「保留（不更改）」，它们就留在库存中。",
    "sc": 6
   }
  ],
  "app": {
   "mj.cancel": "取消",
   "mj.close": "关闭",
   "mj.reload": "重新加载",
   "mj.save": "保存更改",
   "nav./tools/yarn-stock": "纱线库存",
   "st.add_queue": "加入标签队列",
   "st.all_incl_discarded": "所有线轴（含已报废）",
   "st.all_statuses": "所有状态",
   "st.c.batch": "批次",
   "st.c.location": "库位",
   "st.c.locations": "库位",
   "st.c.minstock": "最低库存 (kg)",
   "st.c.producer": "生产商",
   "st.c.received": "入库",
   "st.c.spool": "线轴",
   "st.c.spools": "线轴",
   "st.c.status": "状态",
   "st.c.total": "合计 (kg)",
   "st.c.tube": "管颜色",
   "st.c.weight": "重量 (kg)",
   "st.c.yarn": "纱线",
   "st.c.yarn_total": "纱线合计 (kg)",
   "st.change": "变更",
   "st.count": "{total} 行中的 {n} 行",
   "st.created": "已创建 {n} 个线轴。",
   "st.discard": "报废",
   "st.discard_ask": "将 {n} 个线轴标记为已报废？",
   "st.discarded": "已报废 {n} 个线轴。",
   "st.err.bad_new_spool": "线轴数量 1–500，重量 0 kg 或以上。",
   "st.err.bad_spool_input": "请输入线轴编号（如 213）或扫描线轴标签。",
   "st.err.bad_weight": "线轴 #{id}：重量必须是公斤数（0 或以上）。",
   "st.err.queue_empty": "标签队列为空。",
   "st.err.spool_not_found": "未找到线轴 #{id}。",
   "st.excel": "导出到 Excel",
   "st.experiment": "实验",
   "st.go": "转到",
   "st.goto": "转到线轴 #：",
   "st.goto_ph": "213 或扫描标签",
   "st.history": "历史…",
   "st.history_title": "线轴历史",
   "st.new_spools": "新线轴",
   "st.no_changes": "没有更改。",
   "st.number": "线轴数量",
   "st.overview": "概览 — 纱线 / 批次",
   "st.print": "打印标签…",
   "st.print_info": "待打印 {n} 个标签。点击标签纸上的第一个空格（适用于部分已用的标签纸）。PDF 中的标签随后标记为已打印。",
   "st.print_title": "打印标签",
   "st.queue": "标签队列",
   "st.queued": "已将 {n} 个线轴加入标签队列。",
   "st.rack": "货架查询",
   "st.rack_empty": "货架“{rack}”中没有线轴。",
   "st.rack_first": "请先输入货架字母。",
   "st.rack_label": "货架（如“C”）：",
   "st.remove_selected": "移除所选",
   "st.saved": "已更新 {n} 个线轴字段。",
   "st.search": "搜索纱线 / 批次…",
   "st.select_all": "全选",
   "st.select_first": "请先选择纱线/批次或线轴。",
   "st.select_group": "请在上方选择纱线/批次",
   "st.series": "系列",
   "st.spools": "线轴",
   "st.status.Empty": "空",
   "st.status.Low": "偏低",
   "st.status.OK": "正常",
   "st.stocktake": "盘点…",
   "st.tick_one": "请至少勾选一个线轴。",
   "st.tick_or_select": "请至少勾选或选中一个线轴。",
   "st.title": "纱线库存",
   "st.to_queue": "将新线轴加入标签队列",
   "st.trial": "试验",
   "st.used_in": "用于…",
   "st.used_in_title": "用于",
   "st.user": "用户",
   "st.weight_per": "每轴重量 (kg)",
   "st.when": "时间",
   "stk.again_ask": "{loc} 已由 {by} 于 {when} 检查。要重新检查吗？新结果将替换旧结果。",
   "stk.ask_move": "线轴 #{id}（{desc}）登记在 {old}，但在此处找到。输入其实际库位以移动，或保持不变：",
   "stk.back_scan": "返回扫描",
   "stk.batch_x": "批次 {b}",
   "stk.by_hand": "手动",
   "stk.by_hand_n": "（{n} 个手动）",
   "stk.by_hand_note": "手动标记（未扫描）",
   "stk.check_title": "盘点",
   "stk.checked_by": "检查人",
   "stk.close": "结束轮次…",
   "stk.close_after": "结束后，该轮次只能查看（和导出），不能再修改。",
   "stk.detail": "详情",
   "stk.discard_missing": "报废缺失线轴",
   "stk.expected_exact": "{loc} 登记了 {n} 个线轴。请扫描在那里找到的每个线轴。",
   "stk.expected_head": "此库位预期的线轴",
   "stk.expected_hint": "（根据 TrippleT）– 没有标签？双击可手动标记为找到，右键撤销。",
   "stk.fb_already": "线轴 #{id} 已扫描过。",
   "stk.fb_already_found": "#{id} 已标记为找到。",
   "stk.fb_by_hand": "#{id} 已手动标记为找到 – {desc}。",
   "stk.fb_confirmed": "#{id} 已扫描 – 之前为手动标记，现已确认。",
   "stk.fb_found": "找到 #{id} – {desc}，{loc}",
   "stk.fb_left": "#{id} 登记在 {old} – 保持不变。",
   "stk.fb_moved": "#{id} 已从 {old} 移至 {loc}。",
   "stk.fb_not_spool": "“{text}”不是线轴编号或线轴标签。",
   "stk.fb_ready": "就绪 – 请扫描第一个线轴。",
   "stk.fb_undone": "#{id} 不再计为找到。",
   "stk.fb_unknown": "TrippleT 中不存在线轴 #{id}。请检查标签。",
   "stk.finish": "完成盘点…",
   "stk.finish_all": "所有预期线轴均已找到。",
   "stk.finish_found": "库位 {loc}：找到 {total} 个预期线轴中的 {n} 个。",
   "stk.finish_missing": "缺失（{n}）：{ids}",
   "stk.finish_title": "完成盘点",
   "stk.finish_what": "缺失的线轴如何处理？",
   "stk.found": "已找到",
   "stk.found_n": "找到 {total} 个预期线轴中的 {n} 个",
   "stk.keep_missing": "保留（不更改）",
   "stk.leave_out_checked": "{loc} 已检查。仍要排除吗？其结果保留在列表中。",
   "stk.leave_unchanged": "保持不变",
   "stk.left_out_info": "{loc} 在本轮已排除。",
   "stk.left_out_n": "{n} 个已排除",
   "stk.load": "加载",
   "stk.loc_label": "库位（货架或格位）：",
   "stk.locations": "库位",
   "stk.n_spools": "{n} 个线轴",
   "stk.not_checked": "未检查",
   "stk.only_dev": "仅显示差异",
   "stk.open": "进行中",
   "stk.others_head": "其他扫描（此处未预期）",
   "stk.progress": "已检查 {total} 个库位中的 {done} 个",
   "stk.r_elsewhere": "登记在他处 – 未更改",
   "stk.r_moved": "已移至 {loc}",
   "stk.rack": "货架 {rack}",
   "stk.rack_done": "已检查 {done}/{todo}",
   "stk.res.found": "已找到",
   "stk.res.missing_discarded": "缺失 – 已报废",
   "stk.res.moved_here": "在此找到，已移至此处",
   "stk.result": "结果",
   "stk.results": "结果",
   "stk.round": "轮次：",
   "stk.scan_label": "扫描或输入线轴 #：",
   "stk.scan_ph": "扫描标签或输入编号，然后按回车",
   "stk.single": "不按轮次检查库位…",
   "stk.st.deviation": "已检查，有差异",
   "stk.st.excluded": "已排除",
   "stk.st.ok": "已检查，正常",
   "stk.st.open": "未检查",
   "stk.start": "开始新轮次…",
   "stk.started_open": "{by} 于 {when} 开始 · 进行中。",
   "stk.sum_checked": "已检查 {total} 个库位中的 {done} 个",
   "stk.sum_found": "{n} 个线轴在预期位置找到",
   "stk.tile_hint": "点击库位进行检查 · 右键查看更多",
   "stk.title": "盘点"
  }
 }
};
