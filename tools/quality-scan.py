#!/usr/bin/env python3
"""Scan trivia packs for duplicates and schema/fact red flags.

Writes a JSON report of findings under the artifacts directory.
Does not modify pack files.
"""
from __future__ import annotations

import json
import re
import unicodedata
from collections import defaultdict
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
CAT_DIR = DATA / "categories"
OUT = Path(
    "/home/scott/projects/worktrees/.artifacts/trivia-web/quality-pass/quality-scan.json"
)

# Common encoding / accent casualties from bulk imports
ACCENT_HINTS = re.compile(
    r"\b(Braslia|Bogot|Yaound|Bucaramanga|Medelln|Asuncin|Caracas|"
    r"Munich|Zurich|Vienna|Prague|Reykjavk|Lviv|Kyiv|"
    r"Montreal|Quebec|Quebec|Sao Paulo|Rio de Janeiro|"
    r"Naples|Venice|Florence|Cannes|Nice|"
    r"Leon|Malaga|Seville|Cordoba|"
    r"Ulm|Cologne|Dresden|"
    r"Osaka|Kyoto|Tokyo|"
    r"Jakarta|Manila|"
    r"Bogota|Brasilia|Yaounde|"
    r"caf|naive|resume|clich|façade|facade|"
    r"Dvořák|Dvorak|Smetana|"
    r"Garibaldi|Mussolini|"
    r"Copernicus|"
    r"Chopin|Debussy|Ravel|"
    r"Goethe|Schiller|"
    r"Dostoevsky|Tolstoy|Chekhov|"
    r"Alighieri|Petrarch|Boccaccio)\b",
    re.I,
)

# Mojibake / replacement chars
MOJIBAKE = re.compile(r"[\ufffd\u00c3\u00a0\u00c2]|Ã.|â€|Â.|ï¿½")

TIME_SENSITIVE = re.compile(
    r"\b(current(ly)?|reigning|present(ly)?|as of (19|20)\d{2}|"
    r"most recent|latest|in office|incumbent|"
    r"world record holder|defending champion|"
    r"today(?:'s)?|right now|at present)\b",
    re.I,
)

# Patterns that strongly suggest "current X" records/champions
CURRENT_FACT = re.compile(
    r"\b(who is the current|who currently|what is the current|"
    r"who holds the (current|world) record|who is the reigning|"
    r"who is the (present )?(leader|president|prime minister|pope|monarch)|"
    r"who currently holds)\b",
    re.I,
)

# Garbled / empty-ish
def norm_q(s: str) -> str:
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def tokens(s: str) -> set[str]:
    return set(norm_q(s).split())


def jaccard(a: set[str], b: set[str]) -> float:
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def load_all() -> list[dict]:
    items = []
    for f in sorted(CAT_DIR.glob("*.json")):
        data = json.loads(f.read_text())
        qs = data["questions"] if isinstance(data, dict) else data
        pack = data.get("id", f.stem) if isinstance(data, dict) else f.stem
        for i, q in enumerate(qs):
            items.append(
                {
                    "pack": pack,
                    "file": f.name,
                    "idx": i,
                    "id": q.get("id"),
                    "q": q.get("q", ""),
                    "choices": q.get("choices") or [],
                    "correct": q.get("correct"),
                }
            )
    return items


def schema_flags(item: dict) -> list[str]:
    flags = []
    q = item["q"] or ""
    choices = item["choices"]
    if not str(q).strip():
        flags.append("empty_q")
    if len(q.strip()) < 8:
        flags.append("very_short_q")
    if not isinstance(choices, list) or len(choices) != 4:
        flags.append("bad_choices_len")
    else:
        normed = [norm_q(str(c)) for c in choices]
        if any(not n for n in normed):
            flags.append("empty_choice")
        if len(set(normed)) < 4:
            # exact or after-normalize duplicate choices
            flags.append("duplicate_choice_text")
        # near-identical choices (high similarity pairwise)
        near = 0
        for i in range(4):
            for j in range(i + 1, 4):
                if not normed[i] or not normed[j]:
                    continue
                if normed[i] == normed[j]:
                    near += 1
                elif SequenceMatcher(None, normed[i], normed[j]).ratio() >= 0.92:
                    near += 1
        if near and "duplicate_choice_text" not in flags:
            flags.append("near_identical_choices")
        if len(set(normed)) <= 1:
            flags.append("all_choices_identical")
    corr = item["correct"]
    if not isinstance(corr, int) or corr < 0 or corr > 3:
        flags.append("correct_index_oob")
    elif isinstance(choices, list) and len(choices) == 4:
        # empty correct choice is a red flag
        if not str(choices[corr]).strip():
            flags.append("correct_choice_empty")
    if MOJIBAKE.search(q) or any(MOJIBAKE.search(str(c)) for c in choices):
        flags.append("mojibake")
    if ACCENT_HINTS.search(q) or any(ACCENT_HINTS.search(str(c)) for c in choices):
        flags.append("accent_hint")
    if CURRENT_FACT.search(q):
        flags.append("current_fact")
    elif TIME_SENSITIVE.search(q):
        flags.append("time_sensitive_wording")
    # typo soup: heavy non-ascii weirdness or double punctuation
    if re.search(r"[^\x00-\x7F]{3,}", q) and not re.search(
        r"[À-ÿĀ-žА-я一-鿿]", q
    ):
        flags.append("weird_nonascii")
    if re.search(r"([?.!,]){2,}", q):
        flags.append("punct_soup")
    return flags


def main() -> None:
    items = load_all()
    by_norm: dict[str, list[dict]] = defaultdict(list)
    for it in items:
        by_norm[norm_q(it["q"])].append(it)

    exact_dupes = []
    for key, group in by_norm.items():
        if key and len(group) > 1:
            exact_dupes.append(
                {
                    "norm": key,
                    "members": [
                        {
                            "pack": g["pack"],
                            "id": g["id"],
                            "idx": g["idx"],
                            "q": g["q"],
                        }
                        for g in group
                    ],
                }
            )

    # Near-dupes: high token overlap, not already exact
    # Bucket by first token + length to limit O(n^2)
    near_dupes = []
    seen_pairs = set()
    by_lead: dict[str, list[dict]] = defaultdict(list)
    for it in items:
        toks = tokens(it["q"])
        if not toks:
            continue
        lead = sorted(toks)[0][:6]
        by_lead[lead].append(it)

    for lead, bucket in by_lead.items():
        if len(bucket) < 2:
            continue
        for i in range(len(bucket)):
            for j in range(i + 1, len(bucket)):
                a, b = bucket[i], bucket[j]
                na, nb = norm_q(a["q"]), norm_q(b["q"])
                if na == nb:
                    continue
                pair = tuple(sorted([a["id"] or f"{a['pack']}:{a['idx']}",
                                     b["id"] or f"{b['pack']}:{b['idx']}"]))
                if pair in seen_pairs:
                    continue
                ta, tb = tokens(a["q"]), tokens(b["q"])
                jac = jaccard(ta, tb)
                # same fact-ish: very high token overlap OR near-identical question string
                seq = SequenceMatcher(None, na, nb).ratio()
                if jac >= 0.72 or seq >= 0.88:
                    seen_pairs.add(pair)
                    near_dupes.append(
                        {
                            "jaccard": round(jac, 3),
                            "seq": round(seq, 3),
                            "a": {
                                "pack": a["pack"],
                                "id": a["id"],
                                "idx": a["idx"],
                                "q": a["q"],
                            },
                            "b": {
                                "pack": b["pack"],
                                "id": b["id"],
                                "idx": b["idx"],
                                "q": b["q"],
                            },
                        }
                    )

    # Schema / fact flags
    flagged = []
    for it in items:
        flags = schema_flags(it)
        if flags:
            flagged.append(
                {
                    "pack": it["pack"],
                    "id": it["id"],
                    "idx": it["idx"],
                    "flags": flags,
                    "q": it["q"],
                    "choices": it["choices"],
                    "correct": it["correct"],
                }
            )

    report = {
        "total_questions": len(items),
        "exact_dupes": exact_dupes,
        "near_dupes": near_dupes,
        "flagged": flagged,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(report, indent=2, ensure_ascii=False))
    print(f"total={len(items)}")
    print(f"exact_dupe_groups={len(exact_dupes)}")
    print(f"near_dupe_pairs={len(near_dupes)}")
    print(f"flagged={len(flagged)}")
    # summary of flag types
    from collections import Counter

    c = Counter(f for item in flagged for f in item["flags"])
    print("flag_counts", dict(c))


if __name__ == "__main__":
    main()
