#!/usr/bin/env python3
"""Fetch GoatCounter statistics and write a private snapshot under work/.

The API token is read from 1Password. Snapshots stay in the gitignored work/
folder and must not be committed or published.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "work" / "analytics"
API = "https://gurudevdutt.goatcounter.com/api/v0"
TOKEN_REF = "op://apps/goatcounter_api_token/credential"
DEFAULT_START = "2026-12-01T00:00:00Z"


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--start", default=DEFAULT_START, help="Inclusive start time, UTC.")
    p.add_argument("--end", help="Exclusive-style end time, UTC. Defaults to now.")
    return p.parse_args()


def hour_stamp(value: datetime) -> str:
    return value.astimezone(timezone.utc).replace(minute=0, second=0, microsecond=0).strftime(
        "%Y-%m-%dT%H:%M:%SZ"
    )


def load_token() -> str:
    try:
        token = subprocess.check_output(["op", "read", TOKEN_REF], text=True).strip()
    except FileNotFoundError:
        sys.exit("1Password CLI (op) is not available.")
    except subprocess.CalledProcessError as exc:
        sys.exit(f"Could not read the GoatCounter token from 1Password: {exc}")
    if not token:
        sys.exit("The GoatCounter token in 1Password is empty.")
    return token


def api_get(token: str, path: str, params: dict[str, str] | None = None) -> dict:
    url = API + path
    if params:
        url += "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        url,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            payload = json.loads(res.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        sys.exit(f"GoatCounter request failed ({exc.code}) for {path}: {body}")
    except urllib.error.URLError as exc:
        sys.exit(f"GoatCounter request failed for {path}: {exc}")
    if isinstance(payload, dict) and (payload.get("error") or payload.get("errors")):
        sys.exit(f"GoatCounter returned an error for {path}: {payload}")
    if not isinstance(payload, dict):
        sys.exit(f"GoatCounter returned an unexpected response for {path}.")
    return payload


def fetch_hits(token: str, start: str, end: str) -> list[dict]:
    hits: list[dict] = []
    exclude: list[str] = []
    while True:
        params = {"start": start, "end": end, "limit": "100"}
        if exclude:
            params["exclude_paths"] = ",".join(exclude)
        page = api_get(token, "/stats/hits", params)
        batch = page.get("hits") or []
        hits.extend(batch)
        if not page.get("more") or not batch:
            break
        exclude.extend(str(item.get("path_id")) for item in batch if item.get("path_id") is not None)
    return hits


def fetch_referrers(token: str, start: str, end: str) -> list[dict]:
    refs: list[dict] = []
    offset = 0
    while True:
        page = api_get(
            token,
            "/stats/toprefs",
            {"start": start, "end": end, "limit": "100", "offset": str(offset)},
        )
        batch = page.get("stats") or page.get("refs") or []
        refs.extend(batch)
        if not page.get("more") or not batch:
            break
        offset += len(batch)
    return refs


def page_summary(hit: dict) -> dict:
    return {
        "path": hit.get("path"),
        "title": hit.get("title"),
        "count": hit.get("count"),
        "path_id": hit.get("path_id"),
        "event": hit.get("event"),
    }


def main() -> None:
    args = parse_args()
    now = datetime.now(timezone.utc)
    start = args.start
    end = args.end or hour_stamp(now + timedelta(hours=1))
    token = load_token()

    totals = api_get(token, "/stats/total", {"start": start, "end": end})
    hits = fetch_hits(token, start, end)
    referrers = fetch_referrers(token, start, end)

    recorded_at = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    snapshot = {
        "recorded_at": recorded_at,
        "site": "https://gurudevdutt.github.io/",
        "goatcounter": "https://gurudevdutt.goatcounter.com/",
        "range": {"start": start, "end": end},
        "total": totals.get("total", 0),
        "total_events": totals.get("total_events", 0),
        "pages": [page_summary(hit) for hit in hits],
        "referrers": referrers,
        "daily": totals.get("stats") or [],
    }

    WORK.mkdir(parents=True, exist_ok=True)
    stamp = now.strftime("%Y%m%dT%H%M%SZ")
    path = WORK / f"{stamp}.json"
    latest = WORK / "latest.json"
    text = json.dumps(snapshot, indent=2) + "\n"
    path.write_text(text)
    latest.write_text(text)
    print(f"Wrote {path.relative_to(ROOT)}")
    print(f"total={snapshot['total']} pages={len(snapshot['pages'])} referrers={len(snapshot['referrers'])}")


if __name__ == "__main__":
    main()
