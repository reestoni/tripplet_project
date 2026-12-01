window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Series Requests im Ablauf",
   "lead": "Wie es nach dem Einreichen weitergeht: Ein Superuser gibt frei, das Labor legt die Serien zum richtigen Series Request an, jede Serie trägt einen Stempel. Reicht das Ergebnis nicht, wird nachgeschärft – am Schluss wird jeder Series Request mit Ergebnis abgeschlossen. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit einer erfundenen Anfrage, erfundenen Garnen, Jets und Serien. Nichts wird gespeichert. Wie man die Anfrage selbst erfasst, zeigt das Tutorial «Experiment-Anfrage stellen».",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowApproved": "Freigegeben – das Labor kann diese Variante jetzt anlegen.",
   "nowReopened": "Wieder offen für Arbeit.",
   "nowAccepted": "Vorschlag übernommen – die neue Fassung gilt.",
   "nowRejectedProp": "Vorschlag verworfen – die alte Fassung gilt weiter.",
   "nowApprovedAll": "Alle offenen freigegeben. Die Anfrage steht jetzt auf «Genehmigt».",
   "nowApprovedSel": "Die angehakten Zeilen sind freigegeben.",
   "tickHint": "Hake Zeilen an, um mehrere auf einmal zu bearbeiten.",
   "nowDenied": "Abgelehnt – der Grund steht unter der Zeile, die anfragende Person sieht ihn.",
   "nowChangedSu": "{n} Series Request(s) geändert – als Superuser gilt das sofort.",
   "nowClosed": "Abgeschlossen.",
   "nowApproveStart": "Hake B und C an und klicke «Auswahl freigeben» – oder lehne A mit Grund ab.",
   "newExp": "Neues Experiment (Ausschnitt)",
   "requestLbl": "Experiment-Anfrage",
   "onlyApproved": "Angeboten werden nur freigegebene, nicht abgeschlossene Series Requests dieser Anfrage. Gibt es nur einen, ist er schon gewählt.",
   "nowPicked": "{c} gewählt – Garn und Jet sind in den Reitern schon ausgewählt.",
   "nowNoSr": "Ohne Series Request – z. B. für eine Referenz.",
   "nowCreateStart": "Wähle beim Series Request der neuen Serie «B v1».",
   "backlogLike": "So erscheint die Serie im Backlog und in All Experiments:",
   "nowUnlinked": "Die Serie hat jetzt keinen Series Request mehr.",
   "nowLinked": "Zugeordnet – Stempel {s}.",
   "nowStampStart": "Die Serie trägt «B v1», aktuell ist v2. Klicke ✎ und ordne neu zu.",
   "nowChangeStart": "Klicke bei B «Ändern…», wähle Nachschärfen, einen anderen Jet und schreibe einen Grund.",
   "nowVersionsStart": "Übernimm den violetten Vorschlag – dann klicke «Fassungen».",
   "nowCloseStart": "Schliesse A mit «erreicht» ab."
  },
  "scenes": [
   {
    "k": "Freigeben",
    "title": "Freigeben oder ablehnen (Superuser, Übung)",
    "text": "Ein Superuser gibt die ganze Anfrage oder einzelne Series Requests frei – oder lehnt mit Grund ab. Sobald etwas freigegeben ist, steht die Anfrage auf «Genehmigt» und erscheint in Neues Experiment.",
    "steps": [
     "Anfrage öffnen (in Meine Anfragen unter «Zu prüfen»).",
     "«Alle offenen freigeben» oder Zeilen anhaken und «Auswahl freigeben».",
     "Ablehnen immer mit Grund."
    ],
    "tip": "Eine abgelehnte Zeile wird wieder «offen», sobald sie geändert wird. Abgelehnte Zeilen zählen beim Fortschritt nicht mit.",
    "spots": {
     "all": {
      "n": "1 · Alle offenen freigeben",
      "d": "Gibt jede offene Zeile auf einmal frei."
     },
     "tick": {
      "n": "2 · Häkchen",
      "d": "Für Teil-Freigaben und für das gemeinsame Nachschärfen mehrerer Zeilen."
     },
     "deny": {
      "n": "3 · Freigeben / Ablehnen",
      "d": "Pro Zeile. Der Grund einer Ablehnung ist für die anfragende Person sichtbar."
     },
     "progress": {
      "n": "4 · Fortschritt",
      "d": "Wie viele erreicht und wie viele abgeschlossen sind."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   },
   {
    "k": "Labor",
    "title": "Das Labor legt die Serie an (Übung)",
    "text": "In Neues Experiment und Add Trial Series wählt das Labor beim Anlegen den Series Request der neuen Serie. Garn und Jet der Variante sind dann schon ausgewählt.",
    "steps": [
     "Neues Experiment: Anfrage wählen.",
     "«Series Request der neuen Serie» wählen.",
     "Weitere Varianten: Add Trial Series, dort wieder den Series Request wählen."
    ],
    "tip": "Referenzen, Vorversuche oder spontane Zusatzserien dürfen ohne Series Request laufen. Gehört eine Serie zu einer Variante, gib ihr den Series Request – am besten gleich beim Anlegen.",
    "spots": {
     "pick": {
      "n": "1 · Series Request der neuen Serie",
      "d": "Nur freigegebene, offene Zeilen dieser Anfrage; «– keiner –» ist möglich."
     },
     "preselect": {
      "n": "2 · Vorausgewählt",
      "d": "Garn und Jet der Zeile sind in den Reitern Material und Jet ausgewählt – hinzufügen wie gewohnt (Spule, Gehäuse, Platten, Druck)."
     },
     "only": {
      "n": "3 · Was angeboten wird",
      "d": "Fehlt ein Series Request, ist er noch offen und braucht zuerst die Freigabe."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   },
   {
    "k": "Stempel",
    "title": "Der Stempel an der Serie (Übung)",
    "text": "Jede zugeordnete Serie zeigt, mit welchem Series Request und welcher Fassung sie gefahren wurde, z. B. «B v1». Grün = aktuelle Fassung, grau = ältere.",
    "steps": [
     "In Show Experiment steht der Stempel im Kopf.",
     "Falsch zugeordnet? ✎ und den richtigen wählen.",
     "Gelb «neuere Fassung» = inzwischen nachgeschärft."
    ],
    "tip": "Die Serie bekommt die Fassung, die beim Zuordnen gilt. Wird später nachgeschärft, behält sie ihren alten Stempel – richtig so, sie wurde ja mit der alten Fassung gefahren.",
    "spots": {
     "stamp": {
      "n": "1 · Stempel",
      "d": "Series Request und Fassung dieser Serie."
     },
     "pencil": {
      "n": "2 · ✎ Zuordnen",
      "d": "Anderen Series Request wählen oder «kein Series Request». Ab Zugriffsstufe 2."
     },
     "everywhere": {
      "n": "3 · Überall sichtbar",
      "d": "Der Stempel steht auch auf den Backlog-Karten und in All Experiments; das ER-Symbol zeigt die ganze Anfrage."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   },
   {
    "k": "Ändern",
    "title": "Ändern: Korrektur oder Nachschärfen (Übung)",
    "text": "Ist ein Series Request freigegeben, geht jede Änderung über «Ändern…». Korrektur = Tippfehler oder Präzisierung (v1.1, keine neue Serie). Nachschärfen = das Ergebnis reicht nicht, etwas ändert sich (v2, neue Serie).",
    "steps": [
     "«Ändern…» an der Zeile – oder mehrere anhaken und «Auswahl nachschärfen / ändern».",
     "Art wählen, nur das Geänderte ausfüllen.",
     "Beim Nachschärfen den Grund aus dem Fazit nennen."
    ],
    "tip": "Nach dem Nachschärfen eine neue Trial Series im selben Experiment mit Add Trial Series anlegen – nicht eine neue Anfrage. Ändert sich das Ziel aller Varianten, die Klammer bearbeiten.",
    "spots": {
     "change": {
      "n": "1 · Ändern…",
      "d": "Öffnet die Änderung dieser Zeile."
     },
     "proposal": {
      "n": "2 · Vorschlag (violett)",
      "d": "Ändert die anfragende Person, entsteht ein Vorschlag. Bis ein Superuser ihn übernimmt, gilt die alte Fassung."
     },
     "multi": {
      "n": "3 · Mehrere auf einmal",
      "d": "Gleiche Änderung für B und C (z. B. neuer Jet): beide anhaken – B v2 und C v2 in einem Schritt."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   },
   {
    "k": "Fassungen",
    "title": "Vorschläge übernehmen und Fassungen (Superuser, Übung)",
    "text": "Vorschläge stehen violett unter der Zeile – mit Grund und den geänderten Werten. Ein Superuser übernimmt oder verwirft sie. «Fassungen» zeigt alle Stände.",
    "steps": [
     "Vorschlag lesen.",
     "«Änderungen annehmen» oder «Ablehnen».",
     "«Fassungen»: wer, wann, warum, was."
    ],
    "tip": "Wird eine neue Fassung freigegeben oder ein Series Request abgeschlossen, bekommt das Labor (Backlog-Besitzer der zugeordneten Serien) eine Meldung in der Glocke.",
    "spots": {
     "accept": {
      "n": "1 · Vorschlag",
      "d": "Annehmen = neue Fassung gilt. Ablehnen = alte Fassung bleibt."
     },
     "versions": {
      "n": "2 · Fassungen",
      "d": "Alle Stände mit Datum, Person, Grund – v1, Korrektur v1.1, Nachschärfung v2 …"
     },
     "oldstamp": {
      "n": "3 · Serie der alten Fassung",
      "d": "Nach dem Nachschärfen wird der Stempel der bisherigen Serie grau."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   },
   {
    "k": "Abschluss",
    "title": "Ergebnis und Abschluss (Übung)",
    "text": "Hat jede Serie der aktuellen Fassung ein Fazit-Ergebnis, zeigt der Series Request «Ergebnis bereit». Jetzt abschliessen – oder nachschärfen.",
    "steps": [
     "Labor schreibt das Fazit jeder Serie (Reiter «Fazit»).",
     "«Abschliessen»: erreicht, nicht erreicht oder verworfen, mit Bemerkung.",
     "Sind alle abgeschlossen, ist die Anfrage fertig."
    ],
    "tip": "Abschliessen dürfen die anfragende Person und Superuser. Ein offener Vorschlag fällt dabei weg; «Wieder öffnen» geht jederzeit. Freigegebene oder benutzte Series Requests löscht man nicht – man schliesst sie mit «verworfen».",
    "spots": {
     "ready": {
      "n": "1 · Ergebnis bereit",
      "d": "Alle Serien der aktuellen Fassung haben ein Fazit-Ergebnis."
     },
     "close": {
      "n": "2 · Abschliessen",
      "d": "Ergebnis wählen und optional eine Bemerkung schreiben."
     },
     "progress": {
      "n": "3 · Fortschritt",
      "d": "«n erreicht · m von k abgeschlossen»; am Ende «Abgeschlossen · n von k erreicht»."
     },
     "denied": {
      "n": "4 · Abgelehnt",
      "d": "Zählt beim Fortschritt nicht mit."
     },
     "changebox": {
      "n": "Ändern",
      "d": "Nachschärfen (v2, neue Serie, Grund Pflicht) oder Korrektur (v1.1). Nur ausfüllen, was sich ändert."
     },
     "closebox": {
      "n": "Abschliessen",
      "d": "erreicht, nicht erreicht oder verworfen – dazu eine Bemerkung, wenn nötig."
     },
     "verbox": {
      "n": "Fassungen",
      "d": "Jede Fassung mit Art, Stand, Datum, Person und Grund; die aktuelle ist markiert."
     },
     "pickbox": {
      "n": "Zuordnen",
      "d": "Freigegebene Series Requests der Anfrage oder «kein Series Request». Die Serie bekommt die aktuelle Fassung als Stempel."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Wer gibt Series Requests frei?",
    "a": [
     "Ein Superuser",
     "Das Labor",
     "Die anfragende Person",
     "Niemand – sie gelten sofort"
    ],
    "c": 0,
    "e": "Ganz oder in Teilen; Ablehnen mit Grund.",
    "sc": 0
   },
   {
    "q": "Welche Series Requests bietet Neues Experiment an?",
    "a": [
     "Nur freigegebene, nicht abgeschlossene",
     "Alle",
     "Nur abgelehnte",
     "Nur die erste Zeile"
    ],
    "c": 0,
    "e": "Offene brauchen zuerst die Freigabe.",
    "sc": 1
   },
   {
    "q": "Was bedeutet ein grauer Stempel «B v1»?",
    "a": [
     "Die Serie gehört zu einer älteren Fassung",
     "Die Serie ist gelöscht",
     "Der Series Request ist abgelehnt",
     "Die Serie hat kein Fazit"
    ],
    "c": 0,
    "e": "Grün = aktuelle Fassung.",
    "sc": 2
   },
   {
    "q": "Tippfehler in einem freigegebenen Series Request. Was wählst du?",
    "a": [
     "Korrektur (v1.1, keine neue Serie)",
     "Nachschärfen (v2)",
     "Neue Anfrage",
     "Löschen"
    ],
    "c": 0,
    "e": "Nachschärfen nur, wenn sich am Versuch etwas ändert.",
    "sc": 3
   },
   {
    "q": "Das Ergebnis reicht nicht, ein anderer Jet soll es richten. Was tun?",
    "a": [
     "Nachschärfen mit Grund, dann neue Serie mit Add Trial Series",
     "Neue Anfrage und neues Experiment",
     "Die alte Serie überschreiben",
     "Nichts"
    ],
    "c": 0,
    "e": "Selbes Experiment, neue Fassung, neue Serie.",
    "sc": 3
   },
   {
    "q": "Wann zeigt ein Series Request «Ergebnis bereit»?",
    "a": [
     "Wenn alle Serien der aktuellen Fassung ein Fazit-Ergebnis haben",
     "Sobald er freigegeben ist",
     "Nach 30 Tagen",
     "Wenn ein Superuser es setzt"
    ],
    "c": 0,
    "e": "Dann abschliessen oder nachschärfen.",
    "sc": 5
   }
  ],
  "app": {
   "nav./requests": "Meine Anfragen",
   "rq.accept": "Änderungen annehmen",
   "rq.reject": "Ablehnen",
   "rqs.1": "Anfrage",
   "rqs.3": "Genehmigt",
   "rqs.4": "Experiment",
   "srq.approve": "Freigeben",
   "srq.approveAll": "Alle offenen freigeben",
   "srq.approveSel": "Auswahl freigeben ({n})",
   "srq.btnClose": "Schliessen",
   "srq.cancel": "Abbrechen",
   "srq.change": "Ändern…",
   "srq.changeTitle": "{codes} ändern",
   "srq.close": "Abschliessen",
   "srq.closeNote": "Bemerkung (freiwillig)",
   "srq.closeTitle": "Series Request {code} abschliessen",
   "srq.col.jet": "Jet",
   "srq.col.series": "Trial Series",
   "srq.col.state": "Stand",
   "srq.col.title": "Titel",
   "srq.col.yarn": "Garn",
   "srq.cr.hint": "Garn und Jet des Series Requests sind in den Reitern Material und Jet schon ausgewählt - dort wie gewohnt hinzufügen.",
   "srq.cr.label": "Series Request der neuen Serie",
   "srq.cr.none": "– keiner –",
   "srq.current": "aktuell",
   "srq.deny": "Ablehnen",
   "srq.denyTitle": "Series Request ablehnen",
   "srq.done": "Abgeschlossen · {a} von {n} erreicht",
   "srq.err.no_reason": "Bitte einen Grund angeben.",
   "srq.history": "Fassungen",
   "srq.kind.correction": "Korrektur",
   "srq.kind.correctionHint": "Tippfehler oder Präzisierung - v1.1, keine neue Trial Series",
   "srq.kind.initial": "erste Fassung",
   "srq.kind.refine": "Nachschärfen",
   "srq.kind.refineHint": "das Ergebnis reicht nicht - neue Fassung (v2), neue Trial Series",
   "srq.multiHint": "Nur was du ausfüllst, ändert sich - alles andere bleibt pro Series Request, wie es ist.",
   "srq.ok": "OK",
   "srq.out.achieved": "erreicht",
   "srq.out.discarded": "verworfen",
   "srq.out.not_achieved": "nicht erreicht",
   "srq.out.null": "abgeschlossen",
   "srq.pendCorrection": "Vorschlag {label} (Korrektur) wartet auf Freigabe",
   "srq.pendRefine": "Vorschlag {label} (Nachschärfen) wartet auf Freigabe",
   "srq.phase.approved": "freigegeben",
   "srq.phase.closed": "abgeschlossen",
   "srq.phase.denied": "abgelehnt",
   "srq.phase.in_work": "in Arbeit",
   "srq.phase.open": "offen",
   "srq.phase.result": "Ergebnis bereit",
   "srq.progress": "{a} erreicht · {c} von {n} abgeschlossen",
   "srq.proposalMsg": "Als Vorschlag gespeichert - ein Superuser gibt ihn frei.",
   "srq.propose": "Änderung speichern",
   "srq.reason": "Grund",
   "srq.reasonPh": "Was hat das Ergebnis gezeigt? Was ändert sich?",
   "srq.reasonVisible": "Grund (sieht die anfragende Person)",
   "srq.refineSel": "Auswahl nachschärfen / ändern ({n})…",
   "srq.refineTitleMulti": "Gleiche Änderung für {codes}",
   "srq.reopen": "Wieder öffnen",
   "srq.sx.label": "Series Request",
   "srq.sx.none": "kein Series Request",
   "srq.sx.outdated": "neuere Fassung: {v}",
   "srq.sx.pick": "Series Request zuordnen…",
   "srq.sx.unlink": "– kein Series Request –",
   "srq.title": "Series Requests",
   "srq.unchanged": "unverändert",
   "srq.vstate.approved": "freigegeben",
   "srq.vstate.proposed": "vorgeschlagen",
   "srq.vstate.rejected": "abgelehnt"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Series requests in practice",
   "lead": "What happens after submitting: a superuser approves, the lab creates the series for the right series request, each series carries a stamp. If the result is not enough, it is refined – in the end every series request is closed with a result. Six scenes with exercises.",
   "note": "Recreated view with an invented request and invented yarns, jets and series. Nothing is saved. How to fill in the request itself is shown in the tutorial \"Create an experiment request\".",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowApproved": "Approved – the lab can now create this variant.",
   "nowReopened": "Open for work again.",
   "nowAccepted": "Proposal accepted – the new version applies.",
   "nowRejectedProp": "Proposal rejected – the old version still applies.",
   "nowApprovedAll": "All open rows approved. The request is now \"Approved\".",
   "nowApprovedSel": "The ticked rows are approved.",
   "tickHint": "Tick rows to work on several at once.",
   "nowDenied": "Denied – the reason is below the row and the requester sees it.",
   "nowChangedSu": "{n} series request(s) changed – as a superuser this applies at once.",
   "nowClosed": "Closed.",
   "nowApproveStart": "Tick B and C and click \"Approve selected\" – or deny A with a reason.",
   "newExp": "New Experiment (extract)",
   "requestLbl": "Experiment request",
   "onlyApproved": "Only approved, not closed series requests of this request are offered. If there is only one, it is already selected.",
   "nowPicked": "{c} selected – yarn and jet are already selected in the tabs.",
   "nowNoSr": "Without series request – e.g. for a reference.",
   "nowCreateStart": "Choose \"B v1\" as series request of the new series.",
   "backlogLike": "This is how the series appears in the backlog and in All Experiments:",
   "nowUnlinked": "The series has no series request any more.",
   "nowLinked": "Linked – stamp {s}.",
   "nowStampStart": "The series carries \"B v1\", current is v2. Click ✎ and link it again.",
   "nowChangeStart": "At B click \"Change…\", choose Refine, another jet and write a reason.",
   "nowVersionsStart": "Accept the violet proposal – then click \"Versions\".",
   "nowCloseStart": "Close A as \"achieved\"."
  },
  "scenes": [
   {
    "k": "Approve",
    "title": "Approve or deny (superuser, exercise)",
    "text": "A superuser approves the whole request or single series requests – or denies with a reason. As soon as something is approved, the request is \"Approved\" and appears in New Experiment.",
    "steps": [
     "Open the request (in My Requests under \"To review\").",
     "\"Approve all open\" or tick rows and \"Approve selected\".",
     "Always deny with a reason."
    ],
    "tip": "A denied row becomes \"open\" again as soon as it is changed. Denied rows do not count in the progress.",
    "spots": {
     "all": {
      "n": "1 · Approve all open",
      "d": "Approves every open row at once."
     },
     "tick": {
      "n": "2 · Tick boxes",
      "d": "For partial approval and for refining several rows together."
     },
     "deny": {
      "n": "3 · Approve / Deny",
      "d": "Per row. The reason for a denial is visible to the requester."
     },
     "progress": {
      "n": "4 · Progress",
      "d": "How many are achieved and how many are closed."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   },
   {
    "k": "Lab",
    "title": "The lab creates the series (exercise)",
    "text": "In New Experiment and Add Trial Series the lab chooses the series request of the new series when creating it. Yarn and jet of the variant are then already selected.",
    "steps": [
     "New Experiment: choose the request.",
     "Choose \"Series request of the new series\".",
     "Further variants: Add Trial Series, choose the series request there again."
    ],
    "tip": "References, pre-trials or spontaneous extra series may run without a series request. If a series belongs to a variant, give it the series request – best right when creating it.",
    "spots": {
     "pick": {
      "n": "1 · Series request of the new series",
      "d": "Only approved, open rows of this request; \"– none –\" is possible."
     },
     "preselect": {
      "n": "2 · Preselected",
      "d": "Yarn and jet of the row are selected in the Material and Jet tabs – add them as usual (spool, housing, plates, pressure)."
     },
     "only": {
      "n": "3 · What is offered",
      "d": "If a series request is missing, it is still open and needs approval first."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   },
   {
    "k": "Stamp",
    "title": "The stamp on the series (exercise)",
    "text": "Every linked series shows which series request and which version it was run with, e.g. \"B v1\". Green = current version, grey = older.",
    "steps": [
     "In Show Experiment the stamp is in the header.",
     "Linked wrongly? ✎ and choose the right one.",
     "Yellow \"newer version\" = refined in the meantime."
    ],
    "tip": "The series gets the version that applies when it is linked. If it is refined later, it keeps its old stamp – which is right, it was run with the old version.",
    "spots": {
     "stamp": {
      "n": "1 · Stamp",
      "d": "Series request and version of this series."
     },
     "pencil": {
      "n": "2 · ✎ Link",
      "d": "Choose another series request or \"no series request\". From access level 2."
     },
     "everywhere": {
      "n": "3 · Visible everywhere",
      "d": "The stamp is also on the backlog cards and in All Experiments; the ER symbol shows the whole request."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   },
   {
    "k": "Change",
    "title": "Change: correction or refine (exercise)",
    "text": "Once a series request is approved, every change goes through \"Change…\". Correction = typo or clarification (v1.1, no new series). Refine = the result is not enough, something changes (v2, new series).",
    "steps": [
     "\"Change…\" on the row – or tick several and \"Refine / change selected\".",
     "Choose the kind, fill in only what changes.",
     "When refining, give the reason from the conclusion."
    ],
    "tip": "After refining, create a new trial series in the same experiment with Add Trial Series – not a new request. If the goal of all variants changes, edit the bracket.",
    "spots": {
     "change": {
      "n": "1 · Change…",
      "d": "Opens the change of this row."
     },
     "proposal": {
      "n": "2 · Proposal (violet)",
      "d": "If the requester changes it, a proposal is created. Until a superuser accepts it, the old version applies."
     },
     "multi": {
      "n": "3 · Several at once",
      "d": "Same change for B and C (e.g. a new jet): tick both – B v2 and C v2 in one step."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   },
   {
    "k": "Versions",
    "title": "Accept proposals and versions (superuser, exercise)",
    "text": "Proposals are shown in violet below the row – with the reason and the changed values. A superuser accepts or rejects them. \"Versions\" shows all states.",
    "steps": [
     "Read the proposal.",
     "\"Accept changes\" or \"Reject\".",
     "\"Versions\": who, when, why, what."
    ],
    "tip": "When a new version is approved or a series request is closed, the lab (backlog owners of the linked series) gets a message in the bell.",
    "spots": {
     "accept": {
      "n": "1 · Proposal",
      "d": "Accept = the new version applies. Reject = the old version stays."
     },
     "versions": {
      "n": "2 · Versions",
      "d": "All states with date, person, reason – v1, correction v1.1, refinement v2 …"
     },
     "oldstamp": {
      "n": "3 · Series of the old version",
      "d": "After refining, the stamp of the earlier series turns grey."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   },
   {
    "k": "Closing",
    "title": "Result and closing (exercise)",
    "text": "When every series of the current version has a conclusion result, the series request shows \"result ready\". Now close it – or refine it.",
    "steps": [
     "The lab writes the conclusion of every series (tab \"Conclusion\").",
     "\"Close\": achieved, not achieved or discarded, with a note.",
     "When all are closed, the request is done."
    ],
    "tip": "The requester and superusers may close. An open proposal is dropped; \"Reopen\" works at any time. Approved or used series requests are not deleted – close them as \"discarded\".",
    "spots": {
     "ready": {
      "n": "1 · Result ready",
      "d": "All series of the current version have a conclusion result."
     },
     "close": {
      "n": "2 · Close",
      "d": "Choose the result and optionally write a note."
     },
     "progress": {
      "n": "3 · Progress",
      "d": "\"n achieved · m of k closed\"; at the end \"Done · n of k achieved\"."
     },
     "denied": {
      "n": "4 · Denied",
      "d": "Does not count in the progress."
     },
     "changebox": {
      "n": "Change",
      "d": "Refine (v2, new series, reason required) or correction (v1.1). Fill in only what changes."
     },
     "closebox": {
      "n": "Close",
      "d": "achieved, not achieved or discarded – plus a note if needed."
     },
     "verbox": {
      "n": "Versions",
      "d": "Each version with kind, state, date, person and reason; the current one is marked."
     },
     "pickbox": {
      "n": "Link",
      "d": "Approved series requests of the request or \"no series request\". The series gets the current version as its stamp."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Who approves series requests?",
    "a": [
     "A superuser",
     "The lab",
     "The requester",
     "Nobody – they apply at once"
    ],
    "c": 0,
    "e": "Fully or in parts; deny with a reason.",
    "sc": 0
   },
   {
    "q": "Which series requests does New Experiment offer?",
    "a": [
     "Only approved, not closed ones",
     "All",
     "Only denied ones",
     "Only the first row"
    ],
    "c": 0,
    "e": "Open ones need approval first.",
    "sc": 1
   },
   {
    "q": "What does a grey stamp \"B v1\" mean?",
    "a": [
     "The series belongs to an older version",
     "The series is deleted",
     "The series request is denied",
     "The series has no conclusion"
    ],
    "c": 0,
    "e": "Green = current version.",
    "sc": 2
   },
   {
    "q": "Typo in an approved series request. What do you choose?",
    "a": [
     "Correction (v1.1, no new series)",
     "Refine (v2)",
     "New request",
     "Delete"
    ],
    "c": 0,
    "e": "Refine only when something about the trial changes.",
    "sc": 3
   },
   {
    "q": "The result is not enough, another jet should fix it. What to do?",
    "a": [
     "Refine with a reason, then a new series with Add Trial Series",
     "New request and new experiment",
     "Overwrite the old series",
     "Nothing"
    ],
    "c": 0,
    "e": "Same experiment, new version, new series.",
    "sc": 3
   },
   {
    "q": "When does a series request show \"result ready\"?",
    "a": [
     "When all series of the current version have a conclusion result",
     "As soon as it is approved",
     "After 30 days",
     "When a superuser sets it"
    ],
    "c": 0,
    "e": "Then close it or refine it.",
    "sc": 5
   }
  ],
  "app": {
   "nav./requests": "My Requests",
   "rq.accept": "Accept changes",
   "rq.reject": "Reject",
   "rqs.1": "Request",
   "rqs.3": "Approved",
   "rqs.4": "Experiment",
   "srq.approve": "Approve",
   "srq.approveAll": "Approve all open",
   "srq.approveSel": "Approve selected ({n})",
   "srq.btnClose": "Close",
   "srq.cancel": "Cancel",
   "srq.change": "Change…",
   "srq.changeTitle": "Change {codes}",
   "srq.close": "Close",
   "srq.closeNote": "Note (optional)",
   "srq.closeTitle": "Close series request {code}",
   "srq.col.jet": "Jet",
   "srq.col.series": "Trial series",
   "srq.col.state": "State",
   "srq.col.title": "Title",
   "srq.col.yarn": "Yarn",
   "srq.cr.hint": "Yarn and jet of the series request are already selected in the Material and Jet tabs - add them there as usual.",
   "srq.cr.label": "Series request of the new series",
   "srq.cr.none": "– none –",
   "srq.current": "current",
   "srq.deny": "Deny",
   "srq.denyTitle": "Deny series request",
   "srq.done": "Done · {a} of {n} achieved",
   "srq.err.no_reason": "Please give a reason.",
   "srq.history": "Versions",
   "srq.kind.correction": "Correction",
   "srq.kind.correctionHint": "typo or clarification - v1.1, no new trial series",
   "srq.kind.initial": "first version",
   "srq.kind.refine": "Refine",
   "srq.kind.refineHint": "the result was not enough - new version (v2), new trial series",
   "srq.multiHint": "Only what you fill in changes - everything else stays as it is in each series request.",
   "srq.ok": "OK",
   "srq.out.achieved": "achieved",
   "srq.out.discarded": "discarded",
   "srq.out.not_achieved": "not achieved",
   "srq.out.null": "closed",
   "srq.pendCorrection": "Proposal {label} (correction) waiting for approval",
   "srq.pendRefine": "Proposal {label} (refine) waiting for approval",
   "srq.phase.approved": "approved",
   "srq.phase.closed": "closed",
   "srq.phase.denied": "denied",
   "srq.phase.in_work": "in work",
   "srq.phase.open": "open",
   "srq.phase.result": "result ready",
   "srq.progress": "{a} achieved · {c} of {n} closed",
   "srq.proposalMsg": "Saved as proposal - a superuser approves it.",
   "srq.propose": "Save change",
   "srq.reason": "Reason",
   "srq.reasonPh": "What did the result show? What changes?",
   "srq.reasonVisible": "Reason (visible to the requester)",
   "srq.refineSel": "Refine / change selected ({n})…",
   "srq.refineTitleMulti": "Same change for {codes}",
   "srq.reopen": "Reopen",
   "srq.sx.label": "Series request",
   "srq.sx.none": "no series request",
   "srq.sx.outdated": "newer version: {v}",
   "srq.sx.pick": "Link series request…",
   "srq.sx.unlink": "– no series request –",
   "srq.title": "Series requests",
   "srq.unchanged": "unchanged",
   "srq.vstate.approved": "approved",
   "srq.vstate.proposed": "proposed",
   "srq.vstate.rejected": "rejected"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Series Requests en la práctica",
   "lead": "Qué pasa después de enviar: un superusuario aprueba, el laboratorio crea las series con el Series Request correcto y cada serie lleva un sello. Si el resultado no basta, se ajusta – al final cada Series Request se cierra con un resultado. Seis escenas con ejercicios.",
   "note": "Vista recreada con una solicitud inventada e hilos, jets y series inventados. No se guarda nada. Cómo se rellena la solicitud lo muestra el tutorial «Crear una solicitud de experimento».",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowApproved": "Aprobado – el laboratorio ya puede crear esta variante.",
   "nowReopened": "Abierto de nuevo para trabajar.",
   "nowAccepted": "Propuesta aceptada – vale la nueva versión.",
   "nowRejectedProp": "Propuesta rechazada – sigue valiendo la versión anterior.",
   "nowApprovedAll": "Todos los abiertos aprobados. La solicitud está ahora «Aprobada».",
   "nowApprovedSel": "Las filas marcadas están aprobadas.",
   "tickHint": "Marca filas para trabajar con varias a la vez.",
   "nowDenied": "Rechazado – el motivo aparece bajo la fila y lo ve quien hizo la solicitud.",
   "nowChangedSu": "{n} Series Request(s) cambiado(s) – como superusuario vale al instante.",
   "nowClosed": "Cerrado.",
   "nowApproveStart": "Marca B y C y haz clic en «Aprobar selección» – o rechaza A con un motivo.",
   "newExp": "Nuevo experimento (extracto)",
   "requestLbl": "Solicitud de experimento",
   "onlyApproved": "Solo se ofrecen Series Requests aprobados y no cerrados de esta solicitud. Si hay solo uno, ya está elegido.",
   "nowPicked": "{c} elegido – hilo y jet ya están elegidos en las pestañas.",
   "nowNoSr": "Sin Series Request – p. ej. para una referencia.",
   "nowCreateStart": "Elige «B v1» como Series Request de la nueva serie.",
   "backlogLike": "Así aparece la serie en el Backlog y en All Experiments:",
   "nowUnlinked": "La serie ya no tiene Series Request.",
   "nowLinked": "Asignado – sello {s}.",
   "nowStampStart": "La serie lleva «B v1», la actual es v2. Haz clic en ✎ y vuelve a asignar.",
   "nowChangeStart": "En B haz clic en «Cambiar…», elige Ajustar, otro jet y escribe un motivo.",
   "nowVersionsStart": "Acepta la propuesta violeta – luego haz clic en «Versiones».",
   "nowCloseStart": "Cierra A como «logrado»."
  },
  "scenes": [
   {
    "k": "Aprobar",
    "title": "Aprobar o rechazar (superusuario, ejercicio)",
    "text": "Un superusuario aprueba toda la solicitud o Series Requests sueltos – o rechaza con un motivo. En cuanto algo está aprobado, la solicitud queda «Aprobada» y aparece en Nuevo experimento.",
    "steps": [
     "Abre la solicitud (en Mis solicitudes, en «Por revisar»).",
     "«Aprobar todos los abiertos» o marca filas y «Aprobar selección».",
     "Rechazar siempre con motivo."
    ],
    "tip": "Una fila rechazada vuelve a estar «abierta» en cuanto se cambia. Las filas rechazadas no cuentan en el progreso.",
    "spots": {
     "all": {
      "n": "1 · Aprobar todos los abiertos",
      "d": "Aprueba de una vez todas las filas abiertas."
     },
     "tick": {
      "n": "2 · Casillas",
      "d": "Para aprobaciones parciales y para ajustar varias filas juntas."
     },
     "deny": {
      "n": "3 · Aprobar / Rechazar",
      "d": "Por fila. El motivo de un rechazo lo ve quien hizo la solicitud."
     },
     "progress": {
      "n": "4 · Progreso",
      "d": "Cuántos se han logrado y cuántos están cerrados."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   },
   {
    "k": "Laboratorio",
    "title": "El laboratorio crea la serie (ejercicio)",
    "text": "En Nuevo experimento y Add Trial Series el laboratorio elige al crearla el Series Request de la nueva serie. Hilo y jet de la variante ya están elegidos.",
    "steps": [
     "Nuevo experimento: elige la solicitud.",
     "Elige «Series Request de la nueva serie».",
     "Más variantes: Add Trial Series, y ahí de nuevo el Series Request."
    ],
    "tip": "Referencias, pruebas previas o series extra espontáneas pueden ir sin Series Request. Si una serie pertenece a una variante, dale su Series Request – mejor al crearla.",
    "spots": {
     "pick": {
      "n": "1 · Series Request de la nueva serie",
      "d": "Solo filas aprobadas y abiertas de esta solicitud; «– ninguno –» es posible."
     },
     "preselect": {
      "n": "2 · Preseleccionado",
      "d": "Hilo y jet de la fila están elegidos en las pestañas Material y Jet – añádelos como siempre (bobina, carcasa, placas, presión)."
     },
     "only": {
      "n": "3 · Qué se ofrece",
      "d": "Si falta un Series Request, aún está abierto y necesita primero la aprobación."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   },
   {
    "k": "Sello",
    "title": "El sello de la serie (ejercicio)",
    "text": "Cada serie asignada muestra con qué Series Request y qué versión se hizo, p. ej. «B v1». Verde = versión actual, gris = anterior.",
    "steps": [
     "En Show Experiment el sello está en la cabecera.",
     "¿Mal asignada? ✎ y elige la correcta.",
     "Amarillo «versión más reciente» = se ajustó mientras tanto."
    ],
    "tip": "La serie recibe la versión vigente al asignarla. Si luego se ajusta, conserva su sello antiguo – correcto, se hizo con la versión anterior.",
    "spots": {
     "stamp": {
      "n": "1 · Sello",
      "d": "Series Request y versión de esta serie."
     },
     "pencil": {
      "n": "2 · ✎ Asignar",
      "d": "Elegir otro Series Request o «sin Series Request». Desde el nivel de acceso 2."
     },
     "everywhere": {
      "n": "3 · Visible en todas partes",
      "d": "El sello también está en las tarjetas del Backlog y en All Experiments; el símbolo ER muestra toda la solicitud."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   },
   {
    "k": "Cambiar",
    "title": "Cambiar: corrección o ajuste (ejercicio)",
    "text": "Cuando un Series Request está aprobado, cada cambio va por «Cambiar…». Corrección = errata o precisión (v1.1, sin serie nueva). Ajustar = el resultado no basta y algo cambia (v2, serie nueva).",
    "steps": [
     "«Cambiar…» en la fila – o marca varias y «Ajustar / cambiar selección».",
     "Elige el tipo y rellena solo lo que cambia.",
     "Al ajustar, indica el motivo según la conclusión."
    ],
    "tip": "Tras ajustar, crea una nueva Trial Series en el mismo experimento con Add Trial Series – no una solicitud nueva. Si cambia el objetivo de todas las variantes, edita el paraguas.",
    "spots": {
     "change": {
      "n": "1 · Cambiar…",
      "d": "Abre el cambio de esta fila."
     },
     "proposal": {
      "n": "2 · Propuesta (violeta)",
      "d": "Si quien hizo la solicitud cambia algo, se crea una propuesta. Hasta que un superusuario la acepte, vale la versión anterior."
     },
     "multi": {
      "n": "3 · Varias a la vez",
      "d": "El mismo cambio para B y C (p. ej. un jet nuevo): marca ambas – B v2 y C v2 en un paso."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   },
   {
    "k": "Versiones",
    "title": "Aceptar propuestas y versiones (superusuario, ejercicio)",
    "text": "Las propuestas aparecen en violeta bajo la fila – con motivo y valores cambiados. Un superusuario las acepta o rechaza. «Versiones» muestra todos los estados.",
    "steps": [
     "Lee la propuesta.",
     "«Aceptar cambios» o «Rechazar».",
     "«Versiones»: quién, cuándo, por qué, qué."
    ],
    "tip": "Cuando se aprueba una versión nueva o se cierra un Series Request, el laboratorio (dueños en el Backlog de las series asignadas) recibe un aviso en la campana.",
    "spots": {
     "accept": {
      "n": "1 · Propuesta",
      "d": "Aceptar = vale la nueva versión. Rechazar = se queda la anterior."
     },
     "versions": {
      "n": "2 · Versiones",
      "d": "Todos los estados con fecha, persona, motivo – v1, corrección v1.1, ajuste v2 …"
     },
     "oldstamp": {
      "n": "3 · Serie de la versión anterior",
      "d": "Tras ajustar, el sello de la serie anterior pasa a gris."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   },
   {
    "k": "Cierre",
    "title": "Resultado y cierre (ejercicio)",
    "text": "Cuando cada serie de la versión actual tiene un resultado en su conclusión, el Series Request muestra «resultado listo». Ahora ciérralo – o ajústalo.",
    "steps": [
     "El laboratorio escribe la conclusión de cada serie (pestaña «Conclusión»).",
     "«Cerrar»: logrado, no logrado o descartado, con una nota.",
     "Cuando todos están cerrados, la solicitud está terminada."
    ],
    "tip": "Pueden cerrar quien hizo la solicitud y los superusuarios. Una propuesta abierta se descarta; «Reabrir» funciona siempre. Los Series Requests aprobados o usados no se borran – se cierran como «descartado».",
    "spots": {
     "ready": {
      "n": "1 · Resultado listo",
      "d": "Todas las series de la versión actual tienen resultado en su conclusión."
     },
     "close": {
      "n": "2 · Cerrar",
      "d": "Elige el resultado y, si quieres, escribe una nota."
     },
     "progress": {
      "n": "3 · Progreso",
      "d": "«n logrados · m de k cerrados»; al final «Cerrado · n de k logrados»."
     },
     "denied": {
      "n": "4 · Rechazado",
      "d": "No cuenta en el progreso."
     },
     "changebox": {
      "n": "Cambiar",
      "d": "Ajustar (v2, serie nueva, motivo obligatorio) o corrección (v1.1). Rellena solo lo que cambia."
     },
     "closebox": {
      "n": "Cerrar",
      "d": "logrado, no logrado o descartado – y una nota si hace falta."
     },
     "verbox": {
      "n": "Versiones",
      "d": "Cada versión con tipo, estado, fecha, persona y motivo; la actual está marcada."
     },
     "pickbox": {
      "n": "Asignar",
      "d": "Series Requests aprobados de la solicitud o «ninguno». La serie recibe la versión actual como sello."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Quién aprueba los Series Requests?",
    "a": [
     "Un superusuario",
     "El laboratorio",
     "Quien hizo la solicitud",
     "Nadie – valen al instante"
    ],
    "c": 0,
    "e": "Del todo o en partes; rechazar con motivo.",
    "sc": 0
   },
   {
    "q": "¿Qué Series Requests ofrece Nuevo experimento?",
    "a": [
     "Solo los aprobados y no cerrados",
     "Todos",
     "Solo los rechazados",
     "Solo la primera fila"
    ],
    "c": 0,
    "e": "Los abiertos necesitan primero la aprobación.",
    "sc": 1
   },
   {
    "q": "¿Qué significa un sello gris «B v1»?",
    "a": [
     "La serie pertenece a una versión anterior",
     "La serie está borrada",
     "El Series Request está rechazado",
     "La serie no tiene conclusión"
    ],
    "c": 0,
    "e": "Verde = versión actual.",
    "sc": 2
   },
   {
    "q": "Errata en un Series Request aprobado. ¿Qué eliges?",
    "a": [
     "Corrección (v1.1, sin serie nueva)",
     "Ajustar (v2)",
     "Solicitud nueva",
     "Borrar"
    ],
    "c": 0,
    "e": "Ajustar solo si cambia algo del ensayo.",
    "sc": 3
   },
   {
    "q": "El resultado no basta; otro jet debería arreglarlo. ¿Qué haces?",
    "a": [
     "Ajustar con motivo y luego nueva serie con Add Trial Series",
     "Solicitud y experimento nuevos",
     "Sobrescribir la serie antigua",
     "Nada"
    ],
    "c": 0,
    "e": "Mismo experimento, nueva versión, nueva serie.",
    "sc": 3
   },
   {
    "q": "¿Cuándo muestra un Series Request «resultado listo»?",
    "a": [
     "Cuando todas las series de la versión actual tienen resultado en su conclusión",
     "En cuanto se aprueba",
     "A los 30 días",
     "Cuando lo marca un superusuario"
    ],
    "c": 0,
    "e": "Entonces se cierra o se ajusta.",
    "sc": 5
   }
  ],
  "app": {
   "nav./requests": "Mis solicitudes",
   "rq.accept": "Aceptar cambios",
   "rq.reject": "Rechazar",
   "rqs.1": "Solicitud",
   "rqs.3": "Aprobada",
   "rqs.4": "Experimento",
   "srq.approve": "Aprobar",
   "srq.approveAll": "Aprobar todos los abiertos",
   "srq.approveSel": "Aprobar selección ({n})",
   "srq.btnClose": "Cerrar",
   "srq.cancel": "Cancelar",
   "srq.change": "Cambiar…",
   "srq.changeTitle": "Cambiar {codes}",
   "srq.close": "Cerrar",
   "srq.closeNote": "Nota (opcional)",
   "srq.closeTitle": "Cerrar Series Request {code}",
   "srq.col.jet": "Jet",
   "srq.col.series": "Trial Series",
   "srq.col.state": "Estado",
   "srq.col.title": "Título",
   "srq.col.yarn": "Hilo",
   "srq.cr.hint": "El hilo y el jet del Series Request ya están seleccionados en las pestañas Material y Jet: añádelos allí como siempre.",
   "srq.cr.label": "Series Request de la nueva serie",
   "srq.cr.none": "– ninguno –",
   "srq.current": "actual",
   "srq.deny": "Rechazar",
   "srq.denyTitle": "Rechazar Series Request",
   "srq.done": "Cerrado · {a} de {n} logrados",
   "srq.err.no_reason": "Indica un motivo.",
   "srq.history": "Versiones",
   "srq.kind.correction": "Corrección",
   "srq.kind.correctionHint": "errata o aclaración: v1.1, sin nueva Trial Series",
   "srq.kind.initial": "primera versión",
   "srq.kind.refine": "Ajustar",
   "srq.kind.refineHint": "el resultado no basta: nueva versión (v2), nueva Trial Series",
   "srq.multiHint": "Solo cambia lo que rellenes; lo demás queda como está en cada Series Request.",
   "srq.ok": "Aceptar",
   "srq.out.achieved": "logrado",
   "srq.out.discarded": "descartado",
   "srq.out.not_achieved": "no logrado",
   "srq.out.null": "cerrado",
   "srq.pendCorrection": "Propuesta {label} (corrección) pendiente de aprobación",
   "srq.pendRefine": "Propuesta {label} (ajuste) pendiente de aprobación",
   "srq.phase.approved": "aprobado",
   "srq.phase.closed": "cerrado",
   "srq.phase.denied": "rechazado",
   "srq.phase.in_work": "en curso",
   "srq.phase.open": "abierto",
   "srq.phase.result": "resultado listo",
   "srq.progress": "{a} logrados · {c} de {n} cerrados",
   "srq.proposalMsg": "Guardado como propuesta: un superusuario la aprueba.",
   "srq.propose": "Guardar cambio",
   "srq.reason": "Motivo",
   "srq.reasonPh": "¿Qué mostró el resultado? ¿Qué cambia?",
   "srq.reasonVisible": "Motivo (visible para el solicitante)",
   "srq.refineSel": "Ajustar / cambiar selección ({n})…",
   "srq.refineTitleMulti": "Mismo cambio para {codes}",
   "srq.reopen": "Reabrir",
   "srq.sx.label": "Series Request",
   "srq.sx.none": "sin Series Request",
   "srq.sx.outdated": "versión más reciente: {v}",
   "srq.sx.pick": "Asignar Series Request…",
   "srq.sx.unlink": "– sin Series Request –",
   "srq.title": "Series Requests",
   "srq.unchanged": "sin cambios",
   "srq.vstate.approved": "aprobada",
   "srq.vstate.proposed": "propuesta",
   "srq.vstate.rejected": "rechazada"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "系列申请的实际流程",
   "lead": "提交之后的流程：超级用户批准，实验室按正确的系列申请创建系列，每个系列都带有标记。结果不够时进行细化——最后每个系列申请都要带结果关闭。共六个场景，含练习。",
   "note": "仿制界面，申请、纱线、喷嘴和系列均为虚构。不会保存任何内容。如何填写申请本身，见教程「提交实验申请」。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowApproved": "已批准——实验室现在可以创建这个变体。",
   "nowReopened": "已重新打开，可继续工作。",
   "nowAccepted": "已接受提议——新版本生效。",
   "nowRejectedProp": "已拒绝提议——旧版本继续有效。",
   "nowApprovedAll": "已批准全部待审行。申请现在为「已批准」。",
   "nowApprovedSel": "已批准勾选的行。",
   "tickHint": "勾选多行可一次处理多个。",
   "nowDenied": "已拒绝——原因显示在该行下方，申请人可以看到。",
   "nowChangedSu": "已修改 {n} 个系列申请——超级用户的修改立即生效。",
   "nowClosed": "已关闭。",
   "nowApproveStart": "勾选 B 和 C 并点击「批准所选」——或带原因拒绝 A。",
   "newExp": "新建实验（节选）",
   "requestLbl": "实验申请",
   "onlyApproved": "只提供该申请中已批准且未关闭的系列申请。若只有一个，会自动选中。",
   "nowPicked": "已选择 {c}——纱线和喷嘴已在标签页中选好。",
   "nowNoSr": "不关联系列申请——例如用于参考样。",
   "nowCreateStart": "将新系列的系列申请选为「B v1」。",
   "backlogLike": "系列在待办和 All Experiments 中显示如下：",
   "nowUnlinked": "该系列已不再关联系列申请。",
   "nowLinked": "已关联——标记 {s}。",
   "nowStampStart": "该系列标记为「B v1」，当前为 v2。点击 ✎ 重新关联。",
   "nowChangeStart": "在 B 行点击「修改…」，选择细化、另一个喷嘴并填写原因。",
   "nowVersionsStart": "接受紫色提议——然后点击「版本」。",
   "nowCloseStart": "将 A 以「已达成」关闭。"
  },
  "scenes": [
   {
    "k": "批准",
    "title": "批准或拒绝（超级用户，练习）",
    "text": "超级用户可批准整个申请或单个系列申请——或带原因拒绝。一旦有内容被批准，申请即为「已批准」，并出现在「新建实验」中。",
    "steps": [
     "打开申请（在「我的申请」的「待审核」中）。",
     "「批准全部待审」，或勾选行后「批准所选」。",
     "拒绝时务必填写原因。"
    ],
    "tip": "被拒绝的行一经修改就会重新变为「待审」。被拒绝的行不计入进度。",
    "spots": {
     "all": {
      "n": "1 · 批准全部待审",
      "d": "一次批准所有待审行。"
     },
     "tick": {
      "n": "2 · 勾选框",
      "d": "用于部分批准，以及一起细化多行。"
     },
     "deny": {
      "n": "3 · 批准 / 拒绝",
      "d": "按行操作。拒绝原因对申请人可见。"
     },
     "progress": {
      "n": "4 · 进度",
      "d": "已达成多少、已关闭多少。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   },
   {
    "k": "实验室",
    "title": "实验室创建系列（练习）",
    "text": "在「新建实验」和 Add Trial Series 中，实验室创建时会选择新系列的系列申请。该变体的纱线和喷嘴随即自动选好。",
    "steps": [
     "新建实验：选择申请。",
     "选择「新系列的系列申请」。",
     "其他变体：Add Trial Series，并在那里再次选择系列申请。"
    ],
    "tip": "参考样、预试验或临时追加的系列可以不关联系列申请。若系列属于某个变体，请为其关联系列申请——最好在创建时就关联。",
    "spots": {
     "pick": {
      "n": "1 · 新系列的系列申请",
      "d": "只显示该申请中已批准且未关闭的行；也可选「– 无 –」。"
     },
     "preselect": {
      "n": "2 · 已预选",
      "d": "该行的纱线和喷嘴已在 Material 和 Jet 标签页中选好——照常添加（线轴、壳体、板、压力）。"
     },
     "only": {
      "n": "3 · 提供哪些",
      "d": "找不到某个系列申请，说明它仍待审，需要先批准。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   },
   {
    "k": "标记",
    "title": "系列上的标记（练习）",
    "text": "每个已关联的系列都会显示它所用的系列申请及版本，例如「B v1」。绿色 = 当前版本，灰色 = 旧版本。",
    "steps": [
     "在 Show Experiment 中，标记显示在页首。",
     "关联错了？点 ✎ 选择正确的。",
     "黄色「有新版本」= 期间已细化。"
    ],
    "tip": "系列获得关联时有效的版本。之后若细化，它保留旧标记——这是对的，因为它是按旧版本做的。",
    "spots": {
     "stamp": {
      "n": "1 · 标记",
      "d": "该系列的系列申请和版本。"
     },
     "pencil": {
      "n": "2 · ✎ 关联",
      "d": "选择其他系列申请或「无系列申请」。需要访问级别 2。"
     },
     "everywhere": {
      "n": "3 · 处处可见",
      "d": "标记也显示在待办卡片和 All Experiments 中；ER 图标显示整个申请。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   },
   {
    "k": "修改",
    "title": "修改：更正或细化（练习）",
    "text": "系列申请批准后，所有修改都通过「修改…」进行。更正 = 笔误或补充说明（v1.1，无需新系列）。细化 = 结果不够，有内容改变（v2，新系列）。",
    "steps": [
     "在该行点「修改…」——或勾选多行后点「细化/修改所选」。",
     "选择类型，只填写改变的内容。",
     "细化时根据结论写明原因。"
    ],
    "tip": "细化后用 Add Trial Series 在同一实验中新建试验系列——而不是新建申请。若所有变体的目标都变了，请修改总括。",
    "spots": {
     "change": {
      "n": "1 · 修改…",
      "d": "打开该行的修改。"
     },
     "proposal": {
      "n": "2 · 提议（紫色）",
      "d": "申请人修改时会生成提议。在超级用户接受之前，旧版本有效。"
     },
     "multi": {
      "n": "3 · 一次多行",
      "d": "B 和 C 做相同修改（例如换新喷嘴）：同时勾选——一步得到 B v2 和 C v2。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   },
   {
    "k": "版本",
    "title": "接受提议与版本（超级用户，练习）",
    "text": "提议以紫色显示在该行下方——带原因和修改后的值。超级用户接受或拒绝。「版本」显示所有状态。",
    "steps": [
     "阅读提议。",
     "「接受修改」或「拒绝」。",
     "「版本」：谁、何时、为何、改了什么。"
    ],
    "tip": "新版本被批准或系列申请被关闭时，实验室（所关联系列的待办负责人）会在铃铛中收到提醒。",
    "spots": {
     "accept": {
      "n": "1 · 提议",
      "d": "接受 = 新版本生效。拒绝 = 保留旧版本。"
     },
     "versions": {
      "n": "2 · 版本",
      "d": "所有状态，含日期、人员、原因——v1、更正 v1.1、细化 v2……"
     },
     "oldstamp": {
      "n": "3 · 旧版本的系列",
      "d": "细化后，之前系列的标记变为灰色。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   },
   {
    "k": "关闭",
    "title": "结果与关闭（练习）",
    "text": "当前版本的每个系列都有结论结果时，系列申请显示「结果已出」。现在关闭——或继续细化。",
    "steps": [
     "实验室为每个系列写结论（「结论」标签页）。",
     "「关闭」：已达成、未达成或已放弃，可附备注。",
     "全部关闭后，申请即完成。"
    ],
    "tip": "申请人和超级用户可以关闭。未处理的提议会作废；随时可以「重新打开」。已批准或已使用的系列申请不能删除——请以「已放弃」关闭。",
    "spots": {
     "ready": {
      "n": "1 · 结果已出",
      "d": "当前版本的所有系列都有结论结果。"
     },
     "close": {
      "n": "2 · 关闭",
      "d": "选择结果，可选填写备注。"
     },
     "progress": {
      "n": "3 · 进度",
      "d": "「已达成 n · 已关闭 m/k」；最后显示「已完成 · 达成 n/k」。"
     },
     "denied": {
      "n": "4 · 已拒绝",
      "d": "不计入进度。"
     },
     "changebox": {
      "n": "修改",
      "d": "细化（v2，新系列，原因必填）或更正（v1.1）。只填写改变的内容。"
     },
     "closebox": {
      "n": "关闭",
      "d": "已达成、未达成或已放弃——需要时附备注。"
     },
     "verbox": {
      "n": "版本",
      "d": "每个版本的类型、状态、日期、人员和原因；当前版本有标注。"
     },
     "pickbox": {
      "n": "关联",
      "d": "该申请中已批准的系列申请，或「无系列申请」。系列以当前版本作为标记。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "谁批准系列申请？",
    "a": [
     "超级用户",
     "实验室",
     "申请人",
     "无人——立即生效"
    ],
    "c": 0,
    "e": "可整体或部分批准；拒绝需写原因。",
    "sc": 0
   },
   {
    "q": "「新建实验」提供哪些系列申请？",
    "a": [
     "只有已批准且未关闭的",
     "全部",
     "只有被拒绝的",
     "只有第一行"
    ],
    "c": 0,
    "e": "待审的需要先批准。",
    "sc": 1
   },
   {
    "q": "灰色标记「B v1」表示什么？",
    "a": [
     "该系列属于旧版本",
     "该系列已删除",
     "该系列申请被拒绝",
     "该系列没有结论"
    ],
    "c": 0,
    "e": "绿色 = 当前版本。",
    "sc": 2
   },
   {
    "q": "已批准的系列申请里有笔误。选什么？",
    "a": [
     "更正（v1.1，无需新系列）",
     "细化（v2）",
     "新建申请",
     "删除"
    ],
    "c": 0,
    "e": "只有试验内容改变时才细化。",
    "sc": 3
   },
   {
    "q": "结果不够，想换喷嘴解决。怎么做？",
    "a": [
     "带原因细化，然后用 Add Trial Series 新建系列",
     "新建申请和新实验",
     "覆盖旧系列",
     "什么都不做"
    ],
    "c": 0,
    "e": "同一实验、新版本、新系列。",
    "sc": 3
   },
   {
    "q": "系列申请何时显示「结果已出」？",
    "a": [
     "当前版本的所有系列都有结论结果时",
     "批准后立即",
     "30 天后",
     "超级用户手动设置时"
    ],
    "c": 0,
    "e": "然后关闭或细化。",
    "sc": 5
   }
  ],
  "app": {
   "nav./requests": "我的申请",
   "rq.accept": "接受修改",
   "rq.reject": "拒绝",
   "rqs.1": "申请",
   "rqs.3": "已批准",
   "rqs.4": "实验",
   "srq.approve": "批准",
   "srq.approveAll": "批准全部待审",
   "srq.approveSel": "批准所选 ({n})",
   "srq.btnClose": "关闭",
   "srq.cancel": "取消",
   "srq.change": "修改…",
   "srq.changeTitle": "修改 {codes}",
   "srq.close": "关闭",
   "srq.closeNote": "备注（可选）",
   "srq.closeTitle": "关闭系列申请 {code}",
   "srq.col.jet": "喷嘴",
   "srq.col.series": "试验系列",
   "srq.col.state": "状态",
   "srq.col.title": "标题",
   "srq.col.yarn": "纱线",
   "srq.cr.hint": "系列申请的纱线和喷嘴已在“材料”和“喷嘴”标签中预选，请在那里照常添加。",
   "srq.cr.label": "新系列的系列申请",
   "srq.cr.none": "– 无 –",
   "srq.current": "当前",
   "srq.deny": "拒绝",
   "srq.denyTitle": "拒绝系列申请",
   "srq.done": "已完成 · 达成 {a}/{n}",
   "srq.err.no_reason": "请填写原因。",
   "srq.history": "版本",
   "srq.kind.correction": "更正",
   "srq.kind.correctionHint": "错别字或澄清 - v1.1，无需新的试验系列",
   "srq.kind.initial": "首个版本",
   "srq.kind.refine": "细化",
   "srq.kind.refineHint": "结果不够 - 新版本 (v2)，新的试验系列",
   "srq.multiHint": "只有填写的内容会改变，其余内容在各系列申请中保持不变。",
   "srq.ok": "确定",
   "srq.out.achieved": "已达成",
   "srq.out.discarded": "已放弃",
   "srq.out.not_achieved": "未达成",
   "srq.out.null": "已关闭",
   "srq.pendCorrection": "提议 {label}（更正）等待批准",
   "srq.pendRefine": "提议 {label}（细化）等待批准",
   "srq.phase.approved": "已批准",
   "srq.phase.closed": "已关闭",
   "srq.phase.denied": "已拒绝",
   "srq.phase.in_work": "进行中",
   "srq.phase.open": "待审",
   "srq.phase.result": "结果已出",
   "srq.progress": "已达成 {a} · 已关闭 {c}/{n}",
   "srq.proposalMsg": "已保存为提议，由超级用户批准。",
   "srq.propose": "保存修改",
   "srq.reason": "原因",
   "srq.reasonPh": "结果显示了什么？改变了什么？",
   "srq.reasonVisible": "原因（申请人可见）",
   "srq.refineSel": "细化/修改所选 ({n})…",
   "srq.refineTitleMulti": "对 {codes} 做相同修改",
   "srq.reopen": "重新打开",
   "srq.sx.label": "系列申请",
   "srq.sx.none": "无系列申请",
   "srq.sx.outdated": "有新版本：{v}",
   "srq.sx.pick": "关联系列申请…",
   "srq.sx.unlink": "– 无系列申请 –",
   "srq.title": "系列申请",
   "srq.unchanged": "不变",
   "srq.vstate.approved": "已批准",
   "srq.vstate.proposed": "已提议",
   "srq.vstate.rejected": "已拒绝"
  }
 }
};
