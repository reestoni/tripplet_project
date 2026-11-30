"""Series Requests below the Experiment Request (db/series_requests.py, user decision 2026-11-30).

    python tools/series_requests_migration.py status     [--target dev|prod]
    python tools/series_requests_migration.py apply      [--target dev|prod]
    python tools/series_requests_migration.py apply-data [--target dev|prod]   (dry run without --yes)
    python tools/series_requests_migration.py rollback   [--target dev|prod]

apply:      creates tblSeriesRequest, tblSeriesRequestVersion, tblSeriesRequestLink (CREATE TABLE IF NOT EXISTS)
apply-data: every existing request without series requests gets one series request "A" holding all trial series of
            its experiments (series_requests.backfill_existing) - only with --yes, otherwise it only counts.
rollback:   drops the three tables again - refused while they hold series requests that were not taken over
            from existing requests (i.e. made by people).

Nothing in an existing table is changed, so older TrippleT versions (desktop and web) keep working: they simply do not
know the new tables. Without --target only dev_local (TRIPPLET_MODE=dev_local, database tripplet_dev_local).
dev / prod only on explicit request of the user.
"""
from __future__ import annotations

import os
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

TARGETS = {"dev_local": "tripplet_dev_local", "dev": "tripplet_dev", "prod": "tripplet"}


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


def _clear_cache(c) -> None:
    for name in ("_TABLE_EXISTS_CACHE",):
        cache = getattr(c, name, None)
        if hasattr(cache, "clear"):
            cache.clear()


def main(argv) -> None:
    args = list(argv)
    target = "dev_local"
    if "--target" in args:
        i = args.index("--target")
        target = args[i + 1] if i + 1 < len(args) else ""
        del args[i:i + 2]
    yes = "--yes" in args
    args = [a for a in args if a != "--yes"]
    cmd = args[0] if args else "status"
    c = _guard(target)
    from db import series_requests as sr
    there = {t: _exists(c, t) for t in sr.TABLES}
    for t, ok in there.items():
        n = c.fetch_all(f"SELECT COUNT(*) AS n FROM {t}")[0]["n"] if ok else None
        print(f"{c.current_db_name()}: {t} {'exists, ' + str(n) + ' rows' if ok else 'missing'}")
    if cmd == "apply":
        if all(there.values()):
            print("already there - nothing to do")
            return
        for sql in sr.CREATE_SQL:
            c.execute(sql)
        _clear_cache(c)
        print("done: tables created" if all(_exists(c, t) for t in sr.TABLES) else "FAILED")
    elif cmd == "apply-data":
        if not all(there.values()):
            raise SystemExit("Refused: run apply first.")
        _clear_cache(c)
        stats = sr.backfill_existing(dry_run=not yes)
        print(("done: " if yes else "dry run (add --yes to write): ") + str(stats))
    elif cmd == "rollback":
        if not any(there.values()):
            print("not there - nothing to do")
            return
        if there[sr.T_SR]:
            own = c.fetch_all(f"SELECT COUNT(*) AS n FROM {sr.T_VER} WHERE Kind <> 'initial' OR "
                              f"Reason IS NULL OR Reason <> 'taken over from the existing request'")[0]["n"] \
                if there[sr.T_VER] else 0
            made = c.fetch_all(f"SELECT COUNT(*) AS n FROM {sr.T_SR} WHERE Code <> 'A' OR CreatedAt IS NULL "
                               f"OR UpdatedAt IS NOT NULL")[0]["n"]
            if own or made:
                raise SystemExit(f"Refused: {made} series requests / {own} versions were made by people.")
        for t in reversed(sr.TABLES):
            if there[t]:
                c.execute(f"DROP TABLE {t}")
        print("done: tables dropped")
    elif cmd != "status":
        raise SystemExit(f"unknown command {cmd!r}")


if __name__ == "__main__":
    main(sys.argv[1:])
