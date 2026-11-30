window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "Kleine Rechner",
   "lead": "Drei Werkzeuge für schnelle Antworten: Garnfeinheit umrechnen (dtex, den, Nm, Ne …), der Düsen-ROI-Rechner (lohnt sich eine Heberlein-Düse?) und das Druckluftnetz (reicht der Druck bis zur letzten Düse?). Sechs Szenen mit Übungen.",
   "note": "Die Garnfeinheit rechnet hier mit denselben Regeln wie TrippleT. Der ROI-Rechner nimmt erfundene Demo-Düsen und die Näherungsformel (ohne gemessene DB-Werte). Das Druckluftnetz zeigt ein erfundenes Beispiel mit festen Demo-Zahlen – die Physik rechnet nur TrippleT. Keine Zusagen an Kunden aus diesen Demo-Werten.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "nowCopied": "«{v}» kopiert – in TrippleT liegt es jetzt in der Zwischenablage.",
   "nowPicked": "{u} ist jetzt der Startwert.",
   "nowDensity": "Die Dichte bestimmt den Filamentdurchmesser.",
   "nowTaken": "Übernommen: Wert, Einheit, Filamente und Fachung stehen oben.",
   "nowYcStart": "Tippe einen Wert, z. B. 167, und wähle die Einheit. Klicke dann auf eine andere Einheit.",
   "nowNotaStart": "Tippe «2x167f48» unten bei «Garnbezeichnung lesen» und drücke Enter.",
   "nowTabSingle": "Eine Konkurrenzdüse gegen eine Heberlein-Düse.",
   "nowTabMulti": "Mehrere Vergleiche Düse A gegen Düse B, z. B. pro Garn.",
   "nowManual": "Manuell: Bohrung und Luftlöcher selbst eingeben – für Düsen, die nicht in der DB sind.",
   "nowCurrency": "Währung gewechselt – Luftpreis und Düsenpreis haben Vorgabewerte dieser Währung.",
   "nowPdf": "In TrippleT käme jetzt ein PDF-Bericht mit allen Zahlen und dem Diagramm.",
   "nowCalc": "Einsparung {s} pro Jahr, Amortisation {y} Jahre (Demo).",
   "nowRoiStart": "Ändere z. B. den Druck der Konkurrenzdüse und klicke «Berechnen».",
   "nowMulti": "Pro Zeile Einsparung und Investition, unten die Summe.",
   "nowMultiStart": "Wähle pro Zeile Düse A und Düse B, dann «Berechnen».",
   "nowAdd": "In TrippleT käme jetzt ein neuer Knoten «{k}» auf die Zeichnung.",
   "nowSaveLoad": "Netze werden in der Datenbank gespeichert und lassen sich wieder laden.",
   "nowConnected": "Verbunden – die Luft fliesst in Pfeilrichtung.",
   "nowEnough": "Der Druck reicht – grün.",
   "nowTooLow": "Zu wenig Druck – die Düsen-Streifen werden rot.",
   "optReason": "Geschwindigkeit zu hoch (Demo)",
   "nowOpt": "Goldener Ring = geändertes Element. Die Tabelle sagt, was und warum.",
   "nowAirStart": "Klicke die Quelle an und setze den Kompressordruck auf 7 bar – oder verbinde zwei Knoten.",
   "nowOptStart": "Klicke «Optimieren»."
  },
  "scenes": [
   {
    "k": "Feinheit",
    "title": "Garnfeinheit umrechnen (Übung)",
    "text": "Einen Wert in einer Einheit eingeben – TrippleT zeigt ihn sofort in allen anderen: dtex, den, tex, Nm, Ne und weitere.",
    "steps": [
     "Wert eintippen.",
     "Einheit wählen.",
     "Auf eine andere Einheit klicken, um von dort weiterzurechnen."
    ],
    "tip": "Direkte Systeme (dtex, den, tex) werden mit dickerem Garn grösser; Nm und Ne sind indirekt: höhere Zahl = feineres Garn. Die letzte Eingabe merkt sich der Browser.",
    "spots": {
     "value": {
      "n": "1 · Wert",
      "d": "Zahl grösser als 0."
     },
     "unit": {
      "n": "2 · Einheit",
      "d": "In welcher Einheit dein Wert ist – mit kurzer Definition."
     },
     "tiles": {
      "n": "3 · dtex und den",
      "d": "Die zwei häufigsten gross. Klick = als Startwert nehmen, «Kopieren» = in die Zwischenablage."
     },
     "list": {
      "n": "4 · Alle anderen",
      "d": "tex, ktex, mtex, Nm, Ne, NeK, NeL, Run, grain/yd – ebenfalls anklickbar und kopierbar."
     }
    }
   },
   {
    "k": "Filamente",
    "title": "Filamente, Fachung und Garnbezeichnung (Übung)",
    "text": "Mit Filamentzahl und Fachung rechnet TrippleT die Werte pro Filament und das Total. Und es liest Garnbezeichnungen wie «167f48» oder «2x167f48».",
    "steps": [
     "Filamente pro Faden und Fachung eingeben.",
     "Material für den Filamentdurchmesser wählen.",
     "Oder unten eine Bezeichnung eintippen und Enter."
    ],
    "tip": "Das Total ist n × Einzelfeinheit, ohne Drehungseinarbeitung.",
    "spots": {
     "fil": {
      "n": "1 · Filamente",
      "d": "Filamente pro Faden. Ergibt dtex und den pro Filament."
     },
     "material": {
      "n": "2 · Material",
      "d": "Die Dichte (z. B. PES 1.38 g/cm³) bestimmt den Filamentdurchmesser in µm."
     },
     "desig": {
      "n": "3 · Bezeichnung",
      "d": "Die fertige Schreibweise, z. B. «dtex 167 f48 · 150.3 den / 48 f»."
     },
     "nota": {
      "n": "4 · Bezeichnung lesen",
      "d": "Versteht z. B. 167f48, 150D/48F, 2x167f48, 78f68x2. Enter übernimmt alles nach oben."
     },
     "bare": {
      "n": "5 · Zahl ohne Einheit",
      "d": "Welche Einheit gilt, wenn keine dasteht (z. B. «300/96»)."
     }
    }
   },
   {
    "k": "ROI",
    "title": "Düsen-ROI: lohnt sich die Heberlein-Düse? (Übung)",
    "text": "Der Rechner vergleicht den Luftverbrauch einer Konkurrenzdüse mit einer Heberlein-Düse und rechnet daraus Einsparung und Amortisation – über alle Positionen.",
    "steps": [
     "Allgemein: Prozess, Positionen, Stunden, Währung, Luftpreis, Düsenpreis.",
     "Beide Düsen beschreiben.",
     "«Berechnen» – dann bei Bedarf «PDF exportieren»."
    ],
    "tip": "Heberlein-Düsen aus der DB nehmen gemessene Luftwerte, falls vorhanden; sonst und bei manueller Eingabe rechnet TrippleT mit einer Näherung aus Bohrung, Luftlöchern und Druck. Zahlen für Kunden immer prüfen.",
    "spots": {
     "general": {
      "n": "1 · Allgemein",
      "d": "Positionen, Betriebsstunden pro Jahr, Währung, Luftkosten pro Nm³ und Düsenpreis. Die Währung setzt Vorgabewerte."
     },
     "competitor": {
      "n": "2 · Konkurrenzdüse",
      "d": "Typ, Bohrung, Anzahl Luftlöcher und Druck (bar oder PSI)."
     },
     "heberlein": {
      "n": "3 · Heberlein-Düse",
      "d": "Aus der DB wählen (Bohrung kommt automatisch) oder manuell eingeben. Die Liste passt zum gewählten Prozess."
     },
     "calc": {
      "n": "4 · Berechnen",
      "d": "Prüft die Eingaben und zeigt Kennzahlen, Diagramm und eine kurze Zusammenfassung."
     },
     "pdf": {
      "n": "5 · PDF",
      "d": "Bericht mit allen Eingaben, Ergebnissen und dem Diagramm."
     },
     "kpis": {
      "n": "Ergebnis",
      "d": "Einsparung pro Tag und Jahr, Düsenkosten, Amortisation, Luftersparnis in % und der Break-even-Druck: Bis zu diesem Druck braucht die Heberlein-Düse nicht mehr Luft als die Konkurrenz. Das Diagramm zeigt die Kosten über 5 Jahre."
     }
    }
   },
   {
    "k": "Vergleich",
    "title": "Mehrfach-Vergleich (Übung)",
    "text": "Im Reiter Mehrfach-Vergleich stellst du mehrere Paare nebeneinander: heutige Düse A gegen neue Düse B, z. B. für verschiedene Garne – mit eigenen Positionen, Stunden und Drücken.",
    "steps": [
     "Pro Zeile Bezeichnung, Positionen, Stunden.",
     "Düse A und Düse B mit Druck und Preis.",
     "«Berechnen» – Ergebnis pro Zeile und Total."
    ],
    "tip": "Preis 0 = Düse ist schon vorhanden. Investition = (Preis B − Preis A) × Positionen.",
    "spots": {
     "tabs": {
      "n": "1 · Reiter",
      "d": "Einzelne Düse oder Mehrfach-Vergleich."
     },
     "rows": {
      "n": "2 · Zeilen",
      "d": "Ein Vergleich pro Zeile."
     },
     "add": {
      "n": "3 · Vergleich hinzufügen",
      "d": "Neue Zeile; «Letzten entfernen» nimmt die letzte weg."
     },
     "calc": {
      "n": "4 · Berechnen",
      "d": "Luftersparnis, Einsparung, Investition und Amortisation pro Zeile und gesamt."
     },
     "multires": {
      "n": "Ergebnis",
      "d": "Die Summe unten ist die Entscheidungsgrundlage über alle Zeilen."
     }
    }
   },
   {
    "k": "Druckluft",
    "title": "Druckluftnetz: reicht der Druck? (Übung)",
    "text": "Du zeichnest das Netz von der Quelle (Kompressor) über Rohre und Abzweige bis zu den Düsen. TrippleT rechnet bei jeder Änderung die Druckverluste und sagt, ob der Kompressordruck reicht.",
    "steps": [
     "Knoten hinzufügen (oder «Beispiel» bei leerem Netz).",
     "Mit «Verbinden» Quelle → Rohr → … → Düse verbinden.",
     "Knoten anklicken und Werte eintragen."
    ],
    "tip": "Rechtsklick auf einen Knoten: umbenennen, duplizieren, löschen; Rechtsklick auf eine Verbindung: entfernen. Rohr mit Innendurchmesser 0 = TrippleT schlägt einen vor (★).",
    "spots": {
     "add": {
      "n": "1 · Knoten",
      "d": "Quelle, Rohr, Y-Abzweig, Reduzierstück, Düse."
     },
     "guide": {
      "n": "2 · Ergebnis",
      "d": "Grün: Druck reicht, mit Reserve. Rot: zu wenig – mit dem Fehlbetrag und den Leitungsverlusten auf dem schlechtesten Weg."
     },
     "drawing": {
      "n": "3 · Zeichnung",
      "d": "Knoten ziehen (Raster), Mausrad zoomt. Der Streifen an der Düse zeigt, ob ihr Druck reicht."
     },
     "connect": {
      "n": "4 · Verbinden",
      "d": "Zuerst den Knoten, von dem die Luft kommt, dann den, wohin sie fliesst. Esc bricht ab."
     },
     "node": {
      "n": "Knoten",
      "d": "Quelle: Kompressordruck, Bedarf, Reserve, Behälter. Rohr: Länge, Durchmesser, Bögen, Geschwindigkeit, ΔP. Düse: Anzahl, Typ, gewünschter Druck."
     }
    }
   },
   {
    "k": "Optimieren",
    "title": "Optimieren, Kosten und Speichern",
    "text": "«Optimieren» sucht die nötigen Änderungen, damit alle Düsen genug Druck haben, und zeigt die Betriebskosten vorher und nachher.",
    "steps": [
     "«Optimieren» klicken.",
     "Gelesen: was ändert sich und warum (goldener Ring).",
     "Netz mit «Speichern / Laden» sichern."
    ],
    "tip": "Mehrere Netze gleichzeitig in Reitern; Doppelklick auf den Reiter benennt um. Die Betriebskosten (Strom) stellst du an der Quelle ein: Stunden, Tage, Strompreis, Wirkungsgrad.",
    "spots": {
     "optimize": {
      "n": "1 · Optimieren",
      "d": "Berechnet ein verbessertes Netz und listet die Änderungen."
     },
     "saveload": {
      "n": "2 · Speichern / Laden",
      "d": "Netze liegen in der Datenbank und lassen sich später wieder öffnen."
     },
     "props": {
      "n": "3 · Eigenschaften",
      "d": "Werte des gewählten Knotens und berechnete Ergebnisse."
     },
     "optres": {
      "n": "Optimiert",
      "d": "Kosten heute und optimiert pro Jahr, Einsparung, und pro Element: Parameter, alt, neu, Grund."
     },
     "node": {
      "n": "Knoten",
      "d": "Klick auf einen Knoten zeigt seine Werte rechts."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was gilt für Nm und Ne?",
    "a": [
     "Höhere Zahl = feineres Garn",
     "Höhere Zahl = dickeres Garn",
     "Sie sind gleich wie dtex",
     "Sie gelten nur für Glas"
    ],
    "c": 0,
    "e": "Sie sind indirekte (längenbezogene) Systeme.",
    "sc": 0
   },
   {
    "q": "Was versteht «Garnbezeichnung lesen»?",
    "a": [
     "z. B. 167f48, 150D/48F, 2x167f48",
     "Nur reine Zahlen",
     "Nur Ne",
     "Artikelnummern"
    ],
    "c": 0,
    "e": "Enter übernimmt Wert, Einheit, Filamente und Fachung.",
    "sc": 1
   },
   {
    "q": "Wovon hängt der Filamentdurchmesser ab?",
    "a": [
     "Feinheit pro Filament und Dichte des Materials",
     "Nur von der Fachung",
     "Von der Farbe",
     "Vom Hersteller"
    ],
    "c": 0,
    "e": "Darum wählst du das Material.",
    "sc": 1
   },
   {
    "q": "Was bedeutet der Break-even-Druck im ROI-Rechner?",
    "a": [
     "Bis zu diesem Druck braucht die Heberlein-Düse nicht mehr Luft als die Konkurrenz",
     "Der höchste Druck des Kompressors",
     "Der Druck nach 5 Jahren",
     "Der Druck, bei dem die Düse bricht"
    ],
    "c": 0,
    "e": "Er steht auch in der Zusammenfassung.",
    "sc": 2
   },
   {
    "q": "Wie verbindest du im Druckluftnetz zwei Knoten?",
    "a": [
     "«Verbinden», dann erst den Knoten, von dem die Luft kommt, dann den Ziel-Knoten",
     "Doppelklick",
     "Mit Strg+V",
     "Gar nicht"
    ],
    "c": 0,
    "e": "Esc bricht ab.",
    "sc": 4
   },
   {
    "q": "Was zeigt der goldene Ring nach «Optimieren»?",
    "a": [
     "Ein Element, das geändert werden sollte",
     "Die Quelle",
     "Einen Fehler in der Zeichnung",
     "Das teuerste Rohr"
    ],
    "c": 0,
    "e": "Die Tabelle nennt Parameter, alt, neu und Grund.",
    "sc": 5
   }
  ],
  "app": {
   "as.compPressure": "Kompressordruck",
   "as.connect": "Verbinden",
   "as.connectFrom": "Verbinden: Start wählen…",
   "as.connectFromHint": "Den Knoten anklicken, von dem die Luft kommt.",
   "as.connectTip": "Erst den oberen, dann den unteren Knoten anklicken (Esc = abbrechen)",
   "as.connectTo": "Verbinden: Ziel wählen…",
   "as.connectToHint": "Jetzt den Knoten anklicken, zu dem die Luft fliesst.",
   "as.costNow": "Heute (pro Jahr)",
   "as.costOpt": "Optimiert (pro Jahr)",
   "as.count": "Anzahl Düsen",
   "as.cumDp": "Kumuliertes ΔP (Quelle → hier)",
   "as.current": "Heute",
   "as.demand": "Gesamtbedarf",
   "as.example": "Beispiel",
   "as.exampleTip": "Nur bei einem leeren Netz",
   "as.flowTotal": "Menge (total)",
   "as.guideLow": "⚠️ Kompressor auf {set} bar – REICHT NICHT! Nötig: ≥{req} bar (fehlen: {deficit} bar). Leitungsverluste: {dp} bar (schlechtester Weg). Druck an der Quelle erhöhen.",
   "as.guideOk": "✅ Kompressor auf {set} bar – reicht (Reserve: {margin} bar). Nötig: ≥{req} bar | Leitungsverluste: {dp} bar (schlechtester Weg). Menge: ≥{flow} m³/h | Behälter: ≥{tank} l.",
   "as.inletSet": "Eingangsdruck",
   "as.innerD": "Innendurchmesser",
   "as.jetName": "Düsenname",
   "as.jetPressure": "Gewünschter Düsendruck",
   "as.kind.jet": "Düse",
   "as.kind.reducer": "Reduzierstück",
   "as.kind.segment": "Rohr",
   "as.kind.source": "Quelle",
   "as.kind.split": "Y-Abzweig",
   "as.length": "Länge",
   "as.minComp": "Min. Kompressorleistung (+20 % Reserve)",
   "as.nJets": "Düsen",
   "as.node": "Knoten",
   "as.optTitle": "Optimiertes Netz – goldener Ring = geändertes Element",
   "as.optimize": "Optimieren",
   "as.optimized": "Optimiert",
   "as.param": "Parameter",
   "as.reason": "Grund",
   "as.recD": "Empf. Innendurchmesser",
   "as.receiver": "Druckluftbehälter",
   "as.reqP": "Nötiger Arbeitsdruck",
   "as.saveLoad": "Speichern / Laden",
   "as.savings": "Einsparung / Jahr",
   "as.segDp": "ΔP Abschnitt",
   "as.selectHint": "Einen Knoten in der Zeichnung wählen, um ihn zu ändern.",
   "as.sourceInfo": "Quelle – Kompressor / Hauptlufteinspeisung. Die Düsen bestimmen den nötigen Druck, das Netz addiert seine Verluste.",
   "as.splitInfo": "Y-Abzweig: teilt die Luft auf die angeschlossenen Äste (ohne eigene Verluste).",
   "as.title": "Druckluftnetz",
   "as.undo": "Rückgängig (Strg+Z)",
   "as.velocity": "Geschwindigkeit",
   "as.whatChange": "Was geändert werden muss",
   "jr.addRow": "Vergleich hinzufügen",
   "jr.auto": "automatisch",
   "jr.bore": "Bohrungsdurchmesser",
   "jr.breakeven": "Break-even: {y} J.",
   "jr.calculate": "Berechnen",
   "jr.chartTitle": "Kumulierte Luftkosten über die Zeit ({sym}, alle Positionen)",
   "jr.compResult": "Vergleichsergebnis",
   "jr.competitor": "Konkurrenzdüse",
   "jr.cost": "Luftkosten / Nm³",
   "jr.currency": "Währung",
   "jr.dBreak": "Break-even-Druck (Heberlein)",
   "jr.err.comp_diam": "Konkurrenz: Bohrung 0–10 mm.",
   "jr.err.hours": "Stunden/Jahr: 1–9000.",
   "jr.err.positions": "Positionen: positive ganze Zahl nötig.",
   "jr.fromDb": "Aus der DB",
   "jr.general": "Allgemein",
   "jr.heberlein": "Heberlein-Düse",
   "jr.holes": "Luftbohrungen",
   "jr.hours": "Stunden / Jahr",
   "jr.jet": "Düse",
   "jr.jetA": "Düse A (heute)",
   "jr.jetB": "Düse B (neu)",
   "jr.jetType": "Düsentyp",
   "jr.kAir": "Lufteinsparung",
   "jr.kAmort": "Amortisation",
   "jr.kInvest": "Netto-Investition",
   "jr.kJetCost": "Kosten Düsen total",
   "jr.kSaveDay": "Einsparung / Tag",
   "jr.kSaveYr": "Einsparung / Jahr",
   "jr.label": "Bezeichnung",
   "jr.manual": "Manuell",
   "jr.multi": "Mehrfach-Vergleich",
   "jr.pdf": "PDF exportieren",
   "jr.placeholder": "Alle Eingaben links ausfüllen, dann Berechnen → drücken",
   "jr.positions": "Positionen",
   "jr.pressure": "Luftdruck",
   "jr.price": "Preis Heberlein-Düse",
   "jr.pricePh": "Preis / Düse (0 = vorhanden)",
   "jr.process": "Prozess",
   "jr.removeRow": "Letzten entfernen",
   "jr.reset": "Zurücksetzen",
   "jr.result": "Ergebnis",
   "jr.sBreak": "Bei gleichem Luftverbrauch wie die Konkurrenzdüse kann der Druck mit einer Heberlein-Düse auf {p} erhöht werden.",
   "jr.sOne": "Eingesparte Luft pro Düse und Stunde:",
   "jr.sYr": "Alle Düsen pro Jahr:",
   "jr.single": "Einzelne Düse",
   "jr.title": "Düsen-ROI-Rechner",
   "jr.total": "Total",
   "jr.years": "Jahre",
   "jr.yr": "J.",
   "nav./tools/air-supply": "Druckluftnetz",
   "nav./tools/jet-roi": "Düsen-ROI-Rechner",
   "nav./tools/yarn-count": "Garnfeinheit umrechnen",
   "yc.bare": "nackte Zahlen = {unit}",
   "yc.convert": "Umrechnen",
   "yc.copied": "Kopiert",
   "yc.copy": "Kopieren",
   "yc.designation": "BEZEICHNUNG",
   "yc.diameter": "Filamentdurchmesser (µm)",
   "yc.dpfDen": "den pro Filament (dpf)",
   "yc.dpfDtex": "dtex pro Filament",
   "yc.fil": "Filamente pro Faden",
   "yc.filHint": "Die Feinheit links gilt pro Faden. Mit Filamentzahl und Fachung ergeben sich die Werte pro Filament und das Total (n × Einzelfeinheit, ohne Drehungseinarbeitung).",
   "yc.filTitle": "Filamente & Fachung",
   "yc.material": "Material (für den Durchmesser)",
   "yc.nFil": "{n} Filamente",
   "yc.nPly": "{n}-fach",
   "yc.notaBad": "Nicht verstanden – z. B. so schreiben: 167f48, 150D/48F oder 2x167f48.",
   "yc.notaHint": "Füllt Wert, Einheit, Filamente und Fachung oben aus.",
   "yc.notaPh": "z. B. 167f48, 150D/48F, 2x167f48, 78f68x2 – Enter drücken",
   "yc.pickTip": "Klick: als Ausgangswert verwenden",
   "yc.ply": "Fachung (n-fach)",
   "yc.positive": "Eine Zahl grösser als 0 eingeben.",
   "yc.readAs": "Gelesen als {what} – Enter übernimmt es.",
   "yc.readNotation": "GARNBEZEICHNUNG LESEN",
   "yc.taken": "Übernommen.",
   "yc.title": "Garnfeinheit umrechnen",
   "yc.totalDen": "Total den",
   "yc.totalDtex": "Total dtex",
   "yc.totalFil": "Filamente total",
   "yc.totalNe": "Total Ne",
   "yc.totalNm": "Total Nm",
   "yc.valuePh": "Wert, z. B. 167"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "Small calculators",
   "lead": "Three tools for quick answers: the yarn count converter (dtex, den, Nm, Ne …), the Jet ROI calculator (is a Heberlein jet worth it?) and the air supply network (is there enough pressure at the last jet?). Six scenes with exercises.",
   "note": "The yarn count converter here uses the same rules as TrippleT. The ROI calculator uses invented demo jets and the approximation formula (without measured DB values). The air supply network shows an invented example with fixed demo numbers – only TrippleT computes the physics. Make no promises to customers from these demo values.",
   "scenes": "Scenes",
   "clickHint": "Click a spot in the view: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Exercise – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only in TrippleT Web",
   "nowCopied": "\"{v}\" copied – in TrippleT it is now on the clipboard.",
   "nowPicked": "{u} is now the starting value.",
   "nowDensity": "The density determines the filament diameter.",
   "nowTaken": "Taken over: value, unit, filaments and plies are at the top.",
   "nowYcStart": "Type a value, e.g. 167, and choose the unit. Then click another unit.",
   "nowNotaStart": "Type \"2x167f48\" under \"Read a yarn notation\" and press Enter.",
   "nowTabSingle": "One competitor jet against one Heberlein jet.",
   "nowTabMulti": "Several comparisons jet A against jet B, e.g. per yarn.",
   "nowManual": "Manual: enter bore and air holes yourself – for jets that are not in the DB.",
   "nowCurrency": "Currency changed – air price and jet price have default values for this currency.",
   "nowPdf": "In TrippleT you would now get a PDF report with all numbers and the chart.",
   "nowCalc": "Saving {s} per year, amortisation {y} years (demo).",
   "nowRoiStart": "Change e.g. the pressure of the competitor jet and click \"Calculate\".",
   "nowMulti": "Saving and investment per row, the total below.",
   "nowMultiStart": "Choose jet A and jet B per row, then \"Calculate\".",
   "nowAdd": "In TrippleT a new node \"{k}\" would now appear on the drawing.",
   "nowSaveLoad": "Networks are saved in the database and can be loaded again.",
   "nowConnected": "Connected – the air flows in the direction of the arrow.",
   "nowEnough": "The pressure is enough – green.",
   "nowTooLow": "Not enough pressure – the jet strips turn red.",
   "optReason": "Velocity too high (demo)",
   "nowOpt": "Gold ring = changed element. The table says what and why.",
   "nowAirStart": "Click the source and set the compressor pressure to 7 bar – or connect two nodes.",
   "nowOptStart": "Click \"Optimize\"."
  },
  "scenes": [
   {
    "k": "Count",
    "title": "Convert yarn counts (exercise)",
    "text": "Enter a value in one unit – TrippleT shows it at once in all the others: dtex, den, tex, Nm, Ne and more.",
    "steps": [
     "Type a value.",
     "Choose the unit.",
     "Click another unit to continue from there."
    ],
    "tip": "Direct systems (dtex, den, tex) grow with a thicker yarn; Nm and Ne are indirect: higher number = finer yarn. The browser remembers your last input.",
    "spots": {
     "value": {
      "n": "1 · Value",
      "d": "A number greater than 0."
     },
     "unit": {
      "n": "2 · Unit",
      "d": "Which unit your value is in – with a short definition."
     },
     "tiles": {
      "n": "3 · dtex and den",
      "d": "The two most common, shown big. Click = use as starting value, \"Copy\" = to the clipboard."
     },
     "list": {
      "n": "4 · All others",
      "d": "tex, ktex, mtex, Nm, Ne, NeK, NeL, Run, grain/yd – also clickable and copyable."
     }
    }
   },
   {
    "k": "Filaments",
    "title": "Filaments, plies and yarn notation (exercise)",
    "text": "With the number of filaments and plies TrippleT computes the values per filament and the total. And it reads yarn notations like \"167f48\" or \"2x167f48\".",
    "steps": [
     "Enter filaments per end and plies.",
     "Choose the material for the filament diameter.",
     "Or type a notation below and press Enter."
    ],
    "tip": "The total is n × single count, without twist take-up.",
    "spots": {
     "fil": {
      "n": "1 · Filaments",
      "d": "Filaments per end. Gives dtex and den per filament."
     },
     "material": {
      "n": "2 · Material",
      "d": "The density (e.g. PES 1.38 g/cm³) determines the filament diameter in µm."
     },
     "desig": {
      "n": "3 · Designation",
      "d": "The finished notation, e.g. \"dtex 167 f48 · 150.3 den / 48 f\"."
     },
     "nota": {
      "n": "4 · Read a notation",
      "d": "Understands e.g. 167f48, 150D/48F, 2x167f48, 78f68x2. Enter takes everything over to the top."
     },
     "bare": {
      "n": "5 · Number without unit",
      "d": "Which unit applies when none is written (e.g. \"300/96\")."
     }
    }
   },
   {
    "k": "ROI",
    "title": "Jet ROI: is the Heberlein jet worth it? (exercise)",
    "text": "The calculator compares the air consumption of a competitor jet with a Heberlein jet and works out saving and amortisation – over all positions.",
    "steps": [
     "General: process, positions, hours, currency, air price, jet price.",
     "Describe both jets.",
     "\"Calculate\" – then \"Export PDF\" if needed."
    ],
    "tip": "Heberlein jets from the DB use measured air values where available; otherwise, and for manual input, TrippleT uses an approximation from bore, air holes and pressure. Always check figures for customers.",
    "spots": {
     "general": {
      "n": "1 · General",
      "d": "Positions, operating hours per year, currency, air cost per Nm³ and jet price. The currency sets default values."
     },
     "competitor": {
      "n": "2 · Competitor jet",
      "d": "Type, bore, number of air holes and pressure (bar or PSI)."
     },
     "heberlein": {
      "n": "3 · Heberlein jet",
      "d": "Choose from the DB (bore is filled in) or enter manually. The list matches the selected process."
     },
     "calc": {
      "n": "4 · Calculate",
      "d": "Checks the inputs and shows key figures, a chart and a short summary."
     },
     "pdf": {
      "n": "5 · PDF",
      "d": "Report with all inputs, results and the chart."
     },
     "kpis": {
      "n": "Result",
      "d": "Saving per day and year, jet cost, amortisation, air saving in % and the break-even pressure: up to this pressure the Heberlein jet uses no more air than the competitor. The chart shows the cost over 5 years."
     }
    }
   },
   {
    "k": "Compare",
    "title": "Multi-jet comparison (exercise)",
    "text": "In the Multi-Jet Comparison tab you put several pairs side by side: today's jet A against new jet B, e.g. for different yarns – each with its own positions, hours and pressures.",
    "steps": [
     "Per row label, positions, hours.",
     "Jet A and jet B with pressure and price.",
     "\"Calculate\" – result per row and total."
    ],
    "tip": "Price 0 = the jet is already owned. Investment = (price B − price A) × positions.",
    "spots": {
     "tabs": {
      "n": "1 · Tabs",
      "d": "Single jet or multi-jet comparison."
     },
     "rows": {
      "n": "2 · Rows",
      "d": "One comparison per row."
     },
     "add": {
      "n": "3 · Add comparison",
      "d": "New row; \"Remove Last\" takes the last one away."
     },
     "calc": {
      "n": "4 · Calculate",
      "d": "Air saving, saving, investment and amortisation per row and in total."
     },
     "multires": {
      "n": "Result",
      "d": "The total at the bottom is the basis for the decision over all rows."
     }
    }
   },
   {
    "k": "Air",
    "title": "Air supply network: is there enough pressure? (exercise)",
    "text": "You draw the network from the source (compressor) via pipes and splits to the jets. TrippleT computes the pressure losses with every change and tells you whether the compressor pressure is enough.",
    "steps": [
     "Add nodes (or \"Example\" on an empty network).",
     "With \"Connect nodes\" link source → pipe → … → jet.",
     "Click a node and enter its values."
    ],
    "tip": "Right-click a node: rename, duplicate, delete; right-click a connection: remove. A pipe with inner diameter 0 = TrippleT suggests one (★).",
    "spots": {
     "add": {
      "n": "1 · Nodes",
      "d": "Source, pipe, Y-split, reducer, jet."
     },
     "guide": {
      "n": "2 · Result",
      "d": "Green: pressure is enough, with margin. Red: too little – with the deficit and the line losses on the worst path."
     },
     "drawing": {
      "n": "3 · Drawing",
      "d": "Drag nodes (grid), the mouse wheel zooms. The strip on a jet shows whether its pressure is enough."
     },
     "connect": {
      "n": "4 · Connect",
      "d": "First the node the air comes from, then the one it flows to. Esc stops."
     },
     "node": {
      "n": "Node",
      "d": "Source: compressor pressure, demand, reserve, receiver. Pipe: length, diameter, elbows, velocity, ΔP. Jet: number, type, desired pressure."
     }
    }
   },
   {
    "k": "Optimize",
    "title": "Optimize, costs and saving",
    "text": "\"Optimize\" looks for the changes needed so that all jets get enough pressure, and shows the operating costs before and after.",
    "steps": [
     "Click \"Optimize\".",
     "Read what changes and why (gold ring).",
     "Keep the network with \"Save / Load\"."
    ],
    "tip": "Several networks at once in tabs; double-click a tab to rename it. You set the operating costs (electricity) on the source: hours, days, electricity price, efficiency.",
    "spots": {
     "optimize": {
      "n": "1 · Optimize",
      "d": "Computes an improved network and lists the changes."
     },
     "saveload": {
      "n": "2 · Save / Load",
      "d": "Networks are kept in the database and can be opened again later."
     },
     "props": {
      "n": "3 · Properties",
      "d": "Values of the selected node and computed results."
     },
     "optres": {
      "n": "Optimized",
      "d": "Cost today and optimized per year, saving, and per element: parameter, old, new, reason."
     },
     "node": {
      "n": "Node",
      "d": "A click on a node shows its values on the right."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What is true for Nm and Ne?",
    "a": [
     "Higher number = finer yarn",
     "Higher number = thicker yarn",
     "They are the same as dtex",
     "They only apply to glass"
    ],
    "c": 0,
    "e": "They are indirect (length based) systems.",
    "sc": 0
   },
   {
    "q": "What does \"Read a yarn notation\" understand?",
    "a": [
     "e.g. 167f48, 150D/48F, 2x167f48",
     "Only plain numbers",
     "Only Ne",
     "Article numbers"
    ],
    "c": 0,
    "e": "Enter takes over value, unit, filaments and plies.",
    "sc": 1
   },
   {
    "q": "What does the filament diameter depend on?",
    "a": [
     "Count per filament and density of the material",
     "Only the plies",
     "The colour",
     "The producer"
    ],
    "c": 0,
    "e": "That is why you choose the material.",
    "sc": 1
   },
   {
    "q": "What does the break-even pressure in the ROI calculator mean?",
    "a": [
     "Up to this pressure the Heberlein jet uses no more air than the competitor",
     "The highest compressor pressure",
     "The pressure after 5 years",
     "The pressure at which the jet breaks"
    ],
    "c": 0,
    "e": "It is also in the summary.",
    "sc": 2
   },
   {
    "q": "How do you connect two nodes in the air supply network?",
    "a": [
     "\"Connect nodes\", then first the node the air comes from, then the target node",
     "Double-click",
     "With Ctrl+V",
     "Not at all"
    ],
    "c": 0,
    "e": "Esc stops.",
    "sc": 4
   },
   {
    "q": "What does the gold ring after \"Optimize\" show?",
    "a": [
     "An element that should be changed",
     "The source",
     "An error in the drawing",
     "The most expensive pipe"
    ],
    "c": 0,
    "e": "The table names parameter, old, new and reason.",
    "sc": 5
   }
  ],
  "app": {
   "as.compPressure": "Compressor pressure",
   "as.connect": "Connect nodes",
   "as.connectFrom": "Connect: pick start…",
   "as.connectFromHint": "Click the node the air comes from.",
   "as.connectTip": "Click the upstream node, then the downstream node (Esc = stop)",
   "as.connectTo": "Connect: pick target…",
   "as.connectToHint": "Now click the node the air flows to.",
   "as.costNow": "Current (annual)",
   "as.costOpt": "Optimized (annual)",
   "as.count": "Number of jets",
   "as.cumDp": "Cumulative ΔP (source → here)",
   "as.current": "Current",
   "as.demand": "Total flow demand",
   "as.example": "Example",
   "as.exampleTip": "Only on an empty network",
   "as.flowTotal": "Flow (total)",
   "as.guideLow": "⚠️ Compressor set to {set} bar – INSUFFICIENT! Required: ≥{req} bar (deficit: {deficit} bar). Line losses: {dp} bar (worst path). Increase the pressure on the Source node.",
   "as.guideOk": "✅ Compressor set to {set} bar – sufficient (margin: {margin} bar). Required: ≥{req} bar | line losses: {dp} bar (worst path). Flow: ≥{flow} m³/h | receiver: ≥{tank} l.",
   "as.inletSet": "Inlet pressure",
   "as.innerD": "Inner diameter",
   "as.jetName": "Jet name",
   "as.jetPressure": "Desired jet pressure",
   "as.kind.jet": "Jet",
   "as.kind.reducer": "Reducer",
   "as.kind.segment": "Pipe",
   "as.kind.source": "Source",
   "as.kind.split": "Y-Split",
   "as.length": "Length",
   "as.minComp": "Min. compressor output (+20 % reserve)",
   "as.nJets": "Jets",
   "as.node": "Node",
   "as.optTitle": "Optimized network – gold ring = changed element",
   "as.optimize": "Optimize",
   "as.optimized": "Optimized",
   "as.param": "Parameter",
   "as.reason": "Reason",
   "as.recD": "Rec. inner diameter",
   "as.receiver": "Air receiver",
   "as.reqP": "Required working pressure",
   "as.saveLoad": "Save / Load",
   "as.savings": "Savings / year",
   "as.segDp": "Segment ΔP",
   "as.selectHint": "Select a node on the drawing to change it.",
   "as.sourceInfo": "Source node – compressor / main air inlet. The jets set the required pressure; the network adds its losses on top.",
   "as.splitInfo": "Y-Split: divides the flow to the connected branches (no losses of its own).",
   "as.title": "Air Supply Network",
   "as.undo": "Undo (Ctrl+Z)",
   "as.velocity": "Velocity",
   "as.whatChange": "What needs to change",
   "jr.addRow": "Add Comparison",
   "jr.auto": "auto-filled",
   "jr.bore": "Bore diameter",
   "jr.breakeven": "Break-even: {y} yr",
   "jr.calculate": "Calculate",
   "jr.chartTitle": "Cumulative air cost over time ({sym}, all positions)",
   "jr.compResult": "Comparison Result",
   "jr.competitor": "Competitor Jet",
   "jr.cost": "Air cost / Nm³",
   "jr.currency": "Currency",
   "jr.dBreak": "Break-even pressure (Heberlein)",
   "jr.err.comp_diam": "Competitor: bore diameter must be 0–10 mm.",
   "jr.err.hours": "Hours/year: must be 1–9000.",
   "jr.err.positions": "Positions: positive integer required.",
   "jr.fromDb": "DB Selection",
   "jr.general": "General",
   "jr.heberlein": "Heberlein Jet",
   "jr.holes": "Air holes",
   "jr.hours": "Hours / year",
   "jr.jet": "Jet",
   "jr.jetA": "Jet A (status quo)",
   "jr.jetB": "Jet B (new)",
   "jr.jetType": "Jet type",
   "jr.kAir": "Air Saving",
   "jr.kAmort": "Amortisation",
   "jr.kInvest": "Net Investment",
   "jr.kJetCost": "Total Jet Cost",
   "jr.kSaveDay": "Savings / Day",
   "jr.kSaveYr": "Savings / Year",
   "jr.label": "Label",
   "jr.manual": "Manual Entry",
   "jr.multi": "Multi-Jet Comparison",
   "jr.pdf": "Export PDF",
   "jr.placeholder": "Fill in all inputs on the left, then press Calculate →",
   "jr.positions": "Positions",
   "jr.pressure": "Air pressure",
   "jr.price": "Heberlein jet price",
   "jr.pricePh": "Price / jet (0 = owned)",
   "jr.process": "Process",
   "jr.removeRow": "Remove Last",
   "jr.reset": "Reset",
   "jr.result": "Result",
   "jr.sBreak": "At equal air consumption to the competitor jet, the pressure can be raised to {p} when using a Heberlein jet.",
   "jr.sOne": "Air saved per jet and hour:",
   "jr.sYr": "All jets per year:",
   "jr.single": "Single Jet",
   "jr.title": "Jet ROI Calculator",
   "jr.total": "Total",
   "jr.years": "years",
   "jr.yr": "yr",
   "nav./tools/air-supply": "Air Supply Network",
   "nav./tools/jet-roi": "Jet ROI Calculator",
   "nav./tools/yarn-count": "Yarn Count Converter",
   "yc.bare": "bare numbers = {unit}",
   "yc.convert": "Convert",
   "yc.copied": "Copied",
   "yc.copy": "Copy",
   "yc.designation": "DESIGNATION",
   "yc.diameter": "Filament diameter (µm)",
   "yc.dpfDen": "den per filament (dpf)",
   "yc.dpfDtex": "dtex per filament",
   "yc.fil": "Filaments per end",
   "yc.filHint": "The count on the left is per end. With the filaments and the number of plies you get the values per filament and the total (n × single count, without twist take-up).",
   "yc.filTitle": "Filaments & plies",
   "yc.material": "Material (for the diameter)",
   "yc.nFil": "{n} filaments",
   "yc.nPly": "{n} plies",
   "yc.notaBad": "Not understood - write it like 167f48, 150D/48F or 2x167f48.",
   "yc.notaHint": "Fills in value, unit, filaments and plies above.",
   "yc.notaPh": "e.g. 167f48, 150D/48F, 2x167f48, 78f68x2 - press Enter",
   "yc.pickTip": "Click: use this as the starting value",
   "yc.ply": "Plies (n-fold)",
   "yc.positive": "Enter a number greater than 0.",
   "yc.readAs": "Read as {what} - press Enter to use it.",
   "yc.readNotation": "READ A YARN NOTATION",
   "yc.taken": "Taken over.",
   "yc.title": "Yarn Count Converter",
   "yc.totalDen": "Total den",
   "yc.totalDtex": "Total dtex",
   "yc.totalFil": "Total filaments",
   "yc.totalNe": "Total Ne",
   "yc.totalNm": "Total Nm",
   "yc.valuePh": "Value, e.g. 167"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "Calculadoras pequeñas",
   "lead": "Tres herramientas para respuestas rápidas: el conversor de título de hilo (dtex, den, Nm, Ne …), la calculadora ROI de boquillas (¿vale la pena una boquilla Heberlein?) y la red de aire comprimido (¿llega la presión hasta la última boquilla?). Seis escenas con ejercicios.",
   "note": "El conversor de título usa aquí las mismas reglas que TrippleT. La calculadora ROI usa boquillas demo inventadas y la fórmula aproximada (sin valores medidos de la BD). La red de aire muestra un ejemplo inventado con números demo fijos – la física solo la calcula TrippleT. No hagas promesas a clientes con estos valores demo.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en un punto de la vista: se explica aquí.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Ejercicio – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo en TrippleT Web",
   "nowCopied": "«{v}» copiado – en TrippleT ya está en el portapapeles.",
   "nowPicked": "{u} es ahora el valor de partida.",
   "nowDensity": "La densidad determina el diámetro del filamento.",
   "nowTaken": "Aplicado: valor, unidad, filamentos y cabos están arriba.",
   "nowYcStart": "Escribe un valor, p. ej. 167, y elige la unidad. Luego haz clic en otra unidad.",
   "nowNotaStart": "Escribe «2x167f48» abajo en «Leer una designación» y pulsa Enter.",
   "nowTabSingle": "Una boquilla de la competencia contra una boquilla Heberlein.",
   "nowTabMulti": "Varias comparaciones boquilla A contra boquilla B, p. ej. por hilo.",
   "nowManual": "Manual: escribe tú el diámetro y los orificios de aire – para boquillas que no están en la BD.",
   "nowCurrency": "Moneda cambiada – el precio del aire y de la boquilla tienen valores por defecto de esta moneda.",
   "nowPdf": "En TrippleT recibirías ahora un informe PDF con todas las cifras y el gráfico.",
   "nowCalc": "Ahorro {s} al año, amortización {y} años (demo).",
   "nowRoiStart": "Cambia p. ej. la presión de la boquilla de la competencia y haz clic en «Calcular».",
   "nowMulti": "Ahorro e inversión por fila, abajo el total.",
   "nowMultiStart": "Elige la boquilla A y la B en cada fila, luego «Calcular».",
   "nowAdd": "En TrippleT aparecería ahora un nodo nuevo «{k}» en el dibujo.",
   "nowSaveLoad": "Las redes se guardan en la base de datos y se pueden volver a cargar.",
   "nowConnected": "Conectado – el aire fluye en el sentido de la flecha.",
   "nowEnough": "La presión alcanza – verde.",
   "nowTooLow": "Presión insuficiente – las franjas de las boquillas se ponen rojas.",
   "optReason": "Velocidad demasiado alta (demo)",
   "nowOpt": "Anillo dorado = elemento cambiado. La tabla dice qué y por qué.",
   "nowAirStart": "Haz clic en la fuente y pon la presión del compresor en 7 bar – o conecta dos nodos.",
   "nowOptStart": "Haz clic en «Optimizar»."
  },
  "scenes": [
   {
    "k": "Título",
    "title": "Convertir el título de hilo (ejercicio)",
    "text": "Escribe un valor en una unidad – TrippleT lo muestra al instante en todas las demás: dtex, den, tex, Nm, Ne y más.",
    "steps": [
     "Escribe un valor.",
     "Elige la unidad.",
     "Haz clic en otra unidad para seguir desde ahí."
    ],
    "tip": "Los sistemas directos (dtex, den, tex) crecen con un hilo más grueso; Nm y Ne son indirectos: número mayor = hilo más fino. El navegador recuerda tu última entrada.",
    "spots": {
     "value": {
      "n": "1 · Valor",
      "d": "Un número mayor que 0."
     },
     "unit": {
      "n": "2 · Unidad",
      "d": "En qué unidad está tu valor – con una definición corta."
     },
     "tiles": {
      "n": "3 · dtex y den",
      "d": "Los dos más habituales, en grande. Clic = usar como valor de partida, «Copiar» = al portapapeles."
     },
     "list": {
      "n": "4 · Todas las demás",
      "d": "tex, ktex, mtex, Nm, Ne, NeK, NeL, Run, grain/yd – también se pueden pulsar y copiar."
     }
    }
   },
   {
    "k": "Filamentos",
    "title": "Filamentos, cabos y designación (ejercicio)",
    "text": "Con el número de filamentos y cabos, TrippleT calcula los valores por filamento y el total. Y lee designaciones como «167f48» o «2x167f48».",
    "steps": [
     "Escribe filamentos por cabo y cabos.",
     "Elige el material para el diámetro del filamento.",
     "O escribe una designación abajo y pulsa Enter."
    ],
    "tip": "El total es n × título simple, sin contracción por torsión.",
    "spots": {
     "fil": {
      "n": "1 · Filamentos",
      "d": "Filamentos por cabo. Da dtex y den por filamento."
     },
     "material": {
      "n": "2 · Material",
      "d": "La densidad (p. ej. PES 1.38 g/cm³) determina el diámetro del filamento en µm."
     },
     "desig": {
      "n": "3 · Designación",
      "d": "La notación terminada, p. ej. «dtex 167 f48 · 150.3 den / 48 f»."
     },
     "nota": {
      "n": "4 · Leer designación",
      "d": "Entiende p. ej. 167f48, 150D/48F, 2x167f48, 78f68x2. Enter lo pasa todo arriba."
     },
     "bare": {
      "n": "5 · Número sin unidad",
      "d": "Qué unidad vale si no se escribe ninguna (p. ej. «300/96»)."
     }
    }
   },
   {
    "k": "ROI",
    "title": "ROI de boquillas: ¿vale la pena la boquilla Heberlein? (ejercicio)",
    "text": "La calculadora compara el consumo de aire de una boquilla de la competencia con una boquilla Heberlein y calcula ahorro y amortización – para todas las posiciones.",
    "steps": [
     "General: proceso, posiciones, horas, moneda, precio del aire, precio de la boquilla.",
     "Describe ambas boquillas.",
     "«Calcular» – y si hace falta «Exportar PDF»."
    ],
    "tip": "Las boquillas Heberlein de la BD usan valores de aire medidos si existen; si no, y con entrada manual, TrippleT usa una aproximación a partir del diámetro, los orificios y la presión. Revisa siempre las cifras para clientes.",
    "spots": {
     "general": {
      "n": "1 · General",
      "d": "Posiciones, horas de servicio al año, moneda, coste del aire por Nm³ y precio de la boquilla. La moneda pone valores por defecto."
     },
     "competitor": {
      "n": "2 · Competencia",
      "d": "Tipo, diámetro, número de orificios de aire y presión (bar o PSI)."
     },
     "heberlein": {
      "n": "3 · Boquilla Heberlein",
      "d": "Elegir de la BD (el diámetro se rellena solo) o escribir a mano. La lista se ajusta al proceso elegido."
     },
     "calc": {
      "n": "4 · Calcular",
      "d": "Comprueba las entradas y muestra cifras clave, un gráfico y un resumen corto."
     },
     "pdf": {
      "n": "5 · PDF",
      "d": "Informe con todas las entradas, resultados y el gráfico."
     },
     "kpis": {
      "n": "Resultado",
      "d": "Ahorro por día y año, coste de boquillas, amortización, ahorro de aire en % y la presión de equilibrio: hasta esa presión la boquilla Heberlein no gasta más aire que la de la competencia. El gráfico muestra el coste en 5 años."
     }
    }
   },
   {
    "k": "Comparar",
    "title": "Comparación múltiple (ejercicio)",
    "text": "En la pestaña Comparación múltiple pones varios pares lado a lado: la boquilla actual A contra la nueva B, p. ej. para distintos hilos – cada uno con sus posiciones, horas y presiones.",
    "steps": [
     "Por fila: etiqueta, posiciones, horas.",
     "Boquilla A y B con presión y precio.",
     "«Calcular» – resultado por fila y total."
    ],
    "tip": "Precio 0 = la boquilla ya se tiene. Inversión = (precio B − precio A) × posiciones.",
    "spots": {
     "tabs": {
      "n": "1 · Pestañas",
      "d": "Una boquilla o comparación múltiple."
     },
     "rows": {
      "n": "2 · Filas",
      "d": "Una comparación por fila."
     },
     "add": {
      "n": "3 · Añadir comparación",
      "d": "Fila nueva; «Quitar el último» elimina la última fila."
     },
     "calc": {
      "n": "4 · Calcular",
      "d": "Ahorro de aire, ahorro, inversión y amortización por fila y en total."
     },
     "multires": {
      "n": "Resultado",
      "d": "El total de abajo es la base de la decisión para todas las filas."
     }
    }
   },
   {
    "k": "Aire",
    "title": "Red de aire comprimido: ¿alcanza la presión? (ejercicio)",
    "text": "Dibujas la red desde la fuente (compresor) por tuberías y derivaciones hasta las boquillas. TrippleT calcula las pérdidas de presión con cada cambio y te dice si la presión del compresor alcanza.",
    "steps": [
     "Añade nodos (o «Ejemplo» con la red vacía).",
     "Con «Conectar» une fuente → tubería → … → boquilla.",
     "Haz clic en un nodo y escribe sus valores."
    ],
    "tip": "Clic derecho en un nodo: renombrar, duplicar, eliminar; clic derecho en una conexión: quitar. Tubería con diámetro interior 0 = TrippleT propone uno (★).",
    "spots": {
     "add": {
      "n": "1 · Nodos",
      "d": "Fuente, tubería, derivación Y, reductor, boquilla."
     },
     "guide": {
      "n": "2 · Resultado",
      "d": "Verde: la presión alcanza, con margen. Rojo: falta – con el déficit y las pérdidas en el peor camino."
     },
     "drawing": {
      "n": "3 · Dibujo",
      "d": "Arrastra los nodos (rejilla), la rueda hace zoom. La franja de una boquilla muestra si su presión alcanza."
     },
     "connect": {
      "n": "4 · Conectar",
      "d": "Primero el nodo del que viene el aire, luego el nodo al que fluye. Esc cancela."
     },
     "node": {
      "n": "Nodo",
      "d": "Fuente: presión del compresor, demanda, reserva, depósito. Tubería: longitud, diámetro, codos, velocidad, ΔP. Boquilla: número, tipo, presión deseada."
     }
    }
   },
   {
    "k": "Optimizar",
    "title": "Optimizar, costes y guardar",
    "text": "«Optimizar» busca los cambios necesarios para que todas las boquillas tengan presión suficiente y muestra los costes de servicio antes y después.",
    "steps": [
     "Haz clic en «Optimizar».",
     "Lee qué cambia y por qué (anillo dorado).",
     "Guarda la red con «Guardar / Cargar»."
    ],
    "tip": "Varias redes a la vez en pestañas; doble clic en la pestaña para renombrar. Los costes de servicio (electricidad) se ajustan en la fuente: horas, días, precio de la electricidad, rendimiento.",
    "spots": {
     "optimize": {
      "n": "1 · Optimizar",
      "d": "Calcula una red mejorada y lista los cambios."
     },
     "saveload": {
      "n": "2 · Guardar / Cargar",
      "d": "Las redes quedan en la base de datos y se pueden abrir más tarde."
     },
     "props": {
      "n": "3 · Propiedades",
      "d": "Valores del nodo elegido y resultados calculados."
     },
     "optres": {
      "n": "Optimizado",
      "d": "Coste actual y optimizado al año, ahorro y, por elemento: parámetro, antes, después, motivo."
     },
     "node": {
      "n": "Nodo",
      "d": "Un clic en un nodo muestra sus valores a la derecha."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué vale para Nm y Ne?",
    "a": [
     "Número mayor = hilo más fino",
     "Número mayor = hilo más grueso",
     "Son iguales que dtex",
     "Solo valen para vidrio"
    ],
    "c": 0,
    "e": "Son sistemas indirectos (basados en longitud).",
    "sc": 0
   },
   {
    "q": "¿Qué entiende «Leer una designación»?",
    "a": [
     "p. ej. 167f48, 150D/48F, 2x167f48",
     "Solo números",
     "Solo Ne",
     "Números de artículo"
    ],
    "c": 0,
    "e": "Enter aplica valor, unidad, filamentos y cabos.",
    "sc": 1
   },
   {
    "q": "¿De qué depende el diámetro del filamento?",
    "a": [
     "Del título por filamento y la densidad del material",
     "Solo de los cabos",
     "Del color",
     "Del fabricante"
    ],
    "c": 0,
    "e": "Por eso eliges el material.",
    "sc": 1
   },
   {
    "q": "¿Qué significa la presión de equilibrio en la calculadora ROI?",
    "a": [
     "Hasta esa presión la boquilla Heberlein no gasta más aire que la de la competencia",
     "La presión máxima del compresor",
     "La presión tras 5 años",
     "La presión a la que se rompe la boquilla"
    ],
    "c": 0,
    "e": "También aparece en el resumen.",
    "sc": 2
   },
   {
    "q": "¿Cómo conectas dos nodos en la red de aire?",
    "a": [
     "«Conectar», luego primero el nodo de donde viene el aire y después el de destino",
     "Doble clic",
     "Con Ctrl+V",
     "No se puede"
    ],
    "c": 0,
    "e": "Esc cancela.",
    "sc": 4
   },
   {
    "q": "¿Qué muestra el anillo dorado tras «Optimizar»?",
    "a": [
     "Un elemento que debería cambiarse",
     "La fuente",
     "Un error en el dibujo",
     "La tubería más cara"
    ],
    "c": 0,
    "e": "La tabla da parámetro, antes, después y motivo.",
    "sc": 5
   }
  ],
  "app": {
   "as.compPressure": "Presión del compresor",
   "as.connect": "Conectar",
   "as.connectFrom": "Conectar: elegir inicio…",
   "as.connectFromHint": "Haz clic en el nodo del que viene el aire.",
   "as.connectTip": "Haz clic en el nodo de arriba y luego en el de abajo (Esc = cancelar)",
   "as.connectTo": "Conectar: elegir destino…",
   "as.connectToHint": "Ahora haz clic en el nodo al que fluye el aire.",
   "as.costNow": "Actual (anual)",
   "as.costOpt": "Optimizado (anual)",
   "as.count": "Número de boquillas",
   "as.cumDp": "ΔP acumulado (fuente → aquí)",
   "as.current": "Actual",
   "as.demand": "Demanda total",
   "as.example": "Ejemplo",
   "as.exampleTip": "Solo con una red vacía",
   "as.flowTotal": "Caudal (total)",
   "as.guideLow": "⚠️ Compresor a {set} bar – ¡INSUFICIENTE! Necesario: ≥{req} bar (faltan {deficit} bar). Pérdidas: {dp} bar (peor ruta). Sube la presión en la fuente.",
   "as.guideOk": "✅ Compresor a {set} bar – suficiente (margen: {margin} bar). Necesario: ≥{req} bar | pérdidas: {dp} bar (peor ruta). Caudal: ≥{flow} m³/h | depósito: ≥{tank} l.",
   "as.inletSet": "Presión de entrada",
   "as.innerD": "Diámetro interior",
   "as.jetName": "Nombre",
   "as.jetPressure": "Presión deseada",
   "as.kind.jet": "Boquilla",
   "as.kind.reducer": "Reductor",
   "as.kind.segment": "Tubería",
   "as.kind.source": "Fuente",
   "as.kind.split": "Derivación Y",
   "as.length": "Longitud",
   "as.minComp": "Caudal mín. compresor (+20 % reserva)",
   "as.nJets": "Boquillas",
   "as.node": "Nodo",
   "as.optTitle": "Red optimizada – anillo dorado = elemento cambiado",
   "as.optimize": "Optimizar",
   "as.optimized": "Optimizado",
   "as.param": "Parámetro",
   "as.reason": "Motivo",
   "as.recD": "Diámetro interior rec.",
   "as.receiver": "Depósito de aire",
   "as.reqP": "Presión de trabajo necesaria",
   "as.saveLoad": "Guardar / Cargar",
   "as.savings": "Ahorro / año",
   "as.segDp": "ΔP del tramo",
   "as.selectHint": "Selecciona un nodo del dibujo para cambiarlo.",
   "as.sourceInfo": "Nodo fuente – compresor / entrada principal. Las boquillas fijan la presión necesaria; la red suma sus pérdidas.",
   "as.splitInfo": "Derivación Y: reparte el caudal entre las ramas conectadas (sin pérdidas propias).",
   "as.title": "Red de aire comprimido",
   "as.undo": "Deshacer (Ctrl+Z)",
   "as.velocity": "Velocidad",
   "as.whatChange": "Qué hay que cambiar",
   "jr.addRow": "Añadir comparación",
   "jr.auto": "automático",
   "jr.bore": "Diámetro del orificio",
   "jr.breakeven": "Punto de equilibrio: {y} a.",
   "jr.calculate": "Calcular",
   "jr.chartTitle": "Coste de aire acumulado en el tiempo ({sym}, todas las posiciones)",
   "jr.compResult": "Resultado de la comparación",
   "jr.competitor": "Boquilla de la competencia",
   "jr.cost": "Coste del aire / Nm³",
   "jr.currency": "Moneda",
   "jr.dBreak": "Presión de equilibrio (Heberlein)",
   "jr.err.comp_diam": "Competencia: orificio de 0 a 10 mm.",
   "jr.err.hours": "Horas/año: entre 1 y 9000.",
   "jr.err.positions": "Posiciones: se requiere un entero positivo.",
   "jr.fromDb": "Desde la BD",
   "jr.general": "General",
   "jr.heberlein": "Boquilla Heberlein",
   "jr.holes": "Orificios de aire",
   "jr.hours": "Horas / año",
   "jr.jet": "Boquilla",
   "jr.jetA": "Boquilla A (actual)",
   "jr.jetB": "Boquilla B (nueva)",
   "jr.jetType": "Tipo de boquilla",
   "jr.kAir": "Ahorro de aire",
   "jr.kAmort": "Amortización",
   "jr.kInvest": "Inversión neta",
   "jr.kJetCost": "Coste total boquillas",
   "jr.kSaveDay": "Ahorro / día",
   "jr.kSaveYr": "Ahorro / año",
   "jr.label": "Etiqueta",
   "jr.manual": "Manual",
   "jr.multi": "Comparación múltiple",
   "jr.pdf": "Exportar PDF",
   "jr.placeholder": "Rellena los datos de la izquierda y pulsa Calcular →",
   "jr.positions": "Posiciones",
   "jr.pressure": "Presión de aire",
   "jr.price": "Precio boquilla Heberlein",
   "jr.pricePh": "Precio / boquilla (0 = en uso)",
   "jr.process": "Proceso",
   "jr.removeRow": "Quitar el último",
   "jr.reset": "Restablecer",
   "jr.result": "Resultado",
   "jr.sBreak": "Con el mismo consumo de aire que la boquilla de la competencia, la presión puede subir a {p} con una boquilla Heberlein.",
   "jr.sOne": "Aire ahorrado por boquilla y hora:",
   "jr.sYr": "Todas las boquillas por año:",
   "jr.single": "Una boquilla",
   "jr.title": "Calculadora ROI de boquillas",
   "jr.total": "Total",
   "jr.years": "años",
   "jr.yr": "a.",
   "nav./tools/air-supply": "Red de aire comprimido",
   "nav./tools/jet-roi": "Calculadora ROI de toberas",
   "nav./tools/yarn-count": "Conversor de título de hilo",
   "yc.bare": "números solos = {unit}",
   "yc.convert": "Convertir",
   "yc.copied": "Copiado",
   "yc.copy": "Copiar",
   "yc.designation": "DESIGNACIÓN",
   "yc.diameter": "Diámetro del filamento (µm)",
   "yc.dpfDen": "den por filamento (dpf)",
   "yc.dpfDtex": "dtex por filamento",
   "yc.fil": "Filamentos por cabo",
   "yc.filHint": "El título de la izquierda es por cabo. Con los filamentos y el número de cabos se obtienen los valores por filamento y el total (n × título simple, sin contracción por torsión).",
   "yc.filTitle": "Filamentos y cabos",
   "yc.material": "Material (para el diámetro)",
   "yc.nFil": "{n} filamentos",
   "yc.nPly": "{n} cabos",
   "yc.notaBad": "No entendido – escríbelo como 167f48, 150D/48F o 2x167f48.",
   "yc.notaHint": "Rellena arriba valor, unidad, filamentos y cabos.",
   "yc.notaPh": "p. ej. 167f48, 150D/48F, 2x167f48, 78f68x2 – pulsa Intro",
   "yc.pickTip": "Clic: usar como valor de partida",
   "yc.ply": "Cabos (n veces)",
   "yc.positive": "Introduce un número mayor que 0.",
   "yc.readAs": "Leído como {what} – pulsa Intro para usarlo.",
   "yc.readNotation": "LEER UNA DESIGNACIÓN",
   "yc.taken": "Aplicado.",
   "yc.title": "Conversor de título de hilo",
   "yc.totalDen": "den total",
   "yc.totalDtex": "dtex total",
   "yc.totalFil": "Filamentos totales",
   "yc.totalNe": "Ne total",
   "yc.totalNm": "Nm total",
   "yc.valuePh": "Valor, p. ej. 167"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "小型计算器",
   "lead": "三个快速得出答案的工具：纱线细度换算（dtex、den、Nm、Ne……）、喷嘴投资回报计算器（Heberlein 喷嘴是否划算？）以及压缩空气管网（压力能否到达最后一个喷嘴？）。共六个场景，含练习。",
   "note": "这里的纱线细度换算与 TrippleT 使用相同规则。投资回报计算器使用虚构的演示喷嘴和近似公式（不含数据库中的实测值）。压缩空气管网显示一个虚构示例和固定的演示数字——物理计算只由 TrippleT 完成。不要根据这些演示数值向客户作出承诺。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置：会在这里说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习——不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT Web 中可用",
   "nowCopied": "已复制「{v}」——在 TrippleT 中它现在在剪贴板里。",
   "nowPicked": "{u} 现在是起始值。",
   "nowDensity": "密度决定单丝直径。",
   "nowTaken": "已采用：数值、单位、单丝数和股数已填到上方。",
   "nowYcStart": "输入一个数值（例如 167）并选择单位。然后点击另一个单位。",
   "nowNotaStart": "在下方「读取纱线标注」中输入「2x167f48」并按回车。",
   "nowTabSingle": "一个竞品喷嘴对比一个 Heberlein 喷嘴。",
   "nowTabMulti": "多组喷嘴 A 对比喷嘴 B，例如按纱线。",
   "nowManual": "手动输入：自己填写孔径和气孔数——用于不在数据库中的喷嘴。",
   "nowCurrency": "已切换货币——空气价格和喷嘴价格采用该货币的默认值。",
   "nowPdf": "在 TrippleT 中，你现在会得到包含所有数字和图表的 PDF 报告。",
   "nowCalc": "每年节省 {s}，回收期 {y} 年（演示）。",
   "nowRoiStart": "例如修改竞品喷嘴的压力，然后点击「计算」。",
   "nowMulti": "每行的节省和投资，下方为合计。",
   "nowMultiStart": "每行选择喷嘴 A 和喷嘴 B，然后点击「计算」。",
   "nowAdd": "在 TrippleT 中，图上现在会出现一个新的「{k}」节点。",
   "nowSaveLoad": "管网保存在数据库中，可以再次加载。",
   "nowConnected": "已连接——空气沿箭头方向流动。",
   "nowEnough": "压力足够——绿色。",
   "nowTooLow": "压力不足——喷嘴色条变为红色。",
   "optReason": "流速过高（演示）",
   "nowOpt": "金色圆环 = 已修改的元素。表格说明改了什么以及原因。",
   "nowAirStart": "点击气源并把压缩机压力设为 7 bar——或连接两个节点。",
   "nowOptStart": "点击「优化」。"
  },
  "scenes": [
   {
    "k": "细度",
    "title": "纱线细度换算（练习）",
    "text": "以一个单位输入数值——TrippleT 会立即显示所有其他单位：dtex、den、tex、Nm、Ne 等。",
    "steps": [
     "输入数值。",
     "选择单位。",
     "点击另一个单位，从那里继续换算。"
    ],
    "tip": "直接制（dtex、den、tex）随纱线变粗而增大；Nm 和 Ne 是间接制：数字越大 = 纱线越细。浏览器会记住你上次的输入。",
    "spots": {
     "value": {
      "n": "1 · 数值",
      "d": "大于 0 的数字。"
     },
     "unit": {
      "n": "2 · 单位",
      "d": "你的数值所用的单位——附简短定义。"
     },
     "tiles": {
      "n": "3 · dtex 和 den",
      "d": "最常用的两个，以大字显示。点击 = 作为起始值，「复制」= 复制到剪贴板。"
     },
     "list": {
      "n": "4 · 其他所有单位",
      "d": "tex、ktex、mtex、Nm、Ne、NeK、NeL、Run、grain/yd——同样可点击和复制。"
     }
    }
   },
   {
    "k": "单丝",
    "title": "单丝、股数与纱线标注（练习）",
    "text": "根据单丝数和股数，TrippleT 计算每根单丝的数值和合计。它还能读取「167f48」或「2x167f48」这样的纱线标注。",
    "steps": [
     "输入每根纱单丝数和股数。",
     "选择材料以计算单丝直径。",
     "或在下方输入标注并按回车。"
    ],
    "tip": "合计 = n × 单纱细度，不含捻缩。",
    "spots": {
     "fil": {
      "n": "1 · 单丝",
      "d": "每根纱的单丝数。得出每根单丝的 dtex 和 den。"
     },
     "material": {
      "n": "2 · 材料",
      "d": "密度（例如 PES 1.38 g/cm³）决定单丝直径（µm）。"
     },
     "desig": {
      "n": "3 · 规格标注",
      "d": "完整的写法，例如「dtex 167 f48 · 150.3 den / 48 f」。"
     },
     "nota": {
      "n": "4 · 读取标注",
      "d": "可识别例如 167f48、150D/48F、2x167f48、78f68x2。回车后全部填到上方。"
     },
     "bare": {
      "n": "5 · 无单位数字",
      "d": "未写单位时采用哪个单位（例如「300/96」）。"
     }
    }
   },
   {
    "k": "ROI",
    "title": "喷嘴投资回报：Heberlein 喷嘴是否划算？（练习）",
    "text": "计算器比较竞品喷嘴与 Heberlein 喷嘴的耗气量，并据此算出所有位置的节省和回收期。",
    "steps": [
     "常规：工艺、位置数、小时数、货币、空气价格、喷嘴价格。",
     "填写两个喷嘴。",
     "「计算」——需要时「导出 PDF」。"
    ],
    "tip": "数据库中的 Heberlein 喷嘴如有实测耗气值就采用实测值；否则以及手动输入时，TrippleT 用孔径、气孔数和压力近似计算。给客户的数字务必核实。",
    "spots": {
     "general": {
      "n": "1 · 常规",
      "d": "位置数、每年运行小时、货币、每 Nm³ 空气成本和喷嘴价格。货币会设置默认值。"
     },
     "competitor": {
      "n": "2 · 竞品喷嘴",
      "d": "类型、孔径、气孔数和压力（bar 或 PSI）。"
     },
     "heberlein": {
      "n": "3 · Heberlein 喷嘴",
      "d": "从数据库选择（自动填入孔径）或手动输入。列表与所选工艺匹配。"
     },
     "calc": {
      "n": "4 · 计算",
      "d": "检查输入并显示关键指标、图表和简短总结。"
     },
     "pdf": {
      "n": "5 · PDF",
      "d": "包含所有输入、结果和图表的报告。"
     },
     "kpis": {
      "n": "结果",
      "d": "每天和每年的节省、喷嘴成本、回收期、节气百分比以及平衡压力：在此压力以下，Heberlein 喷嘴的耗气量不超过竞品。图表显示 5 年内的成本。"
     }
    }
   },
   {
    "k": "比较",
    "title": "多喷嘴比较（练习）",
    "text": "在「多喷嘴比较」标签页中，可以把多组并列：现用喷嘴 A 对比新喷嘴 B，例如针对不同纱线——每组有自己的位置数、小时数和压力。",
    "steps": [
     "每行填写标签、位置数、小时数。",
     "喷嘴 A 和喷嘴 B 的压力和价格。",
     "「计算」——每行结果和合计。"
    ],
    "tip": "价格 0 = 已有该喷嘴。投资 =（B 价格 − A 价格）× 位置数。",
    "spots": {
     "tabs": {
      "n": "1 · 标签页",
      "d": "单个喷嘴或多喷嘴比较。"
     },
     "rows": {
      "n": "2 · 行",
      "d": "每行一组比较。"
     },
     "add": {
      "n": "3 · 添加比较",
      "d": "新增一行；「移除最后一个」删除最后一行。"
     },
     "calc": {
      "n": "4 · 计算",
      "d": "每行及合计的节气、节省、投资和回收期。"
     },
     "multires": {
      "n": "结果",
      "d": "下方合计是所有行的决策依据。"
     }
    }
   },
   {
    "k": "压缩空气",
    "title": "压缩空气管网：压力够吗？（练习）",
    "text": "从气源（压缩机）经管道和分支画到喷嘴。每次修改时，TrippleT 都会计算压力损失，并告诉你压缩机压力是否足够。",
    "steps": [
     "添加节点（或在空管网上点「示例」）。",
     "用「连接节点」连接 气源 → 管道 → …… → 喷嘴。",
     "点击节点并填写数值。"
    ],
    "tip": "右键节点：重命名、复制、删除；右键连接：删除。管道内径为 0 = 由 TrippleT 推荐一个（★）。",
    "spots": {
     "add": {
      "n": "1 · 节点",
      "d": "气源、管道、Y 型分支、变径、喷嘴。"
     },
     "guide": {
      "n": "2 · 结果",
      "d": "绿色：压力足够且有余量。红色：不足——显示差额和最不利路径上的管路损失。"
     },
     "drawing": {
      "n": "3 · 图",
      "d": "拖动节点（对齐网格），滚轮缩放。喷嘴上的色条显示其压力是否足够。"
     },
     "connect": {
      "n": "4 · 连接",
      "d": "先点空气来自的节点，再点空气流向的节点。Esc 取消。"
     },
     "node": {
      "n": "节点",
      "d": "气源：压缩机压力、需求、余量、储气罐。管道：长度、直径、弯头、流速、ΔP。喷嘴：数量、类型、所需压力。"
     }
    }
   },
   {
    "k": "优化",
    "title": "优化、成本与保存",
    "text": "「优化」会找出让所有喷嘴获得足够压力所需的修改，并显示修改前后的运行成本。",
    "steps": [
     "点击「优化」。",
     "查看改了什么以及原因（金色圆环）。",
     "用「保存 / 加载」保存管网。"
    ],
    "tip": "可同时在多个标签页中打开多个管网；双击标签页可重命名。运行成本（电费）在气源处设置：小时、天数、电价、效率。",
    "spots": {
     "optimize": {
      "n": "1 · 优化",
      "d": "计算改进后的管网并列出修改。"
     },
     "saveload": {
      "n": "2 · 保存 / 加载",
      "d": "管网保存在数据库中，以后可以再次打开。"
     },
     "props": {
      "n": "3 · 属性",
      "d": "所选节点的数值和计算结果。"
     },
     "optres": {
      "n": "已优化",
      "d": "当前与优化后的年成本、节省，以及每个元素：参数、原值、新值、原因。"
     },
     "node": {
      "n": "节点",
      "d": "点击节点，右侧显示其数值。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Nm 和 Ne 有什么特点？",
    "a": [
     "数字越大 = 纱线越细",
     "数字越大 = 纱线越粗",
     "与 dtex 相同",
     "只适用于玻璃纤维"
    ],
    "c": 0,
    "e": "它们是间接制（基于长度）。",
    "sc": 0
   },
   {
    "q": "「读取纱线标注」能识别什么？",
    "a": [
     "例如 167f48、150D/48F、2x167f48",
     "只能是纯数字",
     "只有 Ne",
     "物料编号"
    ],
    "c": 0,
    "e": "回车会采用数值、单位、单丝数和股数。",
    "sc": 1
   },
   {
    "q": "单丝直径取决于什么？",
    "a": [
     "每根单丝的细度和材料密度",
     "只取决于股数",
     "颜色",
     "生产商"
    ],
    "c": 0,
    "e": "所以要选择材料。",
    "sc": 1
   },
   {
    "q": "投资回报计算器中的平衡压力是什么意思？",
    "a": [
     "在此压力以下，Heberlein 喷嘴的耗气量不超过竞品",
     "压缩机最高压力",
     "5 年后的压力",
     "喷嘴破裂的压力"
    ],
    "c": 0,
    "e": "它也出现在总结中。",
    "sc": 2
   },
   {
    "q": "在压缩空气管网中如何连接两个节点？",
    "a": [
     "点「连接节点」，先点空气来自的节点，再点目标节点",
     "双击",
     "用 Ctrl+V",
     "无法连接"
    ],
    "c": 0,
    "e": "Esc 取消。",
    "sc": 4
   },
   {
    "q": "「优化」后的金色圆环表示什么？",
    "a": [
     "应修改的元素",
     "气源",
     "图中的错误",
     "最贵的管道"
    ],
    "c": 0,
    "e": "表格列出参数、原值、新值和原因。",
    "sc": 5
   }
  ],
  "app": {
   "as.compPressure": "压缩机压力",
   "as.connect": "连接节点",
   "as.connectFrom": "连接：选择起点…",
   "as.connectFromHint": "点击空气流出的节点。",
   "as.connectTip": "先点上游节点，再点下游节点（Esc = 取消）",
   "as.connectTo": "连接：选择终点…",
   "as.connectToHint": "再点击空气流入的节点。",
   "as.costNow": "当前（每年）",
   "as.costOpt": "优化后（每年）",
   "as.count": "喷嘴数量",
   "as.cumDp": "累计 ΔP（气源 → 此处）",
   "as.current": "当前",
   "as.demand": "总需求流量",
   "as.example": "示例",
   "as.exampleTip": "仅限空管网",
   "as.flowTotal": "流量（总）",
   "as.guideLow": "⚠️ 压缩机设为 {set} bar – 不足！所需：≥{req} bar（缺 {deficit} bar）。管路损失：{dp} bar（最差路径）。请提高气源压力。",
   "as.guideOk": "✅ 压缩机设为 {set} bar – 足够（余量 {margin} bar）。所需：≥{req} bar | 管路损失：{dp} bar（最差路径）。流量：≥{flow} m³/h | 储气罐：≥{tank} l。",
   "as.inletSet": "入口压力",
   "as.innerD": "内径",
   "as.jetName": "喷嘴名称",
   "as.jetPressure": "期望喷嘴压力",
   "as.kind.jet": "喷嘴",
   "as.kind.reducer": "变径",
   "as.kind.segment": "管道",
   "as.kind.source": "气源",
   "as.kind.split": "Y 型分支",
   "as.length": "长度",
   "as.minComp": "压缩机最小排量（+20% 余量）",
   "as.nJets": "喷嘴",
   "as.node": "节点",
   "as.optTitle": "优化后的管网 – 金色圈 = 已修改元素",
   "as.optimize": "优化",
   "as.optimized": "优化",
   "as.param": "参数",
   "as.reason": "原因",
   "as.recD": "推荐内径",
   "as.receiver": "储气罐",
   "as.reqP": "所需工作压力",
   "as.saveLoad": "保存 / 加载",
   "as.savings": "每年节省",
   "as.segDp": "管段 ΔP",
   "as.selectHint": "在图中选择节点进行修改。",
   "as.sourceInfo": "气源节点 – 压缩机 / 主进气口。喷嘴决定所需压力，管网在此基础上增加损失。",
   "as.splitInfo": "Y 型分支：将流量分配给连接的支路（自身无损失）。",
   "as.title": "压缩空气管网",
   "as.undo": "撤销 (Ctrl+Z)",
   "as.velocity": "流速",
   "as.whatChange": "需要修改的内容",
   "jr.addRow": "添加比较",
   "jr.auto": "自动填写",
   "jr.bore": "孔径",
   "jr.breakeven": "盈亏平衡：{y} 年",
   "jr.calculate": "计算",
   "jr.chartTitle": "累计空气成本随时间变化（{sym}，全部锭位）",
   "jr.compResult": "比较结果",
   "jr.competitor": "竞品喷嘴",
   "jr.cost": "空气成本 / Nm³",
   "jr.currency": "货币",
   "jr.dBreak": "盈亏平衡气压（Heberlein）",
   "jr.err.comp_diam": "竞品：孔径必须为 0–10 mm。",
   "jr.err.hours": "小时/年：必须为 1–9000。",
   "jr.err.positions": "锭位数：需要正整数。",
   "jr.fromDb": "从数据库选择",
   "jr.general": "常规",
   "jr.heberlein": "Heberlein 喷嘴",
   "jr.holes": "气孔数",
   "jr.hours": "小时 / 年",
   "jr.jet": "喷嘴",
   "jr.jetA": "喷嘴 A（现状）",
   "jr.jetB": "喷嘴 B（新）",
   "jr.jetType": "喷嘴型号",
   "jr.kAir": "节气",
   "jr.kAmort": "回收期",
   "jr.kInvest": "净投资",
   "jr.kJetCost": "喷嘴总成本",
   "jr.kSaveDay": "节省 / 天",
   "jr.kSaveYr": "节省 / 年",
   "jr.label": "标签",
   "jr.manual": "手动输入",
   "jr.multi": "多喷嘴比较",
   "jr.pdf": "导出 PDF",
   "jr.placeholder": "填写左侧所有输入，然后点击“计算 →”",
   "jr.positions": "锭位数",
   "jr.pressure": "气压",
   "jr.price": "Heberlein 喷嘴价格",
   "jr.pricePh": "单价（0 = 已有）",
   "jr.process": "工艺",
   "jr.removeRow": "移除最后一个",
   "jr.reset": "重置",
   "jr.result": "结果",
   "jr.sBreak": "在与竞品喷嘴耗气量相同的情况下，使用 Heberlein 喷嘴可将气压提高到 {p}。",
   "jr.sOne": "每个喷嘴每小时节气：",
   "jr.sYr": "全部喷嘴每年：",
   "jr.single": "单个喷嘴",
   "jr.title": "喷嘴投资回报计算器",
   "jr.total": "合计",
   "jr.years": "年",
   "jr.yr": "年",
   "nav./tools/air-supply": "压缩空气管网",
   "nav./tools/jet-roi": "喷嘴投资回报计算器",
   "nav./tools/yarn-count": "纱线细度换算",
   "yc.bare": "纯数字 = {unit}",
   "yc.convert": "换算",
   "yc.copied": "已复制",
   "yc.copy": "复制",
   "yc.designation": "规格标注",
   "yc.diameter": "单丝直径 (µm)",
   "yc.dpfDen": "每根单丝 den (dpf)",
   "yc.dpfDtex": "每根单丝 dtex",
   "yc.fil": "每根纱单丝数",
   "yc.filHint": "左侧细度为单根纱。结合单丝数和股数可得每根单丝的值及总值（n × 单根细度，不计加捻收缩）。",
   "yc.filTitle": "单丝与股数",
   "yc.material": "材料（用于直径）",
   "yc.nFil": "{n} 根单丝",
   "yc.nPly": "{n} 股",
   "yc.notaBad": "无法识别 – 请写成 167f48、150D/48F 或 2x167f48。",
   "yc.notaHint": "自动填入上方的数值、单位、单丝数和股数。",
   "yc.notaPh": "例如 167f48、150D/48F、2x167f48、78f68x2 – 按回车",
   "yc.pickTip": "点击：作为起始值",
   "yc.ply": "股数（n 股）",
   "yc.positive": "请输入大于 0 的数。",
   "yc.readAs": "识别为 {what} – 按回车使用。",
   "yc.readNotation": "读取纱线标注",
   "yc.taken": "已采用。",
   "yc.title": "纱线细度换算",
   "yc.totalDen": "总 den",
   "yc.totalDtex": "总 dtex",
   "yc.totalFil": "单丝总数",
   "yc.totalNe": "总 Ne",
   "yc.totalNm": "总 Nm",
   "yc.valuePh": "数值，例如 167"
  }
 }
};
