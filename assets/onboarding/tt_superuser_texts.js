window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Für Superuser",
   "lead": "Was nur Superuser tun: Anfragen prüfen und ihren Status setzen, Änderungsvorschläge annehmen, Experimente zuordnen, Benutzer und ihre Zugriffe verwalten und gelöschte Serien aus dem Papierkorb holen. Sechs Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit erfundenen Anfragen, erfundenen Benutzern (keine echten Namen) und erfundenen Serien. Zugriffsrechte und Werkzeuge sind Beispiele. Nichts wird gespeichert. Das Freigeben von Series Requests zeigt das Tutorial «Series Requests im Ablauf».",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowNeedReason": "Ohne Grund geht es nicht – die anfragende Person sieht ihn.",
   "nowDenied": "Abgelehnt, mit Grund.",
   "backQ": "Anfrage #{id} steht auf «{s}». Wirklich zurück auf «Anfrage» (offen) setzen?",
   "nowBack": "Zurück auf «Anfrage».",
   "nowApproved": "Genehmigt – die Anfrage erscheint in Neues Experiment.",
   "nowChanged": "Status geändert.",
   "nowStatusStart": "Setze #812 auf «Abgelehnt» – oder #805 zurück auf «Anfrage».",
   "accepted": "Angenommen – die vorgeschlagenen Werte gelten jetzt.",
   "rejected": "Abgelehnt – die bisherigen Werte bleiben.",
   "nowAccepted": "Der Vorschlag ist übernommen; der alte Stand bleibt im Versionsverlauf.",
   "nowRejected": "Vorschlag verworfen.",
   "nowReviewStart": "Vergleiche «Aktuell» und «Vorgeschlagen» – gelb ist geändert.",
   "nowPick": "Bitte ein Experiment wählen.",
   "nowAssigned": "Zugeordnet – der Status ist jetzt «Experiment».",
   "nowRightClick": "Rechtsklick auf die Zeile: «Experiment zuordnen…».",
   "nowAssignStart": "Rechtsklick auf die genehmigte Anfrage und ein Experiment zuordnen.",
   "nowRight": "Zugriffsrecht geändert (in TrippleT mit «Änderungen speichern»).",
   "nowActive": "Inaktive Benutzer können sich nicht mehr anmelden.",
   "badPw": "Passwort fehlt oder ist gleich wie der Benutzername.",
   "nowCreated": "Angelegt.",
   "pwMismatch": "Die Passwörter stimmen nicht überein.",
   "nowPw": "Passwort neu gesetzt.",
   "nowAccessHint": "«Zugriff…» öffnet die Matrix – siehe nächste Szene.",
   "nowUsersStart": "Lege einen Benutzer an – oder hake einen an und setze sein Passwort zurück.",
   "introShort": "Zelle anklicken: Ja → Nein → grau (keine Einstellung). Eine Einstellung für eine Person gewinnt über die Gruppe.",
   "nowCycle": "Umgeschaltet.",
   "nowByTool": "Jetzt eine Zeile pro Werkzeug.",
   "nowReset": "Alles zurück auf Standard.",
   "nowAccessStart": "Klicke Zellen an, wechsle auf «Nach Werkzeug», oder «Nur Ausnahmen».",
   "seriesView": "(Hier stünde die Serie in Show Experiment – nur lesend.)",
   "backInBin": "Wieder im Papierkorb – mit dem alten Löschdatum.",
   "nowBackBin": "Zurück im Papierkorb.",
   "nowPreview": "Die Serie ist vorübergehend zurück und nur lesbar. Entscheide oben.",
   "nowRestored": "Wiederhergestellt.",
   "nowDeleted": "Endgültig gelöscht – nicht mehr rückgängig.",
   "nowBinStart": "Wähle eine Zeile und klicke «In Show Experiment öffnen»."
  },
  "scenes": [
   {
    "k": "Status",
    "title": "Anfragen prüfen und Status setzen (Übung)",
    "text": "Unter «Zu prüfen» in Meine Anfragen siehst du, was auf dich wartet. Den Status einer Anfrage setzt du direkt in ihrer Zeile.",
    "steps": [
     "Meine Anfragen → «Zu prüfen».",
     "Status in der Zeile wählen.",
     "Ablehnen mit Grund; zurück auf «Anfrage» mit Bestätigung."
    ],
    "tip": "«Experiment» wählt man nicht von Hand – es entsteht, wenn das Labor das Experiment anlegt oder du eines zuordnest.",
    "spots": {
     "review": {
      "n": "1 · Zu prüfen",
      "d": "Neue Anfragen, Änderungsvorschläge und offene Series Requests."
     },
     "status": {
      "n": "2 · Status",
      "d": "Anfrage, Genehmigt, Abgelehnt. Abgelehnt fragt nach dem Grund, Genehmigt/Experiment zurück auf Anfrage nach einer Bestätigung."
     },
     "dots": {
      "n": "3 · Punkte",
      "d": "Blau = neu, noch nicht geprüft. Violett = ein Änderungsvorschlag wartet."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   },
   {
    "k": "Vorschlag",
    "title": "Einen Änderungsvorschlag prüfen (Übung)",
    "text": "Ändert die anfragende Person eine eingereichte Anfrage, entsteht ein Vorschlag. Du siehst Feld für Feld, was jetzt gilt und was vorgeschlagen ist.",
    "steps": [
     "Rechtsklick auf die Anfrage → «Änderungen prüfen…».",
     "Vergleichen.",
     "«Änderungen annehmen» oder «Ablehnen»."
    ],
    "tip": "Änderst du als Superuser selbst etwas, gilt es sofort; der alte Stand bleibt im Versionsverlauf.",
    "spots": {
     "diff": {
      "n": "1 · Geändert",
      "d": "Gelb hinterlegt = dieser Wert würde sich ändern."
     },
     "accept": {
      "n": "2 · Annehmen",
      "d": "Die vorgeschlagenen Werte gelten ab jetzt."
     },
     "reject": {
      "n": "3 · Ablehnen",
      "d": "Der Vorschlag verfällt; die bisherigen Werte bleiben."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   },
   {
    "k": "Zuordnen",
    "title": "Ein Experiment zuordnen (Übung)",
    "text": "Gibt es das Experiment schon (z. B. ohne Anfrage angelegt), verbindest du es mit einer genehmigten Anfrage.",
    "steps": [
     "Rechtsklick auf eine genehmigte Anfrage.",
     "«Experiment zuordnen…» und das Experiment wählen.",
     "Bestätigen – der Status wird «Experiment»."
    ],
    "tip": "Angeboten werden nur Experimente, die noch keine Anfrage haben.",
    "spots": {
     "row": {
      "n": "1 · Rechtsklick",
      "d": "Menü mit «Experiment zuordnen…» – nur bei genehmigten Anfragen."
     },
     "status4": {
      "n": "2 · Status",
      "d": "Wird nach dem Zuordnen automatisch «Experiment»."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   },
   {
    "k": "Benutzer",
    "title": "Benutzer verwalten (Übung)",
    "text": "Unter Superuser → Benutzer verwalten legst du Konten an, setzt Passwörter zurück und änderst Zugriffsrecht, Aktiv und Farbe direkt in der Tabelle.",
    "steps": [
     "«Neuer Benutzer»: Benutzername, Name, Startpasswort, Zugriffsrecht.",
     "Einen Benutzer anhaken → «Passwort zurücksetzen».",
     "Werte in der Tabelle ändern und speichern."
    ],
    "tip": "Passwörter siehst du nie – sie werden verschlüsselt gespeichert. Das eigene Konto kann man nicht löschen; Benutzer mit Daten in TrippleT auch nicht – setze sie stattdessen inaktiv.",
    "spots": {
     "new": {
      "n": "1 · Neuer Benutzer",
      "d": "Benutzername eindeutig und kurz (die Länge gibt die Datenbank vor); das Passwort darf nicht der Benutzername sein."
     },
     "pw": {
      "n": "2 · Passwort zurücksetzen",
      "d": "Genau einen Benutzer anhaken, neues Passwort zweimal eingeben."
     },
     "del": {
      "n": "3 · Löschen",
      "d": "Nur Konten ohne Daten. Sonst: Häkchen «Active» entfernen."
     },
     "right": {
      "n": "4 · Zugriffsrecht",
      "d": "Bestimmt, was jemand sehen und ändern darf (z. B. Speichern ab Zugriffsstufe 2)."
     },
     "access": {
      "n": "5 · Zugriff…",
      "d": "Einzelne Werkzeuge und Bildschirme pro Gruppe oder Person ein- und ausschalten."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   },
   {
    "k": "Zugriff",
    "title": "Zugriff auf Werkzeuge (Übung)",
    "text": "In der Matrix schaltest du Werkzeuge und Bildschirme für eine Gruppe (Zugriffsrecht) oder für eine einzelne Person ein oder aus.",
    "steps": [
     "Zelle anklicken: Ja → Nein → keine Einstellung.",
     "Ansicht «Nach Person» oder «Nach Werkzeug».",
     "«Änderungen speichern»."
    ],
    "tip": "Superuser haben immer alles. Gesperrte Werkzeuge verschwinden aus der Seitenleiste – die Änderung gilt ab dem nächsten Login. Maus auf eine Zelle zeigt, was ohne Einstellung gälte.",
    "spots": {
     "cells": {
      "n": "1 · Zellen",
      "d": "Grün Ja, rot Nein, grau = Standard (Gruppe: wie vorgegeben; Person: wie ihre Gruppe). Person gewinnt über Gruppe."
     },
     "mode": {
      "n": "2 · Nach Person / Werkzeug",
      "d": "Dieselben Einstellungen, einmal pro Person, einmal pro Werkzeug gelesen."
     },
     "only": {
      "n": "3 · Nur Ausnahmen",
      "d": "Zeigt nur Zeilen mit eigener Einstellung. «Alles auf Standard zurücksetzen» entfernt jede Einstellung."
     },
     "save": {
      "n": "4 · Speichern",
      "d": "Gilt ab dem nächsten Login der betroffenen Personen."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   },
   {
    "k": "Papierkorb",
    "title": "Der Papierkorb (Übung)",
    "text": "Gelöschte Serien und Versuche landen im Papierkorb. Dort kannst du sie wiederherstellen, ansehen oder endgültig löschen.",
    "steps": [
     "Superuser → Papierkorb.",
     "Zeile wählen und ansehen (Doppelklick geht auch).",
     "Wiederherstellen oder endgültig löschen."
    ],
    "tip": "Beim Ansehen ist die Serie vorübergehend zurück und nur lesbar. Verlässt du die Seite, kommt sie wieder in den Papierkorb – mit dem alten Löschdatum.",
    "spots": {
     "info": {
      "n": "1 · 90 Tage",
      "d": "So lange kannst du Gelöschtes wiederherstellen."
     },
     "preview": {
      "n": "2 · In Show Experiment öffnen",
      "d": "Erst anschauen, dann entscheiden."
     },
     "restore": {
      "n": "3 · Wiederherstellen",
      "d": "Die Serie ist wieder da und bearbeitbar."
     },
     "delete": {
      "n": "4 · Endgültig löschen",
      "d": "Kann nicht rückgängig gemacht werden."
     },
     "assignbox": {
      "n": "Experiment zuordnen",
      "d": "Nur Experimente ohne Anfrage. Nach der Bestätigung steht die Anfrage auf «Experiment»."
     },
     "newbox": {
      "n": "Neuer Benutzer",
      "d": "Benutzername, Vorname, Nachname, Startpasswort, Zugriffsrecht."
     },
     "banner": {
      "n": "Aus dem Papierkorb",
      "d": "Endgültig wiederherstellen = bleibt und ist bearbeitbar. Zurück in den Papierkorb = gleiches Löschdatum wie vorher. Endgültig löschen = nicht rückgängig."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was brauchst du, um eine Anfrage abzulehnen?",
    "a": [
     "Einen Grund – die anfragende Person sieht ihn",
     "Nichts",
     "Die Zustimmung des Labors",
     "Ein Experiment"
    ],
    "c": 0,
    "e": "Ohne Grund geht es nicht.",
    "sc": 0
   },
   {
    "q": "Wie wird eine Anfrage zu «Experiment»?",
    "a": [
     "Wenn das Labor das Experiment anlegt oder du eines zuordnest",
     "Von Hand im Status-Feld",
     "Nach 30 Tagen",
     "Gar nicht"
    ],
    "c": 0,
    "e": "Im Status-Feld ist «Experiment» nicht wählbar.",
    "sc": 2
   },
   {
    "q": "Was passiert, wenn du einen Änderungsvorschlag ablehnst?",
    "a": [
     "Die bisherigen Werte bleiben",
     "Die Anfrage wird gelöscht",
     "Die Werte werden leer",
     "Die Anfrage wird abgelehnt"
    ],
    "c": 0,
    "e": "Nur der Vorschlag verfällt.",
    "sc": 1
   },
   {
    "q": "Ein Benutzer hat Daten in TrippleT und arbeitet nicht mehr hier. Was tun?",
    "a": [
     "Auf inaktiv setzen",
     "Löschen",
     "Passwort löschen",
     "Nichts"
    ],
    "c": 0,
    "e": "Konten mit Daten lassen sich nicht löschen.",
    "sc": 3
   },
   {
    "q": "Gruppe «Lab»: Canvas = Ja. Person X (in Lab): Canvas = Nein. Darf X Canvas?",
    "a": [
     "Nein – die Person gewinnt über die Gruppe",
     "Ja – die Gruppe gewinnt",
     "Nur lesen",
     "Nur am Wochenende"
    ],
    "c": 0,
    "e": "Superuser haben trotzdem immer alles.",
    "sc": 4
   },
   {
    "q": "Wie lange kannst du eine gelöschte Serie wiederherstellen?",
    "a": [
     "90 Tage",
     "1 Tag",
     "Für immer",
     "Gar nicht"
    ],
    "c": 0,
    "e": "Danach ist sie weg.",
    "sc": 5
   }
  ],
  "app": {
   "exp.col.status_id": "Status",
   "mj.cancel": "Abbrechen",
   "mj.delete": "Löschen",
   "mj.save": "Änderungen speichern",
   "mu.access": "Zugriff…",
   "mu.accessSaved": "Zugriffseinstellungen gespeichert – sie gelten ab der nächsten Anmeldung.",
   "mu.accessTip": "Werkzeuge und Bildschirme ein- oder ausschalten – pro Gruppe oder Person",
   "mu.accessTitle": "Zugriff auf Werkzeuge und Bildschirme",
   "mu.allowed": "erlaubt",
   "mu.byPerson": "Nach Person",
   "mu.byTool": "Nach Werkzeug",
   "mu.count": "{n} Benutzer",
   "mu.create": "Benutzer anlegen",
   "mu.created": "Benutzer \"{name}\" angelegt.",
   "mu.deleteAsk": "{n} Benutzer löschen? Das kann nicht rückgängig gemacht werden.",
   "mu.err.delete_self": "Das eigene Konto kann nicht gelöscht werden.",
   "mu.err.has_data": "Dieser Benutzer hat noch Daten in TrippleT (Versuche, Garne, Laborwerte …) und kann nicht gelöscht werden – bitte stattdessen inaktiv setzen.",
   "mu.err.name_missing": "Bitte einen Benutzernamen eingeben.",
   "mu.err.name_taken": "Den Benutzernamen \"{name}\" gibt es schon.",
   "mu.err.name_too_long": "Der Benutzername darf höchstens {n} Zeichen haben.",
   "mu.first": "Vorname",
   "mu.group": "Gruppe",
   "mu.last": "Nachname",
   "mu.new": "Neuer Benutzer",
   "mu.newHint": "Benutzername höchstens {n} Zeichen; das Passwort darf nicht der Benutzername sein.",
   "mu.newPassword": "Neues Passwort",
   "mu.no": "Nein",
   "mu.noOverrides": "Hier gibt es keine Ausnahmen – alles folgt dem Standard.",
   "mu.notAllowed": "nicht erlaubt",
   "mu.onlyOverrides": "Nur Ausnahmen",
   "mu.password": "Startpasswort",
   "mu.pwDone": "Passwort für \"{name}\" geändert.",
   "mu.repeat": "Passwort wiederholen",
   "mu.resetAll": "Alles auf Standard zurücksetzen",
   "mu.resetAllTip": "Alle Einstellungen entfernen – jeder bekommt, was seine Gruppe vorher hatte",
   "mu.resetPw": "Passwort zurücksetzen",
   "mu.resetPwFor": "Passwort zurücksetzen – {name}",
   "mu.rights": "Zugriffsrecht",
   "mu.selectOne": "Genau einen Benutzer wählen",
   "mu.setPw": "Passwort setzen",
   "mu.tipDefault": "Standard:",
   "mu.title": "Benutzer verwalten",
   "mu.username": "Benutzername",
   "mu.viaGroup": "über Gruppe {g}",
   "mu.yes": "Ja",
   "nav./superuser/recycle-bin": "Papierkorb",
   "nav./superuser/users": "Benutzer verwalten",
   "rb.back": "Zurück in den Papierkorb",
   "rb.backTip": "Wieder gelöscht – mit dem bisherigen Löschdatum",
   "rb.bannerText": "Gelöscht am {when} von {who}. Verlässt du diese Seite, kommt sie zurück in den Papierkorb.",
   "rb.bannerTitle": "Aus dem Papierkorb – nur lesend.",
   "rb.col.by": "Von",
   "rb.col.summary": "Inhalt",
   "rb.col.type": "Art",
   "rb.col.what": "Name",
   "rb.col.when": "Gelöscht",
   "rb.delete": "Endgültig löschen",
   "rb.deleteQ": "Diese Serie endgültig löschen? Sie lässt sich danach nicht mehr wiederherstellen.",
   "rb.deleteTip": "Lässt sich nicht rückgängig machen",
   "rb.deleted": "Endgültig gelöscht.",
   "rb.empty": "Der Papierkorb ist leer.",
   "rb.info": "Gelöschte Versuchsserien und Versuche lassen sich hier {n} Tage lang wiederherstellen.",
   "rb.keep": "Endgültig wiederherstellen",
   "rb.keepTip": "Die Serie bleibt und lässt sich wieder bearbeiten",
   "rb.kept": "Die Serie ist wiederhergestellt und lässt sich wieder bearbeiten.",
   "rb.preview": "In Show Experiment öffnen",
   "rb.previewQ": "Um \"{name}\" zu zeigen, wird die Serie vorübergehend aus dem Papierkorb geholt und nur lesend geöffnet. Dort entscheidest du: endgültig wiederherstellen, zurücklegen oder endgültig löschen. Verlässt du die Seite, kommt sie zurück in den Papierkorb.",
   "rb.previewTip": "Serie ansehen, bevor du entscheidest (Doppelklick geht auch)",
   "rb.restore": "Wiederherstellen",
   "rb.restoreQ": "\"{name}\" wiederherstellen?",
   "rb.restored": "\"{name}\" ist wieder da.",
   "rb.title": "Papierkorb",
   "rb.type.series": "Versuchsserie",
   "rb.type.trials": "Versuche",
   "rq.accept": "Änderungen annehmen",
   "rq.confirmTitle": "Bitte bestätigen",
   "rq.current": "Aktuell",
   "rq.denyReason": "Warum wird die Anfrage abgelehnt?",
   "rq.denyTitle": "Grund für die Ablehnung",
   "rq.field": "Feld",
   "rq.listTitle": "Meine Anfragen",
   "rq.newRequest": "Neue Anfrage, noch nicht geprüft",
   "rq.ok": "OK",
   "rq.pendingChange": "Eine Änderung wartet auf Prüfung",
   "rq.proposed": "Vorschlag",
   "rq.reject": "Ablehnen",
   "rq.reviewTitle": "Vorgeschlagene Änderungen",
   "rq.statusChanged": "Status geändert.",
   "rq.tabAll": "Alle",
   "rq.tabReview": "Zu prüfen",
   "rqa.confirm": "Experiment {exp} mit Anfrage #{id} verknüpfen?\n\nDer Status der Anfrage wird auf «Experiment» gesetzt.",
   "rqa.done": "Experiment {exp} wurde mit Anfrage #{id} verknüpft.",
   "rqa.experiment": "Experiment",
   "rqa.hint": "Anfrage #{id} mit einem Experiment verknüpfen.",
   "rqa.ok": "Zuordnen",
   "rqa.only": "Es werden nur Experimente ohne Anfrage gezeigt.",
   "rqa.select": "– Bitte wählen –",
   "rqa.title": "Experiment zuordnen",
   "rqf.Aufgabe": "Aufgabe",
   "rqf.Titel": "Titel",
   "rqf.Wunschtermin": "Wunschtermin",
   "rqs.1": "Anfrage",
   "rqs.2": "Abgelehnt",
   "rqs.3": "Genehmigt",
   "rqs.4": "Experiment"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "For superusers",
   "lead": "What only superusers do: review requests and set their status, accept change proposals, assign experiments, manage users and their access, and get deleted series back from the recycle bin. Six scenes with exercises.",
   "note": "Recreated view with invented requests, invented users (no real names) and invented series. Access rights and tools are examples. Nothing is saved. Approving series requests is shown in the tutorial \"Series requests in practice\".",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowNeedReason": "Not without a reason – the requester sees it.",
   "nowDenied": "Denied, with a reason.",
   "backQ": "Request #{id} is \"{s}\". Really move it back to \"Request\" (open)?",
   "nowBack": "Back to \"Request\".",
   "nowApproved": "Approved – the request appears in New Experiment.",
   "nowChanged": "Status changed.",
   "nowStatusStart": "Set #812 to \"Denied\" – or #805 back to \"Request\".",
   "accepted": "Accepted – the proposed values apply now.",
   "rejected": "Rejected – the previous values stay.",
   "nowAccepted": "The proposal is taken over; the old state stays in the version history.",
   "nowRejected": "Proposal discarded.",
   "nowReviewStart": "Compare \"Current\" and \"Proposed\" – yellow means changed.",
   "nowPick": "Please choose an experiment.",
   "nowAssigned": "Assigned – the status is now \"Experiment\".",
   "nowRightClick": "Right-click the row: \"Assign experiment…\".",
   "nowAssignStart": "Right-click the approved request and assign an experiment.",
   "nowRight": "Access right changed (in TrippleT with \"Save Changes\").",
   "nowActive": "Inactive users can no longer log in.",
   "badPw": "Password missing or the same as the user name.",
   "nowCreated": "Created.",
   "pwMismatch": "The passwords do not match.",
   "nowPw": "Password set.",
   "nowAccessHint": "\"Access…\" opens the matrix – see the next scene.",
   "nowUsersStart": "Create a user – or tick one and reset the password.",
   "introShort": "Click a cell: Yes → No → grey (no setting). A setting for a person wins over the group.",
   "nowCycle": "Switched.",
   "nowByTool": "Now one row per tool.",
   "nowReset": "Everything back to default.",
   "nowAccessStart": "Click cells, switch to \"By tool\", or \"Only exceptions\".",
   "seriesView": "(The series would be shown here in Show Experiment – read-only.)",
   "backInBin": "Back in the recycle bin – with the old deletion date.",
   "nowBackBin": "Back in the recycle bin.",
   "nowPreview": "The series is back for the time being and read-only. Decide at the top.",
   "nowRestored": "Restored.",
   "nowDeleted": "Deleted permanently – cannot be undone.",
   "nowBinStart": "Choose a row and click \"Open in Show Experiment\"."
  },
  "scenes": [
   {
    "k": "Status",
    "title": "Review requests and set the status (exercise)",
    "text": "Under \"To review\" in My Requests you see what is waiting for you. You set the status of a request directly in its row.",
    "steps": [
     "My Requests → \"To review\".",
     "Choose the status in the row.",
     "Deny with a reason; back to \"Request\" with a confirmation."
    ],
    "tip": "\"Experiment\" is not chosen by hand – it comes when the lab creates the experiment or you assign one.",
    "spots": {
     "review": {
      "n": "1 · To review",
      "d": "New requests, change proposals and open series requests."
     },
     "status": {
      "n": "2 · Status",
      "d": "Request, Approved, Denied. Denied asks for a reason, Approved/Experiment back to Request asks for a confirmation."
     },
     "dots": {
      "n": "3 · Dots",
      "d": "Blue = new, not reviewed yet. Violet = a change proposal is waiting."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   },
   {
    "k": "Proposal",
    "title": "Review a change proposal (exercise)",
    "text": "If the requester changes a submitted request, a proposal is created. You see field by field what applies now and what is proposed.",
    "steps": [
     "Right-click the request → \"Review Changes…\".",
     "Compare.",
     "\"Accept changes\" or \"Reject\"."
    ],
    "tip": "If you change something yourself as a superuser, it applies at once; the old state stays in the version history.",
    "spots": {
     "diff": {
      "n": "1 · Changed",
      "d": "Yellow background = this value would change."
     },
     "accept": {
      "n": "2 · Accept",
      "d": "The proposed values apply from now on."
     },
     "reject": {
      "n": "3 · Reject",
      "d": "The proposal lapses; the previous values stay."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   },
   {
    "k": "Assign",
    "title": "Assign an experiment (exercise)",
    "text": "If the experiment already exists (e.g. created without a request), you link it to an approved request.",
    "steps": [
     "Right-click an approved request.",
     "\"Assign experiment…\" and choose the experiment.",
     "Confirm – the status becomes \"Experiment\"."
    ],
    "tip": "Only experiments without a request are offered.",
    "spots": {
     "row": {
      "n": "1 · Right-click",
      "d": "Menu with \"Assign experiment…\" – only for approved requests."
     },
     "status4": {
      "n": "2 · Status",
      "d": "Becomes \"Experiment\" automatically after assigning."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   },
   {
    "k": "Users",
    "title": "Manage users (exercise)",
    "text": "Under Superuser → Manage User you create accounts, reset passwords and change access right, active and colour directly in the table.",
    "steps": [
     "\"New User\": user name, name, initial password, access right.",
     "Tick one user → \"Reset Password\".",
     "Change values in the table and save."
    ],
    "tip": "You never see passwords – they are stored encrypted. Your own account cannot be deleted, nor can users with data in TrippleT – set them inactive instead.",
    "spots": {
     "new": {
      "n": "1 · New User",
      "d": "User name unique and short (the database sets the length); the password must not be the user name."
     },
     "pw": {
      "n": "2 · Reset Password",
      "d": "Tick exactly one user and enter the new password twice."
     },
     "del": {
      "n": "3 · Delete",
      "d": "Only accounts without data. Otherwise untick \"Active\"."
     },
     "right": {
      "n": "4 · Access right",
      "d": "Decides what someone may see and change (e.g. saving from access level 2)."
     },
     "access": {
      "n": "5 · Access…",
      "d": "Switch single tools and screens on or off per group or person."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   },
   {
    "k": "Access",
    "title": "Access to tools (exercise)",
    "text": "In the matrix you switch tools and screens on or off for a group (access right) or for a single person.",
    "steps": [
     "Click a cell: Yes → No → no setting.",
     "View \"By person\" or \"By tool\".",
     "\"Save Changes\"."
    ],
    "tip": "Superusers always have everything. Blocked tools disappear from the sidebar – the change applies from the next login. Hover over a cell to see what would apply without a setting.",
    "spots": {
     "cells": {
      "n": "1 · Cells",
      "d": "Green Yes, red No, grey = default (group: as preset; person: as their group). Person wins over group."
     },
     "mode": {
      "n": "2 · By person / by tool",
      "d": "The same settings, read once per person and once per tool."
     },
     "only": {
      "n": "3 · Only exceptions",
      "d": "Shows only rows with their own setting. \"Reset all to default\" removes every setting."
     },
     "save": {
      "n": "4 · Save",
      "d": "Applies from the next login of the people concerned."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   },
   {
    "k": "Recycle bin",
    "title": "The recycle bin (exercise)",
    "text": "Deleted series and trials go to the recycle bin. There you can restore them, look at them or delete them permanently.",
    "steps": [
     "Superuser → Recycle Bin.",
     "Choose a row and look at it (double-click works too).",
     "Restore or delete permanently."
    ],
    "tip": "While you look at it, the series is back for the time being and read-only. If you leave the page, it goes back into the recycle bin – with the old deletion date.",
    "spots": {
     "info": {
      "n": "1 · 90 days",
      "d": "That long you can restore deleted items."
     },
     "preview": {
      "n": "2 · Open in Show Experiment",
      "d": "Look first, then decide."
     },
     "restore": {
      "n": "3 · Restore",
      "d": "The series is back and can be edited."
     },
     "delete": {
      "n": "4 · Delete permanently",
      "d": "Cannot be undone."
     },
     "assignbox": {
      "n": "Assign experiment",
      "d": "Only experiments without a request. After confirming, the request is \"Experiment\"."
     },
     "newbox": {
      "n": "New user",
      "d": "User name, first name, last name, initial password, access right."
     },
     "banner": {
      "n": "From the recycle bin",
      "d": "Restore for good = stays and can be edited. Back to Recycle Bin = same deletion date as before. Delete permanently = cannot be undone."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What do you need to deny a request?",
    "a": [
     "A reason – the requester sees it",
     "Nothing",
     "The lab's consent",
     "An experiment"
    ],
    "c": 0,
    "e": "Not possible without a reason.",
    "sc": 0
   },
   {
    "q": "How does a request become \"Experiment\"?",
    "a": [
     "When the lab creates the experiment or you assign one",
     "By hand in the status field",
     "After 30 days",
     "Never"
    ],
    "c": 0,
    "e": "\"Experiment\" cannot be chosen in the status field.",
    "sc": 2
   },
   {
    "q": "What happens when you reject a change proposal?",
    "a": [
     "The previous values stay",
     "The request is deleted",
     "The values become empty",
     "The request is denied"
    ],
    "c": 0,
    "e": "Only the proposal lapses.",
    "sc": 1
   },
   {
    "q": "A user has data in TrippleT and no longer works here. What to do?",
    "a": [
     "Set the account inactive",
     "Delete it",
     "Delete the password",
     "Nothing"
    ],
    "c": 0,
    "e": "Accounts with data cannot be deleted.",
    "sc": 3
   },
   {
    "q": "Group \"Lab\": Canvas = Yes. Person X (in Lab): Canvas = No. May X use Canvas?",
    "a": [
     "No – the person wins over the group",
     "Yes – the group wins",
     "Read only",
     "Only at weekends"
    ],
    "c": 0,
    "e": "Superusers still always have everything.",
    "sc": 4
   },
   {
    "q": "How long can you restore a deleted series?",
    "a": [
     "90 days",
     "1 day",
     "Forever",
     "Not at all"
    ],
    "c": 0,
    "e": "After that it is gone.",
    "sc": 5
   }
  ],
  "app": {
   "exp.col.status_id": "Status",
   "mj.cancel": "Cancel",
   "mj.delete": "Delete",
   "mj.save": "Save Changes",
   "mu.access": "Access…",
   "mu.accessSaved": "Access settings saved – they apply from the next login.",
   "mu.accessTip": "Switch tools and screens on or off – per group or per person",
   "mu.accessTitle": "Access to tools and screens",
   "mu.allowed": "allowed",
   "mu.byPerson": "By person",
   "mu.byTool": "By tool",
   "mu.count": "{n} users",
   "mu.create": "Create user",
   "mu.created": "User \"{name}\" created.",
   "mu.deleteAsk": "Delete {n} user(s)? This cannot be undone.",
   "mu.err.delete_self": "You cannot delete your own account.",
   "mu.err.has_data": "This user still has data in TrippleT (experiments, yarns, lab values …) and cannot be deleted - set the account to inactive instead.",
   "mu.err.name_missing": "Please enter a user name.",
   "mu.err.name_taken": "The user name \"{name}\" exists already.",
   "mu.err.name_too_long": "The user name may have at most {n} characters.",
   "mu.first": "First name",
   "mu.group": "Group",
   "mu.last": "Last name",
   "mu.new": "New User",
   "mu.newHint": "User name at most {n} characters; the password must not be the user name.",
   "mu.newPassword": "New password",
   "mu.no": "No",
   "mu.noOverrides": "No exceptions here - everything follows the defaults.",
   "mu.notAllowed": "not allowed",
   "mu.onlyOverrides": "Only exceptions",
   "mu.password": "Initial password",
   "mu.pwDone": "Password updated for \"{name}\".",
   "mu.repeat": "Repeat password",
   "mu.resetAll": "Reset all to default",
   "mu.resetAllTip": "Remove every setting – everybody gets what his group had before",
   "mu.resetPw": "Reset Password",
   "mu.resetPwFor": "Reset password – {name}",
   "mu.rights": "Access right",
   "mu.selectOne": "Select exactly one user",
   "mu.setPw": "Set password",
   "mu.tipDefault": "Default:",
   "mu.title": "Manage User",
   "mu.username": "User name",
   "mu.viaGroup": "via group {g}",
   "mu.yes": "Yes",
   "nav./superuser/recycle-bin": "Recycle Bin",
   "nav./superuser/users": "Manage User",
   "rb.back": "Back to Recycle Bin",
   "rb.backTip": "Deleted again – same deletion date as before",
   "rb.bannerText": "Deleted {when} by {who}. Leaving this page puts it back into the recycle bin.",
   "rb.bannerTitle": "From the Recycle Bin – read only.",
   "rb.col.by": "By",
   "rb.col.summary": "Contents",
   "rb.col.type": "What",
   "rb.col.what": "Name",
   "rb.col.when": "Deleted",
   "rb.delete": "Delete permanently",
   "rb.deleteQ": "Delete this series permanently? It cannot be restored afterwards.",
   "rb.deleteTip": "Cannot be undone",
   "rb.deleted": "Deleted permanently.",
   "rb.empty": "The recycle bin is empty.",
   "rb.info": "Deleted trial series and trials can be restored here for {n} days.",
   "rb.keep": "Restore for good",
   "rb.keepTip": "The series stays and can be edited again",
   "rb.kept": "The series is restored and can be edited again.",
   "rb.preview": "Open in Show Experiment",
   "rb.previewQ": "To show \"{name}\", it is taken out of the recycle bin for the time being and opens read only. There you decide: restore it for good, put it back or delete it permanently. Leaving the page puts it back.",
   "rb.previewTip": "Look at the series before you decide (double-click works, too)",
   "rb.restore": "Restore",
   "rb.restoreQ": "Restore \"{name}\"?",
   "rb.restored": "\"{name}\" is back.",
   "rb.title": "Recycle Bin",
   "rb.type.series": "Trial series",
   "rb.type.trials": "Trials",
   "rq.accept": "Accept changes",
   "rq.confirmTitle": "Please confirm",
   "rq.current": "Current",
   "rq.denyReason": "Why is the request denied?",
   "rq.denyTitle": "Reason for denial",
   "rq.field": "Field",
   "rq.listTitle": "My Requests",
   "rq.newRequest": "New request, not reviewed yet",
   "rq.ok": "OK",
   "rq.pendingChange": "A change is waiting for review",
   "rq.proposed": "Proposed",
   "rq.reject": "Reject",
   "rq.reviewTitle": "Proposed changes",
   "rq.statusChanged": "Status changed.",
   "rq.tabAll": "All",
   "rq.tabReview": "To review",
   "rqa.confirm": "Link experiment {exp} with request #{id}?\n\nThe request status will be set to «Experiment».",
   "rqa.done": "Experiment {exp} was linked to request #{id}.",
   "rqa.experiment": "Experiment",
   "rqa.hint": "Link request #{id} to an experiment.",
   "rqa.ok": "Assign",
   "rqa.only": "Only experiments without a request are shown.",
   "rqa.select": "– Please select –",
   "rqa.title": "Assign experiment",
   "rqf.Aufgabe": "Task",
   "rqf.Titel": "Title",
   "rqf.Wunschtermin": "Desired date",
   "rqs.1": "Request",
   "rqs.2": "Denied",
   "rqs.3": "Approved",
   "rqs.4": "Experiment"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Para superusuarios",
   "lead": "Lo que solo hacen los superusuarios: revisar solicitudes y fijar su estado, aceptar propuestas de cambio, asignar experimentos, gestionar usuarios y sus accesos y recuperar series borradas de la papelera. Seis escenas con ejercicios.",
   "note": "Vista recreada con solicitudes inventadas, usuarios inventados (sin nombres reales) y series inventadas. Los derechos de acceso y las herramientas son ejemplos. No se guarda nada. La aprobación de Series Requests la muestra el tutorial «Series Requests en la práctica».",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowNeedReason": "Sin motivo no se puede – quien hizo la solicitud lo ve.",
   "nowDenied": "Rechazada, con motivo.",
   "backQ": "La solicitud #{id} está en «{s}». ¿De verdad volver a «Solicitud» (abierta)?",
   "nowBack": "De vuelta a «Solicitud».",
   "nowApproved": "Aprobada – la solicitud aparece en Nuevo experimento.",
   "nowChanged": "Estado cambiado.",
   "nowStatusStart": "Pon #812 en «Rechazada» – o #805 de vuelta a «Solicitud».",
   "accepted": "Aceptado – ahora valen los valores propuestos.",
   "rejected": "Rechazado – se quedan los valores anteriores.",
   "nowAccepted": "Propuesta aplicada; el estado anterior queda en el historial de versiones.",
   "nowRejected": "Propuesta descartada.",
   "nowReviewStart": "Compara «Actual» y «Propuesto» – en amarillo lo que cambia.",
   "nowPick": "Elige un experimento.",
   "nowAssigned": "Asignado – el estado es ahora «Experimento».",
   "nowRightClick": "Clic derecho en la fila: «Asignar experimento…».",
   "nowAssignStart": "Clic derecho en la solicitud aprobada y asigna un experimento.",
   "nowRight": "Derecho de acceso cambiado (en TrippleT con «Guardar cambios»).",
   "nowActive": "Los usuarios inactivos ya no pueden iniciar sesión.",
   "badPw": "Falta la contraseña o es igual al nombre de usuario.",
   "nowCreated": "Creado.",
   "pwMismatch": "Las contraseñas no coinciden.",
   "nowPw": "Contraseña establecida.",
   "nowAccessHint": "«Acceso…» abre la matriz – mira la escena siguiente.",
   "nowUsersStart": "Crea un usuario – o marca uno y restablece su contraseña.",
   "introShort": "Clic en una celda: Sí → No → gris (sin ajuste). Un ajuste para una persona gana sobre el grupo.",
   "nowCycle": "Cambiado.",
   "nowByTool": "Ahora una fila por herramienta.",
   "nowReset": "Todo de vuelta al estándar.",
   "nowAccessStart": "Haz clic en celdas, cambia a «Por herramienta» o «Solo excepciones».",
   "seriesView": "(Aquí se vería la serie en Show Experiment – solo lectura.)",
   "backInBin": "De nuevo en la papelera – con la fecha de borrado anterior.",
   "nowBackBin": "De vuelta en la papelera.",
   "nowPreview": "La serie está de vuelta temporalmente y solo se puede leer. Decide arriba.",
   "nowRestored": "Restaurada.",
   "nowDeleted": "Eliminada definitivamente – no se puede deshacer.",
   "nowBinStart": "Elige una fila y haz clic en «Abrir en Show Experiment»."
  },
  "scenes": [
   {
    "k": "Estado",
    "title": "Revisar solicitudes y fijar el estado (ejercicio)",
    "text": "En «Por revisar» de Mis solicitudes ves lo que te espera. El estado de una solicitud se fija directamente en su fila.",
    "steps": [
     "Mis solicitudes → «Por revisar».",
     "Elige el estado en la fila.",
     "Rechazar con motivo; volver a «Solicitud» con confirmación."
    ],
    "tip": "«Experimento» no se elige a mano – aparece cuando el laboratorio crea el experimento o cuando asignas uno.",
    "spots": {
     "review": {
      "n": "1 · Por revisar",
      "d": "Solicitudes nuevas, propuestas de cambio y Series Requests abiertos."
     },
     "status": {
      "n": "2 · Estado",
      "d": "Solicitud, Aprobada, Rechazada. Rechazada pide un motivo; volver de Aprobada/Experimento a Solicitud pide confirmación."
     },
     "dots": {
      "n": "3 · Puntos",
      "d": "Azul = nueva, sin revisar. Violeta = hay una propuesta de cambio esperando."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   },
   {
    "k": "Propuesta",
    "title": "Revisar una propuesta de cambio (ejercicio)",
    "text": "Si quien hizo la solicitud cambia una solicitud enviada, se crea una propuesta. Ves campo por campo lo que vale ahora y lo que se propone.",
    "steps": [
     "Clic derecho en la solicitud → «Revisar cambios…».",
     "Comparar.",
     "«Aceptar cambios» o «Rechazar»."
    ],
    "tip": "Si tú como superusuario cambias algo, vale al instante; el estado anterior queda en el historial de versiones.",
    "spots": {
     "diff": {
      "n": "1 · Cambiado",
      "d": "Fondo amarillo = este valor cambiaría."
     },
     "accept": {
      "n": "2 · Aceptar",
      "d": "Los valores propuestos valen desde ahora."
     },
     "reject": {
      "n": "3 · Rechazar",
      "d": "La propuesta caduca; se quedan los valores anteriores."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   },
   {
    "k": "Asignar",
    "title": "Asignar un experimento (ejercicio)",
    "text": "Si el experimento ya existe (p. ej. creado sin solicitud), lo vinculas a una solicitud aprobada.",
    "steps": [
     "Clic derecho en una solicitud aprobada.",
     "«Asignar experimento…» y elige el experimento.",
     "Confirmar – el estado pasa a «Experimento»."
    ],
    "tip": "Solo se ofrecen experimentos que aún no tienen solicitud.",
    "spots": {
     "row": {
      "n": "1 · Clic derecho",
      "d": "Menú con «Asignar experimento…» – solo en solicitudes aprobadas."
     },
     "status4": {
      "n": "2 · Estado",
      "d": "Pasa automáticamente a «Experimento» al asignar."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   },
   {
    "k": "Usuarios",
    "title": "Gestionar usuarios (ejercicio)",
    "text": "En Superusuario → Gestionar usuarios creas cuentas, restableces contraseñas y cambias derecho de acceso, activo y color directamente en la tabla.",
    "steps": [
     "«Nuevo usuario»: nombre de usuario, nombre, contraseña inicial, derecho de acceso.",
     "Marca un usuario → «Restablecer contraseña».",
     "Cambia valores en la tabla y guarda."
    ],
    "tip": "Nunca ves las contraseñas – se guardan cifradas. Tu propia cuenta no se puede borrar, ni la de usuarios con datos en TrippleT – márcalos como inactivos.",
    "spots": {
     "new": {
      "n": "1 · Nuevo usuario",
      "d": "Nombre de usuario único y corto (la base de datos fija la longitud); la contraseña no puede ser el nombre de usuario."
     },
     "pw": {
      "n": "2 · Restablecer contraseña",
      "d": "Marca exactamente un usuario y escribe la contraseña nueva dos veces."
     },
     "del": {
      "n": "3 · Eliminar",
      "d": "Solo cuentas sin datos. Si no, quita la marca «Active»."
     },
     "right": {
      "n": "4 · Derecho de acceso",
      "d": "Decide qué puede ver y cambiar alguien (p. ej. guardar desde el nivel de acceso 2)."
     },
     "access": {
      "n": "5 · Acceso…",
      "d": "Activar o desactivar herramientas y pantallas por grupo o por persona."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   },
   {
    "k": "Acceso",
    "title": "Acceso a herramientas (ejercicio)",
    "text": "En la matriz activas o desactivas herramientas y pantallas para un grupo (derecho de acceso) o para una persona.",
    "steps": [
     "Clic en una celda: Sí → No → sin ajuste.",
     "Vista «Por persona» o «Por herramienta».",
     "«Guardar cambios»."
    ],
    "tip": "Los superusuarios siempre tienen todo. Las herramientas bloqueadas desaparecen de la barra lateral – el cambio vale desde el próximo inicio de sesión. Pasa el ratón por una celda para ver qué valdría sin ajuste.",
    "spots": {
     "cells": {
      "n": "1 · Celdas",
      "d": "Verde Sí, rojo No, gris = estándar (grupo: lo predeterminado; persona: como su grupo). La persona gana sobre el grupo."
     },
     "mode": {
      "n": "2 · Por persona / herramienta",
      "d": "Los mismos ajustes, leídos por persona y por herramienta."
     },
     "only": {
      "n": "3 · Solo excepciones",
      "d": "Muestra solo filas con ajuste propio. «Restablecer todo» quita todos los ajustes."
     },
     "save": {
      "n": "4 · Guardar",
      "d": "Vale desde el próximo inicio de sesión de las personas afectadas."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   },
   {
    "k": "Papelera",
    "title": "La papelera (ejercicio)",
    "text": "Las series y ensayos borrados van a la papelera. Allí puedes restaurarlos, verlos o eliminarlos definitivamente.",
    "steps": [
     "Superusuario → Papelera.",
     "Elige una fila y mírala (también con doble clic).",
     "Restaurar o eliminar definitivamente."
    ],
    "tip": "Mientras la miras, la serie vuelve temporalmente y solo se puede leer. Si sales de la página, vuelve a la papelera – con la fecha de borrado anterior.",
    "spots": {
     "info": {
      "n": "1 · 90 días",
      "d": "Ese tiempo puedes restaurar lo borrado."
     },
     "preview": {
      "n": "2 · Abrir en Show Experiment",
      "d": "Primero mirar, luego decidir."
     },
     "restore": {
      "n": "3 · Restaurar",
      "d": "La serie vuelve y se puede editar."
     },
     "delete": {
      "n": "4 · Eliminar definitivamente",
      "d": "No se puede deshacer."
     },
     "assignbox": {
      "n": "Asignar experimento",
      "d": "Solo experimentos sin solicitud. Tras confirmar, la solicitud pasa a «Experimento»."
     },
     "newbox": {
      "n": "Nuevo usuario",
      "d": "Nombre de usuario, nombre, apellido, contraseña inicial, derecho de acceso."
     },
     "banner": {
      "n": "Desde la papelera",
      "d": "Restaurar definitivamente = se queda y se puede editar. Devolver a la papelera = misma fecha de borrado. Eliminar definitivamente = no se puede deshacer."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué necesitas para rechazar una solicitud?",
    "a": [
     "Un motivo – quien la hizo lo ve",
     "Nada",
     "El permiso del laboratorio",
     "Un experimento"
    ],
    "c": 0,
    "e": "Sin motivo no se puede.",
    "sc": 0
   },
   {
    "q": "¿Cómo pasa una solicitud a «Experimento»?",
    "a": [
     "Cuando el laboratorio crea el experimento o asignas uno",
     "A mano en el campo de estado",
     "A los 30 días",
     "Nunca"
    ],
    "c": 0,
    "e": "«Experimento» no se puede elegir en el campo de estado.",
    "sc": 2
   },
   {
    "q": "¿Qué pasa si rechazas una propuesta de cambio?",
    "a": [
     "Se quedan los valores anteriores",
     "Se borra la solicitud",
     "Los valores quedan vacíos",
     "Se rechaza la solicitud"
    ],
    "c": 0,
    "e": "Solo caduca la propuesta.",
    "sc": 1
   },
   {
    "q": "Un usuario tiene datos en TrippleT y ya no trabaja aquí. ¿Qué haces?",
    "a": [
     "Marcarlo como inactivo",
     "Borrarlo",
     "Borrar la contraseña",
     "Nada"
    ],
    "c": 0,
    "e": "Las cuentas con datos no se pueden borrar.",
    "sc": 3
   },
   {
    "q": "Grupo «Lab»: Canvas = Sí. Persona X (en Lab): Canvas = No. ¿Puede X usar Canvas?",
    "a": [
     "No – la persona gana sobre el grupo",
     "Sí – gana el grupo",
     "Solo lectura",
     "Solo los fines de semana"
    ],
    "c": 0,
    "e": "Los superusuarios igualmente siempre tienen todo.",
    "sc": 4
   },
   {
    "q": "¿Cuánto tiempo puedes restaurar una serie borrada?",
    "a": [
     "90 días",
     "1 día",
     "Siempre",
     "Nunca"
    ],
    "c": 0,
    "e": "Después ya no está.",
    "sc": 5
   }
  ],
  "app": {
   "exp.col.status_id": "Estado",
   "mj.cancel": "Cancelar",
   "mj.delete": "Eliminar",
   "mj.save": "Guardar cambios",
   "mu.access": "Acceso…",
   "mu.accessSaved": "Ajustes de acceso guardados – rigen desde el próximo inicio de sesión.",
   "mu.accessTip": "Activar o desactivar herramientas y pantallas – por grupo o por persona",
   "mu.accessTitle": "Acceso a herramientas y pantallas",
   "mu.allowed": "permitido",
   "mu.byPerson": "Por persona",
   "mu.byTool": "Por herramienta",
   "mu.count": "{n} usuarios",
   "mu.create": "Crear usuario",
   "mu.created": "Usuario \"{name}\" creado.",
   "mu.deleteAsk": "¿Eliminar {n} usuario(s)? No se puede deshacer.",
   "mu.err.delete_self": "No puedes eliminar tu propia cuenta.",
   "mu.err.has_data": "Este usuario todavía tiene datos en TrippleT (ensayos, hilos, valores de laboratorio …) y no se puede borrar: desactiva la cuenta.",
   "mu.err.name_missing": "Introduce un nombre de usuario.",
   "mu.err.name_taken": "El nombre de usuario \"{name}\" ya existe.",
   "mu.err.name_too_long": "El nombre de usuario puede tener como máximo {n} caracteres.",
   "mu.first": "Nombre",
   "mu.group": "Grupo",
   "mu.last": "Apellido",
   "mu.new": "Nuevo usuario",
   "mu.newHint": "Nombre de usuario de {n} caracteres como máximo; la contraseña no puede ser el nombre de usuario.",
   "mu.newPassword": "Contraseña nueva",
   "mu.no": "No",
   "mu.noOverrides": "Aquí no hay excepciones: todo sigue el estándar.",
   "mu.notAllowed": "no permitido",
   "mu.onlyOverrides": "Solo excepciones",
   "mu.password": "Contraseña inicial",
   "mu.pwDone": "Contraseña actualizada para \"{name}\".",
   "mu.repeat": "Repetir contraseña",
   "mu.resetAll": "Restablecer todo",
   "mu.resetAllTip": "Quitar todos los ajustes – cada uno recibe lo que tenía su grupo",
   "mu.resetPw": "Restablecer contraseña",
   "mu.resetPwFor": "Restablecer contraseña – {name}",
   "mu.rights": "Derecho de acceso",
   "mu.selectOne": "Selecciona exactamente un usuario",
   "mu.setPw": "Establecer contraseña",
   "mu.tipDefault": "Predeterminado:",
   "mu.title": "Gestionar usuarios",
   "mu.username": "Nombre de usuario",
   "mu.viaGroup": "por el grupo {g}",
   "mu.yes": "Sí",
   "nav./superuser/recycle-bin": "Papelera",
   "nav./superuser/users": "Gestionar usuarios",
   "rb.back": "Devolver a la papelera",
   "rb.backTip": "Se elimina de nuevo – con la misma fecha de eliminación",
   "rb.bannerText": "Eliminada el {when} por {who}. Al salir de esta página vuelve a la papelera.",
   "rb.bannerTitle": "De la papelera – solo lectura.",
   "rb.col.by": "Por",
   "rb.col.summary": "Contenido",
   "rb.col.type": "Tipo",
   "rb.col.what": "Nombre",
   "rb.col.when": "Eliminado",
   "rb.delete": "Eliminar definitivamente",
   "rb.deleteQ": "¿Eliminar esta serie definitivamente? Después no se puede restaurar.",
   "rb.deleteTip": "No se puede deshacer",
   "rb.deleted": "Eliminado definitivamente.",
   "rb.empty": "La papelera está vacía.",
   "rb.info": "Las series y ensayos eliminados se pueden restaurar aquí durante {n} días.",
   "rb.keep": "Restaurar definitivamente",
   "rb.keepTip": "La serie se queda y se puede editar de nuevo",
   "rb.kept": "La serie está restaurada y se puede editar de nuevo.",
   "rb.preview": "Abrir en Show Experiment",
   "rb.previewQ": "Para mostrar \"{name}\", se saca temporalmente de la papelera y se abre solo lectura. Allí decides: restaurar definitivamente, devolver o eliminar definitivamente. Al salir de la página vuelve a la papelera.",
   "rb.previewTip": "Mira la serie antes de decidir (también con doble clic)",
   "rb.restore": "Restaurar",
   "rb.restoreQ": "¿Restaurar \"{name}\"?",
   "rb.restored": "\"{name}\" ha vuelto.",
   "rb.title": "Papelera",
   "rb.type.series": "Serie de ensayos",
   "rb.type.trials": "Ensayos",
   "rq.accept": "Aceptar cambios",
   "rq.confirmTitle": "Por favor, confirma",
   "rq.current": "Actual",
   "rq.denyReason": "¿Por qué se rechaza la solicitud?",
   "rq.denyTitle": "Motivo del rechazo",
   "rq.field": "Campo",
   "rq.listTitle": "Mis solicitudes",
   "rq.newRequest": "Solicitud nueva, aún sin revisar",
   "rq.ok": "Aceptar",
   "rq.pendingChange": "Un cambio espera revisión",
   "rq.proposed": "Propuesto",
   "rq.reject": "Rechazar",
   "rq.reviewTitle": "Cambios propuestos",
   "rq.statusChanged": "Estado cambiado.",
   "rq.tabAll": "Todas",
   "rq.tabReview": "Por revisar",
   "rqa.confirm": "¿Vincular el experimento {exp} con la solicitud #{id}?\n\nEl estado de la solicitud pasará a «Experiment».",
   "rqa.done": "El experimento {exp} se vinculó con la solicitud #{id}.",
   "rqa.experiment": "Experimento",
   "rqa.hint": "Vincular la solicitud #{id} con un experimento.",
   "rqa.ok": "Asignar",
   "rqa.only": "Solo se muestran experimentos sin solicitud.",
   "rqa.select": "– Elige –",
   "rqa.title": "Asignar experimento",
   "rqf.Aufgabe": "Tarea",
   "rqf.Titel": "Título",
   "rqf.Wunschtermin": "Fecha deseada",
   "rqs.1": "Solicitud",
   "rqs.2": "Rechazada",
   "rqs.3": "Aprobada",
   "rqs.4": "Experimento"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "超级用户专用",
   "lead": "只有超级用户才做的事：审核申请并设置状态、接受修改提议、分配实验、管理用户及其访问权限，以及从回收站找回已删除的系列。共六个场景，含练习。",
   "note": "仿制界面，申请、用户（无真实姓名）和系列均为虚构。访问权限和工具仅为示例。不会保存任何内容。批准系列申请见教程「系列申请的实际流程」。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowNeedReason": "必须填写原因——申请人可以看到。",
   "nowDenied": "已拒绝，并附原因。",
   "backQ": "申请 #{id} 当前为「{s}」。确定要改回「申请」（待处理）吗？",
   "nowBack": "已改回「申请」。",
   "nowApproved": "已批准——申请会出现在「新建实验」中。",
   "nowChanged": "状态已更改。",
   "nowStatusStart": "把 #812 设为「已拒绝」——或把 #805 改回「申请」。",
   "accepted": "已接受——提议的值现在生效。",
   "rejected": "已拒绝——保留原来的值。",
   "nowAccepted": "已采用提议；旧状态保留在版本历史中。",
   "nowRejected": "提议已作废。",
   "nowReviewStart": "比较「当前」和「提议」——黄色表示有改动。",
   "nowPick": "请选择一个实验。",
   "nowAssigned": "已分配——状态现在为「实验」。",
   "nowRightClick": "右键点击该行：「分配实验…」。",
   "nowAssignStart": "右键点击已批准的申请并分配实验。",
   "nowRight": "访问权限已更改（在 TrippleT 中用「保存更改」）。",
   "nowActive": "停用的用户无法再登录。",
   "badPw": "缺少密码或密码与用户名相同。",
   "nowCreated": "已创建。",
   "pwMismatch": "两次输入的密码不一致。",
   "nowPw": "密码已设置。",
   "nowAccessHint": "「访问权限…」会打开矩阵——见下一个场景。",
   "nowUsersStart": "创建一个用户——或勾选一个用户并重置密码。",
   "introShort": "点击单元格：是 → 否 → 灰色（无设置）。针对个人的设置优先于组。",
   "nowCycle": "已切换。",
   "nowByTool": "现在每个工具一行。",
   "nowReset": "全部恢复默认。",
   "nowAccessStart": "点击单元格，切换到「按工具」，或「仅例外」。",
   "seriesView": "（这里会以只读方式在 Show Experiment 中显示该系列。）",
   "backInBin": "已放回回收站——保持原删除日期。",
   "nowBackBin": "已放回回收站。",
   "nowPreview": "系列暂时恢复，仅可查看。请在上方作出决定。",
   "nowRestored": "已恢复。",
   "nowDeleted": "已永久删除——无法撤销。",
   "nowBinStart": "选择一行并点击「在 Show Experiment 中打开」。"
  },
  "scenes": [
   {
    "k": "状态",
    "title": "审核申请并设置状态（练习）",
    "text": "在「我的申请」的「待审核」中可以看到等待你处理的内容。申请的状态直接在该行中设置。",
    "steps": [
     "我的申请 → 「待审核」。",
     "在该行选择状态。",
     "拒绝需写原因；改回「申请」需确认。"
    ],
    "tip": "「实验」不能手动选择——实验室创建实验或你分配实验时会自动变为「实验」。",
    "spots": {
     "review": {
      "n": "1 · 待审核",
      "d": "新申请、修改提议和待审的系列申请。"
     },
     "status": {
      "n": "2 · 状态",
      "d": "申请、已批准、已拒绝。拒绝需要原因；从已批准/实验改回申请需要确认。"
     },
     "dots": {
      "n": "3 · 圆点",
      "d": "蓝色 = 新申请，尚未审核。紫色 = 有修改提议等待处理。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   },
   {
    "k": "提议",
    "title": "审核修改提议（练习）",
    "text": "申请人修改已提交的申请时，会生成提议。你可以逐字段看到当前值和提议值。",
    "steps": [
     "右键点击申请 → 「审核更改…」。",
     "比较。",
     "「接受修改」或「拒绝」。"
    ],
    "tip": "作为超级用户亲自修改时，修改立即生效；旧状态保留在版本历史中。",
    "spots": {
     "diff": {
      "n": "1 · 已改动",
      "d": "黄色背景 = 该值将会改变。"
     },
     "accept": {
      "n": "2 · 接受",
      "d": "提议的值从现在起生效。"
     },
     "reject": {
      "n": "3 · 拒绝",
      "d": "提议作废；保留原来的值。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   },
   {
    "k": "分配",
    "title": "分配实验（练习）",
    "text": "如果实验已经存在（例如未经申请创建），可以把它与已批准的申请关联。",
    "steps": [
     "右键点击已批准的申请。",
     "「分配实验…」并选择实验。",
     "确认——状态变为「实验」。"
    ],
    "tip": "只提供尚未关联申请的实验。",
    "spots": {
     "row": {
      "n": "1 · 右键",
      "d": "菜单中有「分配实验…」——仅限已批准的申请。"
     },
     "status4": {
      "n": "2 · 状态",
      "d": "分配后自动变为「实验」。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   },
   {
    "k": "用户",
    "title": "管理用户（练习）",
    "text": "在 超级用户 → 用户管理 中创建账户、重置密码，并直接在表格中修改访问权限、启用状态和颜色。",
    "steps": [
     "「新用户」：用户名、姓名、初始密码、访问权限。",
     "勾选一个用户 → 「重置密码」。",
     "在表格中修改并保存。"
    ],
    "tip": "你永远看不到密码——密码加密保存。不能删除自己的账户，也不能删除在 TrippleT 中有数据的用户——请改为停用。",
    "spots": {
     "new": {
      "n": "1 · 新用户",
      "d": "用户名唯一且简短（长度由数据库决定）；密码不能与用户名相同。"
     },
     "pw": {
      "n": "2 · 重置密码",
      "d": "只勾选一个用户，输入两次新密码。"
     },
     "del": {
      "n": "3 · 删除",
      "d": "只能删除没有数据的账户。否则取消勾选「Active」。"
     },
     "right": {
      "n": "4 · 访问权限",
      "d": "决定某人能看到和修改什么（例如访问级别 2 起可保存）。"
     },
     "access": {
      "n": "5 · 访问权限…",
      "d": "按组或按人开启或关闭单个工具和界面。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   },
   {
    "k": "访问",
    "title": "工具访问权限（练习）",
    "text": "在矩阵中，可以为某个组（访问权限）或某个人开启或关闭工具和界面。",
    "steps": [
     "点击单元格：是 → 否 → 无设置。",
     "视图「按人员」或「按工具」。",
     "「保存更改」。"
    ],
    "tip": "超级用户始终拥有全部权限。被禁用的工具会从侧边栏消失——下次登录起生效。鼠标悬停在单元格上可查看无设置时的情况。",
    "spots": {
     "cells": {
      "n": "1 · 单元格",
      "d": "绿色是，红色否，灰色 = 默认（组：按预设；人员：与所在组相同）。个人优先于组。"
     },
     "mode": {
      "n": "2 · 按人员 / 按工具",
      "d": "同一套设置，分别按人员和按工具查看。"
     },
     "only": {
      "n": "3 · 仅例外",
      "d": "只显示有单独设置的行。「全部恢复默认」会删除所有设置。"
     },
     "save": {
      "n": "4 · 保存",
      "d": "相关人员下次登录起生效。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   },
   {
    "k": "回收站",
    "title": "回收站（练习）",
    "text": "被删除的系列和试验会进入回收站。在那里可以恢复、查看或永久删除。",
    "steps": [
     "超级用户 → 回收站。",
     "选择一行并查看（也可双击）。",
     "恢复或永久删除。"
    ],
    "tip": "查看时，系列会暂时恢复且只读。离开页面后，它会回到回收站——保持原删除日期。",
    "spots": {
     "info": {
      "n": "1 · 90 天",
      "d": "在此期限内可以恢复已删除的内容。"
     },
     "preview": {
      "n": "2 · 在 Show Experiment 中打开",
      "d": "先查看，再决定。"
     },
     "restore": {
      "n": "3 · 恢复",
      "d": "系列恢复后可以再次编辑。"
     },
     "delete": {
      "n": "4 · 永久删除",
      "d": "无法撤销。"
     },
     "assignbox": {
      "n": "分配实验",
      "d": "只列出没有申请的实验。确认后申请变为「实验」。"
     },
     "newbox": {
      "n": "新用户",
      "d": "用户名、名、姓、初始密码、访问权限。"
     },
     "banner": {
      "n": "来自回收站",
      "d": "永久恢复 = 保留并可编辑。放回回收站 = 保持原删除日期。永久删除 = 无法撤销。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "拒绝申请需要什么？",
    "a": [
     "一个原因——申请人可以看到",
     "什么都不需要",
     "实验室同意",
     "一个实验"
    ],
    "c": 0,
    "e": "没有原因无法拒绝。",
    "sc": 0
   },
   {
    "q": "申请如何变为「实验」？",
    "a": [
     "实验室创建实验或你分配实验时",
     "在状态栏手动选择",
     "30 天后",
     "永远不会"
    ],
    "c": 0,
    "e": "状态栏中不能选择「实验」。",
    "sc": 2
   },
   {
    "q": "拒绝修改提议后会怎样？",
    "a": [
     "保留原来的值",
     "申请被删除",
     "值被清空",
     "申请被拒绝"
    ],
    "c": 0,
    "e": "只是提议作废。",
    "sc": 1
   },
   {
    "q": "某用户在 TrippleT 中有数据且已离职。怎么做？",
    "a": [
     "停用该账户",
     "删除",
     "删除密码",
     "什么都不做"
    ],
    "c": 0,
    "e": "有数据的账户无法删除。",
    "sc": 3
   },
   {
    "q": "组「Lab」：Canvas = 是。人员 X（属于 Lab）：Canvas = 否。X 能用 Canvas 吗？",
    "a": [
     "不能——个人优先于组",
     "能——组优先",
     "只能查看",
     "只在周末"
    ],
    "c": 0,
    "e": "超级用户仍始终拥有全部权限。",
    "sc": 4
   },
   {
    "q": "已删除的系列可以在多长时间内恢复？",
    "a": [
     "90 天",
     "1 天",
     "永久",
     "不能恢复"
    ],
    "c": 0,
    "e": "之后就没有了。",
    "sc": 5
   }
  ],
  "app": {
   "exp.col.status_id": "状态",
   "mj.cancel": "取消",
   "mj.delete": "删除",
   "mj.save": "保存更改",
   "mu.access": "访问权限…",
   "mu.accessSaved": "访问设置已保存 – 下次登录后生效。",
   "mu.accessTip": "按组或按人开启/关闭工具和界面",
   "mu.accessTitle": "工具和界面的访问权限",
   "mu.allowed": "允许",
   "mu.byPerson": "按人员",
   "mu.byTool": "按工具",
   "mu.count": "{n} 个用户",
   "mu.create": "创建用户",
   "mu.created": "已创建用户“{name}”。",
   "mu.deleteAsk": "删除 {n} 个用户？此操作无法撤销。",
   "mu.err.delete_self": "不能删除自己的账户。",
   "mu.err.has_data": "该用户在 TrippleT 中仍有数据（试验、纱线、实验室数据……），无法删除，请改为停用该账户。",
   "mu.err.name_missing": "请输入用户名。",
   "mu.err.name_taken": "用户名“{name}”已存在。",
   "mu.err.name_too_long": "用户名最多 {n} 个字符。",
   "mu.first": "名",
   "mu.group": "组",
   "mu.last": "姓",
   "mu.new": "新用户",
   "mu.newHint": "用户名最多 {n} 个字符；密码不能与用户名相同。",
   "mu.newPassword": "新密码",
   "mu.no": "否",
   "mu.noOverrides": "这里没有例外，一切按默认。",
   "mu.notAllowed": "不允许",
   "mu.onlyOverrides": "仅例外",
   "mu.password": "初始密码",
   "mu.pwDone": "已更新“{name}”的密码。",
   "mu.repeat": "重复密码",
   "mu.resetAll": "全部恢复默认",
   "mu.resetAllTip": "删除所有设置 – 每个人恢复其组原有权限",
   "mu.resetPw": "重置密码",
   "mu.resetPwFor": "重置密码 – {name}",
   "mu.rights": "访问权限",
   "mu.selectOne": "请只选择一个用户",
   "mu.setPw": "设置密码",
   "mu.tipDefault": "默认：",
   "mu.title": "用户管理",
   "mu.username": "用户名",
   "mu.viaGroup": "通过组 {g}",
   "mu.yes": "是",
   "nav./superuser/recycle-bin": "回收站",
   "nav./superuser/users": "用户管理",
   "rb.back": "放回回收站",
   "rb.backTip": "再次删除——保持原删除日期",
   "rb.bannerText": "{who} 于 {when} 删除。离开此页面即放回回收站。",
   "rb.bannerTitle": "来自回收站——只读。",
   "rb.col.by": "删除者",
   "rb.col.summary": "内容",
   "rb.col.type": "类型",
   "rb.col.what": "名称",
   "rb.col.when": "删除时间",
   "rb.delete": "永久删除",
   "rb.deleteQ": "永久删除该系列？之后无法恢复。",
   "rb.deleteTip": "无法撤销",
   "rb.deleted": "已永久删除。",
   "rb.empty": "回收站为空。",
   "rb.info": "已删除的试验系列和试验可在此 {n} 天内恢复。",
   "rb.keep": "永久恢复",
   "rb.keepTip": "系列保留并可再次编辑",
   "rb.kept": "系列已恢复，可再次编辑。",
   "rb.preview": "在 Show Experiment 中打开",
   "rb.previewQ": "为显示“{name}”，它会暂时从回收站取出并以只读方式打开。在那里决定：永久恢复、放回或永久删除。离开页面即放回回收站。",
   "rb.previewTip": "决定前先查看系列（也可双击）",
   "rb.restore": "恢复",
   "rb.restoreQ": "恢复“{name}”？",
   "rb.restored": "“{name}”已恢复。",
   "rb.title": "回收站",
   "rb.type.series": "试验系列",
   "rb.type.trials": "试验",
   "rq.accept": "接受修改",
   "rq.confirmTitle": "请确认",
   "rq.current": "当前",
   "rq.denyReason": "为什么拒绝该申请？",
   "rq.denyTitle": "拒绝原因",
   "rq.field": "字段",
   "rq.listTitle": "我的申请",
   "rq.newRequest": "新申请，尚未审核",
   "rq.ok": "确定",
   "rq.pendingChange": "有待审核的修改",
   "rq.proposed": "提议",
   "rq.reject": "拒绝",
   "rq.reviewTitle": "提议的修改",
   "rq.statusChanged": "状态已更改。",
   "rq.tabAll": "全部",
   "rq.tabReview": "待审核",
   "rqa.confirm": "将实验 {exp} 与申请 #{id} 关联？\n\n申请状态将设为“Experiment”。",
   "rqa.done": "实验 {exp} 已关联到申请 #{id}。",
   "rqa.experiment": "实验",
   "rqa.hint": "将申请 #{id} 关联到实验。",
   "rqa.ok": "分配",
   "rqa.only": "仅显示没有申请的实验。",
   "rqa.select": "– 请选择 –",
   "rqa.title": "分配实验",
   "rqf.Aufgabe": "任务",
   "rqf.Titel": "标题",
   "rqf.Wunschtermin": "期望日期",
   "rqs.1": "申请",
   "rqs.2": "已拒绝",
   "rqs.3": "已批准",
   "rqs.4": "实验"
  }
 }
};
