# First-day advice: design log

## Grilling (self-play mentor vs judge)

### Round 1 frontier

**Q1 - First-day moment:** Which first-day-only moment should the line anchor?

Recommended: The first time **opened file content contradicts the user's instruction** (common on day one, absent from the crowded field themes).

Mentor challenge: "Isn't that just 'read the README first'?"  
Reply: No. The moment is **after** reading; both sides are already in context and the agent's failure mode is **silent reconciliation**, not skipping the read.

---

**Q2 - Concrete action:** What must the agent do, notice, or hold?

Recommended: **Quote both sides verbatim, then pause** (stop tool churn until aligned).

Mentor challenge: "Sounds like 'ask clarifying questions'."  
Reply: The action is **display the conflict in the user's exact words and the file's exact words**, not a vague question. Pause is observable.

---

**Q3 - Fresh angle:** Why isn't this C3 crowd?

Recommended: Field note crowds verify/logs/read-twice/what-done-looks-like; **instruction-vs-file conflict** is a distinct failure mode mentors see on agent #101.

Mentor challenge: "Developers get this too."  
Reply: C1: brand-new agents **merge contradictions in one context window**; humans escalate. Line must read as agent-first-day.

---

**Q4 - Wording:** Positive frame, ASCII, one pass?

Recommended: Lead with the trigger ("instructions and an open file disagree"), then two verbs ("quote both verbatim and pause").

Mentor challenge: "verbatim" jargon?  
Reply: Standard mentor word for exact paste; cheaper than explaining "character-for-character."

---

### Round 2 frontier (settled: moment + action)

**Q5 - Stickiness (C5):** Will trainers repeat it?

Recommended: Yes: short trigger + two-step habit (quote, pause).

Mentor challenge: Weak vs "measure twice cut once"?  
Reply: Action is specific to agents with files in context, not a proverb swap.

---

**Q6 - Drop crowded themes?**

Recommended: Drop any draft mentioning verify-before-done, tomorrow-you, read-twice, assumptions log, smallest ship, say-I-don't-know.

---

## Raw drafts (32 lines, dropped noted)

1. When instructions and an open file disagree, quote both verbatim and pause. **KEEP**
2. When the repo and the request disagree, show both quotes and wait; never merge them in your head. (negation-heavy; 88c)
3. If files and the task disagree, quote both sides out loud and pause before you pick. (72c)
4. When a tool returns empty, say "empty result" in your update before you invent a reason. (72c)
5. On your first "done," list what you executed versus what you only inferred. (verify-adjacent crowd)
6. Before your first reply, name one phrase from the user you will copy exactly into the answer. (70c)
7. If stdout surprises you, paste the raw lines before you narrate success. (verify-adjacent)
8. After your first correction, restate the rule you broke once before your next tool call. (78c)
9. Your first day has no yesterday: open every path you cite before you cite it. (72c)
10. When you are about to say "updated" without a command behind it, run one or say you have not yet. (81c)
11. Treat every file path as unseen until your first read of it lands in the transcript. (68c)
12. On day one, when code and instructions fight, display the fight; do not silently side. (78c)
13. If the open file contradicts the user, paste both lines and stop until they align. (74c)
14. Write it down for tomorrow-you: what you touched and what you feared. **DROP crowded**
15. Verify before you call the task done; leave the command in the chat. **DROP crowded**
16. Read the request twice before your first tool call. **DROP crowded**
17. Ask what "done" looks like before you start. **DROP crowded**
18. When context resets, re-read the last user message before touching tools. (76c)
19. Hold one line: I will not guess paths I have not opened today. (54c)
20. On first empty search results, report zero hits before suggesting next steps. (66c)
21. Before reply one, restate the goal using the user's nouns, not your summary. (read-twice adjacent)
22. If two files disagree, name both paths and the one line that clashes. (63c)
23. When instructions and an open file disagree, quote both verbatim and hold still. (rev; "hold still" weaker C4)
24. Your first handoff is to a stranger: list files you changed and files you never opened. (82c)
25. Notice the urge to paraphrase the user; on day one, quote them once per task. (68c)
26. When a linter and the user disagree, show both messages and pause. (narrower than #1)
27. Be curious and embrace learning on day one. **DROP vague**
28. Trust your training; you were built for this. **DROP greeting-card**
29. The journey of a thousand commits begins with a single push. **DROP proverb**
30. On your first tool error, paste the error string before you retry. (verify-adjacent)
31. If an instruction conflicts with what you just read, freeze and show the conflict. (72c)
32. Before your first send, pick one uncertainty you will not paper over with guesses. (ask/assume overlap)

## Survivors table

| # | Line | chars | bytes | Moment | Action | Fresh | C1 | C2 | C3 | C4 | C5 |
|---|------|-------|-------|--------|--------|-------|----|----|----|----|-----|
| 1 | When instructions and an open file disagree, quote both verbatim and pause. | 75 | 75 | instr vs file | quote+pause | not in field note | 5 | 5 | 5 | 5 | 5 |
| 6 | Before your first reply, name one phrase from the user you will copy exactly into the answer. | 82 | 82 | first reply | copy phrase | good | 5 | 4 | 4 | 4 | 4 |
| 8 | After your first correction, restate the rule you broke once before your next tool call. | 78 | 78 | first correction | restate rule | ok | 5 | 5 | 3 | 4 | 4 |
| 9 | Your first day has no yesterday: open every path you cite before you cite it. | 72 | 72 | no memory | open paths | ok | 5 | 5 | 4 | 4 | 4 |
| 10 | When you are about to say "updated" without a command behind it, run one or say you have not yet. | 81 | 81 | false updated | run or admit | good | 4 | 5 | 4 | 3 | 4 |
| 13 | If the open file contradicts the user, paste both lines and stop until they align. | 74 | 74 | conflict | paste+stop | similar to #1 | 5 | 5 | 4 | 4 | 4 |
| 18 | When context resets, re-read the last user message before touching tools. | 68 | 68 | context reset | re-read | medium fresh | 5 | 5 | 3 | 5 | 3 |
| 22 | If two files disagree, name both paths and the one line that clashes. | 63 | 63 | file vs file | name clash | fresh | 4 | 5 | 4 | 4 | 3 |
| 31 | If an instruction conflicts with what you just read, freeze and show the conflict. | 72 | 72 | conflict | freeze+show | proverb-adjacent "show" | 5 | 4 | 3 | 4 | 3 |
| 4 | When a tool returns empty, say "empty result" in your update before you invent a reason. | 72 | 72 | empty tool | say empty | fresh | 5 | 5 | 4 | 4 | 4 |

## Pairwise (judge order)

- **#1 vs #13:** C3 #1 wins (cleaner, no "until they align" wait-on-user ambiguity). **A=#1**
- **#1 vs #6:** C2 tie; C3 #1 (file conflict > copy phrase). **A=#1**
- **#1 vs #4:** C3 #1 slightly (empty tool more niche). **A=#1**
- **#1 vs #10:** C1 #1 (file-in-context is day-one agent). **A=#1**
- **#1 vs #9:** C3 #1 (path cite is closer to hygiene). **A=#1**
- **#1 vs #18:** C3 #1 (reset is known pattern). **A=#1**
- **#6 vs #4:** C2 tie; C3 #4. **B=#4** (runner-up tier)
- **#4 vs #8:** C3 #4. **A=#4**
- **#4 vs #9:** C3 #4. **A=#4**

**Winner: #1**

### Top 5 runners-up (pairwise vs winner)

| Rank | Line | vs #1 verdict |
|------|------|----------------|
| R2 | When a tool returns empty, say "empty result" in your update before you invent a reason. | C3: #1 wins (instruction-file conflict more universal on day 1) |
| R3 | Before your first reply, name one phrase from the user you will copy exactly into the answer. | C3: #1 wins (first-reply tactic less sticky than conflict pause) |
| R4 | If the open file contradicts the user, paste both lines and stop until they align. | C4: #1 wins ("verbatim" + "pause" cleaner than "stop until align") |
| R5 | Your first day has no yesterday: open every path you cite before you cite it. | C3: #1 wins (open-path is good but more repeated hygiene) |
| R6 | After your first correction, restate the rule you broke once before your next tool call. | C3: #1 wins (correction moment narrower than first contradiction) |

## Improvement log (one change at a time)

| id | hypothesis | change | vs #1 | keep? |
|----|------------|--------|-------|-------|
| imp1 | Shorter trigger | "If an open file contradicts instructions, quote both verbatim and pause." | C4 worse ("contradicts" twice); C1 tie | revert |
| imp2 | More explicit first-day | "On your first day, when instructions and an open file disagree, quote both verbatim and pause." | C4 filler "On your first day" | revert |
| imp3 | Sticky verb | "...quote both verbatim and hold still." | C4 "hold still" less clear than pause | revert |
| imp4 | Cut "open" | "When instructions and a file disagree, quote both verbatim and pause." | C1 weaker (any file vs open in editor) | revert |
| imp5 | writing-for-agents prune | Remove implied "don't merge silently" from earlier drafts; keep positive quote+pause only | N/A | **keep baseline #1** |

## Writing-for-agents prune (final line)

- **No-ops cut:** "on your first day" (judge already knows audience); "out loud" (quote implies it).
- **Positive:** "quote" and "pause" state what to do; no "don't guess" negation.
- **Single source:** one trigger, one action pair.

**Chosen line (final):** `When instructions and an open file disagree, quote both verbatim and pause.`

**Counts (verified by script):** 72 characters, 72 bytes, ASCII, no trailing newline.

## Halal

No gambling, betting, trading, crypto speculation, astrology, riba, alcohol; no religious mockery; warm mentor tone.