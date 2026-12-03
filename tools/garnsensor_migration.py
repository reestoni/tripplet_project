"""Garnsensor P1 tables (db/garnsensor.py, Auftrag 2026-12-03).

    python tools/garnsensor_migration.py status   [--target dev|prod]
    python tools/garnsensor_migration.py apply    [--target dev|prod]
    python tools/garnsensor_migration.py rollback [--target dev|prod]

apply:    creates tblGarnsensorDevice and tblGarnsensorMeasurement (CREATE TABLE IF NOT EXISTS - nothing else is touched)
rollback: drops them again - refused while they hold rows.

Without --target only dev_local (TRIPPLET_MODE=dev_local, database tripplet_dev_local). dev / prod only on explicit
request of the user. Older TrippleT versions are not affected (they do not know the tables); without them the web app
still measures (file + tbllabordtyomat), it only keeps no P1 rows.
"""
from __future__ import annotations

import os
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

TARGETS = {"dev_local": "tripplet_dev_local", "dev": "tripplet_dev", "prod": "tripplet"}
TABLES = ("tblGarnsensorDevice", "tblGarnsensorMeasurement")


def _guard(target: str):
    if target not in TARGETS:
        raise SystemExit(f"Refused: unknown target {target!r}.")
    if os.environ.get("TRIPPLET_MODE") != target:
        raise SystemExit(f"Refused: set TRIPPLET_MODE={target} for target {target}.")
    from db import connection as c
    if c.is_offline_mode() or c.current_db_name() != TARGETS[target]:
        raise SystemExit(f"Refused: database is {c.current_db_name()!r}, expected {TARGETS[target]!r}.")
    return c


def _exists(c, table: str) -> bool:
    return bool(c.fetch_all("SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() "
                            "AND LOWER(TABLE_NAME) = ?", [table.lower()]))


def main(argv) -> None:
    args = list(argv)
    target = "dev_local"
    if "--target" in args:
        i = args.index("--target")
        target = args[i + 1] if i + 1 < len(args) else ""
        del args[i:i + 2]
    cmd = args[0] if args else "status"
    c = _guard(target)
    from db import garnsensor as g
    counts = {}
    for t in TABLES:
        counts[t] = c.fetch_all(f"SELECT COUNT(*) AS n FROM {t}")[0]["n"] if _exists(c, t) else None
        print(f"{c.current_db_name()}: {t} " + ("missing" if counts[t] is None else f"exists, {counts[t]} rows"))
    if cmd == "apply":
        for t, sql in zip(TABLES, (g.CREATE_DEVICE_SQL, g.CREATE_MEAS_SQL)):
            if counts[t] is None:
                c.execute(sql)
                print(f"done: {t} created" if _exists(c, t) else f"FAILED: {t}")
        if hasattr(c, "_TABLE_EXISTS_CACHE"):
            c._TABLE_EXISTS_CACHE.clear()
    elif cmd == "rollback":
        if any(counts[t] for t in TABLES):
            raise SystemExit("Refused: the tables hold rows.")
        for t in TABLES:
            if counts[t] is not None:
                c.execute(f"DROP TABLE {t}")
                print(f"done: {t} dropped")
    elif cmd != "status":
        raise SystemExit(f"unknown command {cmd!r}")


if __name__ == "__main__":
    main(sys.argv[1:])
