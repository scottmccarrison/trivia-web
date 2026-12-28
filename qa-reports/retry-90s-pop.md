# QA Report — 90s-pop retry

Pack: `trivia-web/data/categories/90s-pop.json` (90s Pop)
Reviewed: 25 | Edited: 18 | Deleted: 0 | Added: 0 (nin-025 replaced in place, id kept)
Validator: `node scripts/validate-packs.js` → OK (161 packs, 5566 questions). No errors or warnings for `90s-pop`; correct-index distribution now [6, 9, 7, 3].

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| 90s-pop | nin-001 | duplicate / phrasing | Was "Who is the Baby One More Time pop star?" (duplicated nin-006/nin-025). Rewritten to "What was the title of Britney Spears' 1998 debut album?" with four Britney album titles as parallel choices; correct 0 (…Baby One More Time). |
| 90s-pop | nin-002 | wrong key + answer in stem | Was "Who sang Wannabe with the Spice Girls?" keyed to TLC (broken + embedded answer). Rewritten to "Which girl group had the 1996 debut hit 'Wannabe'?"; Spice Girls moved to index 1, correct 1. |
| 90s-pop | nin-004 | wrong key | "I Will Always Love You" (1992 hit) was keyed to Mariah Carey. Correct is Whitney Houston; choices reordered, correct 3. Stem tidied with year. |
| 90s-pop | nin-006 | wrong key | "…Baby One More Time" was keyed to Mandy Moore. Correct is Britney Spears; choices reordered, correct 2. |
| 90s-pop | nin-008 | wrong key | "Genie in a Bottle" was keyed to Jessica Simpson. Correct is Christina Aguilera; correct 1. |
| 90s-pop | nin-010 | wrong key | "My Heart Will Go On" was keyed to Mariah Carey. Correct is Celine Dion; choices reordered (Shania kept), correct 2. |
| 90s-pop | nin-011 | garbled stem | "What rapper/actor was big with Fresh Prince music?" → "Which rapper released the 1997 hit 'Men in Black'?"; choices replaced with four era rappers, correct 1 (Will Smith). |
| 90s-pop | nin-012 | wrong key | "No Scrubs" was keyed to Spice Girls. Correct is TLC; correct 1. |
| 90s-pop | nin-013 | ambiguity | "What band sang Creep?" was ambiguous (TLC's 1994 "Creep"). Rewritten as "Which British band released 'Creep' in 1992?"; distractors now all British (Oasis, Blur, Suede), correct 0 (Radiohead). |
| 90s-pop | nin-014 | wrong key + garbled stem | "Who sang Vision of Love / big 90s ballads?" keyed to Celine Dion. Rewritten as "Who scored her first US No. 1 with 'Vision of Love' in 1990?"; correct 3 (Mariah Carey). |
| 90s-pop | nin-016 | wrong key | "Ironic" was keyed to Jewel. Correct is Alanis Morissette; correct 1. |
| 90s-pop | nin-017 | garbled stem | "What rapper sang Mo Money Mo Problems era / Juicy?" → "Which rapper had 1990s hits with 'Juicy' and 'Mo Money Mo Problems'?"; correct 0 (Notorious B.I.G.). |
| 90s-pop | nin-018 | wrong key | "Sunny Came Home" was keyed to Jewel. Correct is Shawn Colvin (verified: 1998 Grammy Record/Song of the Year); choices reordered, correct 1. |
| 90s-pop | nin-019 | era terminology | "The Chicks" renamed "Dixie Chicks" (their 90s name). Correct 2 (Shania Twain) unchanged. |
| 90s-pop | nin-020 | wrong key | "Quit Playing Games (With My Heart)" was keyed to Boyz II Men. Correct is Backstreet Boys; correct 1. |
| 90s-pop | nin-022 | wrong key | "Believe" (90s dance hit) was keyed to Paula Abdul. Correct is Cher; stem tightened to "1998 comeback hit", correct 3. |
| 90s-pop | nin-023 | joke fillers / wrong framing | "What hip-hop duo/act was huge with Jump Around era?" with fillers ("Beastie Boys only", "N.W.A only", "House of Pain / Cypress Hill era"). Rewritten as "Which hip-hop group had the 1992 hit 'Jump Around'?" with four real groups; correct 1 (House of Pain). |
| 90s-pop | nin-024 | wrong key | "You Oughta Know" was keyed to Sheryl Crow. Correct is Alanis Morissette; correct 1. |
| 90s-pop | nin-025 | duplicate + wrong framing | Was "Which band sang '…Baby One More Time'?" (Britney is not a band; third copy of the same fact). Replaced in place: "Which brother trio had the 1997 hit 'MMMBop'?" (verified: released March 1997, Middle of Nowhere); correct 2 (Hanson). |

Unchanged after check: nin-003 (Oasis/Wonderwall), nin-005 (TLC/Waterfalls), nin-007 (Backstreet Boys/I Want It That Way), nin-009 (Nirvana/Smells Like Teen Spirit), nin-015 (*NSYNC/Bye Bye Bye — stem already flags late-90s/early-00s timing), nin-021 (Third Eye Blind/Semi-Charmed Life). All verified correct, on-theme, choices plausible and parallel.

## Unverified / notes

- Nothing left unverified. Web-checked specifically: Shawn Colvin "Sunny Came Home" (1998 Grammy Record of the Year — grammy.com) and Hanson "MMMBop" 1997 release (Wikipedia/Mental Floss). All other facts are standard, well-documented 90s pop-chart knowledge (Whitney Houston 1992, Celine Dion 1997/98, Cher 1998, Alanis Morissette 1995/96, House of Pain 1992, Radiohead 1992, Will Smith 1997, etc.).
- nin-009 (Nirvana) and nin-023 (House of Pain) are rock/hip-hop rather than pure pop, but both were major 90s pop-chart acts and fit the pack's stated scope (artists, songs, albums, release years, charts); kept.
- No deletions or additions needed; pack stays at 25 questions, ids nin-001..nin-025 preserved.
