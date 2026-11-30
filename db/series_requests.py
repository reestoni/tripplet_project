"""Series Requests below an Experiment Request (user decision 2026-11-30) - Qt-free, used by the web app.

The Experiment Request (tblExperimentRequests, unchanged) is the "bracket": one per experiment, it holds what is
common (title, reason, task, evaluation, conditions, date, project). Below it hang Series Requests - usually one per
yarn, but any variant is allowed. A trial series may carry ONE series request (+ the approved version it was run
with, the "stamp", e.g. "B v2"); a series without series request stays valid (as today).

Compatibility (older desktop / web versions keep working on the same database):
  * no existing table or column is changed - everything new lives in the three tables below (created only by
    tools/series_requests_migration.py);
  * the bracket keeps its RequestStatus 1..4: approving the whole bracket or a part of it sets Approved (3) if it
    was Request (1); creating an experiment still sets Experiment (4) as before;
  * a bracket without series requests (e.g. made in an older version) and a series without link are normal.

Rules (user decisions 2026-11-30):
  * a series request inherits every field of the bracket and stores only its own values (Overrides JSON) plus
    title, yarn, jet and notes;
  * while not approved, the requester or a superuser edits it directly; once approved, a change is a proposal
    (version row "proposed") - "correction" (v1 -> v1.1) or "refine" (nachschärfen, v1 -> v2, reason required);
    the requester and superusers may propose, superusers approve (a superuser's own change is approved at once);
  * superusers approve the whole bracket or single series requests, deny with a reason;
  * "result ready" is derived (every series of the current version has a conclusion outcome); closing
    (achieved / not_achieved / discarded) is done by the requester or a superuser; the bracket is done when all
    its series requests are closed.
"""
from __future__ import annotations

import datetime
import json
from typing import Any, Dict, Iterable, List, Optional, Sequence, Tuple

T_SR = "tblSeriesRequest"
T_VER = "tblSeriesRequestVersion"
T_LINK = "tblSeriesRequestLink"

CREATE_SQL = [
    f"""
CREATE TABLE IF NOT EXISTS {T_SR} (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    ExperimentRequestID INT NOT NULL,
    Code VARCHAR(10) NOT NULL,
    Title VARCHAR(200) NULL,
    YarnID INT NULL,
    JetID INT NULL,
    Notes TEXT NULL,
    Overrides MEDIUMTEXT NULL,
    Status VARCHAR(20) NOT NULL DEFAULT 'open',
    DenialReason TEXT NULL,
    Outcome VARCHAR(20) NULL,
    OutcomeNote TEXT NULL,
    VersionMajor INT NOT NULL DEFAULT 1,
    VersionMinor INT NOT NULL DEFAULT 0,
    CurrentVersionID INT NULL,
    SortOrder INT NOT NULL DEFAULT 0,
    CreatedBy INT NULL,
    CreatedAt DATETIME NULL,
    UpdatedBy INT NULL,
    UpdatedAt DATETIME NULL,
    ClosedBy INT NULL,
    ClosedAt DATETIME NULL,
    INDEX ix_seriesrequest_request (ExperimentRequestID)
)""",
    f"""
CREATE TABLE IF NOT EXISTS {T_VER} (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    SeriesRequestID INT NOT NULL,
    Major INT NOT NULL,
    Minor INT NOT NULL DEFAULT 0,
    Kind VARCHAR(20) NOT NULL,
    State VARCHAR(20) NOT NULL,
    Snapshot MEDIUMTEXT NULL,
    Reason TEXT NULL,
    CreatedBy INT NULL,
    CreatedAt DATETIME NULL,
    DecidedBy INT NULL,
    DecidedAt DATETIME NULL,
    INDEX ix_seriesrequestversion_sr (SeriesRequestID)
)""",
    f"""
CREATE TABLE IF NOT EXISTS {T_LINK} (
    TrialSeriesID INT NOT NULL PRIMARY KEY,
    SeriesRequestID INT NOT NULL,
    VersionID INT NULL,
    LinkedBy INT NULL,
    LinkedAt DATETIME NULL,
    INDEX ix_seriesrequestlink_sr (SeriesRequestID)
)""",
]
TABLES = (T_SR, T_VER, T_LINK)

STATUSES = ("open", "approved", "denied", "closed")
OUTCOMES = ("achieved", "not_achieved", "discarded")
KINDS = ("initial", "correction", "refine")
# derived phase shown in lists (status + linked series + conclusions)
PHASES = ("open", "denied", "approved", "in_work", "result", "closed")

TITLE_MAX = 200
NOTES_MAX = 4000
REASON_MAX = 2000
OVERRIDE_MAX = 8000
MAX_PER_REQUEST = 60
NOT_INHERITED = {"Projekt", "Titel"}  # bracket only (a series request has its own title)


class SeriesRequestError(Exception):
    def __init__(self, code: str, message: str, **vars: Any):
        super().__init__(message)
        self.code = code
        self.vars = vars


# ── helpers ──────────────────────────────────────────────────────────────
def tables_ready() -> bool:
    try:
        from db.connection import table_exists
        return all(table_exists(t) for t in TABLES)
    except Exception:
        return False


def _need_tables() -> None:
    if not tables_ready():
        raise SeriesRequestError("no_table", "Series requests are not available on this database yet.")


def _uid(user: Optional[dict]) -> Any:
    return (user or {}).get("id")


def is_superuser(user: Optional[dict]) -> bool:
    from db import experiment_requests as er
    return er.is_superuser(user)


def _fetch(sql: str, params: Sequence[Any] = ()) -> List[Dict[str, Any]]:
    from db.connection import fetch_all
    return fetch_all(sql, list(params))


def _exec(sql: str, params: Sequence[Any] = ()) -> int:
    from db.connection import execute
    return execute(sql, list(params))


def _insert(sql: str, params: Sequence[Any] = ()) -> int:
    from db.connection import execute_insert
    return int(execute_insert(sql, list(params)) or 0)


def code_for(index: int) -> str:
    """0 -> A, 25 -> Z, 26 -> AA ..."""
    s = ""
    i = index
    while True:
        s = chr(ord("A") + i % 26) + s
        i = i // 26 - 1
        if i < 0:
            return s


def version_label(code: str, major: Any, minor: Any) -> str:
    m = int(minor or 0)
    return f"{code} v{int(major or 1)}" + (f".{m}" if m else "")


def bracket(request_id: Any) -> Optional[Dict[str, Any]]:
    """The live bracket row (never a change copy or an archived version)."""
    from db import experiment_requests as er
    row = er.fetch_request(request_id)
    if not row or row.get("ChangeOfRequestID") not in (None, "") or row.get("PriorVersionOfID") not in (None, ""):
        return None
    return row


def can_edit_bracket(user: Optional[dict], row: Optional[Dict[str, Any]]) -> bool:
    """Requester (creator of the bracket) or superuser - same rule as editing the request."""
    from db import experiment_requests as er
    return er.can_open(user, row)


def inheritable_fields() -> List[Dict[str, Any]]:
    """Form fields of the bracket a series request may override (schema of tblExperimentRequests)."""
    from db import experiment_requests as er
    return [f for f in er.form_schema() if f.get("name") not in NOT_INHERITED]


def _clean_overrides(raw: Any) -> Dict[str, Any]:
    if not raw:
        return {}
    if not isinstance(raw, dict):
        raise SeriesRequestError("invalid", "Overrides must be an object.")
    from db import experiment_requests as er
    allowed = {f["name"] for f in inheritable_fields()}
    out: Dict[str, Any] = {}
    for k, v in raw.items():
        if k not in allowed:
            raise SeriesRequestError("bad_field", f"Unknown field {k}.", field=str(k))
        if v is None or (isinstance(v, str) and not v.strip()):
            continue                                     # empty = inherit
        out[k] = v
    out = er.coerce_values(out)
    out = {k: v for k, v in out.items() if er.has_value(v)}
    for k, v in out.items():
        if isinstance(v, (datetime.date, datetime.datetime)):
            out[k] = v.isoformat()[:10]
    if len(json.dumps(out, default=str)) > OVERRIDE_MAX:
        raise SeriesRequestError("too_long", "Too much text in the series request.")
    return out


def _txt(v: Any, limit: int, what: str) -> Optional[str]:
    s = str(v or "").replace("\r\n", "\n").strip()
    if len(s) > limit:
        raise SeriesRequestError("too_long", f"{what} is longer than {limit} characters.", field=what)
    return s or None


def _int_or_none(v: Any) -> Optional[int]:
    if v in (None, "", 0, "0"):
        return None
    try:
        return int(v)
    except (TypeError, ValueError):
        raise SeriesRequestError("invalid", "Invalid ID.")


def clean_values(data: Dict[str, Any]) -> Dict[str, Any]:
    """{"title", "yarn_id", "jet_id", "notes", "overrides"} -> checked values (IDs are checked by the caller
    against the master data lists)."""
    title = _txt(data.get("title"), TITLE_MAX, "title")
    if not title:
        raise SeriesRequestError("no_title", "Every series request needs a title.")
    return {"title": title, "yarn_id": _int_or_none(data.get("yarn_id")), "jet_id": _int_or_none(data.get("jet_id")),
            "notes": _txt(data.get("notes"), NOTES_MAX, "notes"), "overrides": _clean_overrides(data.get("overrides"))}


def _snapshot(row: Dict[str, Any]) -> Dict[str, Any]:
    return {"title": row.get("Title") or "", "yarn_id": row.get("YarnID"), "jet_id": row.get("JetID"),
            "notes": row.get("Notes") or "", "overrides": _overrides_of(row)}


def _overrides_of(row: Dict[str, Any]) -> Dict[str, Any]:
    try:
        v = json.loads(row.get("Overrides") or "{}")
        return v if isinstance(v, dict) else {}
    except Exception:
        return {}


def _same(a: Dict[str, Any], b: Dict[str, Any]) -> bool:
    return json.dumps(a, sort_keys=True, default=str) == json.dumps(b, sort_keys=True, default=str)


# ── reading ──────────────────────────────────────────────────────────────
def _rows(request_id: int) -> List[Dict[str, Any]]:
    return _fetch(f"SELECT * FROM {T_SR} WHERE ExperimentRequestID = ? ORDER BY SortOrder, ID", [int(request_id)])


def _row(sr_id: int) -> Optional[Dict[str, Any]]:
    rows = _fetch(f"SELECT * FROM {T_SR} WHERE ID = ?", [int(sr_id)])
    return rows[0] if rows else None


def _names(table: str, col: str, ids: Iterable[Any]) -> Dict[int, str]:
    ids = sorted({int(i) for i in ids if i not in (None, "")})
    if not ids:
        return {}
    try:
        ph = ",".join("?" * len(ids))
        return {int(r["ID"]): str(r.get("N") or "") for r in _fetch(f"SELECT ID, {col} AS N FROM {table} WHERE ID IN ({ph})", ids)}
    except Exception:
        return {}


def yarn_names(ids: Iterable[Any]) -> Dict[int, str]:
    from db import experiment_create as ec
    out = {}
    for i in {int(x) for x in ids if x not in (None, "")}:
        try:
            out[i] = ec.yarn_name(i)
        except Exception:
            out[i] = f"#{i}"
    return out


def jet_names(ids: Iterable[Any]) -> Dict[int, str]:
    want = {int(i) for i in ids if i not in (None, "")}
    if not want:
        return {}
    from db import experiment_create as ec
    try:
        return {int(j["id"]): str(j.get("name") or "") for g in ec.jet_tree() for j in g["jets"]
                if int(j["id"]) in want}
    except Exception:
        return {}


def _links(sr_ids: Sequence[int]) -> List[Dict[str, Any]]:
    if not sr_ids:
        return []
    ph = ",".join("?" * len(sr_ids))
    rows = _fetch(
        f"SELECT l.TrialSeriesID, l.SeriesRequestID, l.VersionID, ts.SeriesName, v.Major, v.Minor "
        f"FROM {T_LINK} l JOIN tblTrialSeries ts ON ts.ID = l.TrialSeriesID "
        f"LEFT JOIN {T_VER} v ON v.ID = l.VersionID WHERE l.SeriesRequestID IN ({ph}) ORDER BY ts.ID",
        list(sr_ids))
    outcomes: Dict[int, Optional[str]] = {}
    try:
        from db import series_conclusion as sc
        if sc.table_ready() and rows:
            ids = [int(r["TrialSeriesID"]) for r in rows]
            ph2 = ",".join("?" * len(ids))
            for c in _fetch(f"SELECT TrialSeriesID, Outcome, Summary FROM {sc.TABLE} WHERE TrialSeriesID IN ({ph2})", ids):
                outcomes[int(c["TrialSeriesID"])] = c.get("Outcome") or None
    except Exception:
        pass
    for r in rows:
        r["outcome"] = outcomes.get(int(r["TrialSeriesID"]))
    return rows


def _pending(sr_ids: Sequence[int]) -> Dict[int, Dict[str, Any]]:
    if not sr_ids:
        return {}
    ph = ",".join("?" * len(sr_ids))
    rows = _fetch(f"SELECT * FROM {T_VER} WHERE State = 'proposed' AND SeriesRequestID IN ({ph}) ORDER BY ID",
                  list(sr_ids))
    return {int(r["SeriesRequestID"]): r for r in rows}


def phase(row: Dict[str, Any], series: List[Dict[str, Any]]) -> str:
    st = row.get("Status") or "open"
    if st in ("open", "denied", "closed"):
        return st
    cur = [s for s in series if s.get("VersionID") == row.get("CurrentVersionID")]
    if not cur:
        return "approved"
    if all((s.get("outcome") or "open") != "open" for s in cur):
        return "result"
    return "in_work"


def _user_name(uid: Any) -> str:
    if uid in (None, ""):
        return ""
    try:
        r = _fetch("SELECT UserName, FirstName, LastName FROM tblUser WHERE ID = ?", [int(uid)])
        if r:
            full = f"{r[0].get('FirstName') or ''} {r[0].get('LastName') or ''}".strip()
            return full or str(r[0].get("UserName") or "")
    except Exception:
        pass
    return ""


def _ts(v: Any) -> Optional[str]:
    if isinstance(v, datetime.datetime):
        return v.strftime("%Y-%m-%d %H:%M")
    return str(v)[:16] if v else None


def list_for_request(request_id: int) -> List[Dict[str, Any]]:
    """All series requests of a bracket with their derived phase, stamps, linked series and pending proposal."""
    if not tables_ready():
        return []
    rows = _rows(int(request_id))
    ids = [int(r["ID"]) for r in rows]
    links = _links(ids)
    pend = _pending(ids)
    yn = yarn_names(r.get("YarnID") for r in rows)
    jn = jet_names(r.get("JetID") for r in rows)
    out = []
    for r in rows:
        sid = int(r["ID"])
        series = [l for l in links if int(l["SeriesRequestID"]) == sid]
        p = pend.get(sid)
        out.append({
            "id": sid, "code": r["Code"], "title": r.get("Title") or "",
            "yarn_id": r.get("YarnID"), "yarn": yn.get(int(r["YarnID"])) if r.get("YarnID") else "",
            "jet_id": r.get("JetID"), "jet": jn.get(int(r["JetID"])) if r.get("JetID") else "",
            "notes": r.get("Notes") or "", "overrides": _overrides_of(r),
            "status": r.get("Status") or "open", "phase": phase(r, series),
            "denial_reason": r.get("DenialReason") or "",
            "outcome": r.get("Outcome") or None, "outcome_note": r.get("OutcomeNote") or "",
            "version": version_label(r["Code"], r.get("VersionMajor"), r.get("VersionMinor"))
                       if (r.get("Status") or "open") not in ("open", "denied") else f"{r['Code']} (draft)",
            "version_id": r.get("CurrentVersionID"),
            "series": [{"id": int(l["TrialSeriesID"]), "name": l.get("SeriesName") or "",
                        "stamp": version_label(r["Code"], l.get("Major"), l.get("Minor")) if l.get("VersionID") else r["Code"],
                        "current": l.get("VersionID") == r.get("CurrentVersionID"), "outcome": l.get("outcome")}
                       for l in series],
            "pending": None if not p else {
                "id": int(p["ID"]), "kind": p["Kind"], "reason": p.get("Reason") or "",
                "label": version_label(r["Code"], p["Major"], p["Minor"]),
                "values": json.loads(p.get("Snapshot") or "{}"), "by": _user_name(p.get("CreatedBy")),
                "at": _ts(p.get("CreatedAt"))},
            "created_by": r.get("CreatedBy"),
        })
    return out


def summary(items: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Progress of a bracket: counts per phase, "n of m achieved", done when all closed."""
    total = len(items)
    closed = [i for i in items if i["status"] == "closed"]
    achieved = sum(1 for i in closed if i.get("outcome") == "achieved")
    active = [i for i in items if i["status"] != "denied"]
    return {"total": total, "active": len(active), "closed": len(closed), "achieved": achieved,
            "done": bool(active) and all(i["status"] == "closed" for i in active),
            "phases": {p: sum(1 for i in items if i["phase"] == p) for p in PHASES}}


def versions(sr_id: int) -> List[Dict[str, Any]]:
    """Version history of one series request, newest first (approved, proposed and rejected)."""
    r = _row(int(sr_id))
    if not r:
        return []
    rows = _fetch(f"SELECT * FROM {T_VER} WHERE SeriesRequestID = ? ORDER BY ID DESC", [int(sr_id)])
    return [{"id": int(v["ID"]), "label": version_label(r["Code"], v["Major"], v["Minor"]), "kind": v["Kind"],
             "state": v["State"], "reason": v.get("Reason") or "", "values": json.loads(v.get("Snapshot") or "{}"),
             "by": _user_name(v.get("CreatedBy")), "at": _ts(v.get("CreatedAt")),
             "decided_by": _user_name(v.get("DecidedBy")), "decided_at": _ts(v.get("DecidedAt")),
             "current": v["ID"] == r.get("CurrentVersionID")} for v in rows]


def effective_values(sr: Dict[str, Any], bracket_row: Dict[str, Any]) -> Dict[str, Any]:
    """Bracket fields with the series request's own values on top ({field: value, ...})."""
    vals = {f["name"]: bracket_row.get(f["name"]) for f in inheritable_fields()}
    vals.update(sr.get("overrides") or {})
    return vals


# ── series <-> series request ─────────────────────────────────────────────
def experiment_of_series(series_id: int) -> Optional[Dict[str, Any]]:
    rows = _fetch("SELECT e.ID, e.ExperimentRequestID FROM tblTrialSeries ts JOIN tblExperimente e "
                  "ON e.ID = ts.ExperimentID WHERE ts.ID = ?", [int(series_id)])
    return rows[0] if rows else None


def bracket_of_series(series_id: int) -> Optional[int]:
    e = experiment_of_series(series_id)
    rid = (e or {}).get("ExperimentRequestID")
    return None if rid in (None, "", 0, "0") else int(rid)


def bracket_of_experiment(experiment_id: int) -> Optional[int]:
    rows = _fetch("SELECT ExperimentRequestID FROM tblExperimente WHERE ID = ?", [int(experiment_id)])
    rid = rows[0].get("ExperimentRequestID") if rows else None
    return None if rid in (None, "", 0, "0") else int(rid)


def for_series(series_id: int) -> Optional[Dict[str, Any]]:
    """Stamp of a series: {"id", "request_id", "code", "title", "stamp", "current_label", "outdated", "phase"}
    or None (series without series request)."""
    if not tables_ready():
        return None
    rows = _fetch(f"SELECT l.SeriesRequestID, l.VersionID, v.Major, v.Minor FROM {T_LINK} l "
                  f"LEFT JOIN {T_VER} v ON v.ID = l.VersionID WHERE l.TrialSeriesID = ?", [int(series_id)])
    if not rows:
        return None
    link = rows[0]
    r = _row(int(link["SeriesRequestID"]))
    if not r:
        return None
    stamp = version_label(r["Code"], link.get("Major"), link.get("Minor")) if link.get("VersionID") else r["Code"]
    return {"id": int(r["ID"]), "request_id": int(r["ExperimentRequestID"]), "code": r["Code"],
            "title": r.get("Title") or "", "stamp": stamp,
            "current_label": version_label(r["Code"], r.get("VersionMajor"), r.get("VersionMinor")),
            "outdated": link.get("VersionID") not in (None, r.get("CurrentVersionID")),
            "status": r.get("Status"), "outcome": r.get("Outcome")}


def stamps_for_series(series_ids: Sequence[int]) -> Dict[int, str]:
    """{series id: "B v2"} for lists (Backlog, All Experiments)."""
    if not series_ids or not tables_ready():
        return {}
    ids = [int(i) for i in series_ids]
    out: Dict[int, str] = {}
    for chunk in range(0, len(ids), 800):
        part = ids[chunk:chunk + 800]
        ph = ",".join("?" * len(part))
        for r in _fetch(f"SELECT l.TrialSeriesID, s.Code, v.Major, v.Minor FROM {T_LINK} l "
                        f"JOIN {T_SR} s ON s.ID = l.SeriesRequestID LEFT JOIN {T_VER} v ON v.ID = l.VersionID "
                        f"WHERE l.TrialSeriesID IN ({ph})", part):
            out[int(r["TrialSeriesID"])] = (version_label(r["Code"], r["Major"], r["Minor"])
                                            if r.get("Major") is not None else r["Code"])
    return out


def options_for_series(series_id: int) -> List[Dict[str, Any]]:
    """Series requests a series may be linked to: approved, not closed, of the bracket of its experiment."""
    rid = bracket_of_series(series_id)
    return options_for_request(rid) if rid else []


def options_for_request(request_id: Optional[int]) -> List[Dict[str, Any]]:
    if not request_id or not tables_ready():
        return []
    return [{"id": i["id"], "label": f"{i['version']} · {i['title']}", "code": i["code"], "title": i["title"],
             "version": i["version"], "yarn_id": i["yarn_id"], "jet_id": i["jet_id"], "phase": i["phase"]}
            for i in list_for_request(int(request_id)) if i["status"] == "approved"]


def link_series(user: dict, series_id: int, sr_id: Optional[int]) -> Optional[Dict[str, Any]]:
    """Link a series to an approved series request of its experiment's bracket (stamped with the current version),
    or unlink it (sr_id None). Access level 2 (same as editing trials). Returns for_series()."""
    _need_tables()
    from db import trial_actions as ta
    if not ta.can_edit_trials(user):
        raise SeriesRequestError("no_right", "You are not allowed to change this series.")
    if not _fetch("SELECT ID FROM tblTrialSeries WHERE ID = ?", [int(series_id)]):
        raise SeriesRequestError("not_found", "The trial series does not exist.")
    if sr_id is None:
        _exec(f"DELETE FROM {T_LINK} WHERE TrialSeriesID = ?", [int(series_id)])
        return None
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    if bracket_of_series(series_id) != int(r["ExperimentRequestID"]):
        raise SeriesRequestError("other_request", "The series request belongs to another experiment request.")
    if r.get("Status") != "approved":
        raise SeriesRequestError("not_approved", "Only approved, open series requests can be linked.")
    _exec(f"DELETE FROM {T_LINK} WHERE TrialSeriesID = ?", [int(series_id)])
    _exec(f"INSERT INTO {T_LINK} (TrialSeriesID, SeriesRequestID, VersionID, LinkedBy, LinkedAt) VALUES (?,?,?,?,NOW())",
          [int(series_id), int(sr_id), r.get("CurrentVersionID"), _uid(user)])
    return for_series(series_id)


def check_link_for_new_series(sr_id: Optional[int], request_id: Optional[int]) -> None:
    """Before Create Experiment / Add Trial Series writes anything: the chosen series request must be approved and
    belong to the bracket the experiment has (or gets)."""
    if sr_id is None:
        return
    _need_tables()
    r = _row(int(sr_id))
    if not r or request_id is None or int(r["ExperimentRequestID"]) != int(request_id):
        raise SeriesRequestError("other_request", "The series request belongs to another experiment request.")
    if r.get("Status") != "approved":
        raise SeriesRequestError("not_approved", "Only approved, open series requests can be linked.")


# ── writing ──────────────────────────────────────────────────────────────
def _bracket_for_write(user: dict, request_id: int) -> Dict[str, Any]:
    _need_tables()
    row = bracket(request_id)
    if row is None:
        raise SeriesRequestError("not_found", "This request does not exist.")
    if not can_edit_bracket(user, row):
        raise SeriesRequestError("no_right", "Only the requester or a superuser can change this request.")
    return row


def _next_codes(request_id: int, n: int) -> Tuple[List[str], int]:
    rows = _fetch(f"SELECT Code, SortOrder FROM {T_SR} WHERE ExperimentRequestID = ?", [int(request_id)])
    used = {r["Code"] for r in rows}
    order = max([int(r.get("SortOrder") or 0) for r in rows] + [0])
    codes, i = [], 0
    while len(codes) < n:
        c = code_for(i)
        if c not in used:
            codes.append(c)
        i += 1
    return codes, order


def create_many(user: dict, request_id: int, items: Sequence[Dict[str, Any]]) -> List[int]:
    """New series requests (table rows) - all checked before the first is written. Not approved yet."""
    _bracket_for_write(user, request_id)
    if not items:
        raise SeriesRequestError("no_items", "No series request to add.")
    have = len(_rows(int(request_id)))
    if have + len(items) > MAX_PER_REQUEST:
        raise SeriesRequestError("too_many", f"At most {MAX_PER_REQUEST} series requests per request.",
                                 max=MAX_PER_REQUEST)
    clean = []
    for n, it in enumerate(items, 1):
        try:
            clean.append(clean_values(it))
        except SeriesRequestError as e:
            e.vars["n"] = n
            raise
    codes, order = _next_codes(int(request_id), len(clean))
    ids = []
    for code, v in zip(codes, clean):
        order += 10
        ids.append(_insert(
            f"INSERT INTO {T_SR} (ExperimentRequestID, Code, Title, YarnID, JetID, Notes, Overrides, Status, "
            "VersionMajor, VersionMinor, SortOrder, CreatedBy, CreatedAt, UpdatedBy, UpdatedAt) "
            "VALUES (?,?,?,?,?,?,?,'open',1,0,?,?,NOW(),?,NOW())",
            [int(request_id), code, v["title"], v["yarn_id"], v["jet_id"], v["notes"],
             json.dumps(v["overrides"]) if v["overrides"] else None, order, _uid(user), _uid(user)]))
    return ids


def _apply_values(sr_id: int, v: Dict[str, Any], user: dict) -> None:
    _exec(f"UPDATE {T_SR} SET Title = ?, YarnID = ?, JetID = ?, Notes = ?, Overrides = ?, UpdatedBy = ?, "
          "UpdatedAt = NOW() WHERE ID = ?",
          [v["title"], v.get("yarn_id"), v.get("jet_id"), v.get("notes") or None,
           json.dumps(v.get("overrides") or {}) if v.get("overrides") else None, _uid(user), int(sr_id)])


def update(user: dict, sr_id: int, data: Dict[str, Any], *, kind: str = "correction", reason: str = "") -> Dict[str, Any]:
    """Change a series request.
      not approved yet (open / denied)   -> written directly (denied goes back to open) -> {"kind": "updated"}
      approved                           -> proposal of `kind` correction | refine (refine needs a reason);
                                            a superuser's change is approved at once -> {"kind": "approved"}
                                            otherwise                                -> {"kind": "proposal"}
      closed                             -> refused (reopen first).
    Unchanged values -> {"kind": "unchanged"}."""
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    _bracket_for_write(user, int(r["ExperimentRequestID"]))
    v = clean_values(data)
    st = r.get("Status") or "open"
    if st == "closed":
        raise SeriesRequestError("closed", "This series request is closed. Reopen it first.")
    if _same(v, _snapshot(r)) and st != "denied":
        return {"kind": "unchanged"}
    if st in ("open", "denied"):
        _apply_values(int(sr_id), v, user)
        if st == "denied":
            _exec(f"UPDATE {T_SR} SET Status = 'open', DenialReason = NULL WHERE ID = ?", [int(sr_id)])
        return {"kind": "updated"}
    return propose(user, [int(sr_id)], [v], kind=kind, reason=reason)


def propose(user: dict, sr_ids: Sequence[int], values: Sequence[Dict[str, Any]], *, kind: str, reason: str) -> Dict[str, Any]:
    """Proposals for approved series requests (one per id, `values` in the same order, already cleaned).
    Replaces an open proposal of the same series request. A superuser's proposals are approved at once."""
    if kind not in ("correction", "refine"):
        raise SeriesRequestError("invalid", "Unknown kind of change.")
    reason = (_txt(reason, REASON_MAX, "reason") or "")
    if kind == "refine" and not reason:
        raise SeriesRequestError("no_reason", "Please give a reason (what did the result show?).")
    rows = []
    for sid in sr_ids:
        r = _row(int(sid))
        if not r or r.get("Status") != "approved":
            raise SeriesRequestError("not_approved", "Only approved series requests can be refined.")
        rows.append(r)
    if len({int(r["ExperimentRequestID"]) for r in rows}) > 1:
        raise SeriesRequestError("invalid", "All series requests must belong to the same request.")
    _bracket_for_write(user, int(rows[0]["ExperimentRequestID"]))
    created = []
    for r, v in zip(rows, values):
        if _same(v, _snapshot(r)):
            continue
        major, minor = int(r["VersionMajor"]), int(r["VersionMinor"])
        major, minor = (major + 1, 0) if kind == "refine" else (major, minor + 1)
        _exec(f"DELETE FROM {T_VER} WHERE SeriesRequestID = ? AND State = 'proposed'", [int(r["ID"])])
        vid = _insert(f"INSERT INTO {T_VER} (SeriesRequestID, Major, Minor, Kind, State, Snapshot, Reason, CreatedBy, "
                      "CreatedAt) VALUES (?,?,?,?,'proposed',?,?,?,NOW())",
                      [int(r["ID"]), major, minor, kind, json.dumps(v, default=str), reason or None, _uid(user)])
        created.append(vid)
    if not created:
        return {"kind": "unchanged"}
    if is_superuser(user):
        approve_versions(user, created, notify=False)
        _notify(user, int(rows[0]["ExperimentRequestID"]),
                f"{'refined' if kind == 'refine' else 'corrected'}: " + ", ".join(r["Code"] for r in rows))
        return {"kind": "approved", "version_ids": created}
    return {"kind": "proposal", "version_ids": created}


def refine_many(user: dict, sr_ids: Sequence[int], change: Dict[str, Any], *, kind: str, reason: str) -> Dict[str, Any]:
    """Multi-select: the same change for several series requests (e.g. jet -> SK-P1 for B and C).
    `change` holds only what changes: any of title, yarn_id, jet_id, notes, overrides (merged into each)."""
    if not sr_ids:
        raise SeriesRequestError("no_items", "No series request selected.")
    values = []
    for sid in sr_ids:
        r = _row(int(sid))
        if not r:
            raise SeriesRequestError("not_found", "The series request does not exist.")
        base = _snapshot(r)
        for k in ("title", "yarn_id", "jet_id", "notes"):
            if k in change:
                base[k] = change[k]
        if change.get("overrides"):
            base["overrides"] = {**base["overrides"], **change["overrides"]}
        values.append(clean_values(base))
    return propose(user, [int(s) for s in sr_ids], values, kind=kind, reason=reason)


def _set_bracket_approved(request_id: int) -> None:
    """The old status keeps working: Request (1) -> Approved (3) once something is approved."""
    from db import experiment_requests as er
    rows = _fetch("SELECT RequestStatus FROM tblExperimentRequests WHERE ID = ?", [int(request_id)])
    if rows and rows[0].get("RequestStatus") in (None, er.STATUS_REQUEST, er.STATUS_DENIED):
        er.update_request_status(int(request_id), er.STATUS_APPROVED, denial_reason=None)


def approve(user: dict, request_id: int, sr_ids: Optional[Sequence[int]] = None) -> Dict[str, Any]:
    """Superuser: approve open series requests (all of the bracket when sr_ids is None) and their open proposals.
    Writes version 1.0 for a first approval. Returns {"approved": [codes]}."""
    if not is_superuser(user):
        raise SeriesRequestError("no_right", "Only superusers approve requests.")
    _need_tables()
    if bracket(request_id) is None:
        raise SeriesRequestError("not_found", "This request does not exist.")
    rows = _rows(int(request_id))
    if sr_ids is not None:
        wanted = {int(i) for i in sr_ids}
        if wanted - {int(r["ID"]) for r in rows}:
            raise SeriesRequestError("invalid", "A series request does not belong to this request.")
        rows = [r for r in rows if int(r["ID"]) in wanted]
    done = []
    pend = _pending([int(r["ID"]) for r in rows])
    for r in rows:
        if (r.get("Status") or "open") in ("open", "denied"):
            vid = _insert(f"INSERT INTO {T_VER} (SeriesRequestID, Major, Minor, Kind, State, Snapshot, CreatedBy, "
                          "CreatedAt, DecidedBy, DecidedAt) VALUES (?,1,0,'initial','approved',?,?,NOW(),?,NOW())",
                          [int(r["ID"]), json.dumps(_snapshot(r), default=str), r.get("CreatedBy"), _uid(user)])
            _exec(f"UPDATE {T_SR} SET Status = 'approved', DenialReason = NULL, VersionMajor = 1, VersionMinor = 0, "
                  "CurrentVersionID = ?, UpdatedBy = ?, UpdatedAt = NOW() WHERE ID = ?", [vid, _uid(user), int(r["ID"])])
            done.append(r["Code"])
        elif int(r["ID"]) in pend:
            approve_versions(user, [int(pend[int(r["ID"])]["ID"])], notify=False)
            done.append(r["Code"])
    if done:
        _set_bracket_approved(int(request_id))
        _notify(user, int(request_id), "approved: " + ", ".join(done))
    return {"approved": done}


def approve_versions(user: dict, version_ids: Sequence[int], *, notify: bool = True) -> List[str]:
    """Superuser: take proposals over - the series request gets the proposed values and version number."""
    if not is_superuser(user):
        raise SeriesRequestError("no_right", "Only superusers approve changes.")
    labels, request_id, touched = [], None, []
    for vid in version_ids:
        rows = _fetch(f"SELECT * FROM {T_VER} WHERE ID = ? AND State = 'proposed'", [int(vid)])
        if not rows:
            continue
        v = rows[0]
        r = _row(int(v["SeriesRequestID"]))
        if not r:
            continue
        vals = json.loads(v.get("Snapshot") or "{}")
        _apply_values(int(r["ID"]), vals, user)
        _exec(f"UPDATE {T_VER} SET State = 'approved', DecidedBy = ?, DecidedAt = NOW() WHERE ID = ?", [_uid(user), int(vid)])
        _exec(f"UPDATE {T_SR} SET VersionMajor = ?, VersionMinor = ?, CurrentVersionID = ? WHERE ID = ?",
              [int(v["Major"]), int(v["Minor"]), int(vid), int(r["ID"])])
        labels.append(version_label(r["Code"], v["Major"], v["Minor"]))
        request_id = int(r["ExperimentRequestID"])
        touched.append(int(r["ID"]))
    if labels and request_id:
        _notify_lab(user, touched, f"Request '{_request_title(request_id)}': new version {', '.join(labels)} - "
                                   "check before the next series")
    if notify and labels and request_id:
        _notify(user, request_id, "change approved: " + ", ".join(labels))
    return labels


def reject_version(user: dict, version_id: int, reason: str = "") -> None:
    if not is_superuser(user):
        raise SeriesRequestError("no_right", "Only superusers reject changes.")
    rows = _fetch(f"SELECT * FROM {T_VER} WHERE ID = ? AND State = 'proposed'", [int(version_id)])
    if not rows:
        raise SeriesRequestError("not_found", "This proposal does not exist (any more).")
    _exec(f"UPDATE {T_VER} SET State = 'rejected', DecidedBy = ?, DecidedAt = NOW(), "
          "Reason = CONCAT(COALESCE(Reason, ''), ?) WHERE ID = ?",
          [_uid(user), f"\n[rejected] {reason.strip()}" if reason.strip() else "", int(version_id)])
    r = _row(int(rows[0]["SeriesRequestID"]))
    if r:
        _notify(user, int(r["ExperimentRequestID"]), f"proposed change of {r['Code']} was rejected")


def deny(user: dict, sr_id: int, reason: str) -> None:
    """Superuser: deny a not yet approved series request (reason visible to the requester)."""
    if not is_superuser(user):
        raise SeriesRequestError("no_right", "Only superusers deny requests.")
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    if (r.get("Status") or "open") != "open":
        raise SeriesRequestError("invalid", "Only open series requests can be denied.")
    reason = _txt(reason, REASON_MAX, "reason") or ""
    if not reason:
        raise SeriesRequestError("no_reason", "Please give a reason (visible to the requester).")
    _exec(f"UPDATE {T_SR} SET Status = 'denied', DenialReason = ?, UpdatedBy = ?, UpdatedAt = NOW() WHERE ID = ?",
          [reason, _uid(user), int(sr_id)])
    _notify(user, int(r["ExperimentRequestID"]), f"{r['Code']} denied: {reason}")


def close(user: dict, sr_id: int, outcome: str, note: str = "") -> None:
    """Requester or superuser: close an approved series request with its result."""
    if outcome not in OUTCOMES:
        raise SeriesRequestError("invalid", "Unknown result.")
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    _bracket_for_write(user, int(r["ExperimentRequestID"]))
    if r.get("Status") != "approved":
        raise SeriesRequestError("invalid", "Only approved series requests can be closed.")
    _exec(f"UPDATE {T_SR} SET Status = 'closed', Outcome = ?, OutcomeNote = ?, ClosedBy = ?, ClosedAt = NOW(), "
          "UpdatedBy = ?, UpdatedAt = NOW() WHERE ID = ?",
          [outcome, _txt(note, NOTES_MAX, "note"), _uid(user), _uid(user), int(sr_id)])
    _exec(f"DELETE FROM {T_VER} WHERE SeriesRequestID = ? AND State = 'proposed'", [int(sr_id)])
    _notify(user, int(r["ExperimentRequestID"]), f"{r['Code']} closed ({outcome.replace('_', ' ')})")
    _notify_lab(user, [int(sr_id)], f"Request '{_request_title(int(r['ExperimentRequestID']))}': {r['Code']} closed "
                                    f"({outcome.replace('_', ' ')})")


def reopen(user: dict, sr_id: int) -> None:
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    _bracket_for_write(user, int(r["ExperimentRequestID"]))
    if r.get("Status") != "closed":
        raise SeriesRequestError("invalid", "This series request is not closed.")
    _exec(f"UPDATE {T_SR} SET Status = 'approved', Outcome = NULL, OutcomeNote = NULL, ClosedBy = NULL, "
          "ClosedAt = NULL, UpdatedBy = ?, UpdatedAt = NOW() WHERE ID = ?", [_uid(user), int(sr_id)])


def delete(user: dict, sr_id: int) -> None:
    """Only a series request that was never approved and has no series."""
    r = _row(int(sr_id))
    if not r:
        raise SeriesRequestError("not_found", "The series request does not exist.")
    _bracket_for_write(user, int(r["ExperimentRequestID"]))
    if (r.get("Status") or "open") not in ("open", "denied") or _fetch(
            f"SELECT 1 AS x FROM {T_LINK} WHERE SeriesRequestID = ? LIMIT 1", [int(sr_id)]):
        raise SeriesRequestError("in_use", "Approved or used series requests cannot be deleted. Close them instead.")
    _exec(f"DELETE FROM {T_VER} WHERE SeriesRequestID = ?", [int(sr_id)])
    _exec(f"DELETE FROM {T_SR} WHERE ID = ?", [int(sr_id)])


def reorder(user: dict, request_id: int, sr_ids: Sequence[int]) -> None:
    _bracket_for_write(user, request_id)
    own = {int(r["ID"]) for r in _rows(int(request_id))}
    if set(int(i) for i in sr_ids) != own:
        raise SeriesRequestError("invalid", "The list does not match the series requests of this request.")
    for n, sid in enumerate(sr_ids, 1):
        _exec(f"UPDATE {T_SR} SET SortOrder = ? WHERE ID = ?", [n * 10, int(sid)])


def _notify(user: dict, request_id: int, message: str) -> None:
    from db import experiment_requests as er
    er.notify_owner_of_request(user, request_id, message)


LAB_NOTIFICATION_TYPE = "series_request"


def _notify_lab(user: dict, sr_ids: Sequence[int], message: str) -> int:
    """Bell for the lab: the backlog owner of every series linked to these series requests (one message per owner,
    on their newest such series; never the actor). Best effort."""
    ids = [int(i) for i in sr_ids]
    if not ids:
        return 0
    try:
        ph = ",".join("?" * len(ids))
        rows = _fetch(f"SELECT ts.BacklogOwner AS uid, MAX(ts.ID) AS sid FROM {T_LINK} l JOIN tblTrialSeries ts "
                      f"ON ts.ID = l.TrialSeriesID WHERE l.SeriesRequestID IN ({ph}) AND ts.BacklogOwner IS NOT NULL "
                      f"GROUP BY ts.BacklogOwner", ids)
        from ui.notifications import create_series_message_notification
    except Exception:
        return 0
    n = 0
    for r in rows:
        if str(r["uid"]) == str(_uid(user)):
            continue
        try:
            n += int(bool(create_series_message_notification(r["uid"], r["sid"], message, LAB_NOTIFICATION_TYPE)))
        except Exception:
            pass
    return n


def _request_title(request_id: int) -> str:
    try:
        r = _fetch("SELECT Titel FROM tblExperimentRequests WHERE ID = ?", [int(request_id)])
        return (str(r[0].get("Titel") or "").strip() if r else "") or f"#{request_id}"
    except Exception:
        return f"#{request_id}"


# ── existing data (tools/series_requests_migration.py apply-data) ─────────
def backfill_existing(dry_run: bool = True) -> Dict[str, int]:
    """Every live bracket without series requests gets ONE series request "A" (title = request title) holding all
    trial series of its experiments. Status: Approved/Experiment -> approved v1, Denied -> denied, else open.
    Nothing in the existing tables is changed."""
    _need_tables()
    from db.connection import get_columns_map
    cols = get_columns_map("tblExperimentRequests")       # older schemas (dev) have no change / version columns
    live = "".join(f"r.{c} IS NULL AND " for c in ("ChangeOfRequestID", "PriorVersionOfID") if c.lower() in cols)
    brackets = _fetch(
        "SELECT r.* FROM tblExperimentRequests r "
        f"WHERE {live}r.RequestStatus IS NOT NULL "
        f"AND NOT EXISTS (SELECT 1 FROM {T_SR} s WHERE s.ExperimentRequestID = r.ID) ORDER BY r.ID")
    stats = {"brackets": len(brackets), "series_requests": 0, "linked_series": 0}
    for b in brackets:
        series = _fetch(
            f"SELECT ts.ID FROM tblTrialSeries ts JOIN tblExperimente e ON e.ID = ts.ExperimentID "
            f"WHERE e.ExperimentRequestID = ? AND NOT EXISTS (SELECT 1 FROM {T_LINK} l WHERE l.TrialSeriesID = ts.ID)",
            [int(b["ID"])])
        stats["series_requests"] += 1
        stats["linked_series"] += len(series)
        if dry_run:
            continue
        st = int(b.get("RequestStatus") or 1)
        status = "approved" if st in (3, 4) else "denied" if st == 2 else "open"
        title = (str(b.get("Titel") or "").strip() or f"Request #{b['ID']}")[:TITLE_MAX]
        sid = _insert(f"INSERT INTO {T_SR} (ExperimentRequestID, Code, Title, Status, DenialReason, VersionMajor, "
                      "VersionMinor, SortOrder, CreatedBy, CreatedAt) VALUES (?,'A',?,?,?,1,0,10,?,NOW())",
                      [int(b["ID"]), title, status, b.get("DenialReason") if status == "denied" else None,
                       b.get("CreatedBy")])
        vid = None
        if status == "approved":
            vid = _insert(f"INSERT INTO {T_VER} (SeriesRequestID, Major, Minor, Kind, State, Snapshot, Reason, "
                          "CreatedBy, CreatedAt, DecidedAt) VALUES (?,1,0,'initial','approved',?,?,?,NOW(),NOW())",
                          [sid, json.dumps({"title": title, "yarn_id": None, "jet_id": None, "notes": "",
                                            "overrides": {}}), "taken over from the existing request", b.get("CreatedBy")])
            _exec(f"UPDATE {T_SR} SET CurrentVersionID = ? WHERE ID = ?", [vid, sid])
        for s in series:
            _exec(f"INSERT INTO {T_LINK} (TrialSeriesID, SeriesRequestID, VersionID, LinkedAt) VALUES (?,?,?,NOW())",
                  [int(s["ID"]), sid, vid])
    return stats


def delete_all_for_request(request_id: int) -> None:
    """Tests / tools only."""
    ids = [int(r["ID"]) for r in _rows(int(request_id))]
    if ids:
        ph = ",".join("?" * len(ids))
        _exec(f"DELETE FROM {T_LINK} WHERE SeriesRequestID IN ({ph})", ids)
        _exec(f"DELETE FROM {T_VER} WHERE SeriesRequestID IN ({ph})", ids)
        _exec(f"DELETE FROM {T_SR} WHERE ID IN ({ph})", ids)


def summaries_for_requests(request_ids: Sequence[int]) -> Dict[int, Dict[str, int]]:
    """Lists (My Requests): {request id: {"total", "active", "closed", "achieved", "open", "pending", "done"}} in two
    queries - only brackets that have series requests appear."""
    ids = sorted({int(i) for i in request_ids if i not in (None, "")})
    if not ids or not tables_ready():
        return {}
    out: Dict[int, Dict[str, int]] = {}
    for chunk in range(0, len(ids), 800):
        part = ids[chunk:chunk + 800]
        ph = ",".join("?" * len(part))
        rows = _fetch(f"SELECT s.ID, s.ExperimentRequestID AS R, s.Status, s.Outcome, "
                      f"(SELECT COUNT(*) FROM {T_VER} v WHERE v.SeriesRequestID = s.ID AND v.State = 'proposed') AS P "
                      f"FROM {T_SR} s WHERE s.ExperimentRequestID IN ({ph})", part)
        for r in rows:
            o = out.setdefault(int(r["R"]), {"total": 0, "active": 0, "closed": 0, "achieved": 0, "open": 0, "pending": 0})
            st = r.get("Status") or "open"
            o["total"] += 1
            o["active"] += st != "denied"
            o["closed"] += st == "closed"
            o["achieved"] += st == "closed" and r.get("Outcome") == "achieved"
            o["open"] += st == "open"
            o["pending"] += int(r.get("P") or 0) > 0
    for o in out.values():
        o["done"] = int(o["active"] > 0 and o["closed"] == o["active"])
    return out


def stamp_map() -> Dict[int, str]:
    """{series id: "B v2"} of every linked series in one query (Backlog, All Experiments)."""
    if not tables_ready():
        return {}
    try:
        rows = _fetch(f"SELECT l.TrialSeriesID, s.Code, v.Major, v.Minor FROM {T_LINK} l "
                      f"JOIN {T_SR} s ON s.ID = l.SeriesRequestID LEFT JOIN {T_VER} v ON v.ID = l.VersionID")
    except Exception:
        return {}
    return {int(r["TrialSeriesID"]): (version_label(r["Code"], r["Major"], r["Minor"]) if r.get("Major") is not None
                                      else r["Code"]) for r in rows}
