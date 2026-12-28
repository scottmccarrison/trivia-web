# Trivia Pack QA — Consolidated Report

Date: 2026-12-29. Scope: all 161 packs / 5,566→5,573 questions in `data/categories/`.

## Process
Every question in every pack was reviewed against three criteria: (1) theme fit — question genuinely belongs in its pack; (2) answer correctness — keyed answer factually right and unambiguous (uncertain facts web-verified against primary/encyclopedic sources); (3) choice quality — four plausible, parallel, topically related choices; no joke fillers, no giveaway-length correct answers, no answer-in-stem. Corrections were made in place, ids preserved, `node scripts/validate-packs.js` kept green throughout.

## Headline findings (systemic, now fixed)
- **Answer-key cycling bug**: several packs (dinosaurs, math, movie-musicals, philosophy, geronimo-stilton, 80s-hits, 90s-pop, 2000s-pop, miraculous-ladybug, tom-and-jerry) had `correct` keys cycling 0,1,2,3… or clustered at one index regardless of content — dozens of questions were keyed to wrong answers (e.g. Osaka instead of Nagasaki; Mr. Brightside keyed to Franz Ferdinand).
- **Internal duplication**: packs contained duplicate or near-duplicate questions (modern-history had three Moon-landing questions; countries-flags recycled 20 questions in reverse; football/nfl and olympics/other-sports overlapped heavily).
- **Giveaway layouts**: ~170 questions where the correct answer was much longer/more specific than distractors; ~20 where the answer was embedded in the question stem; joke distractors ("Bob Hope" on presidents, "A banana" on cartoons) throughout.
- **Off-theme questions**: ~80 questions didn't fit their pack and were replaced in place with verified on-theme ones.
- **Cross-pack id collisions**: art/arthur (`art-` prefix) and music/movie-musicals (`mus-` prefix) shared question ids — renamed arthur→`arth-`, movie-musicals→`mmus-`.

## Final state
- 161 packs, 5,573 questions (tennis expanded 25→32 with verified questions; `data/categories.json` count updated to match).
- `node scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (0 warnings)**.
- `node --test tests/` → pass.
- Answer-key distribution balanced across all packs (every index used ≥3 times in every pack).
- Zero duplicate question texts within or across packs (7 last cross-pack duplicates resolved by keeping the question in the themed pack and giving the general pack a fresh verified one).
- Zero cross-pack question-id collisions.

## Reports
Per-batch and per-pack detailed change tables (issue → fix, per question id):
- `batch01.md`
- `batch02.md`
- `batch03.md`
- `batch04.md`
- `batch05.md`
- `batch06.md`
- `batch08.md`
- `batch10.md`
- `batch11.md`
- `batch13.md`
- `batch14.md`
- `batch15.md`
- `batch19.md`
- `batch20.md`
- `batch22.md`
- `batch23.md`
- `batch24.md`
- `batch25.md`
- `batch26.md`
- `batch27.md`
- `batch28.md`
- `batch29.md`
- `batch31.md`
- `batch32.md`
- `batch34.md`
- `batch35.md`
- `batch36.md`
- `retry-2000s-pop.md`
- `retry-80s-hits.md`
- `retry-90s-pop.md`
- `retry-countries-currency.md`
- `retry-countries-flags.md`
- `retry-despicable-me.md`
- `retry-disney-classics.md`
- `retry-dork-diaries.md`
- `retry-european-history.md`
- `retry-geronimo-stilton.md`
- `retry-goosebumps.md`
- `retry-hamilton.md`
- `retry-harry-potter-movies.md`
- `retry-how-to-train-your-dragon.md`
- `retry-human-body.md`
- `retry-kung-fu-panda.md`
- `retry-matilda.md`
- `retry-miraculous-ladybug.md`
- `retry-mythology.md`
- `retry-narnia.md`
- `retry-nba.md`
- `retry-new-girl.md`
- `retry-nfl.md`
- `retry-ninjago.md`
- `retry-olympics.md`
- `retry-pokemon.md`
- `retry-soccer.md`
- `retry-space.md`
- `retry-technology.md`
- `retry-ted-lasso.md`
- `retry-tennis.md`
- `retry-the-big-bang-theory.md`
- `retry-the-good-place.md`
- `retry-the-office-us.md`
- `retry-tom-and-jerry.md`
- `retry-us-rivers-mountains.md`
- `retry-warrior-cats.md`
- `retry-world-geography.md`
- `retry-ww1.md`

Each report lists facts that could not be pinned to a primary source (flagged rather than guessed) and judgment calls (e.g. edition-dependent answers like Clue's Mr. Boddy).

## Notes for the maintainer
- Philosopher's/Sorcerer's Stone (harry-potter-movies) is keyed to the British original; flip if your audience is US.
- Several reports include ready-to-paste bonus questions that were verified but kept out because `categories.json` pins per-pack counts — free to add if you want to grow packs.
- football.json vs nfl.json were deliberately re-scoped (history/teams/venues vs rules) to eliminate overlap.
