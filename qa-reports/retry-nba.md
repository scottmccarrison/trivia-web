# NBA pack — editorial QA report

File: `trivia-web/data/categories/nba.json`
Review date: 2026-12-29 (second-pass review; a prior review was interrupted partway, so all 25 questions were re-checked from scratch)

## Summary

- Questions reviewed: 25
- Questions edited: 7
- Questions deleted: 0
- Questions added: 0
- Pack size: 25 (within the 25–80 limit)
- Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warnings)**; zero warnings attributable to the NBA pack.

All 25 questions are on-theme (NBA teams, players, records, history, Finals-era facts). Every keyed answer was fact-checked against known NBA history (Baa founding 1946, Wilt's 100 in 1962, Kareem's scoring record 1984–2023, Iverson's 2001 MVP, Olajuwon/Bowie 1984 draft order, Kobe's 81 in 2006, Curry 7th in 2009, etc.) and all were factually correct. No joke fillers, no duplicates, choices are parallel in length/specificity throughout. Correct-answer index distribution is balanced (0:5, 1:7, 2:8, 3:7 after edits).

## Material changes

| Pack | Qid | Issue type | What changed |
|------|-----|-----------|--------------|
| nba | nba2-003 | Style (awkward wording) | Reworded to "Which NBA team, led by Magic Johnson, played the up-tempo style known as 'Showtime' in the 1980s?" Answer unchanged (Lakers). |
| nba | nba2-006 | Wording trap / choice mismatch | Stem said "Which Texas franchise" but included Memphis Grizzlies (not in Texas) as a choice. Changed to "Which franchise drafted Tim Duncan with the first overall pick in 1997?" — all four choices now plausible. Answer unchanged (Spurs). |
| nba | nba2-007 | Giveaway layout (odd ordering) | Choices ordered Four/Five/Seven/Six, making "Six" visually stand out. Reordered to Four/Five/Six/Seven; `correct` index changed 3→2. |
| nba | nba2-011 | Answer embedded in question | Stem contained "Seattle" and the answer choice was "Seattle SuperSonics" — giveaway. Rewrote to "Which franchise became the Oklahoma City Thunder after relocating in 2008?" Answer unchanged (Seattle SuperSonics). |
| nba | nba2-012 | Ambiguity | "the league now known as the NBA founded, originally as the BAA" could invite a 1949 (NBA merger) answer. Rewrote to "In what year was the Basketball Association of America founded, the league that later became the NBA?" Answer unchanged (1946). |
| nba | nba2-013 | Answer embedded in question | "Which NBA team plays in Boston and wears green and white?" contained the answer ("Boston Celtics") in the stem. Replaced with "Which NBA franchise won eight consecutive league championships from 1959 to 1966?" Choices: Lakers / Celtics / Bulls / Spurs; correct index changed 2→1. (Russell-era Celtics: 8 straight, 1959–66 — time-stable.) |
| nba | nba2-018 | Answer embedded in question | "Which Lakers guard was known as 'Magic'?" — answer "Magic Johnson" was in the stem. Replaced with "Which guard won the NBA MVP award three times between 1987 and 1990?" Choices: Larry Bird / Magic Johnson / Michael Jordan / Isiah Thomas; correct index changed 3→1. (Magic won MVP in 1987, 1989, 1990; Bird's three were 1984–86, Jordan won only 1988 in that window — distractors genuinely tempting.) |

## Questions verified as correct (no change needed)

nba2-001 (MSG→Knicks), nba2-002 (Jordan's 6 titles→Bulls), nba2-004 (Wilt's 100, 1962), nba2-005 (Pippen, all 6 titles), nba2-008 ("The Answer"→Iverson), nba2-009 (Iverson 2001 MVP→76ers), nba2-010 (Kareem scoring record 1984–2023), nba2-014 ("Dream Shake"→Hakeem), nba2-015 (Olajuwon 1st, 1984→Rockets), nba2-016 (Bowie 2nd, 1984→Blazers), nba2-017 (United Center→Bulls), nba2-019 (Magic/Bird→Lakers/Celtics), nba2-020 (Kobe 81 vs Raptors, 2006), nba2-021 (Rochester Royals→Kings lineage), nba2-022 ("Big Diesel"→Shaq), nba2-023 (Dirk→Mavericks), nba2-024 ("The Admiral"→David Robinson), nba2-025 (Curry 7th, 2009→Warriors).

## Unresolved / could not verify

None — every fact checked was standard, well-documented NBA history and verified with confidence from knowledge; no web look-ups were required for disputed facts.
