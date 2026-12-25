#!/usr/bin/env python3
"""Apply quality-pass fixes and drops to trivia pack JSON files.

Mutates data/categories/*.json in place, syncs data/categories.json
questionCount, and writes a drop/fix catalog for QUALITY_REPORT.md.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CAT_DIR = ROOT / "data" / "categories"
INDEX = ROOT / "data" / "categories.json"
CATALOG = Path(
    "/home/scott/projects/worktrees/.artifacts/trivia-web/quality-pass/apply-catalog.json"
)

# ---------------------------------------------------------------------------
# Answer-key fixes: id -> new correct index (verified against common knowledge)
# ---------------------------------------------------------------------------
KEY_FIXES = {
    # Harry Potter (franchise light review)
    "hp-008": 1,  # Diagon Alley (was Grimmauld Place)
    "hp-012": 1,  # Dumbledore (was Flitwick)
    "hp-015": 0,  # Marauder's Map (was The Secret Scroll)
    "hp-016": 2,  # Gringotts (was Madam Malkin's)
    "hp-020": 0,  # House-elf (was Boggart)
    "hp-023": 0,  # Hogwarts Express (was Polar Express)
    # Star Wars
    "sw-007": 1,  # Yoda (was Mace Windu)
    "sw-008": 2,  # Death Star (was Eclipse)
    "sw-011": 1,  # Boba Fett (was Cad Bane)
    "sw-015": 1,  # Shmi Skywalker (was Beru Lars)
    "sw-016": 0,  # Coruscant (was Kamino)
    "sw-018": 0,  # Sith (was Mandalorians)
    "sw-019": 1,  # Padme Amidala (was Mon Mothma)
    "sw-020": 2,  # Green (was Purple)
    "sw-022": 0,  # Hoth (was Dagobah)
    "sw-024": 2,  # A New Hope (was Attack of the Clones)
    "sw-027": 1,  # Cloud City (was Coruscant)
    # Superheroes
    "sh-007": 1,  # Themyscira (was Kamar-Taj)
    "sh-008": 1,  # Daily Bugle (was Gotham Gazette)
    "sh-015": 1,  # Lasso of Truth (was Lasso of Power)
    "sh-016": 1,  # Lois Lane (was Iris West)
    "sh-019": 1,  # Xavier Institute (was Avengers Compound)
    "sh-023": 1,  # Atlantis (was Attilan)
    # US national parks (spot-check)
    "unp-006": 1,  # Arizona (was Wyoming)
    "unp-008": 1,  # Utah (was Hawaii)
    "unp-009": 1,  # Zion NP 1919 (was 1917)
    "unp-015": 1,  # Acadia 1919 (was 1872)
    # WWII
    "ww2-004": 3,  # 1945 (was 1943)
    "ww2-006": 3,  # Nagasaki (was Kawasaki)
    "ww2-009": 2,  # Chamberlain at outbreak 1939 (was Churchill)
    "ww2-013": 3,  # WWII (was Three Kingdoms)
    # WWI
    "ww1-002": 0,  # Browning was Mormon (was Jewish)
    "ww1-006": 0,  # Somme began 1 July 1916 (was August)
    # Entertainment spot-check
    "vid-012": 0,  # Bill sacrificed himself (was Zoey)
}

# ---------------------------------------------------------------------------
# Text / choice surgical fixes: id -> list of (old, new) exact replacements
# ---------------------------------------------------------------------------
TEXT_FIXES = {
    "cok-010": [("Yaound ", "Yaoundé ")],
    "env-020": [("Albrecht Drer", "Albrecht Dürer")],
    "env-033": [
        ("Albrecht Drer", "Albrecht Dürer"),
        ("Nrnberg", "Nürnberg"),
    ],
    "wcp-006": [("Braslia", "Brasília")],
    "wcp-010": [("Yaound", "Yaoundé")],
    "wcp-017": [("Braslia", "Brasília")],
    "wcp-024": [("Yaound", "Yaoundé")],
    "wcp-027": [("Bogot", "Bogotá")],
    "wcp-046": [("Yaound", "Yaoundé")],
    "wcp-049": [("Bogot", "Bogotá")],
    "wcp-052": [("Yaound", "Yaoundé"), ("Lom", "Lomé")],
    "wct-011": [("Braslia", "Brasília")],
    "wct-055": [("Bogot", "Bogotá")],
    "ani-028": [("Sholder", "Shoulder")],
    "vid-006": [("NOT apart of", "NOT a part of")],
    "ccy-001": [("zoty", "złoty")],
    "ccy-005": [("zoty", "złoty")],
    "ccy-013": [("krna", "króna")],
    "ccy-032": [("krna", "króna")],
    "ccy-033": [("zoty", "złoty"), ("krna", "króna")],
    "ccy-037": [("krna", "króna")],
    "ccy-040": [("zoty", "złoty")],
}

# ---------------------------------------------------------------------------
# Drops. Reasons logged for QUALITY_REPORT.md
# ---------------------------------------------------------------------------
DROPS: dict[str, str] = {}


def drop(ids: list[str], reason: str) -> None:
    for i in ids:
        DROPS[i] = reason


# Exact cross-pack duplicates (keep philosophy/poetry/pack-native copy)
drop(["fod-036", "fod-039"], "exact dupe of philosophy pack")
drop(["wcu-013"], "exact dupe of poetry pack")

# Year-in-name "In what year did … take place?" (answer is in the title)
drop(
    [
        "ww1-014",
        "ww1-028",
        "ww1-031",
        "ww2-002",
        "ww2-005",
        "ww2-014",
        "ww2-015",
        "ww2-016",
        "ww2-017",
        "ww2-018",
        "ww2-019",
        "ww2-020",
        "ww2-021",
        "ww2-022",
        "ww2-023",
        "ww2-024",
        "ww2-025",
        "ww2-026",
        "ww2-027",
        "ww2-028",
        "ww2-035",
        "ww2-051",
    ],
    "unanswerable/trivial: year already in event name",
)

# Wrong-pack / off-topic junk (OpenTDB/Wikidata dump)
drop(
    [
        "are-021",
        "are-022",
        "are-023",
        "are-024",
        "are-025",
        "are-026",
        "are-027",
        "ucw-020",
        "ucw-021",
        "ucw-022",
        "ucw-023",
        "ucw-024",
        "ucw-025",
        "ucw-026",
        "ucw-027",
        "w12-020",
        "bkb-017",
        "bkb-032",
        "osp-019",
        "phy-020",
        "phy-026",
        "phy-027",
        "phy-040",
        "ten-034",
        "med-016",
        "euh-038",
        "hck-006",
        "cld-019",
        "cld-035",
        "cld-040",
        "bio-026",
        "anm-002",
        "anm-006",
        "brd-034",
        "mov-009",
        "mov-019",
        "mov-021",
        "mov-027",
        "mov-035",
        "mov-047",
        "mov-065",
        "mov-071",
        "mov-073",
        "env-024",
        "env-039",
        "wea-038",
        "spa-017",
        "spa-018",
        "spa-019",
        "spa-020",
        "spa-021",
        "spa-022",
        "spa-023",
        "spa-024",
    ],
    "off-topic junk (wrong pack / not the pack subject)",
)

# us-landmarks: drop obscure Wikidata stubs + broken keys; keep famous + a few fixed
drop(
    [
        "ulm-001",  # wrong key (Marshall vs Monterey) + obscure
        "ulm-002",  # wrong key (Indiana vs Disney World)
        "ulm-003",  # wrong key (Park County vs Chicago)
        "ulm-005",
        "ulm-006",  # A Trip to the Moon is a film, not a US landmark
        "ulm-008",
        "ulm-009",
        "ulm-010",
        "ulm-011",
        "ulm-012",
        "ulm-013",
        "ulm-014",
        "ulm-016",
        "ulm-017",
        "ulm-018",
        "ulm-019",
        "ulm-020",
        "ulm-021",
        "ulm-022",
        "ulm-023",
        "ulm-024",
        "ulm-025",
        "ulm-026",
        "ulm-027",
        "ulm-028",
        "ulm-029",
        "ulm-030",
        "ulm-031",
        "ulm-032",
        "ulm-033",
        "ulm-034",
        "ulm-035",
        "ulm-036",
        "ulm-037",
        "ulm-038",
        "ulm-039",
        "ulm-040",
        "ulm-041",
        "ulm-042",
        "ulm-043",
    ],
    "us-landmarks stub: obscure Wikidata attraction / broken key",
)
# Keep: ulm-004 (49-Mile SF ✓), ulm-007 (ABQ ✓), ulm-015 (Camden ✓), ulm-044–048 famous.

# Additional off-topic spotted in samples / keyword scan (remaining clear cases)
drop(
    [
        "ucw-028",
        "ucw-029",
        "ucw-030",
        "ucw-031",
        "ucw-032",
        "ucw-033",
        "ucw-034",
        "ucw-035",
        "are-028",
        "are-029",
        "are-030",
        "are-031",
        "are-032",
        "are-033",
        "are-034",
        "are-035",
    ],
    "off-topic fill in history packs (spot-check / keyword scan)",
)


def apply() -> dict:
    stats = {
        "key_fixes": [],
        "text_fixes": [],
        "dropped": [],
        "by_pack_drop": {},
        "by_pack_fix": {},
        "by_topic_drop": {},
        "by_topic_fix": {},
    }
    index = json.loads(INDEX.read_text())
    topic_of = {c["id"]: c["topic"] for c in index if c["id"] != "mixed"}

    for f in sorted(CAT_DIR.glob("*.json")):
        data = json.loads(f.read_text())
        pack = data["id"]
        topic = topic_of.get(pack, "?")
        qs = data["questions"]
        kept = []
        for q in qs:
            qid = q["id"]
            if qid in DROPS:
                stats["dropped"].append({"id": qid, "pack": pack, "topic": topic, "reason": DROPS[qid]})
                stats["by_pack_drop"][pack] = stats["by_pack_drop"].get(pack, 0) + 1
                stats["by_topic_drop"][topic] = stats["by_topic_drop"].get(topic, 0) + 1
                continue
            if qid in KEY_FIXES:
                old = q["correct"]
                new = KEY_FIXES[qid]
                if old != new:
                    q["correct"] = new
                    stats["key_fixes"].append(
                        {
                            "id": qid,
                            "pack": pack,
                            "topic": topic,
                            "old": old,
                            "new": new,
                            "q": q["q"][:90],
                            "answer": q["choices"][new],
                        }
                    )
                    stats["by_pack_fix"][pack] = stats["by_pack_fix"].get(pack, 0) + 1
                    stats["by_topic_fix"][topic] = stats["by_topic_fix"].get(topic, 0) + 1
            if qid in TEXT_FIXES:
                nfix = 0
                for old, new in TEXT_FIXES[qid]:
                    for field in ("q",):
                        if old in q.get(field, ""):
                            q[field] = q[field].replace(old, new)
                            nfix += 1
                    ch = q.get("choices") or []
                    for i, c in enumerate(ch):
                        if old in c:
                            ch[i] = c.replace(old, new)
                            nfix += 1
                if nfix:
                    stats["text_fixes"].append({"id": qid, "pack": pack, "topic": topic, "n": nfix})
                    stats["by_pack_fix"][pack] = stats["by_pack_fix"].get(pack, 0) + 1
                    stats["by_topic_fix"][topic] = stats["by_topic_fix"].get(topic, 0) + 1
            kept.append(q)

        if len(kept) != len(qs):
            data["questions"] = kept
            f.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
        else:
            # still write if we mutated in place
            f.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")

    # sync categories.json questionCount
    counts = {}
    for f in CAT_DIR.glob("*.json"):
        d = json.loads(f.read_text())
        counts[d["id"]] = len(d["questions"])
    for c in index:
        if c["id"] in counts:
            c["questionCount"] = counts[c["id"]]
    INDEX.write_text(json.dumps(index, indent=2, ensure_ascii=False) + "\n")

    CATALOG.parent.mkdir(parents=True, exist_ok=True)
    CATALOG.write_text(json.dumps(stats, indent=2, ensure_ascii=False))
    print(f"dropped={len(stats['dropped'])}")
    print(f"key_fixes={len(stats['key_fixes'])}")
    print(f"text_fixes={len(stats['text_fixes'])}")
    print("by_topic_drop", stats["by_topic_drop"])
    print("by_topic_fix", stats["by_topic_fix"])
    thin = {k: v for k, v in counts.items() if v < 25}
    print("under25", thin)
    print("total_after", sum(counts.values()))
    return stats


if __name__ == "__main__":
    apply()
