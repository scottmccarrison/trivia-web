# Trivia Pack QA — retry-nfl (nfl.json)

Pack: `trivia-web/data/categories/nfl.json` ("NFL")
Reviewed ALL 25 questions (previous interrupted review notwithstanding).

## Summary
- Questions reviewed: **25**
- Edited: **6** (5 full rewrites, 1 choice-set fix)
- Deleted: **0**
- Added: **0** (rewrites kept existing ids; count stays 25, within the 25–80 range)
- Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** (6 warnings, all from other packs — none for `nfl`)

## Full review result (all 25)
Theme fit: all 25 are NFL (teams, Super Bowls, records, players, league history). Keyed `correct` indices all factually right after edits (spot-checked: Super Bowl I venue & date, SB III Jets over Colts Jan 1969, Packers' first two Super Bowls, Brady's 6 with NE + 199th pick 2000, Dickerson's 2,105 in 1984, Bills' four straight SB losses, Peyton Manning 1998 #1, Saints SB XLIV/Brees, Mahomes 2017 1st round, Ditka SB XX, Favre SB XXXI/Packers, 16-0 2007 Patriots, Payton "Sweetness", Bettis "The Bus" SB XL Detroit). Choice quality: all sets are 4 plausible, parallel, non-joke options; no giveaway layouts after the nfl-021 fix. Correct-index distribution now [6,7,8,4] — all ≥3, no validator warnings.

## Material changes
| Pack | qid | Issue type | What I changed |
|---|---|---|---|
| nfl | nfl-001 | Cross-pack duplicate (vs football.json fbl-005, 1972 perfect season) | Rewrote to "The Catch" question (Joe Montana → Dwight Clark, 1981 NFC Championship). Correct 0. Choices: Montana / Young / Elway / Fouts. Web-verified. |
| nfl | nfl-002 | Cross-pack duplicate (vs football.json fbl-001, Lambeau Field) | Rewrote to franchise history: Dallas Texans → relocation in 1963 = Kansas City Chiefs. Correct 1. Choices: Oilers / Chiefs / Cowboys / Broncos. Web-verified (Pro Football Hall of Fame, chiefs.com). |
| nfl | nfl-004 | Cross-pack duplicate (vs football.json fbl-016, "America's Team") | Rewrote to: Giants LB named NFL MVP for 1986 = Lawrence Taylor. Correct 2. Choices: Singletary / White / Taylor / Thomas. Web-verified (PFHoF, NFL.com AP MVP list). |
| nfl | nfl-008 | Weak distractor (random noise) | "Jacksonville Jaguars" → "Arizona Cardinals" (Cardinals played in St. Louis 1960–87, so a genuine confusion for "moved from St. Louis"). Question/answer untouched (Rams, correct 2). |
| nfl | nfl-009 | Cross-pack duplicate (vs football.json fbl-006, MetLife Stadium) | Rewrote to: home stadium with the "Dawg Pound" bleacher section = Cleveland Browns. Correct 1. Choices: Steelers / Browns / Bengals / Bills. Web-verified (clevelandbrowns.com, Wikipedia). |
| nfl | nfl-014 | Cross-pack duplicate (vs football.json fbl-023, Manning drafted #1 1998) | Rewrote to time-stable record question: retired all-time rushing leader with 18,355 career yards = Emmitt Smith. Correct 2. Choices: Payton / Sanders / Smith / Gore. Web-verified (PFHoF top-20, PFR — Smith 18,355, record since 2002, Gore retired 16,000, Henry active ~13,600 so record is safe). |
| nfl | nfl-021 | Giveaway layout (correct choice much longer: "Los Angeles Memorial Coliseum" vs "Rose Bowl"/"Orange Bowl"/"Tulane Stadium") | Balanced choices to stadium + city, all plausible SB venues: "Rose Bowl in Pasadena" / "Los Angeles Memorial Coliseum" / "Orange Bowl in Miami" / "Tulane Stadium in New Orleans". Fact and correct index (1) unchanged. (A USC/UCLA variant was considered but rejected: both tenants called the Coliseum home in 1967, so it would have been ambiguous.) |

## Could not verify / unresolved
- None. Every fact in the final pack was verified from knowledge and/or web (NFL.com, Pro Football Hall of Fame, chiefs.com, clevelandbrowns.com, Pro-Football-Reference, Wikipedia, LA Times/lacoliseum.com).
- Note: the automated near-dup check still flags `nfl-020` (Favre, Super Bowl XXXI) vs `fbl-021` (Giants' opponent in Super Bowl XLII) — false positive from shared words ("won Super Bowl … team"); they test different facts, so both were kept.
- `football.json` also contained the "how many downs"-type rules questions; none of those appeared in `nfl.json`, so no action needed there (and I may only edit `nfl.json`).
