# Trivia Pack QA — Batch 05

Date: 2026-12-28
Packs: `trivia-web/data/categories/books-literature.json`, `tv.json`, `comics.json`
Method: full read of every question, fact-checking via web (Wikipedia API / targeted web search) for anything not certain, then in-place edits preserving ids and 2-space JSON formatting. `node trivia-web/scripts/validate-packs.js` is green (161 packs, 5566 questions, 0 warnings) after all edits. Automated re-scan of the three packs afterwards: no giveaway-length answers, no duplicate choices, every question ends in `?`, no "which of the following", no all/none-of-the-above.

## Per pack

| pack | questions reviewed | questions edited | deleted | added (replaced, id kept) |
|---|---|---|---|---|
| books-literature.json | 74 | 22 | 0 | 3 (bkl-043, bkl-054, bkl-068) |
| tv.json | 70 | 24 | 0 | 2 (tvs-015, tvs-033) |
| comics.json | 63 | 20 | 0 | 2 (cmc-009, cmc-053) |

No questions were deleted; all packs remain within 25–80 questions (74 / 70 / 63).

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| books-literature | bkl-002 | wrong answer index / unit mismatch | Correct answer is 549 sols (Watney is rescued on sol 549); index 0 ("765 Days") → 2 ("549 Sols") and choices relabelled in sols |
| books-literature | bkl-004 | wrong answer index | There are 7 Harry Potter books; index 0 ("8") → 3 ("7") |
| books-literature | bkl-007 | style | Removed "Which of the following was the author of"; clarified it is the graphic novel *Username: Evie* |
| books-literature | bkl-010 | wrong answer index | Hardy's fictional county is Wessex; index 1 (Fulchester) → 2 (Wessex) |
| books-literature | bkl-014 | wrong answer index / style | *Frankenstein* is by Mary Shelley; index 1 (Bram Stoker) → 2; question reworded |
| books-literature | bkl-015 | ambiguity | Specified "the novel *The Lord of the Rings*" so the Glorfindel (book) / Arwen (film) ambiguity is resolved |
| books-literature | bkl-016 | ambiguity / time-sensitive | "World's best-selling book" was unanswerable among the four choices (Bible / The Little Prince / LOTR sales figures conflict); replaced with "best-selling book series of all time" → Harry Potter |
| books-literature | bkl-018 | choice quality | Replaced actor distractor "Daniel Radcliffe" with author Stephen King so all four choices are authors |
| books-literature | bkl-019 | ambiguity | Named Tom Riddle's diary so "first Horcrux encountered" unambiguously means *Chamber of Secrets* |
| books-literature | bkl-021 | style / choice quality | Question lacked a question mark and misspelled "Shelley"; vague distractor "The Thing" → "The Wolf Man" |
| books-literature | bkl-035 | style | Added question mark; reworded to "what is the answer to life, the universe and everything?" |
| books-literature | bkl-036 | choice quality | Joke distractor "Hairy Potter Sr." → "Fleamont Potter" (canon: James's father) |
| books-literature | bkl-040 | typo | "1989 Jeep Wrangler YJ Sahar" → "…Sahara" |
| books-literature | bkl-043 | off-theme | Magic: The Gathering expansion lore is not Books & Literature; replaced with "In which novel does Atticus Finch appear?" → *To Kill a Mockingbird* (id kept) |
| books-literature | bkl-048 | style | Reworded "is what when translated to English" → "what does the title … mean in English?" |
| books-literature | bkl-052 | choice quality | Absurd distractor "Sandra Bullock" → YA author Suzanne Collins; reworded question |
| books-literature | bkl-053 | choice quality | Non-author distractor "Hunter Fox" → novelist Anthony Burgess |
| books-literature | bkl-054 | duplicate | Near-duplicate of bkl-014 (Mary Shelley / Frankenstein author); replaced with "Who wrote *Dracula*?" → Bram Stoker (id kept) |
| books-literature | bkl-057 | choice quality / ambiguity | Vague, non-parallel choices rewritten as four parallel, plausible options (title = a recurring childhood memory of the protagonist) |
| books-literature | bkl-059 | choice quality | Joke distractor "Herbie Hancock Holmes" → "Sherrinford Holmes" (canonical Holmes brother name) |
| books-literature | bkl-068 | off-theme | MTG plane lore is not Books & Literature; replaced with "Who wrote *Pride and Prejudice*?" → Jane Austen (id kept) |
| books-literature | bkl-072 | style / grammar | Fixed "what is Offred's real name is implied to be" |
| tv | tvs-001 | wrong answer index | *You Are a Pirate*, *Cooking by the Book*, *We Are Number One* are LazyTown; index 1 (DuckTales) → 3 (LazyTown) |
| tv | tvs-002 | wrong answer index | Sam Malone pitched for the Boston Red Sox; index 1 (Orioles) → 3 (Red Sox) |
| tv | tvs-003 | wrong answer index | *Game of Thrones* is based on *A Song of Ice and Fire*; index 1 (Harry Potter) → 3 |
| tv | tvs-006 | wrong answer index | Mr. Krabs is Eugene H. Krabs (Harold); index 2 (Eugene D.) → 3 (Eugene H.) |
| tv | tvs-013 | giveaway layout / typo | Correct choice "The United States of America" was far longer than distractors; shortened to "United States"; fixed "Venezuala" → "Venezuela" |
| tv | tvs-014 | ambiguity | Reworded to "is a Japanese anime series" so the factual answer (Stitch!) is not undercut by the "Cory in the House is an anime" meme |
| tv | tvs-015 | time-sensitive / correctness | "How many restaurants ended up closing" keeps changing (sources now split 9 vs 10, all closed); replaced with the stable US premiere year → 2007 (id kept) |
| tv | tvs-018 | choice quality | Removed Rick and Morty joke distractor "Gazorpazorp pudding" in favour of Klingon-named condiments |
| tv | tvs-023 | style / clarity | Named the Ultrahouse segment and its three real voices (Matthew Perry, Dennis Miller, Pierce Brosnan) so "George Clooney" is unambiguous |
| tv | tvs-025 | ambiguity | Tina Fey *did* appear in season 42 as a guest; reworded to "was NOT a cast member … during season 42" |
| tv | tvs-026 | typo / choice quality | "Kekkei Tta?" → "kekkei tōta, a bloodline selection"; distractors changed to real kekkei genkai releases (Ice/Wood/Lava Style) instead of "Any Doujutsu"/"Shadow Style" |
| tv | tvs-027 | style | Normalised choice punctuation (trailing period removed) |
| tv | tvs-033 | near-duplicate / choice quality | Second question about the same episode ("Total Rickall") as tvs-004; replaced with "what is the name of Morty's math teacher?" → Mr. Goldenfold, four parallel "Mr." choices (id kept) |
| tv | tvs-039 | choice quality / style | Cleaned wording of the four Klingon ritual descriptions (correct answer: look up at the sky and howl in mourning) |
| tv | tvs-042 | ambiguity | The scandal is known as both "Coughing Major" and "Major Fraud" (ITV documentary); rewrote to target Charles Ingram's nickname → "The Coughing Major" |
| tv | tvs-043 | choice quality / style | Removed absurd distractor "Toilet Aid Rope Dog Is Soup"; distractors are now plausible acronym word-swaps |
| tv | tvs-050 | choice quality | Absurd distractor "New Jersey" → "Gre'thor" (the Klingon afterlife/hell), plus "Kronos' Realm" |
| tv | tvs-052 | ambiguity | Bloodwine is a drink not a food; "not part of Klingon cuisine" wording makes Hors d'oeuvre the single defensible answer |
| tv | tvs-054 | giveaway layout / clarity | Correct choice "Bubbles in the 2016 'Powerpuff Girls' reboot" was far longer than the distractors and needed a qualifier; replaced with "Which voice actress voices Twilight Sparkle…?" → Tara Strong (id kept) |
| tv | tvs-063 | style / accuracy | Fixed "sacrified to the crowd" and the "inflatable duck" vs pelican floatie wording → "inflatable bird … threw into the studio audience" |
| tv | tvs-064 | style / typo | Reworded out of statement form; fixed "Galatica" → "Galactica" and dated the run (2004–2009, since the 2003 miniseries had a different composer) |
| tv | tvs-067 | giveaway layout | Correct choice "Bill Nye the Science Guy" was much longer than the distractors; rebalanced set ("Mister Rogers' Neighborhood" etc.) |
| tv | tvs-069 | typo / style | Corrected actor name spelling ("Stefn Stefnsson" → "Stefán Karl Stefánsson", "Magns Scheving" → "Magnús Scheving") and reworded "who is the actor of" |
| tv | tvs-070 | ambiguity | *The A-Team* premiered in the US in 1983 but UK dates differ; pinned to "first premiere on US television" → 1983 |
| comics | cmc-001 | wrong answer index | Calvin's babysitter is Rosalyn; index 0 (Rose) → 2 (Rosalyn); question clarified to "first name" |
| comics | cmc-003 | style | Meme-style "Who is Batman?" → "What is Batman's real identity in DC Comics?" |
| comics | cmc-005 | ambiguity | *Kane & Lynch* was also a DC/WildStorm comic collected in 2011; pinned the question to the six-issue, William Harms-written series launched in 2011 → *Infamous* |
| comics | cmc-007 | typo / choice quality | "Herg" → "Hergé"; joke distractor "Rin Tin Tin" (a dog) → Asterix writer René Goscinny |
| comics | cmc-008 | ambiguity | "known for his super speed" also fits Superman/Quicksilver; rewrote to the Flash's actual title "The Fastest Man Alive" and swapped "Spiderman" for Marvel speedster Quicksilver |
| comics | cmc-009 | ambiguity | Daredevil's hair is red/auburn in main sources but blonde in earlier runs and *Man Without Fear* (a live trivia dispute); replaced with an unambiguous Daredevil fact — the law firm founded by Matt Murdock and Foggy Nelson → Nelson and Murdock (id kept) |
| comics | cmc-011 | wrong answer index | Gamzee Makara is the correct spelling; index 0 (Makera) → 2 (Makara) |
| comics | cmc-013 | wrong answer index | Skinner Sweet is the first of the new American vampire species; index 0 (Hattie Hargrove) → 2 (Skinner Sweet) |
| comics | cmc-014 | wrong answer index | Owlman (Earth-3) is Thomas Wayne Jr.; index 3 (Joseph Chill) → 2 (Thomas Wayne Jr.) |
| comics | cmc-016 | choice quality | Skyrim joke distractor "Sovengarde" → Vanaheim, a real Norse/Marvel realm |
| comics | cmc-019 | wrong answer index | Captain America is Steven Grant Rogers; index 3 (Steven William) → 2 (Steven Grant) |
| comics | cmc-020 | accuracy / choice quality | The Roboticizer was invented by Sir Charles "Uncle Chuck" Hedgehog, not "Professor Charles the Hedgehog"; de-duplicated the two Robotnik choices and made the answer parallel in length ("Uncle Chuck") |
| comics | cmc-021 | wrong answer index / choice quality | Archie *Sonic* #247 was part of the Sonic/Mega Man "Worlds Collide" crossover, not Super Monkey Ball; index 3 → 2 (Mega Man) |
| comics | cmc-022 | wrong answer index / ambiguity | Kragok seized control of the Dark Legion immediately after Luger's assassination while Lien-Da was comatose (Lien-Da only became Grandmaster much later); index 0 (Lien-Da) → 1 (Kragok), and "immediately" added so the later Lien-Da reign cannot be read as the answer |
| comics | cmc-025 | ambiguity | Debbie also dated Jughead later; "childhood sweetheart and very first girlfriend" pins the answer to Joani |
| comics | cmc-026 | style | Capitalised "American" and tightened wording |
| comics | cmc-034 | typo | "existance" → "existence" |
| comics | cmc-053 | near-duplicate | Mirror question of cmc-006 (Kingdom of Lights → Prospit) was Kingdom of Darkness → Derse; replaced with "Who created the comic strip 'Peanuts'?" → Charles M. Schulz (id kept) |
| comics | cmc-057 | ambiguity | Scourge was only renamed/redesigned as "Scourge" in #160; reworded so first appearance (as Evil Sonic, *Sonic the Hedgehog* #11) is unambiguous |
| comics | cmc-062 | style | Tightened wording ("which of the seven deadly sins is the demon Nevy based on?" → Envy) |

## Verified facts (spot-checks done via web)

Osteogenesis imperfecta (Danny Jessup, *Forever Odd*); 549 sols (Watney); Grisham's *Camino Island* road-trip origin (NPR/Memphis Flyer interviews); "Lamora" = shadow in Throne Therin (Hachette read-along, book text); the Ultrahouse's three voices in "House of Whacks" (Wikipedia); Amanda Barrie as *Double Your Money* hostess (her own site, IMDb, corrie.net); Teletubbies sun baby Jess Smith (ITV, Snopes, Digital Spy); *Kitchen Nightmares* US season 1 closures (kitchennightmaresupdates.com, tvrestaurants.com — reason the original question was rewritten); SpongeBob "Survival of the Idiots" Dirty Dan/Pinhead transcript; Big Brother 18 Pablo the floatie (Us Weekly, TV Guide, recaps); grapok sauce / gagh / racht / bloodwine (Memory Alpha, Klingon linguistics sources); kekkei tōta = Dust Release/Particle Style (Narutopedia); SNL season 42 cast roster incl. Sasheer Zamata and Mikey Day (Wikipedia); MLP:FiM premiere Oct 10 2010; Big Brother 10 winner Dan Gheesling; The A-Team US premiere Jan 23 1983; Mr Bean "Room 426" (ITV, Wikipedia); Batman's "JonDoe297" alias (CBR, IGN); *inFamous* #1 DC Comics 2011 (dc.com); Kane & Lynch also DC/WildStorm (reason cmc-005 was rewritten); American Vampire — Skinner Sweet first American vampire, gold weakness (Wikipedia, AV Club interview with Snyder, Comic Vine); Roboticizer invented by Sir Charles "Uncle Chuck" Hedgehog (Sonic Retro, Sonic Wiki); Sonic #247 as "Worlds Collide" prologue (Mega Man Knowledge Base); Dark Legion leadership after Luger (Mobius Encyclopaedia: Kragok seized control); Roy Harper's baseball cap (CBR, Screen Rant, dc.com); Jughead's first girlfriend Joani (Wikipedia, CBR); Homestuck canon fantrolls Mierfa Durgas & Nektan Whelan (MSPA Wiki, fanlore); [S] Game Over released 25 Oct 2014 (MSPA Wiki, HSMusic); Scourge/Evil Sonic first appearance Sonic the Hedgehog #11 (Sonic Retro, Key Collector); Ava's Demon Nevy = envy anagram (TV Tropes, UT Dallas Mercury); Comic-Con first held 1970; San Diego Comic-Con, etc. Cross-checked against the public quiz database the packs appear to be derived from (pubquizquestions.net "art-and-literature" pages), which independently confirmed several answers (Hermione Jean, Fudge Oswald, Makara, JonDoe297, Para-Zone, Elias Acorn, Prospit, Mierfa Durgas/Nektan Whelan, Jughead→Joani, "Killing Joke"→Alan Moore, etc.) and also exposed two of the pack's original wrong answers (Sonic #247 → Mega Man, not Super Monkey Ball).

## Could not fully verify / notes

- **tvs-015 (Kitchen Nightmares closures)**: I verified the underlying facts but they change over time (season 1: nine closed outright + one sold, and later trackers say all ten are now closed, so both "9" and "10" circulate). Rather than publish a moving target I replaced the question with a stable one (US premiere year 2007). Nothing left unresolved.
- **bkl-016 ("world's best-selling book")**: sales figures for the Bible, The Little Prince, LOTR and Harry Potter vary by source, so the original question had no single defensible answer among its own choices; replaced with the best-selling-series question (Harry Potter). Nothing left unresolved.
- **cmc-022 (Dark Legion after Luger)**: the original source quiz the pack came from answers "Lien-Da", but the Archie comics (Mobius Encyclopaedia, Sonic Wiki) clearly state Kragok seized control immediately after Luger's assassination while Lien-Da was comatose, and Lien-Da became Grandmaster only later. I set the answer to Kragok and added "immediately" to the question to remove the ambiguity. If the pack's editorial convention is to follow the source quiz, this single answer should be reviewed — but the comics evidence supports Kragok.
- **cmc-009 (Daredevil hair colour)**: genuinely disputed (Marvel Database: red; Comic Vine: reddish-brown; older runs/Man Without Fear: blonde — the source quiz says blonde). I removed the question rather than ship an ambiguous one; replaced with a clean Daredevil fact.
- **cmc-028 (MCU = Earth-199999)**: still the standard trivia answer, though recent MCU films have casually called their own universe "616". Left as-is (question says "the designation given to the MCU").
- **tvs-020 (Rawhide theme, Frankie Laine)**, **tvs-058 (Star-Burns' real name, Alex)**, **cmc-037 (Abe Sapien = Langdon Everett Caul)**, **cmc-059 (Ultron created by Henry Pym)** and similar high-confidence trivia items were checked against the source quiz database and my own knowledge but not each individually web-verified; all are well-established facts.
- No question in any of the three packs remains that I could not confidently verify or make unambiguous.
