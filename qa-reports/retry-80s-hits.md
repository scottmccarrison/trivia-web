# QA Report — `80s-hits` (80s Hits)

File: `trivia-web/data/categories/80s-hits.json`

## Summary

| Metric | Count |
|---|---|
| Questions reviewed | 25 |
| Questions edited | 22 |
| Deleted | 0 |
| Added | 0 (1 duplicate replaced in place, id `eig-025` kept) |
| Unverified | 0 |

Validator: `node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated`. No errors and no warnings for `80s-hits` (remaining warnings are from other packs: space, soccer, tennis, ted-lasso, the-big-bang-theory). Correct-index distribution rebalanced to [6, 6, 7, 6].

## Keyed-answer errors (wrong `correct` index — fixed)

The pack had a systematic defect: every question whose true answer sat at `choices[3]` was keyed `correct: 1`.

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| 80s-hits | eig-002 | Wrong answer key | Like a Virgin → Madonna; key was `1` ("Pat Benatar"), answer moved to index 2 and key set to 2 |
| 80s-hits | eig-006 | Wrong answer key | Girls Just Want to Have Fun → Cyndi Lauper; key was `1` ("Tiffany"), re-keyed to index 3 |
| 80s-hits | eig-010 | Wrong answer key | I Wanna Dance with Somebody → Whitney Houston; key was `1` ("Gloria Estefan"), re-keyed to index 1 with choices reordered so Whitney is correct |
| 80s-hits | eig-014 | Wrong answer key + typo | Never Gonna Give You Up → Rick Astley; key was `1` ("Modern Talking"); re-keyed to index 3, "Alphavilla" → "Alphaville" |
| 80s-hits | eig-018 | Wrong answer key | Time After Time → Cyndi Lauper; key was `1` ("Pat Benatar"), re-keyed to index 0 |
| 80s-hits | eig-022 | Wrong answer key + answer in stem + duplicate choice | Stem said "…(80s hit by The Bangles)" and choices contained both "Heart" and "Heart (duo)"; key was `1` ("Heart"). Rewritten as "Which band had the 1986 hit Manic Monday, written by Prince?" with parallel band choices; key now `0` ("The Bangles") |

## Duplicate (de-duplicated within pack)

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| 80s-hits | eig-025 | Exact duplicate of eig-001 ("Who sang \"Take On Me\"?" / a-ha) | Replaced in place with a new on-theme question: "Which band had the 1985 hit Everybody Wants to Rule the World?" → Tears for Fears (id preserved, count still 25) |

## Choice quality / style fixes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| 80s-hits | eig-006 | Joke/outlier distractor | "Bon Jovi" among four female pop singers → "Belinda Carlisle" |
| 80s-hits | eig-004 | Vague stem ("Who is the Purple Rain superstar?") | → "Which star released the 1984 album and film Purple Rain?" |
| 80s-hits | eig-007 | Awkward stem + answer giveaway (stem said "MTV launched in 1981", revealing "The 1980s") | → "The launch of MTV turned the music video into a mainstream art form in which decade?" |
| 80s-hits | eig-024 | Ambiguous stem ("Who sang Alone?") + mixed solo/band choices | → "Which band had the 1987 ballad hit Alone?" with four parallel 80s bands: Starship / Air Supply / Chicago / Heart |
| 80s-hits | eig-018 | Ambiguous title (also a 1947 standard) | Year added: "Who had the 1984 hit Time After Time?" |
| 80s-hits | eig-011, eig-016, eig-019 | Redundant parentheticals "(late 80s)", "(80s hit)" | Removed; release year stated in stem instead |
| 80s-hits | eig-017 | Specificity mismatch ("duo" but two choices are full bands) | "Which duo…" → "Which act…" |
| 80s-hits | eig-020 | Awkward stem | → "Who sang the 1983 Flashdance theme What a Feeling?" |
| 80s-hits | eig-001/003/005/008/009/012/013/014/015/016/017/021/023 | Style + giveaway layout | Stems normalised to "Which band/act had the <year> hit <song>?" / "Who had the <year> hit …?"; release years added for precision |
| 80s-hits | all | Giveaway layout (pack-level) | Original keys cycled 0,1,2,3,0,1,2,3… predictably; choice order shuffled so keys now run 1,2,3,2,0,3,2,0,2,1,3,0,1,3,2,1,2,0,1,2,3,0,1,3,0. All four choices remain artist names of comparable length/specificity in every question. |

## Spot-checked and left unchanged (correct as written)

eig-001 (a-ha), eig-003 (Journey), eig-005 (The Police), eig-008 (Michael Jackson), eig-009 (Bon Jovi), eig-012 (George Michael), eig-013 (Culture Club), eig-015 (Toto), eig-016 (Katrina and the Waves), eig-021 (Duran Duran), eig-023 (Pet Shop Boys) — facts correct; only stem wording/ordering touched where noted above.

## Web-verified this pass

- Heart — "Alone", 1987, from *Bad Animals*, Billboard Hot 100 No. 1 for 3 weeks (Billboard chart history; American Songwriter, Stereogum).
- The Bangles — "Manic Monday", 1986, written by Prince as "Christopher", Hot 100 No. 2 (Billboard, American Songwriter).
- Tears for Fears — "Everybody Wants to Rule the World", No. 1 on the Hot 100, June 1985 (Billboard).
- "I Wanna Dance with Somebody (Who Loves Me)" — Whitney Houston, No. 1 immediately preceding "Alone", i.e. 1987 (Billboard / American Songwriter).

## Could not verify

None. Every keyed answer in this pack is a well-documented 1980s hit and was confirmed against my own knowledge; the four above were additionally checked online.
