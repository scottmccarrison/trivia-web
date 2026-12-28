# Trivia Pack QA — retry: soccer

Pack: `trivia-web/data/categories/soccer.json`
Date: 2026-12-29

## Summary counts

| Pack | Reviewed | Edited | Deleted | Added |
|------|----------|--------|---------|-------|
| soccer | 25 (all) | 7 | 0 | 0* |

\* 8 new questions were drafted and web-verified (see appendix), but adding them requires bumping `questionCount` for soccer in `data/categories.json`, which is outside this subagent's allowed edit scope ("You may edit ONLY soccer.json"). I added them, saw the validator fail with `ERROR: [soccer]: index questionCount 25 != actual 33`, and rolled back. They are included below for the main agent to apply together with the index bump.

## Material changes

| Pack | qid | Issue type | What I changed |
|------|-----|-----------|----------------|
| soccer | soc-007 | Giveaway layout (correct choice ~2× longer than distractors) | Reworded stem to "What is offside in soccer?" and rewrote all 4 choices to parallel length (74–92 chars), correct answer kept: "Being nearer the opponents' goal than the ball and second-last defender when it is played" |
| soccer | soc-010 | Ambiguous wording ("puts the ball out over their own goal line" could include scoring a goal) + giveaway-ish phrasing | Rewrote choices: correct is now "When a defender last touches the ball over their own goal line"; distractors parallel ("attacker last touches…", "handles… inside their own penalty area", "goalkeeper holds on… too long") |
| soccer | soc-013 | Clarity/consistency | Stem now "How many points is a draw worth in league play?" (mirrors soc-012, removes cup-tie ambiguity) |
| soccer | soc-014 | Factual ambiguity + joke/cross-sport distractors (Stanley/Ryder/Lombardi Cups) | "Original name of the trophy" is technically "Victory" (renamed Jules Rimet in 1946 — verified: FIFA/inside.fifa.com, olympics.com, Britannica). Reworded stem to "What was the first FIFA World Cup trophy, used from 1930 to 1970, called?" and replaced distractors with real, football-related trophies: Henri Delaunay Trophy, Thomas Lipton Trophy, FIFA Fair Play Trophy |
| soccer | soc-018 | Giveaway layout (correct 31 chars vs distractors "A caution"/"A goal"/"A substitution") | Distractors rewritten to parallel refereeing outcomes: "A caution from the referee", "A signal to award a penalty kick", "A signal to allow a substitution"; correct "An immediate send-off from the match" |
| soccer | soc-021 | Giveaway layout (correct far longer/more specific) | Distractors rewritten as parallel ball-technique phrases: "Striking the ball with the head", "Controlling the ball with the chest", "Passing the ball back to a teammate"; correct "Striking the ball before it touches the ground" |
| soccer | soc-023 | Giveaway layout + correct-index distribution warning | Choices rewritten parallel ("Extra time played after a match finishes level", "A replay of the match on a later date", "A shootout used to decide a drawn match", correct "Minutes added at the end of a half for stoppages" moved to index 3) |

Everything else (soc-001–006, 008–009, 011–012, 015–017, 019–020, 022, 024–025) checked and passed: on-theme, keyed answer correct, choices plausible and parallel. No deletions, no id changes, schema untouched, 2-space JSON preserved.

## Fact verification performed (web)

- 2026 FIFA World Cup: Spain beat Argentina 1–0 AET (NY/NJ, 19 Jul 2026) — FIFA.com. Matters because "most World Cup titles" questions must account for 2026: Spain's 2nd title, Argentina 3rd → Brazil (5) still holds the record. No existing question was affected, but this gates the appendix questions.
- Real Madrid: 15 European Cup/Champions League titles, most all-time — UEFA.com (updated May 2026).
- Jules Rimet Trophy history: originally called "Victory", renamed Jules Rimet in 1946, used 1930–1970 — inside.fifa.com, olympics.com, Britannica, Science Museum. This forced the soc-014 stem rewrite (original stem's "original name" was technically wrong).
- Red/yellow cards first used at the 1970 FIFA World Cup (Ken Aston), IFAB history pages.

## Validator

`node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (5 warning(s))**, exit 0. No errors, and **zero warnings for soccer** (the remaining 5 warnings belong to other packs: space, tennis, ted-lasso, the-big-bang-theory — out of my scope).

## Unverified items

None. Every fact used in the pack (existing and proposed) is either standard, well-established soccer knowledge or was web-verified as listed above.

## Appendix — 8 drafted questions (verified, NOT applied)

Blocked only by the `questionCount` mismatch in `data/categories.json` (soccer: 25 → 33). If the main agent applies these, it must also update that index entry. All correct answers verified above; distractors are same-category and plausible.

```json
{ "id": "soc-026", "q": "Which country has won the most FIFA World Cup titles?", "choices": ["Germany", "Brazil", "Italy", "Argentina"], "correct": 1 },
{ "id": "soc-027", "q": "Who won the 2026 FIFA World Cup?", "choices": ["Argentina", "France", "Spain", "Brazil"], "correct": 2 },
{ "id": "soc-028", "q": "Which club has won the most European Cup and Champions League titles?", "choices": ["AC Milan", "Bayern Munich", "Barcelona", "Real Madrid"], "correct": 3 },
{ "id": "soc-029", "q": "In which country was the first FIFA World Cup held in 1930?", "choices": ["Italy", "France", "Uruguay", "Brazil"], "correct": 2 },
{ "id": "soc-030", "q": "Who won the 2022 FIFA World Cup?", "choices": ["Argentina", "France", "Croatia", "Brazil"], "correct": 0 },
{ "id": "soc-031", "q": "At which FIFA World Cup were red and yellow cards first used?", "choices": ["1962", "1966", "1970", "1974"], "correct": 2 },
{ "id": "soc-032", "q": "Which national team did Pelé play for?", "choices": ["Argentina", "Brazil", "Portugal", "Uruguay"], "correct": 1 },
{ "id": "soc-033", "q": "Which country won UEFA Euro 2024?", "choices": ["England", "France", "Spain", "Germany"], "correct": 2 }
```
