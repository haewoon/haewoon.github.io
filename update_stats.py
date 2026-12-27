#!/usr/bin/env python3
"""Refresh the citation/h-index numbers from the SoDA Lab cache.

Reads the lab repo's scholar_cache.json (which the lab's weekly cron keeps up
to date via the `scholarly` library) and rewrites src/data/scholar.json, which
the home page renders. The page markup is never touched.

Usage:
    python3 update_stats.py             # print diff, write if changed
    python3 update_stats.py --dry-run   # show what would change, no write

Paths are resolved relative to this script, so it just works from anywhere
as long as the lab repo sits next to this one (Projects/soda-citations/).
"""
import argparse
import json
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
STATS = HERE / "src" / "data" / "scholar.json"
LAB_CACHE = (HERE / ".." / "soda-citations" / "web" / "src" / "data" /
             "scholar_cache.json").resolve()
SCHOLAR_KEY = "haewoon_kwak"

MONTHS = ("January February March April May June July August September October"
          " November December").split()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, default=LAB_CACHE)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    info = json.loads(args.cache.read_text()).get(SCHOLAR_KEY)
    if not info or info.get("scholar_id") != "dcjrz5MAAAAJ":
        parser.error(f"Missing or incorrect Scholar profile in {args.cache}")
    for key in ("total_citations", "h_index"):
        if type(info.get(key)) is not int or info[key] <= 0:
            parser.error(f"Invalid {key} in {args.cache}")

    today = date.today()
    fresh = {
        "citations": info["total_citations"],
        "h_index": info["h_index"],
        "updated": f"{MONTHS[today.month - 1]} {today.year}",
    }

    current = json.loads(STATS.read_text()) if STATS.exists() else {}
    summary = (f"{fresh['citations']:,} citations, h-index {fresh['h_index']}"
               f" ({fresh['updated']})")

    if current == fresh:
        print(f"No change. Current: {summary}")
        return 0

    print(f"New stats: {summary}")
    if args.dry_run:
        print(f"(dry-run) {STATS.name} NOT modified. Pass without --dry-run to write.")
        return 0

    STATS.write_text(json.dumps(fresh, indent=2) + "\n")
    print(f"✓ Wrote {STATS.relative_to(HERE)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
