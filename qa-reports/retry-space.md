# QA Report — space.json (retry run, single pack)

Pack: `trivia-web/data/categories/space.json`
Questions reviewed: 25 (all; previous interrupted review's partial fixes re-checked)
Edited: 13 · Deleted: 0 · Added: 0

## Summary

All 25 questions are on-theme (space/astronomy) and every keyed answer was
verified factually correct. The dominant issue was **giveaway layout**:
13 of 25 correct answers sat at index 0 (spa-005→spa-013 and spa-016→spa-025
were all keyed A), with the correct choice also often being the longest.
Redistributed correct answers evenly (final distribution 6/6/6/7 across
indices 0–3), evened out choice lengths, made one time-sensitive question
time-stable, and polished two wordings. Facts spot-verified via NASA/SpaceX
sources (Falcon Heavy demo flight, Pluto moons).

## Material changes

| Pack | qid | Issue type | What changed |
|------|-----|-----------|--------------|
| space | spa-004 | Time-sensitive fact | "How many known moons does Pluto have?" (count can change with discoveries) → "What is the name of Pluto's largest moon?" (Charon); distractors Nix/Hydra/Styx — all real Plutonian moons (verified via NASA) |
| space | spa-006 | Style | Removed stray comma: "The moons Miranda, Ariel, … orbit which planet?" |
| space | spa-009 | Style/parallelism | Reworded q to "On the Falcon Heavy's debut test flight, which part of the mission failed?"; choices given parallel articles ("The center core landing" etc.). Fact re-verified: center-core landing was the sole failure of the Feb 6 2018 demo (NASA.gov, SpaceX) |
| space | spa-016 | Giveaway layout/length | Correct moved from index 0→2; distractors lengthened to match correct choice's specificity |
| space | spa-017 | Giveaway layout | Correct moved 0→1 (choice order rotated) |
| space | spa-018 | Giveaway layout/length | Correct moved 0→3; "A star that has burned out and cooled" → "…and slowly cooled" for length parity |
| space | spa-019 | Giveaway layout | Correct moved 0→1 |
| space | spa-020 | Giveaway layout | Correct moved 0→2 |
| space | spa-021 | Giveaway layout | Correct moved 0→3 |
| space | spa-022 | Giveaway layout + wording | Correct moved 0→1; correct choice reworded to parallel phrasing: "The changing angle of sunlight as it orbits Earth"; distractor lengthened |
| space | spa-023 | Giveaway layout | Correct moved 0→2 |
| space | spa-024 | Giveaway layout/length | Correct moved 0→3; "A nebula where new stars are forming" → "A nebula in which new stars are forming" |
| space | spa-025 | Giveaway layout/length | Correct moved 0→1; "The speed at which light travels" → "…travels in space" for length parity |

## Reviewed and left unchanged (facts confirmed correct)

spa-001 (Titan — only moon with a dense atmosphere), spa-002 (Polaris),
spa-003 (Mars/Jupiter), spa-005 (8 planets), spa-007 (Mercury), spa-008 (helium),
spa-010 (Viking 1, Mars, 1976), spa-011 (Mariner 4 flew by Mars, never visited
the Moon — SMART-1/Apollo 11/Luna 2 all did), spa-012 (Earth), spa-013
(Proxima Centauri), spa-014 (Mars), spa-015 (Jupiter). All have parallel,
plausible choices and balanced key positions.

## Could not confidently verify

None — every keyed fact was confirmed from knowledge and, where any doubt
existed (Falcon Heavy failure detail, Pluto moon count/names), verified via
web search against NASA/SpaceX/USGS sources.

## Validation

`node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**.
The 4 emitted warnings are all from other packs (tennis, ted-lasso,
the-big-bang-theory); space.json produced no warnings, including no
correct-index-distribution warning (6/6/6/7).
