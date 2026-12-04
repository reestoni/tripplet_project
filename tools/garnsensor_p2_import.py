"""Garnsensor P2: measurements from the SD card -> HDF5 files TrippleT/YarnScope can read (P1 layout).

    python tools/garnsensor_p2_import.py <SD card | /GS folder | run folder> --out <folder> [--series N --trial V]
                                         [--run M00007] [--no-eval] [--overwrite]

--out is required and is the only place written to (copy the file to the YarnScope DTY folder yourself, named
<series>_<trial>_<stamp>.h5, then the automatic analysis and the YarnScope tab of the trial find it).
--series/--trial only name the file (one run at a time). Without --no-eval every file is evaluated on the PC as well and
the Teensy result is printed next to it (see ui/yarnscope/garnsensor/p2_import.py).
"""
from __future__ import annotations

import argparse
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def main(argv=None) -> int:
    from ui.yarnscope.garnsensor import p2_import as imp
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source", help="SD card root, its GS folder or one run folder (M00007)")
    ap.add_argument("--out", required=True, help="folder for the .h5 files")
    ap.add_argument("--run", action="append", help="only this run (M00007), can be repeated")
    ap.add_argument("--series", type=int, help="TrialSeriesID for the file name")
    ap.add_argument("--trial", type=int, help="trial number for the file name")
    ap.add_argument("--no-eval", action="store_true", help="only convert, no evaluation on the PC")
    ap.add_argument("--overwrite", action="store_true")
    a = ap.parse_args(argv)
    runs = imp.find_runs(a.source)
    if a.run:
        want = {r.upper() for r in a.run}
        runs = [r for r in runs if r.name.upper() in want]
    if not runs:
        print("No P2 measurements found.")
        return 1
    if (a.series or a.trial) and len(runs) != 1:
        print("--series/--trial need exactly one run (use --run).")
        return 2
    out_dir = pathlib.Path(a.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    rc = 0
    for run in runs:
        try:
            meta = imp.read_meta(run)
            target = out_dir / imp.default_name(meta, a.series, a.trial)
            r = imp.convert(run, target, evaluate=not a.no_eval, overwrite=a.overwrite)
        except imp.P2Error as e:
            print(f"{run.name}: {e}")
            rc = 3
            continue
        print(f"{run.name} -> {target}")
        pc = r.get("pc")
        if pc is not None:
            print(f"  PC evaluation: {'ok' if pc.get('ok') else pc.get('error')}  flags {pc.get('flags')}")
        if r.get("compare"):
            print("  " + imp.compare_text(r["compare"]).replace("\n", "\n  "))
    return rc


if __name__ == "__main__":
    raise SystemExit(main())
