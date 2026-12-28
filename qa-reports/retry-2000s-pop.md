# QA Report — 2000s-pop

File reviewed: `trivia-web/data/categories/2000s-pop.json`

## Counts

| Metric | Count |
|---|---|
| Questions reviewed | 25 |
| Questions edited | 22 |
| Questions deleted | 0 |
| Questions added | 0 (3 off-theme/duplicate stems replaced in place, ids preserved) |

Validator: `node trivia-web/scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated` — **0 errors and 0 warnings for `2000s-pop`**. Correct-index distribution after edits: `[6, 6, 8, 5]` (no under-use warning).

## Material changes

| Pack | qid | Issue type | Change |
|---|---|---|---|
| 2000s-pop | zro-001 | Style | Stem "Complicated / Sk8er Boi in the 2000s" rewritten to "Who sang the 2002 hits Complicated and Sk8er Boi?" |
| 2000s-pop | zro-002 | Wrong answer key + wording | Key pointed at "The Voice"; Kelly Clarkson won *American Idol* in 2002. Reworded stem, key → index 2. |
| 2000s-pop | zro-003 | OK | Verified correct (Kelly Clarkson, 2004). Unchanged. |
| 2000s-pop | zro-004 | Wrong answer key | "Mr. Brightside" is The Killers (was keyed "Franz Ferdinand"). Key → index 1. |
| 2000s-pop | zro-005 | Style | Removed "(early 2000s)" parenthetical; stem now "Who had a 2003 hit with Crazy in Love?" |
| 2000s-pop | zro-006 | Wrong answer key + wording | "Yellow / Clocks era" pointed at "Keane"; both are Coldplay. Reworded stem, key → index 3. |
| 2000s-pop | zro-007 | OK | Gwen Stefani — correct. Unchanged. |
| 2000s-pop | zro-008 | Wrong key + ambiguity | "Year 3000" was originally **Busted (2002)** but was keyed "One Direction"; Jonas Brothers also covered it, so the original stem was ambiguous. Rewritten to "Which British boy band released the original Year 3000 in 2002?" with Busted/McFly/Blue/Five; key → index 0. |
| 2000s-pop | zro-009 | Layout balance | Answer (Beyoncé) correct; reordered choices so the key isn't the same slot as zro-005. |
| 2000s-pop | zro-010 | Wrong answer key | "Sugar, We're Goin Down" is Fall Out Boy (was keyed "My Chemical Romance"). Key → index 3. |
| 2000s-pop | zro-011 | Off-theme | Original stem asked about Bruno Mars' "Just the Way You Are"/"Grenade" — both 2010, not 2000s pop. Replaced with "Who topped the US singles chart in 2004 with Yeah!?" (Usher). |
| 2000s-pop | zro-012 | Wrong answer key | "Poker Face" is Lady Gaga (was keyed "Rihanna"). Key → index 1. |
| 2000s-pop | zro-013 | OK | Katy Perry, 2008 — correct. Unchanged. |
| 2000s-pop | zro-014 | Wrong answer key | "I Gotta Feeling" is The Black Eyed Peas (was keyed "Far East Movement"). Key → index 3. |
| 2000s-pop | zro-015 | Wording / ambiguity | "Rehab / Valerie era pop/soul" was vague (Valerie is a Mark Ronson track feat. Winehouse). Rewritten to "Who sang Rehab, the 2006 hit from the album Back to Black?" |
| 2000s-pop | zro-016 | Layout balance | Coldplay correct; choice order/key adjusted to index 1. |
| 2000s-pop | zro-017 | Layout balance | Rihanna correct; choices reordered, key → index 3. |
| 2000s-pop | zro-018 | Wrong key + false premise | Stem referenced "Mama" (Spice Girls, 1996) and was keyed "Sugababes"; "Whole Again" is **Atomic Kitten**, UK #1 in Feb 2001 (verified on officialcharts.com). Rewritten stem, distractors B*Witched/Girls Aloud/Sugababes, key → index 2. |
| 2000s-pop | zro-019 | Style | "Tik Tok (late 2000s)" → "Who had a 2009 hit with TiK ToK?" (single released Aug 2009). |
| 2000s-pop | zro-020 | Wrong answer key | "Misery Business" is Paramore (was keyed "Panic! At the Disco"). Key → index 1. |
| 2000s-pop | zro-021 | OK | Fergie, 2007 — correct. Unchanged. |
| 2000s-pop | zro-022 | Wrong answer key | "I Write Sins Not Tragedies" is Panic! At the Disco (was keyed "My Chemical Romance"). Key → index 3. |
| 2000s-pop | zro-023 | Answer embedded in stem | "pop princess of ...Baby One More Time era" named the answer in the question and was badly worded. Replaced with "Who released the 2008 album Circus?" (Britney Spears). |
| 2000s-pop | zro-024 | In-pack duplicate | Original asked again who sang "Complicated" (Avril Lavigne) — duplicate of zro-001. Replaced with "Which Canadian singer had a 2000 hit with I'm Like a Bird?" (Nelly Furtado). |
| 2000s-pop | zro-025 | In-pack duplicate | Original "known for Since U Been Gone" duplicated zro-003. Replaced with "Who had a 2002 hit with Beautiful?" (Christina Aguilera). |

## Unresolved / could not verify

None. Every keyed answer in the final file is a well-documented 2000s pop fact. One item was web-verified directly rather than from memory: Atomic Kitten "Whole Again" UK #1, Feb 2001 (officialcharts.com + Wikipedia). The remaining facts (artists, single/album years) are high-confidence standard discography entries: Avril Lavigne 2002, Kelly Clarkson *American Idol* 2002 / "Since U Been Gone" 2004, The Killers "Mr. Brightside" 2003, Beyoncé 2003/2006, Coldplay "Yellow"/"Clocks"/"Viva La Vida", Gwen Stefani "Hollaback Girl" 2005, Busted "Year 3000" 2002, Fall Out Boy 2005, Usher "Yeah!" 2004, Lady Gaga "Poker Face" 2008/09, Katy Perry "Hot N Cold" 2008, Black Eyed Peas "I Gotta Feeling" 2009, Amy Winehouse *Back to Black* 2006, Rihanna "Umbrella" 2007, Ke$ha "TiK ToK" 2009, Paramore "Misery Business" 2007, Fergie "Big Girls Don't Cry" 2007, Panic! At the Disco 2005, Britney Spears *Circus* 2008, Nelly Furtado "I'm Like a Bird" 2000, Christina Aguilera "Beautiful" 2002.

## Note for the main agent

The dominant defect in this pack was **mis-set `correct` indexes** — 11 of 25 questions were keyed to the wrong choice, on facts that were otherwise right in the choice list. Worth scanning sibling music packs for the same systematic key-offset pattern.
