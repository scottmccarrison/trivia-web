#!/usr/bin/env python3
"""Add or refresh factcheck notes on trivia packs.

Usage:
  python3 tools/factcheck-note.py --pack percy-jackson --confidence high --source "canon"
  python3 tools/factcheck-note.py --all-franchise --confidence medium --source "audit 2026-12-25"

Only sets `confidence` / `source` on questions that do not already have a
higher-confidence note. Does not change q/choices/correct.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATEGORY_DIR = ROOT / "data" / "categories"

FRANCHISE = [
    "percy-jackson", "warrior-cats", "keepers-of-the-lost-city", "wings-of-fire",
    "the-office-us", "harry-potter", "harry-potter-movies", "hunger-games",
    "stranger-things", "spongebob", "bluey", "miraculous-ladybug", "pokemon",
    "narnia", "series-of-unfortunate-events", "diary-of-a-wimpy-kid", "dog-man",
    "caraval", "dork-diaries", "goosebumps", "magic-tree-house", "babysitters-club",
    "geronimo-stilton", "studio-ghibli", "paddington", "matilda", "willy-wonka",
    "princess-bride", "shrek", "kung-fu-panda", "how-to-train-your-dragon",
    "frozen", "moana", "encanto", "toy-story", "pixar", "disney-classics",
    "avatar-last-airbender", "gravity-falls", "phineas-and-ferb",
    "friends", "parks-and-recreation", "brooklyn-nine-nine", "the-good-place",
    "seinfeld", "community", "schitts-creek", "fresh-prince", "modern-family",
    "new-girl", "ted-lasso", "abbott-elementary", "the-big-bang-theory",
    "everybody-loves-raymond", "full-house", "how-i-met-your-mother", "scrubs",
    "psych", "tom-and-jerry", "my-little-pony", "looney-tunes", "scooby-doo",
    "ninjago", "bad-guys",
]

RANK = {"low": 0, "medium": 1, "high": 2}


def annotate(path: Path, confidence: str, source: str) -> tuple[int, int]:
    data = json.loads(path.read_text())
    changed = kept = 0
    for q in data.get("questions", []):
        cur = q.get("confidence")
        if cur and RANK.get(str(cur), 0) >= RANK[confidence]:
            kept += 1
            continue
        q["confidence"] = confidence
        q["source"] = source
        changed += 1
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    return changed, kept


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--pack", help="pack id")
    ap.add_argument("--all-franchise", action="store_true")
    ap.add_argument("--confidence", default="medium", choices=["high", "medium", "low"])
    ap.add_argument("--source", default="audit note")
    args = ap.parse_args()

    ids = []
    if args.pack:
        ids.append(args.pack)
    elif args.all_franchise:
        ids.extend(FRANCHISE)
    else:
        ap.error("need --pack or --all-franchise")

    for pid in ids:
        path = CATEGORY_DIR / f"{pid}.json"
        if not path.exists():
            print(f"skip {pid} (missing)")
            continue
        changed, kept = annotate(path, args.confidence, args.source)
        print(f"{pid}: +{changed} noted, {kept} kept")


if __name__ == "__main__":
    main()
