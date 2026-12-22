# Studio scripts · independent samples

Create 4:5 carousel cards and 9:16 verticals. Use charcoal, off-white and one red underline for the suspect step. Pair every color with a label. Use large numerals, caption the voice verbatim, keep text away from interface edges and leave a pause before each reveal. No borrowed footage, logos or fake comments.

## C1 · Swipe before you submit

|Slide|Copy|Art direction|
|---|---|---|
|1|My algorithm passed five tests. Test six broke it.|Five small ticks, one large WA.|
|2|Pay with unlimited 1, 3 and 4 coins. Use as few as possible.|Draw three labeled stacks.|
|3|My rule was simple. Take the biggest coin that fits. How would you pay 6?|A hand hovers over 4. Leave a gap.|
|4|I took 4. The remaining 2 cost me two more coins.|Draw 4 + 1 + 1 above “3 coins”.|
|5|You could take 3 twice. Same amount. One less coin.|Align 3 + 3 under the previous row.|
|6|Amounts 1 to 5 need 1, 2, 1, 1, 2 coins. Greedy got all five right.|Two rows labeled “best” and “greedy” with identical counts.|
|7|Your turn. Unlimited 1, 4 and 5. Where does greedy first lose?|Blank receipt with two lines for competing payments.|

Caption — “Save the first failing input next to the rule it broke. What did the biggest coin hide?” Reveal in comments — “8. Try 5 + 1 + 1 + 1 against 4 + 4.”

## C2 · The missing window

|Slide|Copy|Art direction|
|---|---|---|
|1|Expected 10. Got 5. The addition was fine.|Receipt split down the middle.|
|2|Find the biggest sum of two neighbours in [4, 1, 9].|Three cells, indices 0, 1, 2.|
|3|My Python loop used range(n - k). With n = 3 and k = 2, that’s range(1).|Frame the stop in red.|
|4|It visits start 0. That’s 4 + 1. Then it stops.|Outline the first two cells.|
|5|Start 1 is legal too. Its last index is 1 + 2 - 1 = 2.|Slide the frame right. Show 1 + 9 = 10.|
|6|The last legal start is n - k. Include it with range(n - k + 1).|Insert +1 with a pencil mark.|
|7|Keep this test. When k = n, exactly one window must run.|Cover all three cells. Show sum 14.|

Caption — “Before rewriting your logic, print the indices you visited. Which tiny input would you keep as a regression test?”

## C3 · The shortest meeting trap

|Slide|Copy|Art direction|
|---|---|---|
|1|The shortest meeting just ruined my schedule.|One short red bar straddling two pale bars.|
|2|One room. Maximize session count. End and start can touch.|Draw a time axis from 0 to 6.|
|3|A runs 0–3. B runs 2–4. C runs 3–6. Pick one first.|Align three labeled bars to the same ticks.|
|4|B takes only two minutes. It overlaps both A and C.|Shade overlaps 2–3 and 3–4.|
|5|Book A, then C. The room changes hands at minute 3.|Join the two bars with a vertical seam.|
|6|Pick the earliest finish. Replace the first meeting in a best schedule with it. The next meeting still fits.|Draw an arrow moving the first end earlier.|
|7|Repeat with what still fits. What if cleanup takes one minute?|Add a hatched block after A.|

Caption — “Shortest duration and earliest finish answer different questions. With a one-minute gap, how many of these three can you keep?” Answer — “Only one. Even A and C touch.”

## R1 · Reel · 21 seconds · Five green ticks

- 0–3s. Tap five checks on paper. “Five tests passed. Would you ship it?”
- 3–8s. Show labeled coins. “Unlimited ones, threes and fours. Fewest coins wins. I always take the biggest that fits.”
- 8–13s. Slide 4, 1, 1 into frame. “For six, I used three coins. Beat me.” Hold for two beats.
- 13–18s. Swap for two 3s. “Two threes. That big four left an expensive remainder.”
- 18–21s. Freeze on the side-by-side payments. “Which test would you add next?”

Cover — “Passed 5. Failed 6.” Caption — “A tiny counterexample belongs in your test file.”

## R2 · Short · 23 seconds · Where did 9 go?

- 0–4s. Show [4, 1, 9] and a large 5. “Biggest adjacent pair sum. My code says five.”
- 4–9s. Show Python range(3 - 2). “Three numbers. Window size two. Which starts does this visit?”
- 9–13s. Reveal only 0. “Just zero. Nine never gets a turn.”
- 13–19s. Insert +1 in range(n - k + 1). “Include the last start and one plus nine wins.”
- 19–23s. Stretch frame across all cells. “If the window fills the array, how many starts?” End card — “Pause. Then check the caption.”

Title — “Your last window is missing.” Caption — “One start, index zero. Try k = n whenever you test a window loop.”

## R3 · Reel · 25 seconds · One room

- 0–4s. Show calendar strips A 0–3, B 2–4, C 3–6. “One room. Fit the most meetings. Touching is fine.”
- 4–9s. Pick up B. “Shortest first feels safe. Which meetings can I still book?” Hold the frame.
- 9–14s. Cross both overlaps. “Neither. That tiny meeting blocked both.”
- 14–20s. Lay A and C end to end. “Earliest finish leaves room for the next one. Two meetings fit.”
- 20–25s. Insert a one-minute spacer. “Now add cleanup. Can you still fit two? Tell me why.”

Cover — “Two minutes cost a meeting.” Caption — “With a full minute between sessions, the best count drops to one.”
