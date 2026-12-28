# Trivia Pack QA — retry-ted-lasso

Pack: `trivia-web/data/categories/ted-lasso.json` (Ted Lasso)
Reviewer: subagent editorial pass, 2026-12-29
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (1 warning)** — the single remaining warning is `the-big-bang-theory` (another pack, out of scope). **ted-lasso is clean: 0 errors, 0 warnings.**

## Counts

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| ted-lasso | 25 | 20 | 0 | 0 |

Pack stays at 25 questions (minimum). No question ids were changed; JSON shape and 2-space formatting preserved.

> Note on additions: I drafted 3 new questions (Nate's actor, Rupert buying West Ham, Dani Rojas' "Football is life") but **dropped them**. `data/categories.json` carries a `questionCount` for this pack and the validator errors if it disagrees (`index questionCount 25 != actual 28`). Since my brief restricted me to editing only `ted-lasso.json`, the pack was kept at 25 rather than touching the shared index. Those 3 questions are available if the main agent wants to bump the index count.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| ted-lasso | tlz-001 | choice parallelism / wording | "Soccer / football" → "Soccer" so all four choices are single-word sports. |
| ted-lasso | tlz-003 | key-position giveaway | Correct answer was always first; reordered so "The Crown & Anchor" sits at index 2. Distractors kept (all real English-style pub names). |
| ted-lasso | tlz-004 | vague question | "Who is the tough club owner?" → "Who owns AFC Richmond and hires Ted as manager?" ("tough" was subjective and arguably points at Roy Kent). |
| ted-lasso | tlz-005 | sloppy wording | "grumpy retired player / coach figure" (slash-construction, subjective) → "Which former AFC Richmond captain later joins the club's coaching staff?" Distractors now full names for parallelism. |
| ted-lasso | tlz-006 | uneven specificity + vague | Choices mixed bare first names with full names ("Sam" vs "Jamie Tartt"); question now anchored to a real plot fact: striker loaned from Manchester City. Verified against Wikipedia episode guide ("Manchester City... had loaned Jamie to AFC Richmond for the season"). |
| ted-lasso | tlz-007 | question precision | "the club's PR and marketing specialist" → "AFC Richmond's head of marketing and PR" (matches her actual role: Head of Marketing / PR specialist). Reordered choices. |
| ted-lasso | tlz-008 | tense/precision | "What role does Nate Shelley start in" → "What job does Nate Shelley hold at AFC Richmond when Ted arrives?" Reordered so "Kit man" is not the obvious first pick. |
| ted-lasso | tlz-009 | giveaway + duplicate of tlz-005 | "How would Roy Kent best be described?" was pure vibes and the correct option was the only nuanced, hedged one. Replaced with a factual, verifiable question: "Which actor plays Roy Kent?" → Brett Goldstein, with three other Ted Lasso cast members (Phil Dunster, Brendan Hunt, Nick Mohammed) as tempting distractors. |
| ted-lasso | tlz-010 | layout | Correct answer no longer first; the four "To …" options remain parallel in length. |
| ted-lasso | tlz-011 | layout | Reordered so "The United States" is index 0 (was 2); content unchanged. |
| ted-lasso | tlz-012 | giveaway + subjective | "What is the central lesson Ted teaches the team?" had a much longer, preachy correct answer. Replaced with a concrete show fact: the one-word "BELIEVE" sign Ted tapes up at the club (confirmed in episode guides — Beard hands Ted the tape; Nate tears the sign down in the S2 finale). Choices TOGETHER / COURAGE / BELIEVE / FAMILY are parallel. |
| ted-lasso | tlz-013 | layout | Reordered; Jason Sudeikis now index 2. Distractors unchanged (all plausible comedy leads). |
| ted-lasso | tlz-014 | layout + clarity | Question reworded to "Rebecca's ex-husband and the club's former owner" (unambiguous); answer moved off index 0. |
| ted-lasso | tlz-015 | giveaway + duplicate of tlz-012 | "How does Ted typically motivate his players?" — correct answer was the longest and the only positive-toned one. Replaced with a verifiable fact: which US college team Ted coached before England → Wichita State (verified: Wichita Eagle / Wichita State News / Wikipedia all confirm Ted Lasso is depicted coaching the Wichita State Shockers to a Division II title). Distractors are four "…State" schools from the same region, so they are genuinely tempting. |
| ted-lasso | tlz-016 | layout | Correct answer moved off index 0; invented distractor names kept (parallel, plausible). |
| ted-lasso | tlz-017 | tense + layout | Reworded to "the London football club Ted is hired to manage" (Ted leaves Richmond at the end, so present tense was drifting); answer moved off index 0. West Ham kept as a distractor since it is significant in the show. |
| ted-lasso | tlz-018 | ambiguity risk | "What is Ted's home state?" → "Which US state does Ted Lasso move to London from?" Verified: Wikipedia's pilot summary says "an American college football coach from Wichita, Kansas". Missouri deliberately kept out of the distractors so the Kansas City state-line jokes in later seasons can't create a second defensible answer. |
| ted-lasso | tlz-019 | layout | Reordered; Hannah Waddingham now index 0. |
| ted-lasso | tlz-020 | layout | Reordered; "Nelson Road" now index 3. "Selhurst Park" kept as a deliberate trap (it is the real ground used for filming). |
| ted-lasso | tlz-021 | choice parallelism | "Nate" and "Higgins" (surnames/first names) → "Nate Shelley", "Leslie Higgins"; answer moved off index 0. |
| ted-lasso | tlz-022 | replaced (redundant + weak) | "How is Jamie Tartt introduced in the series?" duplicated tlz-006 and had a long, detail-only correct answer. Replaced with: "What is the name of AFC Richmond's greyhound mascot?" → Earl (verified: S2E1 "Goodbye Earl" — Dani Rojas accidentally kills the greyhound mascot Earl). Distractors Biscuit / Buster / Nelson are parallel pet-style names, with "Nelson" doubling as a stadium trap. |
| ted-lasso | tlz-024 | wording trap / factual framing | "What pastry does Ted love to give Rebecca?" with choices including **Cookie** — in British English biscuits ≈ cookies, so two choices were defensible. Rewritten to "What homemade treat does Ted bring Rebecca every morning?" with choices Scones / Muffins / Shortbread biscuits / Croissants (Apple TV's official recipe confirms they are shortbread; the "Cookie" distractor is gone). |
| ted-lasso | tlz-025 | time-sensitive wording | "What is the name of the show's streaming home?" → "Which streaming service debuted Ted Lasso in 2020?" The service has since been rebranded, so the historical phrasing keeps the answer ("Apple TV+") stable. |

Verified-but-unchanged (fact-checked, no edit needed): tlz-002 (England), tlz-003 (The Crown & Anchor, run by Mae), tlz-011 (US), tlz-016 (Dr. Sharon Fieldstone, sports psychologist), tlz-019 (Hannah Waddingham), tlz-023 (son Henry — also confirmed in the Ted Lasso character wiki and the S4 recap), tlz-013 (Jason Sudeikis).

Answer-key distribution after editing: **5 / 6 / 9 / 5** (indices 0-3). The original file was 18 / 2 / 1 / 3 — a strong "answer is always A" pattern that the validator also flags (`index used only 1 time(s) (< 3)`). That warning is now gone for this pack.

## Could not confidently verify

- None remaining. Every keyed answer was verified against at least one of: Wikipedia's *Ted Lasso* article and episode guide, the Ted Lasso Fandom wiki (Nelson Road Stadium, Keeley Jones, Henry Lasso, Kansas), the Wichita Eagle / Wichita State University pieces on Ted's college, TheWrap's S3 cast guide, and Salon / Today / The Kitchn pieces carrying Apple TV+'s official shortbread biscuit recipe.
- The web-search API returned HTTP 429 twice mid-review and Wikipedia returned 403 once (rate limiting); I backed off and re-ran, so no question was left unchecked because of it.
- One judgement call worth flagging: Season 4 (2026) exists and is set partly in Kansas City, Missouri. I phrased tlz-018 as "the state Ted Lasso moves to London from" and deliberately kept Missouri out of the choices, so the keyed answer (Kansas) stays unambiguous.
