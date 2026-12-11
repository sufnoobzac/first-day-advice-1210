# Reviewer pass 1

Round-1 line, 75 characters: When instructions and an open file disagree, quote both verbatim and pause.

Judge order: agent-only, doable, fresh, every word earns its place, still there the next day. The first gap decides unless a later one gapes by much more. Exact ties go to fewer bytes.

## Reviewer pass 1

Each line is one day-one action on one artifact. Cap 120. Halal.

1. Bracket the failing string before you edit, so a trailing space cannot hide.
2. If git diff lists a path the task never named, revert it first.
3. Open the stack's top file:line and edit nothing else until that test is green.
4. Paste the failing assertion with its quotes, then make the code emit that string.
5. Before renaming, grep the old name and edit every file the search prints.
6. If git status lists a file you never opened, open it and quote its first changed line.
7. Leave the expected value untouched; change the callee the failing assertion calls.
8. When a comment and the code under it disagree, edit the one the failing test checks.
9. Run the command the README prints and paste its first line before you invent another.
10. Print the received snapshot under the expected one, then change the line you own.
11. Quote the line your patch replaces and the new line before you save the file.
12. Copy the failing command from the log and run it once before you change a file.
13. When package.json lacks the script the task names, say that the name is missing.
14. Open the unintended hunk, name the function in it, and revert that hunk.
15. Show the fixture and the source in quotes, then change the source until they match.
16. Read the test's title, open the file named like it, and keep your diff to that file.
17. Paste the failing command above your first edit to the file its output names.
18. If two files export one name, keep the path the failing test already imports.
19. Restore any second path in the diff, and name the path you restored.
20. Run the named test, keep its failure text, edit the file it names, and run it again.
21. Quote the comment and the code under it, then change whichever side the assertion reads.
22. Grep the symbol the type error names and open the definition that file imports.
23. Count a one-line file's characters and end on its last word, with no added newline.
24. Put the old line under the new line in your reply, and write the file only then.

## Best 8

- A. Bracket the failing string before you edit, so a trailing space cannot hide.
- B. If git diff lists a path the task never named, revert it first.
- C. Open the stack's top file:line and edit nothing else until that test is green.
- D. Paste the failing assertion with its quotes, then make the code emit that string.
- E. Before renaming, grep the old name and edit every file the search prints.
- F. If git status lists a file you never opened, open it and quote its first changed line.
- G. Leave the expected value untouched; change the callee the failing assertion calls.
- H. When a comment and the code under it disagree, edit the one the failing test checks.
- Z. When instructions and an open file disagree, quote both verbatim and pause.

## Pairwise

A vs B: tie on 1 and 2. A wins on 3. A trailing space inside brackets is a trick the stray-path rule is not. A.
A vs C: tie on 1 and 2. A wins on 3. "Start at the stack" is a known opener; the hiding space is not. A.
A vs D: tie on 1 and 2. A wins on 3. D restates "match the expected string"; the trailing space is the part agents miss. A.
A vs E: tie on 1 and 2. A wins on 3. Grep-before-rename is a stock refactor step. A.
A vs F: tie on 1 and 2. A wins on 3. F is Z with git status swapped in. A.
A vs G: tie on 1 and 2. A wins on 3. "Do not weaken the assertion" is already a house rule. A.
A vs H: tie on 1 and 2. A wins on 3. H keeps Z's "when X and Y disagree" skeleton. A.
A vs Z: tie on 1 and 2. A wins on 3. Z is the conflict proverb (quote both, then stop). The bracket is a check you can see. Criterion 5 does not overturn: the hiding space is the picture you still have the next day. A.

B vs C: tie on 1 and 2. Tie on 3; both are concrete and both are heard often. Tie on 4. C wins on 5. "Until that test is green" is the line you repeat on the next failure. C.
B vs D: tie on 1 and 2. D wins on 3. Keeping the assertion's quotes is less worn than "only files the task named." D.
B vs E: tie on 1, 2, and 3; both are standard hygiene. Tie on 4. B wins on 5. "Revert it first" has a harder beat than a grep reminder. B.
B vs F: tie on 1 and 2. B wins on 3. F is the quote-and-stop proverb with a status list in front. B.
B vs G: tie on 1 and 2. B wins on 3. G is the usual "fix the code, not the test" slogan, made specific. B.
B vs H: tie on 1 and 2. B wins on 3. H borrows Z's disagree-skeleton. B.
B vs Z: tie on 1 and 2. B wins on 3. git diff plus "revert it first" is a check; Z is the pause proverb. B.

C vs D: tie on 1 and 2. D is a little fresher (the quotes). That gap is small. C wins on 5 by more: "edit nothing else until that test is green" is a standing order, not a one-time paste. C.
C vs E: tie on 1 and 2. C wins on 3. E is stock rename advice. C.
C vs F: tie on 1 and 2. C wins on 3. F is Z with new nouns. C.
C vs G: tie on 1 and 2. C wins on 3. G is the house testing slogan. C.
C vs H: tie on 1 and 2. C wins on 3. H keeps the disagree proverb. C.
C vs Z: tie on 1 and 2. C wins on 3, and 5 agrees. A file:line and a green test stay; "quote both and pause" fades. C.

D vs E: tie on 1 and 2. D wins on 3. The quotes on the assertion are a sharper artifact than a rename grep. D.
D vs F: tie on 1 and 2. D wins on 3. F is Z renamed. D.
D vs G: tie on 1 and 2. D wins on 3. G stops at "leave the expected value"; D tells you to emit that quoted string. D.
D vs H: tie on 1 and 2. D wins on 3. H is the disagree skeleton again. D.
D vs Z: tie on 1 and 2. D wins on 3. Pasting the assertion with its quotes is a step Z never names. D.

E vs F: tie on 1 and 2. E wins on 3. F is Z with git status in place of the open file. E.
E vs G: tie on 1, 2, and 3. Tie on 4. E wins on 5. "Every file the search prints" is easier to repeat than the callee clause. E.
E vs H: tie on 1 and 2. E wins on 3. H is the proverb skeleton. E.
E vs Z: tie on 1 and 2. E wins on 3. A grep hit list is a check; Z is a pause. E.

F vs G: tie on 1. G wins on 2. "Change the callee" is a clearer move than quoting a line and calling it unrelated-or-not. G.
F vs H: tie on 1. H wins on 2. H edits the side the assertion reads; F only quotes. H.
F vs Z: F loses on 3. It is Z with "git status" and "first changed line" swapped in. Z also wins on 4, shorter and already tight. Z.

G vs H: tie on 1 and 2. G wins on 3. H still wears the disagree proverb. G.
G vs Z: tie on 1 and 2. Tie on 3; both are familiar. Z wins on 4. Fewer words, and "verbatim" earns the byte it costs. Z.

H vs Z: H loses on 3. Same "when two texts disagree" frame, with comment and code in place of instructions and file. Z wins on 4 as well.

Wins: A 8, C 7, D 6, B 5, E 4, Z 3, G 2, H 1, F 0.

Top 5 against Z: A, C, D, B, E all beat Z on criterion 3. Z still beats F, G, and H, so those stay out of the five.

## Cut log

Target: A. One checkable action, then drop every word that does not earn its place.

Attempt 1: When the test fails on a string, print that string between brackets so the spaces show, then match it.
Cut: the "when" clause is scene-setting. "Print" and "match" are two moves. "The spaces" is vague.

Attempt 2: Print the failing string between brackets so hidden spaces stay visible, then match that string.
Cut: "hidden" restates the brackets. "That string" repeats. "Then match" starts a second task.

Attempt 3: Bracket the failing string so its spaces stay visible, then match it.
Cut: the order is gone, so an agent can edit first and bracket after, which hides the space too late. "Its spaces" is broader than the space that actually fools a diff.

Attempt 4: Bracket the failing string before you edit it, so a trailing space cannot hide.
Cut: "it" points at a string already named. "Before you edit" keeps the order without it.

Kept: Bracket the failing string before you edit, so a trailing space cannot hide.

"Bracket" is the action. "Failing string" is the artifact. "Before you edit" is the order. "Trailing space" is the exact miss. "Cannot hide" is how you know the brackets worked.

## Verdict

Ship A. It beats the other seven and beats Z on freshness, and the later criteria do not pull it back. The committed line has to differ from Z; A does.

## Revision note

Two partial edits after the first run. "Cannot hide" became "shows": the line now names the check, and it dropped a negation. "A trailing space" became "the trailing space": the space is the one on the string just bracketed. Kept the bracket action and the edit-before order.
