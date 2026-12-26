#!/usr/bin/env python3
"""Copy an author-specified publication package into explorations/<slug>/.

Dry-run by default. Requires an exact --source path. Does not search the disk.
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRIVATE_HINTS = (
    r"/Users/",
    r"file://",
    r"scientific-review",
    r"agent.?log",
    r"transcript",
    r"conversation",
    r"provenance",
    r"TODO",
)

DEFAULT_ALLOW = (
    "index.html",
    "preview.svg",
    "preview.png",
    "og-preview.png",
    "visual/",
)

# Agent notes and catalog metadata stay out of explorations/<slug>/.
NEVER_COPY = {
    "readme.md",
    "manifest.md",
    "publish-manifest.yaml",
    "publish-manifest.yml",
    "publish-allowlist.txt",
    "publish-allowlist.json",
    "catalog-entry.json",
}


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source", required=True, help="Exact path to the approved package (directory).")
    p.add_argument("--slug", required=True, help="Public directory name under explorations/.")
    p.add_argument(
        "--allowlist",
        help="Optional text file of relative paths, one per line. "
        "If omitted, uses source/publish-allowlist.txt or a small default.",
    )
    p.add_argument("--apply", action="store_true", help="Copy files (otherwise print the plan).")
    p.add_argument(
        "--i-authorize-publication",
        action="store_true",
        help="Required together with --apply.",
    )
    return p.parse_args()


def manifest_approved(text: str) -> bool | None:
    m = re.search(r"^approved:\s*(true|false)\s*$", text, re.I | re.M)
    if not m:
        return None
    return m.group(1).lower() == "true"


def parse_simple_manifest(path: Path) -> tuple[list[str] | None, bool | None]:
    """Read a files: list and optional approved flag. No extra dependencies."""
    text = path.read_text()
    approved = manifest_approved(text)
    if path.suffix.lower() == ".json":
        data = json.loads(text)
        if isinstance(data, list):
            return [str(x) for x in data], approved
        if isinstance(data, dict):
            if "approved" in data:
                approved = bool(data["approved"])
            if "files" in data:
                return [str(x) for x in data["files"]], approved
        return None, approved
    files: list[str] = []
    in_files = False
    for raw in text.splitlines():
        line = raw.rstrip()
        if not in_files:
            if re.match(r"^files:\s*$", line):
                in_files = True
            elif line.startswith("files:"):
                rest = line.split(":", 1)[1].strip().strip("[]")
                if rest:
                    files.extend(p.strip().strip("\"'") for p in rest.split(",") if p.strip())
                    return files, approved
            continue
        if line and not line.startswith((" ", "\t", "-")):
            break
        item = line.strip()
        if item.startswith("- "):
            files.append(item[2:].strip().strip("\"'"))
    return (files or None), approved


def load_allowlist(source: Path, path: Path | None) -> tuple[list[str], bool | None]:
    candidates = []
    if path:
        candidates.append(Path(path))
    candidates.extend(
        [
            source / "publish-allowlist.txt",
            source / "publish-manifest.txt",
            source / "publish-allowlist.json",
            source / "publish-manifest.yaml",
            source / "publish-manifest.yml",
        ]
    )
    approved: bool | None = None
    for cand in candidates:
        if not cand.is_file():
            continue
        if cand.suffix.lower() in {".yaml", ".yml", ".json"}:
            parsed, flag = parse_simple_manifest(cand)
            if flag is not None:
                approved = flag
            if parsed:
                print(f"allowlist from {cand.name}")
                return parsed, approved
            continue
        lines = [
            ln.strip()
            for ln in cand.read_text().splitlines()
            if ln.strip() and not ln.strip().startswith("#")
        ]
        if lines:
            print(f"allowlist from {cand.name}")
            return lines, approved
    print("allowlist: built-in default (supply --allowlist or a package manifest to override)")
    return list(DEFAULT_ALLOW), approved


def scan_text(path: Path) -> list[str]:
    try:
        text = path.read_text(errors="replace")
    except OSError:
        return []
    hits = []
    for pat in PRIVATE_HINTS:
        if re.search(pat, text, re.I):
            hits.append(pat)
    return hits


def main() -> int:
    args = parse_args()
    source = Path(args.source).expanduser()
    if not source.is_dir():
        print(f"error: --source is not a directory: {source}", file=sys.stderr)
        print("Pass the exact path the author provided. Do not search for it.", file=sys.stderr)
        return 2

    dest = ROOT / "explorations" / args.slug
    allow, approved = load_allowlist(source, Path(args.allowlist) if args.allowlist else None)
    catalog_src = source / "catalog-entry.json"
    print(f"source: {source}")
    print(f"dest:   {dest}")
    if approved is False:
        print("manifest approved: false")
    elif approved is True:
        print("manifest approved: true")
    else:
        print("manifest approved: (not set)")
    if catalog_src.is_file():
        print("catalog-entry.json: present (merge into explorations/catalog.json; do not copy into the article directory)")
    print("allowlist:")
    planned = []
    missing = []
    for rel in allow:
        name = Path(rel.rstrip("/")).name.lower()
        if name in NEVER_COPY or rel.rstrip("/").lower() in NEVER_COPY:
            print(f"  skip  {rel}  (agent-only; not copied into the article directory)")
            continue
        src = source / rel
        if src.is_file():
            planned.append(rel)
            print(f"  copy  {rel}")
        elif src.is_dir():
            planned.append(rel + "/")
            print(f"  copy  {rel}/  (directory)")
        else:
            missing.append(rel)
            print(f"  skip  {rel}  (not in package)")

    if missing:
        print("\nnote: some allowlist entries were absent from the package (listed skip).")

    hints = []
    for rel in planned:
        src = source / rel.rstrip("/")
        if src.is_file() and src.suffix.lower() in {".html", ".js", ".css", ".md", ".svg", ".json"}:
            found = scan_text(src)
            if found:
                hints.append((rel, found))
    if hints:
        print("\npossible private-content matches (inspect before apply):")
        for rel, found in hints:
            print(f"  {rel}: {', '.join(found)}")

    if not args.apply:
        print("\ndry-run only. Re-run with --apply --i-authorize-publication after author approval.")
        return 0
    if not args.i_authorize_publication:
        print("error: --apply requires --i-authorize-publication", file=sys.stderr)
        return 2
    if approved is False:
        print(
            "error: package (or root) manifest has approved: false. "
            "Do not copy until the author sets approved: true and names this path.",
            file=sys.stderr,
        )
        return 2

    dest.mkdir(parents=True, exist_ok=True)
    for rel in planned:
        src = source / rel.rstrip("/")
        out = dest / rel.rstrip("/")
        if src.is_dir():
            if out.exists():
                shutil.rmtree(out)
            shutil.copytree(src, out)
        else:
            out.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, out)
    print(f"\ncopied {len(planned)} entries to {dest}")
    print("update explorations/catalog.json by hand; do not commit until the author asks.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
