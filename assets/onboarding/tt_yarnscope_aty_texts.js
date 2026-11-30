window.TEXTS = {
 "de": {
  "ui": {
   "eyebrow": "Knowledge Base · Arbeiten mit TrippleT",
   "h1": "YarnScope ATY: Schlingen sichtbar machen",
   "lead": "Bei luftblastexturiertem Garn (ATY) zeigt YarnScope die Schlingen: wie viele, wie hoch, wie lang, wie gleichmässig. Im Reiter «YarnScope ATY» siehst du die Verteilung, ein Bild des Garns als Garnspiegel, Gewebe oder Gestrick und den Vergleich mehrerer Versuche. Fünf Szenen mit Übungen.",
   "note": "Nachgebaute Ansicht mit einem erfundenen Signal; Erkennung, Klassen und Radar sind nur angedeutet. Nichts wird gespeichert.",
   "scenes": "Szenen",
   "clickHint": "Klicke auf eine Stelle in der Ansicht: Sie wird hier erklärt.",
   "explainKicker": "Erklärung",
   "steps": "So geht's",
   "demo": "Übung – nichts wird gespeichert",
   "restart": "↻ Szene neu starten",
   "tryWeb": "Geht nur in TrippleT Web",
   "loopsT": "Schlingen",
   "loopsD": "Schlingen drücken das Signal nur nach oben – kurze, steile Spitzen.",
   "coreT": "Kern",
   "coreD": "Der Kern ist die untere Hülle des Signals, nicht der Mittelwert.",
   "classT": "Klassen",
   "classD": "Dickstellen (Di) und Dünnstellen (Dü), je nach Höhe und Länge.",
   "nowDistStart": "Klicke links einen Versuch an und wechsle das Merkmal.",
   "nowDist": "Analysiert – Verteilung und Kennzahlen pro 100 m.",
   "nowFeature": "Gleiche Schlingen, anderes Merkmal.",
   "nowViewsStart": "Wechsle zwischen Garnspiegel, Gewebe und Gestrick und blende Klassen aus.",
   "now_mirror": "Garnspiegel: das Garn in Reihen zu 200 mm.",
   "now_fabric": "Gewebe: das ganze Garn in Bänder geschnitten – so würde es im Stoff wirken.",
   "now_knitted": "Gestrick: das Garn als Maschen in Reihen zu 400 mm.",
   "nowClass": "Die Klasse ist ein- oder ausgeblendet.",
   "nowCompareStart": "Hake links zwei oder drei Versuche an und klicke «Vergleichen».",
   "nowTicked": "{n} Versuch(e) angehakt.",
   "tickFirst": "Keine Versuche angehakt (links in der Liste anhaken).",
   "nowRadar": "Der Fingerabdruck: Klicke auf einen Achsennamen für die Erklärung.",
   "saveD": "Speichert die Kern-Analyse (wie im Vergleich) in die Laborwerte ATYoMat. Ab Zugriffsstufe 2.",
   "nowSaved": "Gespeichert – die Werte stehen im Reiter ATYoMat.",
   "batchD": "Wertet mehrere ATY-Versuche nacheinander aus und speichert sie.",
   "coloursD": "Farbe und Sichtbarkeit jeder Klasse merkt sich dein Browser.",
   "nowReset": "Farben zurückgesetzt.",
   "autoD": "Neue ATY-Messdateien analysiert der Server wie bei DTY selbst und meldet es in der Glocke."
  },
  "scenes": [
   {
    "k": "Was ist anders?",
    "title": "ATY: Schlingen statt Knoten",
    "text": "ATY-Garn hat Schlingen, die aus dem Kern herausragen. Darum misst YarnScope hier nicht Knoten, sondern Schlingen relativ zum Kern. Klicke auf die Nummern.",
    "steps": [
     "Show Experiment einer ATY-Serie öffnen.",
     "Reiter «YarnScope ATY» wählen (erscheint nur mit Messdateien).",
     "Versuch anklicken."
    ],
    "tip": "Für DTY gibt es ein eigenes Tutorial «YarnScope DTY».",
    "spots": {
     "signal": {
      "n": "1 · Signal und Kern",
      "d": "Blau das Rohsignal, grün der Kern. Der Kern ist ein gleitendes 10. Perzentil über 40 mm – Schlingen ziehen das Signal nur nach oben."
     },
     "loops": {
      "n": "2 · Schlingen",
      "d": "Spitzen über dem Kern. Gezählt, gemessen in Höhe und Länge."
     },
     "core": {
      "n": "3 · Kern",
      "d": "Die untere Hülle = der eigentliche Garnkörper. Seine Schwankung ist der Kern-CV."
     },
     "classes": {
      "n": "4 · Klassen",
      "d": "Dickstellen (Di) und Dünnstellen (Dü) in Stufen nach Höhe (10/20/30 %) und Länge (1/2/3 mm)."
     }
    }
   },
   {
    "k": "Verteilung",
    "title": "Versuchsliste und Verteilung (Übung)",
    "text": "Links: Klick = analysieren, Haken = für den Vergleich. Rechts die Verteilung der Schlingen nach einem Merkmal, getrennt in Kurzhocker und Langwellen.",
    "steps": [
     "Versuch anklicken.",
     "Merkmal wählen: Länge, Höhe oder Fläche.",
     "Kennzahlen pro 100 m lesen."
    ],
    "tip": "Kurzhocker = typische Schlinge oder Knoten des ATY-Prozesses. Langwelle = über längere Strecke etwas dicker, oft durch schwankende Spannung oder Luft.",
    "spots": {
     "list": {
      "n": "1 · Versuchsliste",
      "d": "Klick = analysieren, Haken = für den Vergleich. Status wie bei DTY."
     },
     "feature": {
      "n": "2 · Merkmal",
      "d": "Länge [mm], Höhe [µm] oder Fläche [µm·mm] der Schlingen."
     },
     "bins": {
      "n": "3 · Bin 1 und Bin 2",
      "d": "Blau: Kurzhocker (kurz, steil). Orange: Langwellen (lang, flach)."
     },
     "cards": {
      "n": "4 · Kennzahlen",
      "d": "Anzahl und mittlere Länge/Höhe pro Bin, pro 100 m Garn."
     }
    }
   },
   {
    "k": "Garnbild",
    "title": "Garnspiegel, Gewebe, Gestrick (Übung)",
    "text": "Drei Bilder zeigen, wie das Garn aussieht und wie es im Stoff wirken würde. Dick- und Dünnstellen sind farbig. Blende Klassen ein und aus.",
    "steps": [
     "Ansicht wählen.",
     "Start, Reihen, Bänder oder Maschenreihen einstellen.",
     "Klassen an- oder abhaken, um nur bestimmte Stellen zu sehen."
    ],
    "tip": "Das Gewebe-Bild zeigt schnell, ob Fehlstellen gehäuft auftreten – sie bilden dann Streifen.",
    "spots": {
     "views": {
      "n": "1 · Ansicht",
      "d": "Garnspiegel (Reihen zu 200 mm), Gewebe (das ganze Garn in Bändern), Gestrick (Maschenreihen zu 400 mm)."
     },
     "controls": {
      "n": "2 · Einstellungen",
      "d": "Start [m], Reihen, Bänder, Maschenreihen – je nach Ansicht."
     },
     "classes": {
      "n": "3 · Klassen",
      "d": "Farbe und Sichtbarkeit pro Klasse. Grau = keine Klasse."
     },
     "rule": {
      "n": "4 · Regel",
      "d": "Erste Ziffer = Höhenstufe, zweite = Längenstufe."
     }
    }
   },
   {
    "k": "Vergleich",
    "title": "Versuche vergleichen: der Fingerabdruck (Übung)",
    "text": "Hake Versuche an und starte den Vergleich. Der Fingerabdruck zeigt fünf Eigenschaften der Schlingen auf einen Blick. Klicke auf die Achsennamen.",
    "steps": [
     "Versuche links anhaken.",
     "«Vergleichen».",
     "Fingerabdruck lesen; im echten Reiter folgen Tabellen, Signal & Kern und Histogramme."
    ],
    "tip": "«Wie wird das berechnet?» im echten Reiter erklärt Kern, Abstände, relative Höhe und die anderen Kennzahlen.",
    "spots": {
     "tick": {
      "n": "1 · Anhaken",
      "d": "Haken setzen = Versuch kommt in den Vergleich."
     },
     "run": {
      "n": "2 · Vergleichen",
      "d": "Rechnet die Kern-Analyse für alle angehakten Versuche."
     },
     "radar": {
      "n": "Garn-Fingerabdruck",
      "d": "Fünf Achsen: Volumen, Häufigkeit, Charakter, Gleichmässigkeit, Ausreisser. Jede Farbe ein Versuch."
     },
     "ax_volume": {
      "n": "Volumen",
      "d": "wie bauschig das Garn insgesamt wirkt; hoch = viel zusätzliches Volumen durch Schlingen."
     },
     "ax_frequency": {
      "n": "Häufigkeit",
      "d": "wie viele Schlingen pro Meter; hoch = dicht gepackt."
     },
     "ax_character": {
      "n": "Charakter",
      "d": "Mischung der Schlingenarten; hoch = meist kurze, spitze Schlingen, tief = meist lange, flache."
     },
     "ax_evenness": {
      "n": "Gleichmässigkeit",
      "d": "wie regelmässig die Schlingen verteilt sind; hoch = gleichmässig, tief = gehäuft mit Lücken."
     },
     "ax_outliers": {
      "n": "Ausreisser",
      "d": "wie extrem die grössten Schlingen im Vergleich zu einer typischen sind."
     }
    }
   },
   {
    "k": "Speichern",
    "title": "Speichern, Batch und Farben",
    "text": "Gespeichert wird die Kern-Analyse in die Laborwerte ATYoMat. Viele Versuche wertet der Batch aus; neue Messdateien analysiert der Server selbst.",
    "steps": [
     "«In DB speichern» (ab Zugriffsstufe 2).",
     "Für viele Versuche den Batch nehmen.",
     "Klassen-Farben nach Wunsch einstellen – oder zurücksetzen."
    ],
    "tip": "Wie Messdateien entstehen, zeigt das Tutorial «Messen + YarnScope Live».",
    "spots": {
     "save": {
      "n": "1 · In DB speichern",
      "d": "Kern-Analyse nach ATYoMat."
     },
     "batch": {
      "n": "2 · Batch",
      "d": "Mehrere Versuche nacheinander, wie bei DTY."
     },
     "colours": {
      "n": "3 · Farben / Sichtbarkeit",
      "d": "Gilt nur für dich, gespeichert im Browser."
     },
     "auto": {
      "n": "4 · Automatisch",
      "d": "Neue, ruhende Messdateien werden selbst analysiert – vorhandene Analysen nie überschrieben."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "Was misst YarnScope bei ATY hauptsächlich?",
    "a": [
     "Schlingen relativ zum Kern",
     "Knoten pro Meter",
     "Farbe",
     "Spulengewicht"
    ],
    "c": 0,
    "e": "Schlingen ziehen das Signal nach oben; der Kern ist die untere Hülle.",
    "sc": 0
   },
   {
    "q": "Was ist der Kern?",
    "a": [
     "Die untere Hülle des Signals",
     "Der Mittelwert aller Punkte",
     "Die höchste Schlinge",
     "Die Spule"
    ],
    "c": 0,
    "e": "Gleitendes 10. Perzentil über 40 mm.",
    "sc": 0
   },
   {
    "q": "Was bedeutet Bin 2 (Langwelle)?",
    "a": [
     "Über längere Strecke etwas dicker",
     "Eine kurze, steile Schlinge",
     "Eine Dünnstelle",
     "Ein Messfehler"
    ],
    "c": 0,
    "e": "Oft durch schwankende Spannung oder Luft.",
    "sc": 1
   },
   {
    "q": "Welches Bild zeigt das ganze Garn in Bändern, wie im Stoff?",
    "a": [
     "Gewebe",
     "Garnspiegel",
     "Verteilung",
     "Radar"
    ],
    "c": 0,
    "e": "Häufungen werden dort als Streifen sichtbar.",
    "sc": 2
   },
   {
    "q": "Wie kommt ein Versuch in den Vergleich?",
    "a": [
     "Haken in der Versuchsliste setzen",
     "Doppelklick",
     "Rechtsklick",
     "Er ist immer dabei"
    ],
    "c": 0,
    "e": "Klick = analysieren, Haken = vergleichen.",
    "sc": 3
   },
   {
    "q": "Wohin speichert «In DB speichern» bei ATY?",
    "a": [
     "In die Laborwerte ATYoMat",
     "Nach DTYoMat",
     "In die Notizen",
     "Nirgends"
    ],
    "c": 0,
    "e": "Gespeichert wird die Kern-Analyse.",
    "sc": 4
   }
  ],
  "app": {
   "aty.axis.character": "Charakter",
   "aty.axis.evenness": "Gleichmässigkeit",
   "aty.axis.frequency": "Häufigkeit",
   "aty.axis.outliers": "Ausreisser",
   "aty.axis.volume": "Volumen",
   "aty.bin1": "Bin 1 (Kurzhocker)",
   "aty.bin2": "Bin 2 (Langwelle)",
   "aty.clsRule": "Erste Ziffer = Höhenstufe (10 / 20 / 30 % über oder unter dem Mittel), zweite Ziffer = Längenstufe (1 / 2 / 3 mm).",
   "aty.cmp.core": "Kern",
   "aty.cmp.fingerprint": "Garn-Fingerabdruck",
   "aty.cmp.how": "Wie wird das berechnet?",
   "aty.cmp.raw": "Rohsignal",
   "aty.cmp.run": "Vergleichen",
   "aty.colours": "Farben / Sichtbarkeit",
   "aty.ctl.bands": "Bänder",
   "aty.ctl.rows": "Gestrick-Reihen",
   "aty.ctl.start_m": "Start [m]",
   "aty.ctl.turns": "Zeilen",
   "aty.fam.di": "Dickstellen (Di)",
   "aty.fam.due": "Dünnstellen (Dü)",
   "aty.feature": "Merkmal:",
   "aty.feature.F01_length_mm": "Länge [mm]",
   "aty.feature.F02_height_um": "Höhe [µm]",
   "aty.feature.F03_area_um_mm": "Fläche [µm·mm]",
   "aty.listHint": "Klick = analysieren · Haken = vergleichen",
   "aty.m.N_B1": "Kurzhocker",
   "aty.m.N_B2": "Langwellen",
   "aty.per100m": "pro 100 m",
   "aty.pick": "Einen Versuch mit TDMS-Datei anklicken, um ihn zu analysieren.",
   "aty.resetColours": "Farben zurücksetzen",
   "aty.title": "YarnScope ATY",
   "aty.view.compare": "Vergleich",
   "aty.view.dist": "Verteilung",
   "aty.view.fabric": "Gewebe",
   "aty.view.knitted": "Gestrick",
   "aty.view.mirror": "Garnspiegel",
   "tab.atyomat": "ATYoMat",
   "ys.analysed": "analysiert",
   "ys.noFile": "keine TDMS-Datei",
   "ys.notAnalysed": "Datei, nicht analysiert",
   "ys.save": "In DB speichern",
   "ysb.title": "Batch-Analyse"
  }
 },
 "en": {
  "ui": {
   "eyebrow": "Knowledge Base · Working with TrippleT",
   "h1": "YarnScope ATY: making loops visible",
   "lead": "For air-textured yarn (ATY) YarnScope shows the loops: how many, how high, how long, how even. In the «YarnScope ATY» tab you see the distribution, a picture of the yarn as Garnspiegel, fabric or knit and the comparison of several trials. Five scenes with practice.",
   "note": "Re-drawn screen with an invented signal; detection, classes and radar are only sketched. Nothing is saved.",
   "scenes": "Scenes",
   "clickHint": "Click a part of the screen: it is explained here.",
   "explainKicker": "Explanation",
   "steps": "How to",
   "demo": "Practice – nothing is saved",
   "restart": "↻ Restart scene",
   "tryWeb": "Only works in TrippleT Web",
   "loopsT": "Loops",
   "loopsD": "Loops only push the signal up – short, steep peaks.",
   "coreT": "Core",
   "coreD": "The core is the lower envelope of the signal, not the mean.",
   "classT": "Classes",
   "classD": "Thick places (Di) and thin places (Dü), by height and length.",
   "nowDistStart": "Click a trial on the left and change the feature.",
   "nowDist": "Analysed – distribution and figures per 100 m.",
   "nowFeature": "Same loops, another feature.",
   "nowViewsStart": "Switch between Garnspiegel, fabric and knit and hide classes.",
   "now_mirror": "Garnspiegel: the yarn in rows of 200 mm.",
   "now_fabric": "Fabric: the whole yarn cut into bands – as it would look in the fabric.",
   "now_knitted": "Knitted: the yarn as stitches in rows of 400 mm.",
   "nowClass": "The class is shown or hidden.",
   "nowCompareStart": "Tick two or three trials on the left and click «Run comparison».",
   "nowTicked": "{n} trial(s) ticked.",
   "tickFirst": "No trials ticked (tick them in the list on the left).",
   "nowRadar": "The fingerprint: click an axis name for the explanation.",
   "saveD": "Saves the core analysis (as in Compare) to the ATYoMat lab values. Access level 2 or higher.",
   "nowSaved": "Saved – the values are in the ATYoMat tab.",
   "batchD": "Analyses several ATY trials one after the other and saves them.",
   "coloursD": "Your browser remembers colour and visibility of each class.",
   "nowReset": "Colours reset.",
   "autoD": "As for DTY, the server analyses new ATY measurement files itself and reports it in the bell."
  },
  "scenes": [
   {
    "k": "What is different?",
    "title": "ATY: loops instead of knots",
    "text": "ATY yarn has loops sticking out of the core. So here YarnScope does not measure knots but loops relative to the core. Click the numbers.",
    "steps": [
     "Open Show Experiment of an ATY series.",
     "Choose the «YarnScope ATY» tab (only with measurement files).",
     "Click a trial."
    ],
    "tip": "For DTY there is a separate tutorial «YarnScope DTY».",
    "spots": {
     "signal": {
      "n": "1 · Signal and core",
      "d": "Blue the raw signal, green the core. The core is a rolling 10th percentile over 40 mm – loops only pull the signal up."
     },
     "loops": {
      "n": "2 · Loops",
      "d": "Peaks above the core. Counted, measured in height and length."
     },
     "core": {
      "n": "3 · Core",
      "d": "The lower envelope = the actual yarn body. Its variation is the core CV."
     },
     "classes": {
      "n": "4 · Classes",
      "d": "Thick places (Di) and thin places (Dü) in steps by height (10/20/30 %) and length (1/2/3 mm)."
     }
    }
   },
   {
    "k": "Distribution",
    "title": "Trial list and distribution (practice)",
    "text": "Left: click = analyse, tick = for the comparison. Right the distribution of the loops by one feature, split into short bumps and long waves.",
    "steps": [
     "Click a trial.",
     "Choose the feature: length, height or area.",
     "Read the figures per 100 m."
    ],
    "tip": "Short bump = typical loop or knot of the ATY process. Long wave = slightly thicker over a longer section, often from varying tension or air.",
    "spots": {
     "list": {
      "n": "1 · Trial list",
      "d": "Click = analyse, tick = for the comparison. State as for DTY."
     },
     "feature": {
      "n": "2 · Feature",
      "d": "Length [mm], height [µm] or area [µm·mm] of the loops."
     },
     "bins": {
      "n": "3 · Bin 1 and bin 2",
      "d": "Blue: short, steep bumps. Orange: long, flat waves."
     },
     "cards": {
      "n": "4 · Figures",
      "d": "Count and mean length/height per bin, per 100 m of yarn."
     }
    }
   },
   {
    "k": "Yarn picture",
    "title": "Garnspiegel, fabric, knit (practice)",
    "text": "Three pictures show what the yarn looks like and how it would look in a fabric. Thick and thin places are coloured. Show and hide classes.",
    "steps": [
     "Choose a view.",
     "Set start, rows, bands or knitted rows.",
     "Tick classes on or off to see only certain places."
    ],
    "tip": "The fabric picture quickly shows whether faults cluster – they then form stripes.",
    "spots": {
     "views": {
      "n": "1 · View",
      "d": "Garnspiegel (rows of 200 mm), fabric (the whole yarn in bands), knitted (rows of 400 mm)."
     },
     "controls": {
      "n": "2 · Settings",
      "d": "Start [m], rows, bands, knitted rows – depending on the view."
     },
     "classes": {
      "n": "3 · Classes",
      "d": "Colour and visibility per class. Grey = no class."
     },
     "rule": {
      "n": "4 · Rule",
      "d": "First digit = height step, second = length step."
     }
    }
   },
   {
    "k": "Compare",
    "title": "Compare trials: the fingerprint (practice)",
    "text": "Tick trials and run the comparison. The fingerprint shows five properties of the loops at a glance. Click the axis names.",
    "steps": [
     "Tick trials on the left.",
     "«Run comparison».",
     "Read the fingerprint; the real tab adds tables, signal & core and histograms."
    ],
    "tip": "«How is this calculated?» in the real tab explains core, spacing, relative height and the other figures.",
    "spots": {
     "tick": {
      "n": "1 · Tick",
      "d": "Tick = the trial goes into the comparison."
     },
     "run": {
      "n": "2 · Run comparison",
      "d": "Calculates the core analysis for all ticked trials."
     },
     "radar": {
      "n": "Fingerprint",
      "d": "Five axes: volume, frequency, character, evenness, outliers. Each colour one trial."
     },
     "ax_volume": {
      "n": "Volume",
      "d": "how puffy the yarn looks overall; high = a lot of extra bulk from loops."
     },
     "ax_frequency": {
      "n": "Frequency",
      "d": "how many loops per metre; high = densely packed."
     },
     "ax_character": {
      "n": "Character",
      "d": "loop type mix; high = mostly short, spiky loops, low = mostly long, flat ones."
     },
     "ax_evenness": {
      "n": "Evenness",
      "d": "how regularly the loops are spaced; high = evenly spread, low = clumped with gaps."
     },
     "ax_outliers": {
      "n": "Outliers",
      "d": "how extreme the worst loops are compared to a typical one."
     }
    }
   },
   {
    "k": "Save",
    "title": "Save, batch and colours",
    "text": "The core analysis is saved to the ATYoMat lab values. The batch analyses many trials; new measurement files are analysed by the server itself.",
    "steps": [
     "«Save to DB» (access level 2 or higher).",
     "Use the batch for many trials.",
     "Set class colours as you like – or reset them."
    ],
    "tip": "How measurement files are made is shown in the tutorial «Measure + YarnScope Live».",
    "spots": {
     "save": {
      "n": "1 · Save to DB",
      "d": "Core analysis into ATYoMat."
     },
     "batch": {
      "n": "2 · Batch",
      "d": "Several trials one after the other, as for DTY."
     },
     "colours": {
      "n": "3 · Colours / visibility",
      "d": "Only for you, stored in the browser."
     },
     "auto": {
      "n": "4 · Automatic",
      "d": "New, settled measurement files are analysed by themselves – existing analyses are never overwritten."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "What does YarnScope mainly measure for ATY?",
    "a": [
     "Loops relative to the core",
     "Knots per metre",
     "Colour",
     "Spool weight"
    ],
    "c": 0,
    "e": "Loops pull the signal up; the core is the lower envelope.",
    "sc": 0
   },
   {
    "q": "What is the core?",
    "a": [
     "The lower envelope of the signal",
     "The mean of all points",
     "The highest loop",
     "The spool"
    ],
    "c": 0,
    "e": "Rolling 10th percentile over 40 mm.",
    "sc": 0
   },
   {
    "q": "What does bin 2 (long wave) mean?",
    "a": [
     "Slightly thicker over a longer section",
     "A short, steep loop",
     "A thin place",
     "A measuring error"
    ],
    "c": 0,
    "e": "Often from varying tension or air.",
    "sc": 1
   },
   {
    "q": "Which picture shows the whole yarn in bands, as in a fabric?",
    "a": [
     "Fabric",
     "Garnspiegel",
     "Distribution",
     "Radar"
    ],
    "c": 0,
    "e": "Clusters become visible there as stripes.",
    "sc": 2
   },
   {
    "q": "How does a trial get into the comparison?",
    "a": [
     "Tick it in the trial list",
     "Double-click",
     "Right-click",
     "It is always included"
    ],
    "c": 0,
    "e": "Click = analyse, tick = compare.",
    "sc": 3
   },
   {
    "q": "Where does «Save to DB» save for ATY?",
    "a": [
     "Into the ATYoMat lab values",
     "Into DTYoMat",
     "Into the notes",
     "Nowhere"
    ],
    "c": 0,
    "e": "The core analysis is saved.",
    "sc": 4
   }
  ],
  "app": {
   "aty.axis.character": "Character",
   "aty.axis.evenness": "Evenness",
   "aty.axis.frequency": "Frequency",
   "aty.axis.outliers": "Outliers",
   "aty.axis.volume": "Volume",
   "aty.bin1": "Bin 1 (short bump)",
   "aty.bin2": "Bin 2 (long wave)",
   "aty.clsRule": "First digit = height step (10 / 20 / 30 % above or below the mean), second digit = length step (1 / 2 / 3 mm).",
   "aty.cmp.core": "core",
   "aty.cmp.fingerprint": "Yarn fingerprint",
   "aty.cmp.how": "How is this calculated?",
   "aty.cmp.raw": "raw signal",
   "aty.cmp.run": "Run comparison",
   "aty.colours": "Colours / visibility",
   "aty.ctl.bands": "Bands",
   "aty.ctl.rows": "Knitted rows",
   "aty.ctl.start_m": "Start [m]",
   "aty.ctl.turns": "Rows",
   "aty.fam.di": "Thick places (Di)",
   "aty.fam.due": "Thin places (Dü)",
   "aty.feature": "Feature:",
   "aty.feature.F01_length_mm": "Length [mm]",
   "aty.feature.F02_height_um": "Height [µm]",
   "aty.feature.F03_area_um_mm": "Area [µm·mm]",
   "aty.listHint": "Click = analyse · tick = compare",
   "aty.m.N_B1": "Short bumps",
   "aty.m.N_B2": "Long waves",
   "aty.per100m": "per 100 m",
   "aty.pick": "Click a trial with a TDMS file to analyse it.",
   "aty.resetColours": "Reset colours",
   "aty.title": "YarnScope ATY",
   "aty.view.compare": "Compare",
   "aty.view.dist": "Distribution",
   "aty.view.fabric": "Fabric",
   "aty.view.knitted": "Knitted",
   "aty.view.mirror": "Garnspiegel",
   "tab.atyomat": "ATYoMat",
   "ys.analysed": "analysed",
   "ys.noFile": "no TDMS file",
   "ys.notAnalysed": "file, not analysed",
   "ys.save": "Save to DB",
   "ysb.title": "Batch analysis"
  }
 },
 "es": {
  "ui": {
   "eyebrow": "Knowledge Base · Trabajar con TrippleT",
   "h1": "YarnScope ATY: hacer visibles los bucles",
   "lead": "En el hilo texturizado por aire (ATY) YarnScope muestra los bucles: cuántos, qué altura, qué longitud, qué regularidad. En la pestaña «YarnScope ATY» ves la distribución, una imagen del hilo como Espejo de hilo, tejido o punto y la comparación de varios ensayos. Cinco escenas con práctica.",
   "note": "Pantalla redibujada con una señal inventada; la detección, las clases y el radar solo se insinúan. No se guarda nada.",
   "scenes": "Escenas",
   "clickHint": "Haz clic en una parte de la pantalla: aquí se explica.",
   "explainKicker": "Explicación",
   "steps": "Cómo se hace",
   "demo": "Práctica – no se guarda nada",
   "restart": "↻ Reiniciar escena",
   "tryWeb": "Solo funciona en TrippleT Web",
   "loopsT": "Bucles",
   "loopsD": "Los bucles solo empujan la señal hacia arriba – picos cortos y empinados.",
   "coreT": "Núcleo",
   "coreD": "El núcleo es la envolvente inferior de la señal, no la media.",
   "classT": "Clases",
   "classD": "Engrosamientos (Di) y adelgazamientos (Dü), según altura y longitud.",
   "nowDistStart": "Haz clic en un ensayo a la izquierda y cambia la característica.",
   "nowDist": "Analizado – distribución y cifras por 100 m.",
   "nowFeature": "Los mismos bucles, otra característica.",
   "nowViewsStart": "Cambia entre Espejo de hilo, tejido y punto y oculta clases.",
   "now_mirror": "Espejo de hilo: el hilo en filas de 200 mm.",
   "now_fabric": "Tejido: todo el hilo cortado en bandas – como se vería en la tela.",
   "now_knitted": "Punto: el hilo como mallas en filas de 400 mm.",
   "nowClass": "La clase se muestra u oculta.",
   "nowCompareStart": "Marca dos o tres ensayos a la izquierda y haz clic en «Comparar».",
   "nowTicked": "{n} ensayo(s) marcado(s).",
   "tickFirst": "No hay ensayos marcados (márcalos en la lista de la izquierda).",
   "nowRadar": "La huella: haz clic en el nombre de un eje para la explicación.",
   "saveD": "Guarda el análisis del núcleo (como en la comparación) en los valores ATYoMat. Nivel de acceso 2 o superior.",
   "nowSaved": "Guardado – los valores están en la pestaña ATYoMat.",
   "batchD": "Analiza varios ensayos ATY uno tras otro y los guarda.",
   "coloursD": "Tu navegador recuerda el color y la visibilidad de cada clase.",
   "nowReset": "Colores restablecidos.",
   "autoD": "Como en DTY, el servidor analiza solo los archivos ATY nuevos y avisa en la campana."
  },
  "scenes": [
   {
    "k": "¿Qué cambia?",
    "title": "ATY: bucles en lugar de nudos",
    "text": "El hilo ATY tiene bucles que sobresalen del núcleo. Por eso YarnScope no mide aquí nudos sino bucles respecto al núcleo. Haz clic en los números.",
    "steps": [
     "Abre Show Experiment de una serie ATY.",
     "Elige la pestaña «YarnScope ATY» (solo con archivos de medición).",
     "Haz clic en un ensayo."
    ],
    "tip": "Para DTY hay un tutorial propio «YarnScope DTY».",
    "spots": {
     "signal": {
      "n": "1 · Señal y núcleo",
      "d": "En azul la señal bruta, en verde el núcleo. El núcleo es un percentil 10 móvil sobre 40 mm – los bucles solo suben la señal."
     },
     "loops": {
      "n": "2 · Bucles",
      "d": "Picos sobre el núcleo. Contados y medidos en altura y longitud."
     },
     "core": {
      "n": "3 · Núcleo",
      "d": "La envolvente inferior = el cuerpo real del hilo. Su variación es el CV del núcleo."
     },
     "classes": {
      "n": "4 · Clases",
      "d": "Engrosamientos (Di) y adelgazamientos (Dü) en escalones por altura (10/20/30 %) y longitud (1/2/3 mm)."
     }
    }
   },
   {
    "k": "Distribución",
    "title": "Lista de ensayos y distribución (práctica)",
    "text": "A la izquierda: clic = analizar, marca = para la comparación. A la derecha la distribución de los bucles según una característica, separada en bultos cortos y ondas largas.",
    "steps": [
     "Haz clic en un ensayo.",
     "Elige la característica: longitud, altura o área.",
     "Lee las cifras por 100 m."
    ],
    "tip": "Bulto corto = bucle o nudo típico del proceso ATY. Onda larga = algo más grueso en un tramo largo, a menudo por tensión o aire variables.",
    "spots": {
     "list": {
      "n": "1 · Lista de ensayos",
      "d": "Clic = analizar, marca = para la comparación. Estado como en DTY."
     },
     "feature": {
      "n": "2 · Característica",
      "d": "Longitud [mm], altura [µm] o área [µm·mm] de los bucles."
     },
     "bins": {
      "n": "3 · Bin 1 y bin 2",
      "d": "Azul: bultos cortos y empinadas. Naranja: ondas largas y planas."
     },
     "cards": {
      "n": "4 · Cifras",
      "d": "Número y longitud/altura media por bin, por 100 m de hilo."
     }
    }
   },
   {
    "k": "Imagen del hilo",
    "title": "Espejo de hilo, tejido, punto (práctica)",
    "text": "Tres imágenes muestran cómo es el hilo y cómo se vería en una tela. Las zonas gruesas y finas están en color. Muestra y oculta clases.",
    "steps": [
     "Elige una vista.",
     "Ajusta inicio, filas, bandas o filas de punto.",
     "Marca o desmarca clases para ver solo ciertas zonas."
    ],
    "tip": "La imagen de tejido muestra rápido si los defectos se agrupan – entonces forman rayas.",
    "spots": {
     "views": {
      "n": "1 · Vista",
      "d": "Espejo de hilo (filas de 200 mm), tejido (todo el hilo en bandas), tejido de punto (filas de 400 mm)."
     },
     "controls": {
      "n": "2 · Ajustes",
      "d": "Inicio [m], filas, bandas, filas de punto – según la vista."
     },
     "classes": {
      "n": "3 · Clases",
      "d": "Color y visibilidad por clase. Gris = sin clase."
     },
     "rule": {
      "n": "4 · Regla",
      "d": "Primera cifra = escalón de altura, segunda = escalón de longitud."
     }
    }
   },
   {
    "k": "Comparar",
    "title": "Comparar ensayos: la huella (práctica)",
    "text": "Marca ensayos y ejecuta la comparación. La huella muestra cinco propiedades de los bucles de un vistazo. Haz clic en los nombres de los ejes.",
    "steps": [
     "Marca ensayos a la izquierda.",
     "«Comparar».",
     "Lee la huella; la pestaña real añade tablas, señal y núcleo e histogramas."
    ],
    "tip": "«¿Cómo se calcula?» en la pestaña real explica núcleo, separación, altura relativa y las demás cifras.",
    "spots": {
     "tick": {
      "n": "1 · Marcar",
      "d": "Marca = el ensayo entra en la comparación."
     },
     "run": {
      "n": "2 · Comparar",
      "d": "Calcula el análisis del núcleo para todos los ensayos marcados."
     },
     "radar": {
      "n": "Huella",
      "d": "Cinco ejes: volumen, frecuencia, carácter, regularidad, valores extremos. Cada color un ensayo."
     },
     "ax_volume": {
      "n": "Volumen",
      "d": "lo voluminoso que parece el hilo; alto = mucho volumen extra por bucles."
     },
     "ax_frequency": {
      "n": "Frecuencia",
      "d": "cuántos bucles por metro; alto = muy juntos."
     },
     "ax_character": {
      "n": "Carácter",
      "d": "mezcla de tipos de bucle; alto = sobre todo bucles cortos y puntiagudos, bajo = sobre todo largos y planos."
     },
     "ax_evenness": {
      "n": "Regularidad",
      "d": "lo regular que es la separación de los bucles; alto = repartidos, bajo = agrupados con huecos."
     },
     "ax_outliers": {
      "n": "Valores extremos",
      "d": "lo extremos que son los peores bucles frente a uno típico."
     }
    }
   },
   {
    "k": "Guardar",
    "title": "Guardar, lote y colores",
    "text": "El análisis del núcleo se guarda en los valores ATYoMat. El lote analiza muchos ensayos; los archivos nuevos los analiza el propio servidor.",
    "steps": [
     "«Guardar en BD» (nivel de acceso 2 o superior).",
     "Para muchos ensayos usa el lote.",
     "Ajusta los colores de las clases – o restablécelos."
    ],
    "tip": "Cómo se crean los archivos de medición lo muestra el tutorial «Medir + YarnScope Live».",
    "spots": {
     "save": {
      "n": "1 · Guardar en BD",
      "d": "Análisis del núcleo en ATYoMat."
     },
     "batch": {
      "n": "2 · Lote",
      "d": "Varios ensayos uno tras otro, como en DTY."
     },
     "colours": {
      "n": "3 · Colores / visibilidad",
      "d": "Solo para ti, guardado en el navegador."
     },
     "auto": {
      "n": "4 · Automático",
      "d": "Los archivos nuevos y estables se analizan solos – los análisis existentes nunca se sobrescriben."
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "¿Qué mide principalmente YarnScope en ATY?",
    "a": [
     "Bucles respecto al núcleo",
     "Nudos por metro",
     "Color",
     "Peso de la bobina"
    ],
    "c": 0,
    "e": "Los bucles suben la señal; el núcleo es la envolvente inferior.",
    "sc": 0
   },
   {
    "q": "¿Qué es el núcleo?",
    "a": [
     "La envolvente inferior de la señal",
     "La media de todos los puntos",
     "El bucle más alto",
     "La bobina"
    ],
    "c": 0,
    "e": "Percentil 10 móvil sobre 40 mm.",
    "sc": 0
   },
   {
    "q": "¿Qué significa bin 2 (onda larga)?",
    "a": [
     "Algo más grueso en un tramo largo",
     "Un bucle corto y empinado",
     "Una zona fina",
     "Un error de medición"
    ],
    "c": 0,
    "e": "A menudo por tensión o aire variables.",
    "sc": 1
   },
   {
    "q": "¿Qué imagen muestra todo el hilo en bandas, como en una tela?",
    "a": [
     "Tejido",
     "Espejo de hilo",
     "Distribución",
     "Radar"
    ],
    "c": 0,
    "e": "Allí las agrupaciones se ven como rayas.",
    "sc": 2
   },
   {
    "q": "¿Cómo entra un ensayo en la comparación?",
    "a": [
     "Marcándolo en la lista",
     "Doble clic",
     "Clic derecho",
     "Siempre está incluido"
    ],
    "c": 0,
    "e": "Clic = analizar, marca = comparar.",
    "sc": 3
   },
   {
    "q": "¿Dónde guarda «Guardar en BD» en ATY?",
    "a": [
     "En los valores ATYoMat",
     "En DTYoMat",
     "En las notas",
     "En ningún sitio"
    ],
    "c": 0,
    "e": "Se guarda el análisis del núcleo.",
    "sc": 4
   }
  ],
  "app": {
   "aty.axis.character": "Carácter",
   "aty.axis.evenness": "Regularidad",
   "aty.axis.frequency": "Frecuencia",
   "aty.axis.outliers": "Valores extremos",
   "aty.axis.volume": "Volumen",
   "aty.bin1": "Bin 1 (bulto corto)",
   "aty.bin2": "Bin 2 (onda larga)",
   "aty.clsRule": "Primer dígito = nivel de altura (10 / 20 / 30 % sobre o bajo la media), segundo dígito = nivel de longitud (1 / 2 / 3 mm).",
   "aty.cmp.core": "núcleo",
   "aty.cmp.fingerprint": "Huella del hilo",
   "aty.cmp.how": "¿Cómo se calcula?",
   "aty.cmp.raw": "señal bruta",
   "aty.cmp.run": "Comparar",
   "aty.colours": "Colores / visibilidad",
   "aty.ctl.bands": "Bandas",
   "aty.ctl.rows": "Filas de punto",
   "aty.ctl.start_m": "Inicio [m]",
   "aty.ctl.turns": "Filas",
   "aty.fam.di": "Engrosamientos (Di)",
   "aty.fam.due": "Adelgazamientos (Dü)",
   "aty.feature": "Característica:",
   "aty.feature.F01_length_mm": "Longitud [mm]",
   "aty.feature.F02_height_um": "Altura [µm]",
   "aty.feature.F03_area_um_mm": "Área [µm·mm]",
   "aty.listHint": "Clic = analizar · marcar = comparar",
   "aty.m.N_B1": "Bultos cortos",
   "aty.m.N_B2": "Ondas largas",
   "aty.per100m": "por 100 m",
   "aty.pick": "Haz clic en un ensayo con archivo TDMS para analizarlo.",
   "aty.resetColours": "Restablecer colores",
   "aty.title": "YarnScope ATY",
   "aty.view.compare": "Comparar",
   "aty.view.dist": "Distribución",
   "aty.view.fabric": "Tejido",
   "aty.view.knitted": "Tejido de punto",
   "aty.view.mirror": "Espejo de hilo",
   "tab.atyomat": "ATYoMat",
   "ys.analysed": "analizado",
   "ys.noFile": "sin archivo TDMS",
   "ys.notAnalysed": "archivo, sin analizar",
   "ys.save": "Guardar en BD",
   "ysb.title": "Análisis por lotes"
  }
 },
 "zh": {
  "ui": {
   "eyebrow": "知识库 · 使用 TrippleT",
   "h1": "YarnScope ATY：让圈结可见",
   "lead": "对于空气变形纱（ATY），YarnScope 显示圈结：有多少、多高、多长、多均匀。在「YarnScope ATY」标签页中可以看到分布、纱线图像（纱线镜像、织物或针织）以及多个试验的比较。五个场景，含练习。",
   "note": "按界面重绘，信号为虚构；识别、分类和雷达图只是示意。不会保存任何内容。",
   "scenes": "场景",
   "clickHint": "点击界面中的某个位置，这里会显示说明。",
   "explainKicker": "说明",
   "steps": "操作步骤",
   "demo": "练习 – 不会保存任何内容",
   "restart": "↻ 重新开始本场景",
   "tryWeb": "仅在 TrippleT 网页版中可用",
   "loopsT": "圈结",
   "loopsD": "圈结只会把信号向上推——短而陡的尖峰。",
   "coreT": "芯",
   "coreD": "芯是信号的下包络线，而不是平均值。",
   "classT": "分类",
   "classD": "粗节（Di）和细节（Dü），按高度和长度分级。",
   "nowDistStart": "点击左侧的试验并切换特征。",
   "nowDist": "已分析——每 100 m 的分布和指标。",
   "nowFeature": "同样的圈结，换一个特征。",
   "nowViewsStart": "在 纱线镜像、织物和针织之间切换，并隐藏某些分类。",
   "now_mirror": "纱线镜像：纱线按每行 200 mm 排列。",
   "now_fabric": "织物：整根纱线切成条带——就像在布面上的效果。",
   "now_knitted": "针织：纱线以线圈形式按每行 400 mm 排列。",
   "nowClass": "该分类已显示或隐藏。",
   "nowCompareStart": "在左侧勾选两到三个试验，然后点击「运行比较」。",
   "nowTicked": "已勾选 {n} 个试验。",
   "tickFirst": "未勾选试验（请在左侧列表中勾选）。",
   "nowRadar": "指纹图：点击坐标轴名称查看说明。",
   "saveD": "把芯分析（与比较中相同）保存到 ATYoMat 实验室数值。访问级别 2 及以上。",
   "nowSaved": "已保存——数值显示在 ATYoMat 标签页中。",
   "batchD": "依次分析并保存多个 ATY 试验。",
   "coloursD": "浏览器会记住每个分类的颜色和可见性。",
   "nowReset": "颜色已重置。",
   "autoD": "与 DTY 一样，服务器会自行分析新的 ATY 测量文件，并在铃铛中通知。"
  },
  "scenes": [
   {
    "k": "有何不同？",
    "title": "ATY：圈结而非网络结",
    "text": "ATY 纱线有从芯中伸出的圈结。所以 YarnScope 在这里测量的不是网络结，而是相对于芯的圈结。点击数字。",
    "steps": [
     "打开某个 ATY 系列的 Show Experiment。",
     "选择「YarnScope ATY」标签页（仅在有测量文件时出现）。",
     "点击一个试验。"
    ],
    "tip": "DTY 有单独的教程「YarnScope DTY」。",
    "spots": {
     "signal": {
      "n": "1 · 信号和芯",
      "d": "蓝色为原始信号，绿色为芯。芯是 40 mm 范围内的滚动第 10 百分位——圈结只会把信号往上拉。"
     },
     "loops": {
      "n": "2 · 圈结",
      "d": "高于芯的尖峰。会被计数，并测量高度和长度。"
     },
     "core": {
      "n": "3 · 芯",
      "d": "下包络线 = 真正的纱体。它的波动就是芯 CV。"
     },
     "classes": {
      "n": "4 · 分类",
      "d": "粗节（Di）和细节（Dü），按高度（10/20/30 %）和长度（1/2/3 mm）分级。"
     }
    }
   },
   {
    "k": "分布",
    "title": "试验列表和分布（练习）",
    "text": "左侧：点击 = 分析，勾选 = 用于比较。右侧是按某一特征的圈结分布，分为短凸起和长波。",
    "steps": [
     "点击一个试验。",
     "选择特征：长度、高度或面积。",
     "阅读每 100 m 的指标。"
    ],
    "tip": "短凸起 = ATY 工艺中典型的圈结或结。长波 = 较长一段略粗，常由张力或气流波动引起。",
    "spots": {
     "list": {
      "n": "1 · 试验列表",
      "d": "点击 = 分析，勾选 = 用于比较。状态与 DTY 相同。"
     },
     "feature": {
      "n": "2 · 特征",
      "d": "圈结的长度 [mm]、高度 [µm] 或面积 [µm·mm]。"
     },
     "bins": {
      "n": "3 · Bin 1 和 Bin 2",
      "d": "蓝色：短而陡的凸起。橙色：长而平的波动。"
     },
     "cards": {
      "n": "4 · 指标",
      "d": "每个分箱的数量及平均长度/高度，按每 100 m 纱线计。"
     }
    }
   },
   {
    "k": "纱线图像",
    "title": "纱线镜像、织物、针织（练习）",
    "text": "三种图像显示纱线的样子以及在布面上的效果。粗节和细节有颜色。显示或隐藏分类。",
    "steps": [
     "选择视图。",
     "设置起点、行数、条带数或针织行数。",
     "勾选或取消分类，只看特定位置。"
    ],
    "tip": "织物图能快速显示缺陷是否成簇——成簇时会形成条纹。",
    "spots": {
     "views": {
      "n": "1 · 视图",
      "d": "纱线镜像（每行 200 mm）、织物（整根纱线成条带）、针织（每行 400 mm）。"
     },
     "controls": {
      "n": "2 · 设置",
      "d": "起点 [m]、行数、条带数、针织行数——取决于视图。"
     },
     "classes": {
      "n": "3 · 分类",
      "d": "每个分类的颜色和可见性。灰色 = 无分类。"
     },
     "rule": {
      "n": "4 · 规则",
      "d": "第一位数字 = 高度级别，第二位 = 长度级别。"
     }
    }
   },
   {
    "k": "比较",
    "title": "比较试验：指纹图（练习）",
    "text": "勾选试验并开始比较。指纹图一眼显示圈结的五项特性。点击坐标轴名称。",
    "steps": [
     "在左侧勾选试验。",
     "「运行比较」。",
     "阅读指纹图；实际标签页中还有表格、信号与芯和直方图。"
    ],
    "tip": "实际标签页中的「如何计算？」解释了芯、间距、相对高度和其他指标。",
    "spots": {
     "tick": {
      "n": "1 · 勾选",
      "d": "勾选 = 该试验参与比较。"
     },
     "run": {
      "n": "2 · 运行比较",
      "d": "为所有勾选的试验计算芯分析。"
     },
     "radar": {
      "n": "指纹图",
      "d": "五个轴：蓬松度、频率、特征、均匀性、异常值。每种颜色代表一个试验。"
     },
     "ax_volume": {
      "n": "蓬松度",
      "d": "纱线整体看起来有多蓬松；高 = 圈结带来大量额外体积。"
     },
     "ax_frequency": {
      "n": "频率",
      "d": "每米有多少个圈结；高 = 排列密集。"
     },
     "ax_character": {
      "n": "特性",
      "d": "圈结类型构成；高 = 多为短而尖的圈结，低 = 多为长而平的圈结。"
     },
     "ax_evenness": {
      "n": "均匀度",
      "d": "圈结间距有多均匀；高 = 分布均匀，低 = 成簇且有空隙。"
     },
     "ax_outliers": {
      "n": "异常值",
      "d": "最大的圈结与典型圈结相比有多极端。"
     }
    }
   },
   {
    "k": "保存",
    "title": "保存、批处理和颜色",
    "text": "芯分析会保存到 ATYoMat 实验室数值中。批处理可分析多个试验；新测量文件由服务器自动分析。",
    "steps": [
     "「保存到数据库」（访问级别 2 及以上）。",
     "多个试验请使用批处理。",
     "按需设置分类颜色——或重置。"
    ],
    "tip": "测量文件如何产生，见教程「测量 + YarnScope Live」。",
    "spots": {
     "save": {
      "n": "1 · 保存到数据库",
      "d": "芯分析写入 ATYoMat。"
     },
     "batch": {
      "n": "2 · 批处理",
      "d": "依次处理多个试验，与 DTY 相同。"
     },
     "colours": {
      "n": "3 · 颜色 / 可见性",
      "d": "只对你有效，保存在浏览器中。"
     },
     "auto": {
      "n": "4 · 自动",
      "d": "新的、已稳定的测量文件会被自动分析——已有分析绝不会被覆盖。"
     }
    }
   }
  ],
  "quiz": [
   {
    "q": "YarnScope 在 ATY 中主要测量什么？",
    "a": [
     "相对于芯的圈结",
     "每米网络结数",
     "颜色",
     "筒子重量"
    ],
    "c": 0,
    "e": "圈结把信号往上拉；芯是下包络线。",
    "sc": 0
   },
   {
    "q": "什么是芯？",
    "a": [
     "信号的下包络线",
     "所有点的平均值",
     "最高的圈结",
     "筒子"
    ],
    "c": 0,
    "e": "40 mm 范围内的滚动第 10 百分位。",
    "sc": 0
   },
   {
    "q": "Bin 2（长波）表示什么？",
    "a": [
     "较长一段略粗",
     "短而陡的圈结",
     "细节",
     "测量错误"
    ],
    "c": 0,
    "e": "常由张力或气流波动引起。",
    "sc": 1
   },
   {
    "q": "哪种图像像布面一样把整根纱线显示成条带？",
    "a": [
     "织物",
     "纱线镜像",
     "分布",
     "雷达图"
    ],
    "c": 0,
    "e": "在那里，成簇的缺陷会显示为条纹。",
    "sc": 2
   },
   {
    "q": "试验如何参与比较？",
    "a": [
     "在试验列表中勾选",
     "双击",
     "右键",
     "总是参与"
    ],
    "c": 0,
    "e": "点击 = 分析，勾选 = 比较。",
    "sc": 3
   },
   {
    "q": "ATY 中「保存到数据库」保存到哪里？",
    "a": [
     "ATYoMat 实验室数值",
     "DTYoMat",
     "备注",
     "不保存"
    ],
    "c": 0,
    "e": "保存的是芯分析。",
    "sc": 4
   }
  ],
  "app": {
   "aty.axis.character": "特性",
   "aty.axis.evenness": "均匀度",
   "aty.axis.frequency": "频率",
   "aty.axis.outliers": "异常值",
   "aty.axis.volume": "蓬松度",
   "aty.bin1": "Bin 1（短凸起）",
   "aty.bin2": "Bin 2（长波）",
   "aty.clsRule": "第一位 = 高度等级（高于或低于均值 10 / 20 / 30 %），第二位 = 长度等级（1 / 2 / 3 毫米）。",
   "aty.cmp.core": "芯线",
   "aty.cmp.fingerprint": "纱线指纹",
   "aty.cmp.how": "如何计算？",
   "aty.cmp.raw": "原始信号",
   "aty.cmp.run": "运行比较",
   "aty.colours": "颜色 / 可见性",
   "aty.ctl.bands": "条带",
   "aty.ctl.rows": "针织行",
   "aty.ctl.start_m": "起点 [米]",
   "aty.ctl.turns": "行数",
   "aty.fam.di": "粗节 (Di)",
   "aty.fam.due": "细节 (Dü)",
   "aty.feature": "特征：",
   "aty.feature.F01_length_mm": "长度 [mm]",
   "aty.feature.F02_height_um": "高度 [µm]",
   "aty.feature.F03_area_um_mm": "面积 [µm·mm]",
   "aty.listHint": "点击 = 分析 · 勾选 = 比较",
   "aty.m.N_B1": "短凸起",
   "aty.m.N_B2": "长波",
   "aty.per100m": "每 100 米",
   "aty.pick": "点击带 TDMS 文件的试验进行分析。",
   "aty.resetColours": "重置颜色",
   "aty.title": "YarnScope ATY",
   "aty.view.compare": "比较",
   "aty.view.dist": "分布",
   "aty.view.fabric": "织物",
   "aty.view.knitted": "针织",
   "aty.view.mirror": "纱线镜像",
   "tab.atyomat": "ATYoMat",
   "ys.analysed": "已分析",
   "ys.noFile": "无 TDMS 文件",
   "ys.notAnalysed": "有文件，未分析",
   "ys.save": "保存到数据库",
   "ysb.title": "批量分析"
  }
 }
};
