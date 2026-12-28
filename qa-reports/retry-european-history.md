# QA Report — european-history (retry)

Pack: `data/categories/european-history.json` — 26 questions, ids `euh-001`…`euh-026` preserved.

**Counts:** reviewed 26, edited 15, deleted 0, added 0 (26 questions, within 25–80).

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| european-history | euh-001 | Theme fit (ancient Rome, pack scope is medieval–modern) + weak distractors | Replaced with "first King of Italy after unification of 1861" — Victor Emmanuel II; distractors Garibaldi/Cavour/Umberto I |
| european-history | euh-006 | Answer embedded in question ("What **medieval** period… Middle Ages") | Reworded to "What historical era in Europe followed the fall of the Western Roman Empire in 476?" |
| european-history | euh-008 | Factual error ("What **ship** defeated the Spanish Armada" — answer was a whole fleet) + giveaway-length answer | Rewritten to "Which country's fleet defeated the Spanish Armada in 1588?" — England |
| european-history | euh-013 | Ambiguous (Florence AND Venice were both centres of Renaissance art) | Rewritten to "Which Italian city is regarded as the birthplace of the Renaissance?" — Florence (standard answer) |
| european-history | euh-014 | Giveaway layout (correct answer far longer, more specific than distractors) + two distractors (Lusitania/Zimmermann Telegram) irrelevant to 1914 | Rewritten to "Whose assassination in Sarajevo in 1914 triggered World War I?" — four parallel ruler/title choices |
| european-history | euh-015 | Answer embedded in question ("What **wall** divided **Berlin**… " → Berlin Wall) + joke filler "Iron Curtain border only" | Rewritten to "What barrier, erected in 1961, divided East and West Berlin until 1989?" — four parallel barrier names |
| european-history | euh-016 | Theme fit (ancient Pompeii) | Replaced with "What 1957 treaty established the European Economic Community?" — Treaty of Rome; four parallel treaties |
| european-history | euh-017 | Theme fit (Roman Britain, Hadrian's Wall) + joke distractors (The Great Wall, The Iron Wall) | Replaced with "What 1648 peace settlement ended the Thirty Years' War in Europe?" — Peace of Westphalia; four parallel peace treaties |
| european-history | euh-018 | Weak/joke distractors (Caesar, Napoleon, Augustus not HRE emperors) | Reworded to "Who was crowned emperor by the Pope in Rome on Christmas Day 800?" — Charlemagne; distractors Otto the Great / Charles V / Justinian |
| european-history | euh-020 | Answer embedded in question ("What revolution began **in France** in 1789?" → French Revolution) + duplicate of euh-004's topic | Replaced with "Who led the Bolsheviks to power in Russia in the October Revolution of 1917?" — Vladimir Lenin |
| european-history | euh-021 | Vague/ambiguous ("British queen with a long reign in the 1800s") | Rewritten to "Which British queen reigned from 1837 to 1901?" — Queen Victoria; four parallel queens |
| european-history | euh-022 | Answer embedded in question (dates 1914–1918 → World War I) | Rewritten to "What was World War I commonly called before World War II began?" — The Great War; four parallel war names |
| european-history | euh-023 | Answer embedded in question (dates 1939–1945 → World War II) | Rewritten to "On what date did Germany invade Poland, beginning World War II in Europe?" — 1 September 1939; four parallel dates |
| european-history | euh-024 | Theme fit (ancient Sparta) | Replaced with "Which queen of England was executed in 1587 on the orders of Elizabeth I?" — Mary, Queen of Scots; distractors are other executed queens (Jane Grey, Anne Boleyn, Catherine Howard) |
| european-history | euh-025 | Theme fit (event occurred in the Americas) | Replaced with "Which Portuguese explorer first sailed around the Cape of Good Hope in 1488?" — Bartolomeu Dias; four parallel explorers |
| european-history | euh-005, euh-007 | Correct-answer-position skew introduced by rewrites (17/26 at index 0 → validator warning) | Reordered choices on 15 questions to spread `correct` across indices (final distribution 5/7/8/6); no answer text changed |

## Verified as correct & kept unchanged

euh-002 (Hastings 1066), euh-003 (Henry VIII), euh-004 (Bastille 1789), euh-005 (Napoleon — exiled to Elba then St Helena), euh-007 (Protestant Reformation), euh-009 (Black Death 1347–51), euh-010 (Magna Carta 1215), euh-011 (Elizabeth I, Virgin Queen), euh-012 (Waterloo 1815), euh-019 (Titanic 1912 — British ship, kept as modern European history), euh-026 (Gutenberg's printing press).

## Could not confidently verify

None — all facts are standard, well-established European history and were verified from general knowledge; nothing required web lookup that remained unresolved.

## Validation

`node scripts/validate-packs.js` → exit 0, "OK: 161 packs, 5566 questions validated". european-history produces **zero warnings/errors** (correct-index distribution 5/7/8/6). Remaining warnings in the run are from other packs (space, soccer, tennis, ted-lasso, the-big-bang-theory) — out of scope, untouched.
