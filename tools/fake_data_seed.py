"""Erfundene Testdaten für tripplet_dev_local (Nutzerauftrag 2026-12-11).

Hintergrund: dev_local enthält nur die Struktur und die Einstellungs-Tabellen
(Rechte, Status-Listen, Maschinen + Maschinenfelder, Labormaschinen,
DTY-Prozess, Smart-Chart-Achsen, Etiketten-Vorlagen, Requirement-Felder),
von Hand aus prod kopiert. Alles andere erfindet dieses Skript: Benutzer,
Stammdaten (Garne, Düsen, Housings, ...), Experimente, Serien, Versuche,
Maschinen- und Labor-Werte, Requests, Series Requests, Fazits, Notizen,
Garnlager, Inventur. Nichts davon stammt aus echten Daten - Namen,
Einstellungen und Messwerte sind frei erfunden (Datenampel: kein Rot).

Die Labor-Werte folgen einem einfachen erfundenen Modell (Knoten/m steigen
mit dem Luftdruck, Stabilität fällt mit der Spannung, ...), damit Report,
Smart Chart, Jet Advisor und Prozess-Spielwiese sinnvolle Bilder zeigen.

Sicherheit: läuft nur mit TRIPPLET_MODE=dev_local und nur, wenn die
verbundene Datenbank wirklich tripplet_dev_local heisst. Die Einstellungs-
Tabellen (CONFIG_TABLES) werden nie geleert oder beschrieben.

Aufruf (im Ordner tripplet_project):
    python tools/fake_data_seed.py status
    python tools/fake_data_seed.py apply [--size small|medium|large] [--seed 7]
    python tools/fake_data_seed.py reset --yes          (leert alle Daten-Tabellen)
    python tools/fake_data_seed.py apply --reset --yes  (leeren + neu füllen)

Login danach: Benutzer und Test-Passwort stehen in
C:\\ttt\\fake_seed_logins.txt (nicht im Git).
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import math
import os
import pathlib
import random
import sys
import uuid
from typing import Any, Dict, List, Optional, Sequence, Tuple

if os.environ.get("TRIPPLET_MODE", "dev_local") != "dev_local":
    sys.exit("fake_data_seed: nur für TRIPPLET_MODE=dev_local - abgebrochen.")
os.environ["TRIPPLET_MODE"] = "dev_local"

ROOT = pathlib.Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from db import connection, file_roots  # noqa: E402

EXPECTED_DB = "tripplet_dev_local"

# Von Hand aus prod kopiert - nie anfassen.
CONFIG_TABLES = {
    "tblaccessright", "tblfeature", "tblfeatureaccess", "tblbacklogstatus", "tblrequeststatus",
    "tblprozesse", "tblmaschinentypen", "tblmaschine", "tblmachinefields", "tbllabmachines",
    "tbldtyprocess", "tbldtyroute", "tbldtymergepoint",
    "tblsmartchartaxis", "tblsmartchartallowedfield", "tblsmartchartjoinpath", "tblsmartcharttemplate",
    "tblsmartcharttemplateblock", "tblsmartchartpdftemplate", "tbllabeltemplate", "tblrequirementfield",
}

# Grösse "large" = Nutzerwunsch 2026-12-11 (~300 Experimente, ~8'000 Versuche)
SIZES = {"small": 0.05, "medium": 0.3, "large": 1.0}
BASE_EXPERIMENTS = 340

LOGIN_FILE = pathlib.Path(os.environ.get("TRIPPLET_FAKE_LOGIN_FILE") or r"C:\ttt\fake_seed_logins.txt")

START = dt.datetime(2022, 1, 10, 8, 0)

# Nutzerwunsch 2026-12-11: alle erfundenen Test-Benutzer mit demselben einfachen
# Passwort (nur dev_local, nur erfundene Konten). Mit --password änderbar.
DEFAULT_PASSWORD = "1234"

# Erfundene Bilder/PDFs liegen in einem eigenen Unterordner der dev-Ablage
# (file_roots TRIALSERIES_IMAGES / _PDFS, dev = C:\\ttt\\...); reset löscht nur ihn.
FAKE_SUBDIR = "fake_seed"

# ---------------------------------------------------------------- erfundene Personen
# (Vorname, Nachname, Benutzername <= 5 Zeichen, Zugriffsstufe, AdminBox, aktiv, Farbe)
USERS = [
    ("Alex", "Muster", "amu", 4, 1, 1, "#2E86AB"),
    ("Bea", "Beispiel", "bbe", 4, 0, 1, "#A23B72"),
    ("Chris", "Test", "cte", 3, 1, 1, "#F18F01"),
    ("Dana", "Probe", "dpr", 2, 0, 1, "#C73E1D"),
    ("Eli", "Sample", "esa", 2, 0, 1, "#3B1F2B"),
    ("Flo", "Fiktiv", "ffi", 2, 0, 1, "#1D983A"),
    ("Gabi", "Platzhalter", "gpl", 2, 0, 1, "#6A4C93"),
    ("Hans", "Dummy", "hdu", 1, 0, 1, "#8AC926"),
    ("Ines", "Vorlage", "ivo", 1, 0, 1, "#1982C4"),
    ("Jo", "Exempel", "jex", 2, 0, 1, "#FF595E"),
    ("Kim", "Demo", "kde", 2, 0, 1, "#D4A017"),
    ("Lou", "Labor", "llo", 2, 0, 0, "#999999"),
]

# ---------------------------------------------------------------- Wertebereiche
# Maschinenfelder (OriginalName klein) -> (von, bis, Nachkommastellen). Frei
# gewählt, allgemein übliche Grössenordnungen - keine Heberlein-Rezepte.
RANGES: Dict[str, Tuple[float, float, int]] = {
    "speedshaft2": (450, 1050, 0), "shaft2x_of": (1.5, 5.5, 1), "shaft3": (2.0, 7.0, 1), "winder": (2.0, 6.0, 1),
    "2ndheaterset": (140, 185, 0), "crossingangle": (28, 42, 0),
    "yarntensionbeforejet": (8, 35, 1), "yarntensionafterjet": (6, 30, 1),
    "anglejetentry": (0, 15, 0), "anglejetexit": (0, 15, 0), "w3_airpressure": (1.5, 4.0, 1),
    "predrawingshaft1": (1.00, 1.08, 2), "predrawingshaft2": (1.00, 1.08, 2),
    "maindrawx1": (2.6, 4.2, 2), "maindrawx2": (2.6, 4.2, 2),
    "maingodet2-1": (2800, 4300, 0), "maingodet2-2": (2800, 4300, 0),
    "godetdraw_shrinkage2_1-3": (0.97, 1.03, 2), "godetdraw_shrinkage3-4": (0.97, 1.03, 2),
    "winding": (0.97, 1.01, 2),
    "temperaturegodet1pos2-4-6": (80, 100, 0), "temperatureheatingplatepos2-4-6": (140, 180, 0),
    "temperaturegodet2pos2-4-6": (120, 150, 0), "temperaturegodet3": (20, 30, 0), "temperaturegodet4": (20, 30, 0),
    "amplitude": (2, 8, 0), "counterwobble": (0.0, 4.0, 1), "traverse": (150, 550, 0),
    "atyhaloentrycore": (0, 5, 0), "atyhaloentryeffect": (0, 5, 0), "atyhaloexit": (0, 5, 0),
    "shaft2speed": (300, 650, 0), "waterpressure": (1.0, 3.5, 1),
    "setheatertemperature": (170, 220, 0), "w3temperature": (150, 200, 0),
    "w2tension": (10, 40, 1), "w3tension": (5, 20, 1), "w2": (0.0, 4.0, 1), "w3": (2.0, 7.0, 1),
    "tensionafterjetinside": (10, 40, 1), "tensionafterjetoutside": (10, 40, 1),
    "position1e": (1, 10, 0), "positionw2": (1, 10, 0),
    "draftelastane": (2.6, 3.8, 1), "yarntension": (5, 20, 1),
    # Lagen (tblTrialSettings)
    "position": (1, 216, 0), "1stheatert1": (170, 215, 0), "shaft1_dr": (1.55, 1.80, 2), "dyvalue": (1.5, 2.3, 2),
    "yarntensiont1": (18, 40, 1), "yarntensiont2": (18, 42, 1), "of": (8, 35, 1), "dr": (1.0, 1.5, 2),
    "temp1": (0, 190, 0), "temp0": (0, 190, 0), "pretension": (0.5, 3.0, 1), "overfeedfeeder": (0, 8, 1),
    "w0_w1_of": (0.5, 3.0, 1), "preinterminglingairpressure": (1.0, 3.0, 1),
}
# Felder, die nur selten gefüllt sind (R&D-Einstellungen, Kommentare)
SPARSE = {"w3_housing", "w3_jet", "w3_airpressure", "w0_w1_of", "preinterminglinghousing", "preinterminglingjets",
          "preinterminglingairpressure", "mergeintoply", "mergepointid", "dtyrouteid", "topplateid",
          "comment", "comment2", "comment3", "comment4"}
# Geschwindigkeit je Maschinentyp (Spalte = Variable einer Geschwindigkeits-Serie)
SPEED_COL = {"DTY": "SpeedShaft2", "DT/DW": "MainGodet2-1", "ATY": "Shaft2Speed", "AC": "SpeedShaft2"}
SPEED_RANGE = {"Zinser DW": None, "Erdmann": (1800, 3600), "SSM Xeno AC": (300, 800)}

COMMENTS = ["Fadenbruch nach ca. 20 min", "Spule ungleichmässig", "Garn läuft unruhig", "Probe doppelt gewickelt",
            "Leicht erhöhte Flusen", "Einstellung vom Vortag übernommen", "Maschine frisch gereinigt",
            "Druck schwankt leicht", "OK", "Wiederholung"]


# ====================================================================== DB-Zugriff
class DB:
    def __init__(self) -> None:
        self.cn = connection.raw_mysql_connect("dev_local")
        cur = self.cn.cursor()
        cur.execute("SELECT DATABASE()")
        name = cur.fetchone()[0]
        if name != EXPECTED_DB:
            raise SystemExit(f"Verbunden mit {name!r}, erwartet {EXPECTED_DB!r} - abgebrochen.")
        self.cn.autocommit = False
        self.cur = self.cn.cursor()
        self._cols: Dict[str, Dict[str, str]] = {}

    def tables(self) -> List[str]:
        self.cur.execute("SELECT table_name FROM information_schema.tables WHERE table_schema = DATABASE() "
                         "AND table_type = 'BASE TABLE'")
        return [r[0].lower() for r in self.cur.fetchall()]

    def cols(self, table: str) -> Dict[str, str]:
        t = table.lower()
        if t not in self._cols:
            self.cur.execute("SELECT column_name FROM information_schema.columns WHERE table_schema = DATABASE() "
                             "AND table_name = %s", (t,))
            self._cols[t] = {r[0].lower(): r[0] for r in self.cur.fetchall()}
        return self._cols[t]

    def col(self, table: str, name: str) -> Optional[str]:
        return self.cols(table).get(name.lower())

    def ins(self, table: str, row: Dict[str, Any]) -> int:
        row = {k: v for k, v in row.items() if v is not None}
        names = [self.col(table, k) or k for k in row]
        self.cur.execute(f"INSERT INTO `{table.lower()}` ({','.join('`' + n + '`' for n in names)}) "
                         f"VALUES ({','.join(['%s'] * len(names))})", list(row.values()))
        return int(self.cur.lastrowid)

    def many(self, table: str, columns: Sequence[str], rows: Sequence[Sequence[Any]]) -> None:
        if not rows:
            return
        names = [self.col(table, c) or c for c in columns]
        sql = (f"INSERT INTO `{table.lower()}` ({','.join('`' + n + '`' for n in names)}) "
               f"VALUES ({','.join(['%s'] * len(names))})")
        for i in range(0, len(rows), 2000):
            self.cur.executemany(sql, [list(r) for r in rows[i:i + 2000]])

    def q(self, sql: str, params: Sequence[Any] = ()) -> List[Dict[str, Any]]:
        self.cur.execute(sql, list(params))
        names = [d[0] for d in self.cur.description]
        return [dict(zip(names, r)) for r in self.cur.fetchall()]

    def count(self, table: str) -> int:
        self.cur.execute(f"SELECT COUNT(*) FROM `{table}`")
        return int(self.cur.fetchone()[0])


def gid() -> str:
    return str(uuid.uuid4())


# ====================================================================== Leeren / Status
def data_tables(db: DB) -> List[str]:
    return sorted(t for t in db.tables() if t not in CONFIG_TABLES)


def status(db: DB) -> None:
    print("Einstellungs-Tabellen (aus prod kopiert):")
    for t in sorted(CONFIG_TABLES):
        print(f"  {t:32s} {db.count(t):>7}")
    print("Daten-Tabellen (nicht leer):")
    for t in data_tables(db):
        n = db.count(t)
        if n:
            print(f"  {t:32s} {n:>7}")


def reset(db: DB) -> None:
    db.cur.execute("SET FOREIGN_KEY_CHECKS = 0")
    for t in data_tables(db):
        db.cur.execute(f"TRUNCATE TABLE `{t}`")
    db.cur.execute("SET FOREIGN_KEY_CHECKS = 1")
    db.cn.commit()
    import shutil
    for key in ("TRIALSERIES_IMAGES", "TRIALSERIES_PDFS"):
        d = pathlib.Path(file_roots.folder(key)) / FAKE_SUBDIR
        if d.is_dir():
            shutil.rmtree(d)
    print(f"{len(data_tables(db))} Daten-Tabellen geleert (Einstellungen bleiben), erfundene Anhänge gelöscht.")


# ====================================================================== Erzeugen
class Seeder:
    def __init__(self, db: DB, scale: float, seed: int, password: str = DEFAULT_PASSWORD) -> None:
        self.db = db
        self.password = password
        self.s = scale
        self.r = random.Random(seed)
        self.now = dt.datetime.now().replace(microsecond=0)
        self.users: List[Dict[str, Any]] = []
        self.stats: Dict[str, int] = {}

    # ---------------------------------------------------------------- helpers
    def n(self, base: int, minimum: int = 1) -> int:
        return max(minimum, int(round(base * self.s)))

    def rnd(self, lo: float, hi: float, dec: int) -> Any:
        v = self.r.uniform(lo, hi)
        return int(round(v)) if dec == 0 else round(v, dec)

    def when(self, lo: dt.datetime, hi: dt.datetime) -> dt.datetime:
        if hi <= lo:
            return lo
        return lo + dt.timedelta(seconds=self.r.randint(0, int((hi - lo).total_seconds())))

    def workday(self, d: dt.datetime) -> dt.datetime:
        while d.weekday() >= 5:
            d += dt.timedelta(days=1)
        return d.replace(hour=self.r.randint(7, 17), minute=self.r.randint(0, 59), second=self.r.randint(0, 59))

    def pick_user(self, min_level: int = 2) -> int:
        return self.r.choice([u["id"] for u in self.users if u["level"] >= min_level and u["active"]])

    def pick(self, weights: Dict[Any, float]) -> Any:
        keys = list(weights)
        return self.r.choices(keys, weights=[weights[k] for k in keys])[0]

    # ---------------------------------------------------------------- Stufe 1: Personen + Stammdaten
    def seed_users(self) -> str:
        db = self.db
        rights = {int(r["AccessLevel"]): int(r["ID"]) for r in db.q("SELECT ID, AccessLevel FROM tblaccessright")}
        password = self.password
        pw_hash = connection.hash_password(password)
        for first, last, uname, level, admin, active, colour in USERS:
            uid = db.ins("tbluser", {"FirstName": first, "LastName": last, "UserName": uname, "pw_hash": pw_hash,
                                     "Active": active, "AccessRights": rights[level], "AdminBox": admin,
                                     "Colour": colour, "AccentColour": colour, "WelcomeMessage": f"Hallo {first}"})
            self.users.append({"id": uid, "name": uname, "first": first, "last": last, "level": level,
                               "active": bool(active)})
        LOGIN_FILE.parent.mkdir(parents=True, exist_ok=True)
        lines = ["Erfundene Test-Benutzer in tripplet_dev_local (tools/fake_data_seed.py)",
                 f"Erzeugt: {self.now:%d.%m.%Y %H:%M}", "", f"Passwort für alle: {password}", "",
                 "Benutzer  Stufe  Name"]
        names = {1: "read", 2: "write", 3: "admin", 4: "superuser"}
        for u in self.users:
            lines.append(f"{u['name']:<9} {u['level']} {names[u['level']]:<10} {u['first']} {u['last']}"
                         + ("" if u["active"] else "  (inaktiv)"))
        LOGIN_FILE.write_text("\n".join(lines) + "\n", encoding="utf-8")
        # Prozess-Verantwortliche
        procs = [int(r["ID"]) for r in db.q("SELECT ID FROM tblprozesse")]
        db.many("tblprocessowner", ["ProzessID", "UserID"],
                [(p, self.pick_user(3 if i == 0 else 2)) for p in procs for i in range(self.r.randint(1, 2))])
        return password

    def seed_master(self) -> None:
        db, r = self.db, self.r
        db.many("tblproduktgruppe", ["ID", "Produktgruppe", "Beschreibung"], [
            (1, "DTY Texturing", "Versuche an Texturiermaschinen (erfunden)"),
            (2, "ATY", "Lufttexturierung"), (3, "Intermingling DT/DW", "Verwirbelung auf Streckzwirn/-spul"),
            (4, "Air Covering", "Luftumwindung mit Elastan"), (5, "Spinning", "Spinnerei"),
            (6, "Splicer", "Spleissversuche"), (7, "Research", "Grundlagen"), (8, "Customer Support", "Kundenfragen")])
        db.many("tblbestellungstyp", ["ID", "Bestellungstyp", "Beschreibung"], [
            (1, "Internal", "Interner Versuch"), (2, "Customer", "Kundenversuch"),
            (3, "Development", "Entwicklung"), (4, "Benchmark", "Vergleich")])
        procs = {r_["Prozess"]: int(r_["ID"]) for r_ in db.q("SELECT ID, Prozess FROM tblprozesse")}
        self.proc = procs
        pnames = ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta", "Iota", "Kappa",
                  "Lambda", "Omikron"]
        self.projects = []
        for i, nm in enumerate(pnames):
            p = r.choice(list(procs.values()))
            self.projects.append(db.ins("tblproject", {"ProjectNumber": 2401 + i * 7, "ProjectName": f"Projekt {nm}",
                                                       "Process": p,
                                                       "ProcessDescription": f"Erfundenes Demo-Projekt {nm}."}))
        # Material, Garntyp, Farben, Gruppen, Produzenten, Verwendung
        mats = [("PES", "PET", 1.38, 255, 75), ("PA6", "PA6", 1.14, 220, 50), ("PA66", "PA66", 1.14, 260, 55),
                ("PP", "PP", 0.91, 165, -10), ("Elastane", "EL", 1.21, 230, None)]
        self.mat = {m[0]: db.ins("tblmaterial", {"Material": m[0], "techName": m[1], "Dichte": m[2],
                                                 "Schmelzpunkt": m[3], "Glasumwandlungspunkt": m[4]})
                    for m in mats}
        self.gtyp = {g: db.ins("tblgarntyp", {"Garntyp": g, "Erklärung": d}) for g, d in [
            ("POY", "Partially oriented yarn"), ("FDY", "Fully drawn yarn"), ("DTY", "Draw textured yarn"),
            ("ATY", "Air textured yarn"), ("Elastane", "Elastan-Garn"), ("HOY", "High oriented yarn")]}
        self.colours = [db.ins("tblcolour", {"Colour": c, "GlobalID": gid()}) for c in
                        ["raw white", "black", "navy dope dyed", "grey melange", "red dope dyed"]]
        self.ygroups = {g: db.ins("tblyarngroup", {"GroupNumber": n_, "GroupName": g}) for n_, g in
                        [(10, "PES POY"), (20, "PA POY"), (30, "FDY"), (40, "Elastane"), (50, "DTY / ATY")]}
        self.producers = [db.ins("tblyarnproducer", {"Name": n_, "GlobalID": gid()}) for n_ in
                          ["Demo Fibres AG", "Muster Polymers Ltd", "Example Yarn Co.", "Probe Synthetics"]]
        self.yuse = {k: db.ins("tblyarnuse", {"Name": k, "ShortName": s}) for k, s in
                     [("Core", "C"), ("Effect", "E"), ("Elastane", "EL")]}
        # Lookups der Maschinenfelder
        self.housings = [db.ins("tblhousing", {"HousingName": f"Housing H{i}"}) for i in (10, 20, 30, 40, 50, 60)]
        self.topplates = [db.ins("tbltopplates", {"Name": f"Top Plate TP-{i:02d}", "GlobalID": gid()})
                          for i in range(1, 9)]
        self.discs = [db.ins("tbldisc", {"DiscName": n_, "DiscType": t, "DiscThickness": th, "DiscDiameter": d,
                                         "Manufacturer": "Hersteller X"})
                      for n_, t, th, d in [("Disc PU 6", "PU", 6, 52), ("Disc PU 9", "PU", 9, 52),
                                           ("Disc Ceramic 6", "Ceramic", 6, 56), ("Disc Ceramic 9", "Ceramic", 9, 56)]]
        self.discconf = [db.ins("tbldiscconfiguration", {"Name": n_}) for n_ in ["1-5-1", "1-7-1", "1-9-1", "3-5-1"]]
        self.wetting = [db.ins("tblwettinghead", {"Name": f"WH {i}", "TiterCountFrom": a, "TiterCountTo": b,
                                                  "WaterFlowRateFrom": 0.5, "WaterFlowRateTo": 2.5})
                        for i, (a, b) in enumerate([(50, 300), (300, 800), (800, 2000)], 1)]
        self.feeders = [db.ins("tblacfeederposition", {"Name": n_, "ShortName": s})
                        for n_, s in [("Upper", "U"), ("Central", "C"), ("Lower", "L")]]
        self.lookups = {"tbldisc": self.discs, "tbldiscconfiguration": self.discconf, "tblhousing": self.housings,
                        "tbltopplates": self.topplates, "tbltopplate": self.topplates, "tblwettinghead": self.wetting,
                        "tblacfeederposition": self.feeders,
                        "tbldtyroute": [int(x["ID"]) for x in db.q("SELECT ID FROM tbldtyroute")],
                        "tbldtymergepoint": [int(x["ID"]) for x in db.q("SELECT ID FROM tbldtymergepoint")],
                        "tbldtyprocess": [int(x["ID"]) for x in db.q("SELECT ID FROM tbldtyprocess")]}

    def seed_jets(self) -> None:
        db, r = self.db, self.r
        # feste IDs: ui/jet_roi.py erwartet eigene Düsen = Hersteller 1, Standard = JetTypeID 1
        herst = [db.ins("tbljethersteller", {"ID": i, "Hersteller": h, "Land": l}) for i, (h, l) in
                 enumerate([("Heberlein", "CH"), ("Hersteller B", "DE"), ("Hersteller C", "IT")], 1)]
        jtypes = [db.ins("tbljettype", {"ID": i, "Name": n_})
                  for i, n_ in enumerate(["Standard", "Prototype", "Special"], 1)]
        jgroups = [db.ins("tbljetgroup", {"GroupNumber": n_, "GroupName": g}) for n_, g in
                   [(10, "Gruppe A"), (20, "Gruppe B"), (30, "Gruppe C"), (40, "Gruppe D")]]
        jseries = [db.ins("tblseries", {"Series": f"Serie {s}"}) for s in "KLMNP"]
        airsh = [db.ins("tblairchannelshape", {"AirChannelShape": f"Form {s}"}) for s in "ABC"]
        ysh = [db.ins("tblyarnchannelshape", {"Shape": f"Kanal {s}"}) for s in "ABC"]
        wk = [db.ins("tblwirbelkammer", {"Wirbelkammer": f"Typ {s}"}) for s in "12"]
        kf = [db.ins("tblkonusform", {"KonusForm": f"Konus {s}"}) for s in "AB"]
        ws = [db.ins("tblwerkstoff", {"Name": n_, "Werkstofftyp": t}) for n_, t in
              [("Werkstoff A", "Keramik"), ("Werkstoff B", "Keramik"), ("Werkstoff C", "Metall")]]
        rohl = [db.ins("tbljetrohling", {"Nummer": 100 + i, "Name": f"Rohling {i}", "WerkstoffID": r.choice(ws)})
                for i in range(1, 6)]
        # Düsen je Prozess: Name-Präfix, Anteil, Titerbereich
        plan = [("DTY", "TX", 0.55, (30, 600)), ("DT", "IM", 0.2, (20, 300)),
                ("ATY", "AT", 0.18, (100, 1500)), ("SPI", "SP", 0.07, (20, 200))]
        total = self.n(170, 24)
        self.jets: Dict[str, List[Dict[str, Any]]] = {}
        num = 100
        for proc, prefix, share, (tlo, thi) in plan:
            lst = self.jets.setdefault(proc, [])
            for _ in range(max(4, int(total * share))):
                num += r.randint(1, 9)
                jtype = self.pick({jtypes[0]: 70, jtypes[1]: 20, jtypes[2]: 10})
                tv = r.randrange(tlo, (tlo + thi) // 2, 10)
                tb = r.randrange(tv + 50, thi + 1, 10) if tv + 50 < thi else thi
                holes = self.pick({1: 70, 2: 25, 3: 5})
                bore = round(r.uniform(1.0, 2.2), 1)
                created = self.workday(self.when(START - dt.timedelta(days=900), self.now - dt.timedelta(days=30)))
                row = {"Jet": f"{prefix}-{num}", "JetGroupID": r.choice(jgroups),
                       "Hersteller": herst[0] if r.random() < 0.8 else r.choice(herst[1:]),
                       "Serie": r.choice(jseries), "Luftbohrung": bore, "AnzahlLuftbohrungen": holes,
                       "Luftkanalform": r.choice(airsh), "YarnChannelShape": r.choice(ysh),
                       "Wirbelkammer": r.choice(wk), "KonusForm": r.choice(kf), "Werkstoff": r.choice(ws),
                       "Rohling": r.choice(rohl), "Prozess": self.proc.get(proc), "TiterVon": tv, "TiterBis": tb,
                       "IdealTiter": int((tv + tb) / 2 // 10 * 10), "JetTypeID": jtype, "GlobalID": gid(),
                       "CreatedBy": self.pick_user(3), "CreationDate": created,
                       "Prototypenname": f"Proto {num}" if jtype == jtypes[1] else None,
                       "Bemerkungen": r.choice([None, None, None, "Demo-Düse, erfunden",
                                                "Nur für Vergleichsversuche"])}
                jid = db.ins("tbljets", row)
                # erfundene Eigenschaften für das Wertemodell
                lst.append({"id": jid, "name": row["Jet"], "bore": bore, "holes": holes,
                            "q": r.uniform(0.6, 1.35), "k": r.uniform(0.35, 1.15), "cv": r.uniform(-5, 5),
                            "titer": (tv, tb)})
        self.stats["Düsen"] = sum(len(v) for v in self.jets.values())

    def seed_yarns(self) -> None:
        db, r = self.db, self.r
        self.yarns: Dict[str, List[Dict[str, Any]]] = {"POY": [], "FDY": [], "Elastane": [], "DTY": []}
        seen = set()
        target = self.n(130, 24)

        def add(kind: str, mat: str, titer: int, endtiter: int, fil: int, group: str) -> None:
            nm = f"{mat} {kind} {titer}f{fil}" if kind != "Elastane" else f"Elastane {titer} dtex"
            colour = self.pick({self.colours[0]: 80, self.colours[1]: 8, self.colours[2]: 5,
                                self.colours[3]: 4, self.colours[4]: 3})
            if colour != self.colours[0]:
                nm += " col"
            if nm in seen:
                return
            seen.add(nm)
            created = self.workday(self.when(START - dt.timedelta(days=400), self.now - dt.timedelta(days=20)))
            yid = db.ins("tblyarn", {
                "Name": nm, "Kurzname": f"{mat}{endtiter}f{fil}"[:20], "Garntyp": self.gtyp[kind],
                "Material": self.mat[mat], "Titer": titer, "Endtiter": endtiter, "NumberOfFilaments": fil,
                "YarnGroupID": self.ygroups[group], "dpf": round(endtiter / fil, 2) if fil else None,
                "GlobalID": gid(), "MinStock": round(r.choice([2, 4, 5, 8, 10]), 1) if r.random() < 0.3 else None,
                "CreatedBy": self.pick_user(2), "CreationDate": created, "ColourID": colour})
            self.yarns[kind].append({"id": yid, "name": nm, "dtex": endtiter, "fil": fil, "mat": mat})

        tries = 0
        while sum(len(v) for v in self.yarns.values()) < target and tries < 5000:
            tries += 1
            kind = self.pick({"POY": 55, "FDY": 25, "Elastane": 8, "DTY": 12})
            if kind == "POY":
                mat = self.pick({"PES": 75, "PA6": 12, "PA66": 10, "PP": 3})
                titer = r.choice([80, 95, 110, 128, 140, 167, 200, 250, 280, 330])
                fil = r.choice([24, 34, 36, 48, 72, 96, 144, 192])
                add("POY", mat, titer, int(round(titer / r.uniform(1.6, 1.75))), fil,
                    "PES POY" if mat == "PES" else "PA POY")
            elif kind == "FDY":
                mat = self.pick({"PES": 60, "PA6": 25, "PA66": 15})
                titer = r.choice([33, 44, 56, 78, 110, 167, 235])
                add("FDY", mat, titer, titer, r.choice([10, 12, 24, 34, 48, 68]), "FDY")
            elif kind == "Elastane":
                titer = r.choice([22, 33, 44, 78, 156])
                add("Elastane", "Elastane", titer, titer, r.choice([1, 3, 4, 5]), "Elastane")
            else:
                mat = self.pick({"PES": 70, "PA6": 30})
                titer = r.choice([44, 56, 78, 83, 110, 167])
                add("DTY", mat, titer, titer, r.choice([24, 34, 36, 48, 72]), "DTY / ATY")
        self.all_yarns = [y for v in self.yarns.values() for y in v]
        self.stats["Garne"] = len(self.all_yarns)

    def seed_spools(self) -> None:
        db, r = self.db, self.r
        self.spools_by_yarn: Dict[int, List[int]] = {}
        rows_log = []
        racks = "ABCDEF"
        n_spools = 0
        for y in self.all_yarns:
            if r.random() > 0.75:
                continue
            for _ in range(self.pick({1: 55, 2: 30, 3: 15})):
                charge = f"CH{r.randint(100000, 999999)}"
                received = self.when(START, self.now - dt.timedelta(days=3)).date()
                producer = r.choice(self.producers)
                tube = r.choice(["white", "black", "Black/Yellow", "green", "blue", "white / green"])
                for _ in range(r.randint(1, 6)):
                    discarded = r.random() < 0.25
                    loc = f"{r.choice(racks)}{r.randint(1, 4)}{r.randint(1, 9)}"
                    uid = self.pick_user(2)
                    sid = db.ins("tblyarnspool", {
                        "YarnID": y["id"], "Charge": charge, "WeightKg": round(r.uniform(0.3, 8.0), 2),
                        "Status": "discarded" if discarded else "in stock", "Location": loc,
                        "ReceivedDate": received,
                        "DiscardedDate": (received + dt.timedelta(days=r.randint(10, 200))) if discarded else None,
                        "UserID": uid, "GlobalID": gid(), "Colour": tube, "ProducerID": producer})
                    n_spools += 1
                    if not discarded:
                        self.spools_by_yarn.setdefault(y["id"], []).append(sid)
                    when = dt.datetime.combine(received, dt.time(9, 0))
                    rows_log.append((sid, "created", None, None, None, uid, self._uname(uid), when))
                    if discarded:
                        rows_log.append((sid, "discarded", "Status", "in stock", "discarded", uid, self._uname(uid),
                                         when + dt.timedelta(days=30)))
        db.many("tblyarnspoollog", ["SpoolID", "Action", "FieldName", "OldValue", "NewValue", "UserID", "Username",
                                    "ChangedAt"], rows_log)
        # ein paar Etiketten in der Warteschlange
        some = [s for v in self.spools_by_yarn.values() for s in v]
        r.shuffle(some)
        db.many("tblyarnlabelqueue", ["SpoolID", "QueuedDate", "PrintedDate", "UserID", "GlobalID"],
                [(s, self.now - dt.timedelta(days=r.randint(0, 5)), None, self.pick_user(2), gid())
                 for s in some[:6]])
        self.stats["Spulen"] = n_spools

    def _uname(self, uid: int) -> str:
        return next((u["name"] for u in self.users if u["id"] == uid), "")

    # ---------------------------------------------------------------- Stufe 2: Experimente
    def load_machines(self) -> None:
        db = self.db
        self.machines = {int(m["ID"]): m for m in db.q(
            "SELECT m.ID, m.Maschine, m.IsJoker, mt.Maschinentyp AS Typ FROM tblmaschine m "
            "JOIN tblmaschinentypen mt ON mt.ID = m.Maschinentyp")}
        self.fields: Dict[int, Dict[str, List[Dict[str, Any]]]] = {}
        for f in db.q("SELECT MachineID, StorageTable, OriginalName, FieldFunction, LookupTable "
                      "FROM tblmachinefields ORDER BY MachineID, FieldNumber"):
            st = (f["StorageTable"] or "tbltrial").lower()
            real = db.col(st, f["OriginalName"] or "")
            if not real:
                continue
            func = (f["FieldFunction"] or "").strip()
            lookup = None
            if func.lower().startswith("dropdown:"):
                lookup = func.split(":", 1)[1].strip().lower()
            elif (f["LookupTable"] or "").strip():
                lookup = f["LookupTable"].strip().lower()
            self.fields.setdefault(int(f["MachineID"]), {}).setdefault(st, []).append(
                {"col": real, "key": real.lower(), "func": func.lower(), "lookup": lookup})
        self.lab = {m["TableName"].lower(): m for m in db.q("SELECT * FROM tbllabmachines")}

    def field_value(self, f: Dict[str, Any], mtype: str, mname: str, plies: int = 1) -> Any:
        r, key = self.r, f["key"]
        if key in SPARSE and r.random() > 0.08:
            return None
        if key.startswith("comment"):
            return r.choice(COMMENTS)
        if f["lookup"] in ("tbljets",):
            return None   # Düsen setzt der Versuch (W3 / PreIntermingling: selten, siehe SPARSE)
        if f["lookup"]:
            ids = self.lookups.get(f["lookup"]) or []
            if key == "dtyprocessid":
                return None   # setzt der Versuch
            return str(r.choice(ids)) if ids and key in ("discconfiguration", "disctype") else (
                r.choice(ids) if ids else None)
        if f["func"] == "onlysz":
            return r.choice(["S", "Z"])
        if key == "mergeintoply":
            return 1 if plies > 1 else None
        if key == "speedshaft2" and mname in SPEED_RANGE and SPEED_RANGE[mname]:
            lo, hi = SPEED_RANGE[mname]
            return int(round(r.uniform(lo, hi) / 10) * 10)
        rg = RANGES.get(key)
        if rg is None:
            if "integer" in f["func"]:
                return r.randint(1, 50)
            if "double" in f["func"]:
                return round(r.uniform(0.5, 10), 1)
            return None
        v = self.rnd(*rg)
        if key in ("speedshaft2", "shaft2speed", "maingodet2-1", "maingodet2-2", "traverse"):
            v = int(round(v / 10) * 10)
        if key in ("temp1", "temp0") and r.random() < 0.6:
            v = 0
        return v

    def seed_requests_and_experiments(self) -> None:
        db, r = self.db, self.r
        n_exp = self.n(BASE_EXPERIMENTS, 3)
        weights = {}
        for mid, m in self.machines.items():
            name = m["Maschine"]
            if name.startswith("zzz"):
                continue
            weights[mid] = {"eAFK": 30, "AFK": 20, "Aalidhra": 12, "SSM DP2T": 12, "Zinser DW": 7, "Erdmann": 5,
                            "SSM Xeno AC": 6}.get(name, 2 if m["IsJoker"] else 3)
        pg_of = {"DTY": [1, 1, 1, 7, 8], "DT/DW": [3, 3, 7], "ATY": [2, 2, 7, 8], "AC": [4, 4, 8]}
        dates = sorted(self.workday(self.when(START, self.now - dt.timedelta(days=1))) for _ in range(n_exp))
        # neuere Experimente etwas dichter: letzte 120 Tage nochmals ~12 %
        extra = [self.workday(self.when(self.now - dt.timedelta(days=120), self.now - dt.timedelta(hours=6)))
                 for _ in range(max(1, n_exp // 8))]
        dates = sorted(dates[:n_exp - len(extra)] + extra)
        numbers: Dict[Tuple[int, int, int], int] = {}
        self.series_all: List[Dict[str, Any]] = []
        self.requests: List[Dict[str, Any]] = []
        prio: Dict[int, int] = {}
        for d in dates:
            mid = self.pick(weights)
            m = self.machines[mid]
            joker = bool(m["IsJoker"])
            mtype = m["Typ"]
            pg = r.choice(pg_of.get(mtype, [7]))
            ot = self.pick({1: 50, 2: 25, 3: 20, 4: 5})
            key = (d.year, pg, ot)
            numbers[key] = numbers.get(key, 0) + 1
            num = f"{numbers[key]:03d}"
            req_id = None
            project = r.choice(self.projects) if r.random() < 0.6 else None
            if r.random() < 0.45 and not joker:
                req = self.make_request(d - dt.timedelta(days=r.randint(5, 40)), status=4, project=project,
                                        mtype=mtype)
                req_id, project = req["id"], req["project"]
            exp_id = db.ins("tblexperimente", {
                "Jahr": d.year, "Produktgruppe": pg, "Bestellungstyp": ot, "Experimentnummer": num,
                "ExperimentID": f"{d.year}-{pg}{ot}-{num}", "ExperimentRequestID": req_id,
                "Beschreibung": r.choice([None, "Demo-Experiment (erfundene Daten)",
                                          f"Versuchsreihe auf {m['Maschine']}", "Kundenanfrage nachgestellt"]),
                "Maschine": mid, "GlobalID": gid(), "Projekt": project})
            n_series = 1 if joker else self.pick({1: 15, 2: 25, 3: 25, 4: 15, 5: 12, 6: 8})
            sdate = d
            for k in range(n_series):
                sdate = min(self.now - dt.timedelta(hours=1),
                            self.workday(sdate + dt.timedelta(days=r.randint(0, 25) if k else 0)))
                self.make_series(exp_id, k + 1, mid, sdate, joker, req_id, prio)
        # weitere Requests ohne Experiment: offen, abgelehnt, freigegeben
        for _ in range(self.n(60, 3)):
            d = self.workday(self.when(self.now - dt.timedelta(days=200), self.now - dt.timedelta(hours=2)))
            st = self.pick({1: 45, 2: 15, 3: 40})
            self.make_request(d, status=st, project=r.choice(self.projects),
                              mtype=r.choice(["DTY", "DTY", "ATY", "DT/DW", "AC"]))
        self.stats["Experimente"] = n_exp
        self.stats["Experiment Requests"] = len(self.requests)

    def make_request(self, d: dt.datetime, status: int, project: Optional[int], mtype: str) -> Dict[str, Any]:
        r = self.r
        y = r.choice(self.all_yarns)
        topic = r.choice([
            ("Mehr Knoten bei {y}", "Kunde wünscht stabilere Knoten bei gleicher Luftmenge."),
            ("Luftverbrauch senken mit {y}", "Gleiche Knotenzahl mit weniger Druck erreichen."),
            ("Neue Düse für {y} prüfen", "Prototyp gegen Standard vergleichen."),
            ("Höhere Geschwindigkeit {y}", "Verhalten bei höherer Geschwindigkeit untersuchen."),
            ("Reklamation nachstellen {y}", "Ungleichmässige Knoten beim Kunden nachstellen."),
            ("Grundlagenversuch {y}", "Einfluss von Overfeed und Druck messen."),
        ])
        uid = self.pick_user(1)
        row = {"Timestamp": d, "CreatedBy": uid, "Titel": topic[0].format(y=y["name"])[:255],
               "Versuchsgrund": topic[1],
               "Aufgabe": "Versuchsreihe nach Absprache fahren, Werte im Labor messen.",
               "Versuchsumfang": f"{r.randint(2, 5)} Serien mit je {r.randint(4, 10)} Versuchen",
               "Beurteilungsparameter": r.choice(["Knoten/m, CV, Stabilität", "Knoten/m und Festigkeit",
                                                  "Kräuselung, Schrumpf", "Titer, Dehnung"]),
               "Versuchsbedingungen": f"Maschine Typ {mtype}, Garn {y['name']}",
               "Versuchsort": "Technikum", "Bemerkungen": r.choice([None, "Dringend", "Mit Muster für Kunde"]),
               "Wunschtermin": d + dt.timedelta(days=r.randint(10, 60)), "Projekt": project,
               "RequestStatus": status,
               "DenialReason": "Thema bereits abgeklärt (erfunden)" if status == 2 else None}
        rid = self.db.ins("tblexperimentrequests", row)
        # ältere Fassungen (angenommene Änderungsvorschläge): Kopie mit PriorVersionOfID = aktuelle Anfrage
        if status in (3, 4) and r.random() < 0.12 and self.db.col("tblexperimentrequests", "PriorVersionOfID"):
            for k in range(r.randint(1, 2), 0, -1):
                old = dict(row, Timestamp=d - dt.timedelta(days=3 * k), PriorVersionOfID=rid,
                           Aufgabe=row["Aufgabe"] + f" (Fassung {3 - k})",
                           Versuchsumfang=f"{r.randint(1, 3)} Serien mit je {r.randint(3, 8)} Versuchen")
                self.db.ins("tblexperimentrequests", old)
        rec = {"id": rid, "status": status, "project": project, "created_by": uid, "yarn": y["id"], "date": d}
        self.requests.append(rec)
        return rec

    # ---------------------------------------------------------------- Serie + Versuche + Labor
    def status_for(self, d: dt.datetime, joker: bool) -> int:
        if joker:
            return 1
        age = (self.now - d).days
        if age > 120:
            return self.pick({5: 85, 3: 9, 4: 5, 2: 1})
        if age > 30:
            return self.pick({3: 40, 5: 35, 4: 10, 2: 15})
        return self.pick({1: 40, 2: 40, 3: 20})

    def make_series(self, exp_id: int, k: int, mid: int, d: dt.datetime, joker: bool, req_id: Optional[int],
                    prio: Dict[int, int]) -> None:
        db, r = self.db, self.r
        m = self.machines[mid]
        mtype, mname = m["Typ"], m["Maschine"]
        status = self.status_for(d, joker)
        prio[status] = prio.get(status, 0) + 1
        owner = self.pick_user(2)
        design = self.pick({"pressure": 30, "jet": 25, "of": 15, "speed": 12, "yarn": 10, "grid": 8})
        if mtype not in ("DTY",) and design == "of":
            design = "pressure"
        # Garne
        plies = self.choose_plies(mtype)
        if design == "yarn":
            pool = plies[0][1]
            alt = [y for y in pool if y["id"] != plies[0][0]["id"]]
            yarn_variants = [plies[0][0]] + r.sample(alt, min(len(alt), r.randint(1, 3)))
        else:
            yarn_variants = [plies[0][0]]
        # Düsen
        proc = {"DTY": "DTY", "DT/DW": "DT", "ATY": "ATY", "AC": "DT"}.get(mtype, "DTY")
        jets_pool = self.jets.get(proc) or self.jets["DTY"]
        main_yarn = plies[0][0]
        fitting = [j for j in jets_pool if j["titer"][0] <= main_yarn["dtex"] <= j["titer"][1]] or jets_pool
        if design == "jet":
            jets = r.sample(fitting, min(len(fitting), r.randint(2, 5)))
        else:
            jets = [r.choice(fitting)]
        housing = r.choice(self.housings)
        names = {"pressure": "Druckvariation", "jet": "Düsenvergleich", "of": "Overfeed-Variation",
                 "speed": "Geschwindigkeit", "yarn": "Garnvergleich", "grid": "Druck x Overfeed"}
        sname = f"{k:02d} {names[design]} {main_yarn['name']}"[:255]
        sid = db.ins("tbltrialseries", {
            "ExperimentID": exp_id, "SeriesName": sname, "MachineID": mid, "CreationDate": d,
            "CreatedBy": owner, "BacklogStatusID": status, "BacklogPrio": prio[status], "BacklogOwner": owner,
            "IsJoker": -1 if joker else 0, "OriginalJoker": mid if joker else None, "GlobalID": gid(),
            "Notes": r.choice([None, None, None, "Muster an Kunde geschickt", "Labor bitte priorisieren"])})
        series = {"id": sid, "exp": exp_id, "machine": mid, "mtype": mtype, "date": d, "status": status,
                  "owner": owner, "request": req_id, "yarn": main_yarn["id"], "jet": jets[0]["id"], "trials": []}
        self.series_all.append(series)

        # Grundeinstellung der Serie
        fields = self.fields.get(mid, {})
        base_t = {f["col"]: self.field_value(f, mtype, mname, len(plies)) for f in fields.get("tbltrial", [])}
        base_s = [{f["col"]: self.field_value(f, mtype, mname, len(plies)) for f in fields.get("tbltrialsettings", [])}
                  for _ in plies]
        pressure0 = round(r.uniform(2.5, 4.5) * 2) / 2
        have = {f["key"] for f in fields.get("tbltrial", [])}
        speed_col = next((db.col("tbltrial", c) for c in (SPEED_COL.get(mtype, "SpeedShaft2"), "SpeedShaft2",
                                                           "Shaft2Speed", "MainGodet2-1") if c.lower() in have), None)
        # Varianten der Versuche
        variants: List[Dict[str, Any]] = []
        if design == "pressure":
            steps = r.randint(5, 9)
            lo = round(r.uniform(1.5, 3.0) * 2) / 2
            for i in range(steps):
                variants.append({"p": round(lo + i * 0.5, 1)})
        elif design == "jet":
            for j in jets:
                for _ in range(r.randint(1, 3)):
                    variants.append({"jet": j, "p": pressure0})
        elif design == "of":
            for of in [round(1.5 + 0.5 * i, 1) for i in range(r.randint(5, 9))]:
                variants.append({"of": of, "p": pressure0})
        elif design == "speed":
            s0 = base_t.get(speed_col) or 600
            for i in range(r.randint(4, 8)):
                variants.append({"speed": int(round(s0 * (0.75 + 0.1 * i) / 10) * 10), "p": pressure0})
        elif design == "yarn":
            for y in yarn_variants:
                for p in (pressure0, pressure0 + 0.5):
                    variants.append({"yarn": y, "p": p})
        else:
            for p in (2.5, 3.5, 4.5):
                for of in (2.0, 3.0, 4.0):
                    variants.append({"p": p, "of": of})
        if r.random() < 0.3 and len(variants) < 12:
            variants = variants + [dict(v) for v in r.sample(variants, min(len(variants), r.randint(1, 3)))]
        dty_proc = 2 if any(p[0]["mat"] == "Elastane" for p in plies) else 1

        trial_rows = []
        for no, v in enumerate(variants, 1):
            jet = v.get("jet") or jets[0]
            row = dict(base_t)
            if v.get("of") is not None and db.col("tbltrial", "Shaft2x_OF") in row:
                row[db.col("tbltrial", "Shaft2x_OF")] = v["of"]
            if v.get("speed") is not None and speed_col:
                row[speed_col] = v["speed"]
            row.update({"TrialSeriesID": sid, "Versuchsnummer": no, "HousingID": housing, "JetID": jet["id"],
                        "JetPlate": str(r.randint(1, 4) if design != "jet" else (no % 4) + 1),
                        "AirPressure": v["p"], "Timestamp": d + dt.timedelta(minutes=10 * no),
                        "User": owner, "GlobalID": gid(), "IsReference": 0,
                        "DTYProcessID": dty_proc if mtype == "DTY" else None})
            if row.get(db.col("tbltrial", "W3_Jet") or "-") is None and row.get(db.col("tbltrial", "W3_AirPressure") or "-"):
                row[db.col("tbltrial", "W3_Jet")] = r.choice(self.jets["DT"])["id"]
            tid = db.ins("tbltrial", row)
            yarn = v.get("yarn") or plies[0][0]
            trial = {"id": tid, "no": no, "jet": jet, "p": v["p"], "yarn": yarn,
                     "of": row.get(db.col("tbltrial", "Shaft2x_OF") or "-"), "speed": row.get(speed_col),
                     "t_after": row.get(db.col("tbltrial", "YarnTensionAfterJet") or "-")}
            series["trials"].append(trial)
            trial_rows.append(trial)
            # Lagen
            for pi, (py, _pool, use) in enumerate(plies):
                s = dict(base_s[pi])
                t1 = s.get(db.col("tbltrialsettings", "YarnTensionT1") or "-")
                t2 = s.get(db.col("tbltrialsettings", "YarnTensionT2") or "-")
                ratio = round(t2 / t1, 2) if t1 and t2 else None
                spool = None
                yid = (yarn if pi == 0 else py)["id"]
                if self.spools_by_yarn.get(yid) and r.random() < 0.25:
                    spool = r.choice(self.spools_by_yarn[yid])
                pre_j = None
                if s.get(db.col("tbltrialsettings", "PreInterminglingHousing") or "-"):
                    pre_j = r.choice(self.jets["DT"])["id"]
                s.update({"TrialID": tid, "YarnID": yid, "Ply": f"Ply {pi + 1}",
                          "Position": str(s.get("Position") or r.randint(1, 216)), "GlobalID": gid(),
                          "YarnUseID": self.yuse.get(use) if use else None, "SpoolID": spool, "DYRatio": ratio,
                          "PreInterminglingJets": pre_j})
                db.ins("tbltrialsettings", s)

        # Referenzmuster
        if status in (3, 4, 5) and r.random() < 0.12:
            tid = db.ins("tbltrial", {"TrialSeriesID": sid, "Versuchsnummer": -1, "IsReference": 1,
                                      "ReferenceName": r.choice(["Referenz Kunde", "Ref. Standard", "Vorgänger-Garn"]),
                                      "GlobalID": gid(), "User": owner})
            ref = {"id": tid, "no": -1, "jet": jets[0], "p": pressure0, "yarn": main_yarn, "of": None,
                   "speed": None, "t_after": None, "ref": True}
            trial_rows.append(ref)
        self.seed_lab(series, trial_rows, mtype)
        self.stats["Serien"] = self.stats.get("Serien", 0) + 1
        self.stats["Versuche"] = self.stats.get("Versuche", 0) + len(variants)

    def choose_plies(self, mtype: str) -> List[Tuple[Dict[str, Any], List[Dict[str, Any]], Optional[str]]]:
        r, Y = self.r, self.yarns
        poy = Y["POY"] or self.all_yarns
        fdy = Y["FDY"] or self.all_yarns
        el = Y["Elastane"] or self.all_yarns
        dty = Y["DTY"] or fdy
        if mtype == "DTY":
            kind = self.pick({1: 80, 2: 15, "EL": 5})
            if kind == 1:
                return [(r.choice(poy), poy, None)]
            if kind == 2:
                a = r.choice(poy)
                return [(a, poy, None), (r.choice(poy), poy, None)]
            return [(r.choice(poy), poy, None), (r.choice(el), el, "Elastane")]
        if mtype == "DT/DW":
            return [(r.choice(poy), poy, None)]
        if mtype == "ATY":
            return [(r.choice(fdy), fdy, "Core"), (r.choice(fdy), fdy, "Effect")]
        if mtype == "AC":
            return [(r.choice(el), el, "Elastane"), (r.choice(dty + fdy), dty + fdy, "Effect")]
        return [(r.choice(self.all_yarns), self.all_yarns, None)]

    # ---------------------------------------------------------------- Labor-Werte (erfundenes Modell)
    def model(self, t: Dict[str, Any]) -> Dict[str, float]:
        """Knoten/m, CV und Stabilität aus Düse, Druck, Overfeed, Geschwindigkeit, Titer (frei erfunden)."""
        r, j = self.r, t["jet"]
        p = float(t["p"] or 3.0)
        of = float(t["of"]) if t.get("of") is not None else 3.0
        spd = float(t["speed"]) if t.get("speed") else 700.0
        dtex = float(t["yarn"]["dtex"] or 100)
        fpm = (j["q"] * 115 * (1 - math.exp(-(p - 0.8) / 1.7)) * (1 + 0.05 * (of - 3))
               * (1 - 0.00035 * (spd - 700)) * (dtex / 100) ** -0.18)
        fpm = max(8.0, fpm * r.gauss(1, 0.05))
        cv = max(6.0, min(70.0, 42 - 0.22 * fpm + j["cv"] + r.gauss(0, 2.5)))
        k = j["k"] * (1.15 - 0.08 * (p - 3))
        stab = {tn: max(3.0, min(100.0, 100 * math.exp(-k * tn) + r.gauss(0, 2.5))) for tn in (0.3, 0.6, 1.0, 1.3)}
        return {"fpm": fpm, "cv": cv, "stab": stab, "dtex": dtex}

    def seed_lab(self, series: Dict[str, Any], trials: List[Dict[str, Any]], mtype: str) -> None:
        r, db = self.r, self.db
        status = series["status"]
        plan = {"DTY": {"tbllabortiter": .9, "tbllaborstatimatm": .6, "tbllaborstatimatds": .2,
                        "tbllaboritematlab": .85, "tbllaboritematplus": .1, "tbllabordtyomat": .45,
                        "tbllaborekb": .55, "tbllaborkochschrumpf": .3, "tbllaborheissluftschrumpf": .15,
                        "tbllaborwaterbath": .3, "tbllaborrapid600": .12, "jetair": .35},
                "DT/DW": {"tbllabortiter": .9, "tbllaborstatimatm": .8, "tbllaboritematlab": .7,
                          "tbllaborwaterbath": .4, "tbllaborrapid600": .3, "jetair": .2},
                "ATY": {"tbllabortiter": .9, "tbllaborstatimatm": .7, "tbllaboratyomat": .6,
                        "tbllaboratyshrinkage": .5, "jetair": .3},
                "AC": {"tbllabortiter": .9, "tbllaborstatimatm": .8, "tbllaborstatimatds": .3}}.get(mtype, {})
        chosen = [t for t, pr in plan.items() if r.random() < pr]
        if status == 5 and not chosen:
            chosen = ["tbllabortiter"]
        tensions = [0.0] + ([0.3, 0.6, 1.0, 1.3] if r.random() < 0.8 else r.sample([0.3, 0.6, 1.0, 1.3], 2))

        def filled(t: Dict[str, Any]) -> bool:
            if status in (3, 4, 5):
                return r.random() < 0.97
            if status == 2:
                return r.random() < 0.5
            return False

        rows: Dict[str, List[Tuple]] = {}
        uid_lab = self.pick_user(2)
        for t in trials:
            md = self.model(t)
            ok = filled(t)
            ts = series["date"] + dt.timedelta(days=r.randint(1, 10)) if ok else None

            def v(x: float, dec: int = 2) -> Optional[float]:
                return round(x, dec) if ok else None

            for tbl in chosen:
                if tbl == "jetair":
                    continue
                if tbl == "tbllabortiter":
                    rows.setdefault(tbl, []).append((t["id"], v(md["dtex"] * r.gauss(1.0, 0.015)), uid_lab, ts, gid()))
                elif tbl in ("tbllaborstatimatm", "tbllaborstatimatds"):
                    rows.setdefault(tbl, []).append((t["id"], v(r.uniform(18, 32)), v(r.uniform(2, 7)),
                                                     v(r.uniform(3.2, 4.6)), v(r.uniform(1.5, 5)), uid_lab, ts, gid()))
                elif tbl in ("tbllaboritematlab", "tbllaboritematplus"):
                    for tn in tensions:
                        if tn == 0.0:
                            f, fcv, stab = md["fpm"], md["cv"], None
                        else:
                            f = md["fpm"] * md["stab"][tn] / 100
                            fcv, stab = md["cv"] * r.uniform(1.0, 1.3), md["stab"][tn]
                        base = (t["id"], v(f), v(fcv), tn, v(stab) if stab is not None else None)
                        if tbl == "tbllaboritematplus":
                            base += (v(r.uniform(8, 20)), v(r.uniform(2, 6)), v(r.uniform(1.5, 4)), v(r.uniform(0.3, 1.5)))
                        rows.setdefault(tbl, []).append(base + (uid_lab, ts, gid()))
                elif tbl == "tbllabordtyomat":
                    f = md["fpm"] * r.gauss(1, 0.04)
                    avg_fp = 1000 / f
                    kl, ol = r.uniform(1.2, 3.5), max(2.0, avg_fp - r.uniform(1.2, 3.5))
                    st = md["stab"]
                    rows.setdefault(tbl, []).append((
                        t["id"], v(f), v(md["cv"]), v(avg_fp, 3), v(avg_fp * md["cv"] / 100, 3),
                        v(r.uniform(20, 45)), v(kl), v(kl * 0.3), v(r.uniform(25, 60)), v(ol), v(ol * 0.4),
                        v(f * 0.6), v(f * 0.3), v(f * 0.1), v(st[0.3]), v(st[0.6]), v(st[1.0]), v(st[1.3]),
                        "demo-model" if ok else None, v(ol * 3), v(kl * 2.5), uid_lab, ts, gid()))
                elif tbl == "tbllaboratyomat":
                    core = r.uniform(150, 320)
                    rows.setdefault(tbl, []).append((
                        t["id"], ts, "demo" if ok else None, v(r.uniform(80, 120), 1), v(core * 1.25, 1), v(core, 1),
                        v(r.uniform(6, 18)), v(r.uniform(15, 45)), v(r.uniform(20, 90), 1), v(r.uniform(150, 600), 1),
                        v(r.uniform(5, 15)), v(r.uniform(5, 30)), uid_lab, gid()))
                elif tbl == "tbllaborekb":
                    rows.setdefault(tbl, []).append((t["id"], v(r.uniform(30, 55)), v(r.uniform(3, 10)),
                                                     v(r.uniform(20, 45)), v(r.uniform(3, 10)),
                                                     v(r.uniform(75, 92)), v(r.uniform(2, 8)), uid_lab, ts, gid()))
                elif tbl in ("tbllaborkochschrumpf", "tbllaborheissluftschrumpf", "tbllaboratyshrinkage"):
                    rows.setdefault(tbl, []).append((t["id"], v(r.uniform(2, 10)), v(r.uniform(3, 12)), uid_lab, ts,
                                                     gid()))
                elif tbl == "tbllaborwaterbath":
                    for _ in range(3):
                        rows.setdefault(tbl, []).append((t["id"], v(md["fpm"] * r.gauss(0.85, 0.06)), uid_lab, ts,
                                                         gid()))
                elif tbl == "tbllaborrapid600":
                    spd = r.uniform(40, 120)
                    rows.setdefault(tbl, []).append((t["id"], v(spd), v(spd * 1.02), v(spd * 0.08), uid_lab, ts,
                                                     gid()))
        cols = {"tbllabortiter": ["TrialID", "Titer", "User", "Timestamp", "GlobalID"],
                "tbllaborstatimatm": ["TrialID", "Elongation", "ElongationCV", "Tenacity", "TenacityCV", "User",
                                      "Timestamp", "GlobalID"],
                "tbllaboritematlab": ["TrialID", "FPm", "FPmCV", "Tension", "Stability", "User", "Timestamp",
                                      "GlobalID"],
                "tbllaboritematplus": ["TrialID", "FPm", "FPmCV", "Tension", "Stability", "OLX", "OLS", "KLX", "KLS",
                                       "User", "Timestamp", "GlobalID"],
                "tbllabordtyomat": ["TrialID", "FPm", "CV_FP", "AvgFP", "StdDevFP", "CV_KL", "AvgKL", "StdDevKL",
                                    "CV_OL", "AvgOL", "StdDevOL", "AKnots", "BKnots", "CKnots", "Stab_03", "Stab_06",
                                    "Stab_10", "Stab_13", "Stab_03_model", "maxOL", "maxKL", "UserID", "Timestamp",
                                    "GlobalID"],
                "tbllaboratyomat": ["TrialID", "Timestamp", "ParamsVersion", "LengthM", "GlobalMeanUm", "CoreMeanUm",
                                    "CoreCVPct", "DeltaPct", "DensityPerM", "HeightMedianUm", "BulkIndexPct",
                                    "SpacingCVPct", "UserID", "GlobalID"],
                "tbllaborekb": ["TrialID", "EinkräuselungX", "EinkräuselungCV", "KennkräuselungX", "KennkräuselungCV",
                                "KräuselbeständigkeitX", "KräuselbeständigkeitCV", "User", "Timestamp", "GlobalID"],
                "tbllaborwaterbath": ["TrialID", "FPm", "User", "Timestamp", "GlobalID"],
                "tbllaborrapid600": ["TrialID", "SPD", "AvgSPD", "StdDevSPD", "User", "Timestamp", "GlobalID"]}
        cols["tbllaborstatimatds"] = cols["tbllaborstatimatm"]
        for t_ in ("tbllaborkochschrumpf", "tbllaborheissluftschrumpf", "tbllaboratyshrinkage"):
            cols[t_] = ["TrialID", "ShrinkageX", "ShrinkageCV", "User", "Timestamp", "GlobalID"]
        for tbl, rws in rows.items():
            db.many(tbl, cols[tbl], rws)
            self.stats["Labor-Zeilen"] = self.stats.get("Labor-Zeilen", 0) + len(rws)
        # Düsen-Luftverbrauch: pro Serie je physische Düse x Platte x Druck
        if "jetair" in chosen:
            seen = set()
            out = []
            fill = status in (3, 4, 5)
            for t in trials:
                if t.get("ref"):
                    continue
                key = (t["jet"]["id"], t["p"])
                if key in seen:
                    continue
                seen.add(key)
                j = t["jet"]
                q = 0.55 * j["holes"] * j["bore"] ** 2 * (float(t["p"]) + 1) * r.gauss(1, 0.04)
                out.append((series["id"], j["id"], None, t["p"], round(q, 3) if fill else None, uid_lab, gid()))
            db.many("tbllaborjetairconsumption", ["TrialSeriesID", "JetID", "JetPlate", "AirPressure",
                                                  "AirConsumption", "UserID", "GlobalID"], out)

    # ---------------------------------------------------------------- Stufe 3: Drumherum
    def seed_extras(self) -> None:
        db, r = self.db, self.r
        notes, changes, notifs = [], [], []
        for s in self.series_all:
            real = [t for t in s["trials"]]
            if real and r.random() < 0.15:
                t = r.choice(real)
                notes.append(("tbltrial", t["id"], r.choice(["", "AirPressure"]), t["id"], s["id"],
                              r.choice(["Spule hatte Fehlstellen", "Wert nochmals prüfen", "Muster an Kunde",
                                        "Bild im Anhang", "Druckregler getauscht"]),
                              s["date"] + dt.timedelta(days=1), s["owner"]))
            if s["status"] in (3, 4, 5) and real and r.random() < 0.3:
                for t in r.sample(real, min(len(real), r.randint(1, 4))):
                    old = float(t["p"])
                    changes.append((s["date"] + dt.timedelta(days=r.randint(1, 5)), s["owner"], "tblTrial", t["id"],
                                    "AirPressure", str(old - 0.5), str(old), t["id"], s["id"], "edit"))
            if s["status"] in (2, 3) and r.random() < 0.4:
                notifs.append((s["owner"], s["id"], self.now - dt.timedelta(days=r.randint(0, 20)),
                               None if r.random() < 0.6 else self.now, "Labor-Werte eingetragen", "series"))
        db.many("tblnote", ["TableName", "RowID", "FieldName", "TrialID", "SeriesID", "NoteText", "CreatedAt",
                            "CreatedBy"], notes)
        db.many("tblchangelog", ["ChangedAt", "UserID", "TableName", "RowID", "FieldName", "OldValue", "NewValue",
                                 "TrialID", "SeriesID", "Source"], changes)
        db.many("tblnotification", ["RecipientUserID", "TrialSeriesID", "CreatedAt", "ReadAt", "Message",
                                    "NotificationType"], notifs)
        # Fazits (Done / To Be Cleaned / Archived)
        conc = []
        for s in self.series_all:
            if s["status"] not in (3, 4, 5) or r.random() > 0.6 or not s["trials"]:
                continue
            best = sorted(s["trials"], key=lambda t: -self.model(t)["fpm"])[:r.randint(1, 2)]
            outcome = self.pick({"achieved": 45, "partly": 30, "not_achieved": 15, "open": 10})
            rec = self.pick({"follow_up": 40, "release": 35, "discard": 25})
            when = s["date"] + dt.timedelta(days=r.randint(5, 30))
            conc.append((s["id"], None if s["request"] else "Einfluss der Einstellung auf die Knoten klären",
                         outcome, r.choice(["Höherer Druck bringt mehr Knoten, Stabilität bleibt gut.",
                                            "Düse B ist klar besser als Düse A.",
                                            "Kein klarer Unterschied zwischen den Varianten.",
                                            "Overfeed hat kaum Einfluss, Druck dominiert.",
                                            "Ziel nur teilweise erreicht, CV noch zu hoch."]),
                         ",".join(str(t["id"]) for t in best),
                         "Erfundene Erkenntnisse für Testzwecke.\n- Punkt 1\n- Punkt 2", rec,
                         r.choice([None, "Folgeversuch mit anderem Garn", "An Kunde freigeben"]),
                         s["owner"], when, s["owner"], when))
        db.many("tblseriesconclusion", ["TrialSeriesID", "Goal", "Outcome", "Summary", "BestTrials", "Findings",
                                        "Recommendation", "RecommendationText", "CreatedBy", "CreatedAt",
                                        "UpdatedBy", "UpdatedAt"], conc)
        self.stats["Fazits"] = len(conc)
        # Inventur: eine abgeschlossene Runde
        su = self.pick_user(4)
        started = self.now - dt.timedelta(days=70)
        rid = db.ins("tblstocktakeround", {"Name": "Inventur Demo", "StartedAt": started, "StartedBy": su,
                                           "ClosedAt": started + dt.timedelta(days=3), "ClosedBy": su})
        spools = db.q("SELECT ID, Location FROM tblyarnspool WHERE Status = 'in stock'")
        by_loc: Dict[str, List[int]] = {}
        for sp in spools:
            by_loc.setdefault(sp["Location"], []).append(int(sp["ID"]))
        items, locs = [], []
        for loc, ids in sorted(by_loc.items()):
            when = started + dt.timedelta(hours=r.randint(1, 60))
            uid = self.pick_user(2)
            found = len(ids)
            for sid_ in ids:
                res = "found" if r.random() < 0.95 else "missing_kept"
                found -= res != "found"
                items.append((rid, loc, sid_, res, None, when, uid))
            locs.append((rid, loc, 0, when, uid, len(ids), found))
        db.many("tblstocktakelocation", ["RoundID", "Location", "Excluded", "CheckedAt", "CheckedBy", "Expected",
                                         "Found"], locs)
        db.many("tblstocktakeitem", ["RoundID", "Location", "SpoolID", "Result", "Detail", "CheckedAt", "CheckedBy"],
                items)
        # Quick Scan: zwei Regelsätze
        fields = {f["field_key"]: int(f["field_id"]) for f in db.q("SELECT field_id, field_key FROM tblrequirementfield")}
        if fields:
            s1 = db.ins("tblrequirementset", {"project_id": self.projects[0], "set_name": "Demo: viele stabile Knoten",
                                              "description": "Erfundener Regelsatz", "is_active": 1,
                                              "created_by": self.users[0]["name"]})
            rules = [("knoten_per_m", "must", ">=", 60, None, None, None), ("stabilitaet_10", "weighted", ">=", 50,
                                                                            None, None, 2.0),
                     ("knoten_per_m", "weighted", ">=", 90, None, None, 1.0)]
            for i, (fk, typ, op, tgt, lo, hi, w) in enumerate(rules):
                if fk in fields:
                    db.ins("tblrequirementrule", {"set_id": s1, "field_id": fields[fk], "rule_type": typ,
                                                  "operator": op, "target_value": tgt, "min_value": lo,
                                                  "max_value": hi, "weight": w, "sort_order": (i + 1) * 10,
                                                  "is_active": 1})
            s2 = db.ins("tblrequirementset", {"project_id": self.projects[1], "set_name": "Demo: Festigkeit",
                                              "description": "Erfundener Regelsatz", "is_active": 1,
                                              "created_by": self.users[1]["name"]})
            if "festigkeit" in fields:
                db.ins("tblrequirementrule", {"set_id": s2, "field_id": fields["festigkeit"], "rule_type": "must",
                                              "operator": ">=", "target_value": 3.5, "sort_order": 10, "is_active": 1})

    def seed_attachments(self) -> None:
        """Künstliche Bilder (Garnlinien + DEMO) und einseitige PDFs für einen Teil der fertigen Serien."""
        from PIL import Image, ImageDraw
        r, db = self.r, self.db
        if not file_roots._dev():
            return
        img_root = pathlib.Path(file_roots.folder("TRIALSERIES_IMAGES")) / FAKE_SUBDIR
        pdf_root = pathlib.Path(file_roots.folder("TRIALSERIES_PDFS")) / FAKE_SUBDIR
        imgs = pdfs = 0
        for s in self.series_all:
            if s["status"] not in (3, 4, 5):
                continue
            if r.random() < 0.15:
                folder = img_root / str(s["id"])
                folder.mkdir(parents=True, exist_ok=True)
                for k in range(r.randint(1, 3)):
                    im = Image.new("RGB", (900, 600), (r.randint(20, 60),) * 3)
                    d = ImageDraw.Draw(im)
                    for line in range(r.randint(3, 7)):
                        y0, amp, per = r.randint(60, 540), r.uniform(5, 40), r.uniform(40, 160)
                        pts = [(x, y0 + amp * math.sin(x / per * 2 * math.pi)) for x in range(0, 901, 6)]
                        d.line(pts, fill=(230, 230, 220), width=r.randint(3, 9))
                    d.text((20, 20), f"DEMO - erfunden - Serie {s['id']} Bild {k + 1}", fill=(255, 200, 0))
                    name = uuid.uuid4().hex + ".png"
                    im.save(folder / name)
                    db.ins("tbltrialseriesimage", {"TrialSeriesID": s["id"], "RelativePath": str(folder) + "\\",
                                                   "StoredFilename": name, "OriginalFilename": f"demo_{k + 1}.png",
                                                   "CreatedAT": s["date"] + dt.timedelta(days=2),
                                                   "CreatedBy": s["owner"]})
                    imgs += 1
            if r.random() < 0.08:
                folder = pdf_root / str(s["id"])
                folder.mkdir(parents=True, exist_ok=True)
                page = Image.new("RGB", (1240, 1754), "white")
                d = ImageDraw.Draw(page)
                d.text((100, 100), "DEMO-Laborbericht (erfundene Daten)", fill="black")
                for i, t in enumerate(s["trials"][:20]):
                    d.text((100, 180 + i * 40), f"V{t['no']:03d}   {self.model(t)['fpm']:.1f} FP/m", fill="black")
                name = uuid.uuid4().hex + ".pdf"
                page.save(folder / name, "PDF")
                db.ins("tbltrialseriespdf", {"TrialSeriesID": s["id"], "RelativePath": str(folder) + "\\",
                                             "StoredFilename": name, "OriginalFilename": "demo_bericht.pdf",
                                             "CreatedAt": s["date"] + dt.timedelta(days=3), "CreatedBy": s["owner"]})
                pdfs += 1
        self.stats["Bilder"] = imgs
        self.stats["PDFs"] = pdfs

    # ---------------------------------------------------------------- Stufe 4: Series Requests (über die App-Logik)
    def seed_series_requests(self) -> None:
        from db import series_requests as sr
        r = self.r
        if not sr.tables_ready():
            print("  Series-Request-Tabellen fehlen - übersprungen.")
            return
        su = next(u for u in self.users if u["level"] >= 4)
        su_user = {"id": su["id"], "access_level": 4}
        by_req: Dict[int, List[Dict[str, Any]]] = {}
        for s in self.series_all:
            if s["request"]:
                by_req.setdefault(s["request"], []).append(s)
        n = 0
        for req in self.requests:
            series = by_req.get(req["id"])
            if req["status"] == 4 and series and r.random() < 0.6:
                items = [{"title": f"Serie {i + 1}: {next(y['name'] for y in self.all_yarns if y['id'] == s['yarn'])}",
                          "yarn_id": s["yarn"], "jet_id": s["jet"]} for i, s in enumerate(series[:20])]
                ids = sr.create_many(su_user, req["id"], items)
                sr.approve(su_user, req["id"])
                for s, sr_id in zip(series, ids):
                    sr.link_series(su_user, s["id"], sr_id)
                    if s["status"] == 5 and r.random() < 0.7:
                        sr.close(su_user, sr_id, self.pick({"achieved": 60, "not_achieved": 30, "discarded": 10}),
                                 "Erfundenes Ergebnis")
                n += len(ids)
            elif req["status"] in (1, 3) and r.random() < 0.5:
                y = next(y for y in self.all_yarns if y["id"] == req["yarn"])
                ids = sr.create_many(su_user, req["id"], [{"title": f"Serie {k + 1}: {y['name']}", "yarn_id": y["id"]}
                                                          for k in range(r.randint(1, 3))])
                if req["status"] == 3:
                    sr.approve(su_user, req["id"])
                n += len(ids)
        self.stats["Series Requests"] = n


# ====================================================================== main
def main() -> None:
    ap = argparse.ArgumentParser(description="Erfundene Testdaten für tripplet_dev_local")
    ap.add_argument("action", choices=["status", "apply", "reset"])
    ap.add_argument("--size", choices=list(SIZES), default="large")
    ap.add_argument("--seed", type=int, default=7)
    ap.add_argument("--reset", action="store_true", help="vor apply alle Daten-Tabellen leeren")
    ap.add_argument("--yes", action="store_true", help="Leeren ohne Rückfrage")
    ap.add_argument("--password", default=DEFAULT_PASSWORD, help="Passwort aller Test-Benutzer")
    a = ap.parse_args()

    db = DB()
    if a.action == "status":
        status(db)
        return
    if a.action == "reset" or a.reset:
        if not a.yes:
            sys.exit("Leeren nur mit --yes (löscht alle Daten-Tabellen in tripplet_dev_local).")
        reset(db)
        if a.action == "reset":
            return
    missing = [t for t in ("tblmaschine", "tblmachinefields", "tbllabmachines", "tblaccessright", "tblbacklogstatus")
               if db.count(t) == 0]
    if missing:
        sys.exit(f"Einstellungs-Tabellen leer: {', '.join(missing)} - zuerst aus prod kopieren.")
    busy = [t for t in ("tbluser", "tblexperimente", "tbltrial", "tblyarn", "tbljets") if db.count(t)]
    if busy:
        sys.exit(f"Daten schon vorhanden ({', '.join(busy)}) - mit --reset --yes neu füllen.")

    s = Seeder(db, SIZES[a.size], a.seed, a.password)
    try:
        print("1/4 Benutzer und Stammdaten ...")
        s.seed_users()
        s.seed_master()
        s.seed_jets()
        s.seed_yarns()
        s.seed_spools()
        db.cn.commit()
        print("2/4 Experimente, Serien, Versuche, Labor ...")
        s.load_machines()
        s.seed_requests_and_experiments()
        db.cn.commit()
        print("3/4 Notizen, Fazits, Anhänge, Inventur, Quick Scan ...")
        s.seed_extras()
        s.seed_attachments()
        db.cn.commit()
    except Exception:
        db.cn.rollback()
        raise
    print("4/4 Series Requests (über die App-Logik) ...")
    s.seed_series_requests()
    print()
    for k, v in s.stats.items():
        print(f"  {k:22s} {v:>7}")
    print(f"\nLogins: {LOGIN_FILE}")


if __name__ == "__main__":
    main()
