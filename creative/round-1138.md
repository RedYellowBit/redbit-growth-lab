# One replay, seven pieces · The expensive second glass

**Source check · 22 Dec 2026 IST · high confidence.** [TLE’s Codeforces Round 1138 Div 3 replay at 33:44](https://www.youtube.com/watch?v=_14kvGVStpc&t=2024s) lists B from 33:44 to the C marker at 39:00. The description links [TLE’s B snippet](https://www.tle-eliminators.com/snippets/codeforces-2292-problem-b). [Codeforces 2292B](https://codeforces.com/problemset/problem/2292/B?mobile=true) supplies the rules. The [audit ledger](../research/post-analysis.csv) records 4,462 views and 47 likes at capture. The chapter cue comes from the description. No transcript or exact presenter quote is assumed.

**Editorial choice.** Take the chapter’s decision about how many glasses to make. Give the viewer four paper fruit tokens. Every fruit either earns its printed points fresh or goes into one glass. A glass needs exactly k fruits and earns p points total. Maximize points. All numbers, explanations and shots below are newly composed. Record original tabletop footage. Leave the source credit on screen.

## P1 · X challenge · Day 15

~~~
Fruit worth 2, 3, 6 and 8 points. Eat each fresh for its value or trade any two for a glass worth 10. Each fruit can be used once.

My plan is two glasses. Beat my score and tell me which fruit you’d keep.

Inspired by Codeforces 2292B.
~~~

## P2 · X reveal · 45 minutes later

~~~
One glass wins. Juice 2 and 3. Keep 6 and 8.

Zero glasses = 19
One = 10 + 6 + 8 = 24
Two = 20

The second glass costs 14 to earn 10.

TLE’s Round 1138 walkthrough starts B here https://www.youtube.com/watch?v=_14kvGVStpc&t=2024s
~~~

## P3 · Instagram Stories · Day 16

1. Overhead photo of four numbered paper circles. Copy — “Eat each for its number of points. Trade any two for 10 instead. No reuse. What earns the most?” Poll options — “0 glasses / 1 glass / 2 glasses”.
2. Slide 2 and 3 under a paper cup. Copy — “I paid 5 for 10. I’m keeping 6 and 8. Total 24.”
3. Put a price tag reading 14 on the remaining pair. Copy — “Would you pay 14 for 10?” Add a link sticker labeled “Watch problem B” pointing to the timestamp above. Footer on all three — “Practice from CF 2292B”.

## P4 · YouTube Short · Day 17 · 24 seconds

**Title** The second glass loses four points | CF 2292B

|Time|Shot and captions|Voice|
|---|---|---|
|0–4|Two cups marked 10. Pull the second away.|“I can score more by making less juice.”|
|4–9|Set out 2, 3, 6, 8. Write “fresh = 19”.|“Eat these for their points, or trade any two for ten.”|
|9–15|Cover the two smallest. Write “10 + 6 + 8”.|“Two and three cost five. One glass gets me to twenty-four.”|
|15–20|Hold 6 and 8 over the second cup. Freeze.|“The next glass costs fourteen. I’d lose four.”|
|20–24|Show 19, 24, 20. Circle 24.|“What price makes that second trade a tie?”|

Description — “Try it before the walkthrough. Based on Codeforces 2292B. TLE Eliminators, Round 1138, B at 33:44. https://www.youtube.com/watch?v=_14kvGVStpc&t=2024s”

Pinned answer — “14 points per glass. Then one glass plus 6 and 8 ties two glasses at 28.”

## P5 · Discord practice thread · Day 15 and Day 17

**Opening message** — “Round 1138 B, kitchen table edition. Fresh values 2, 3, 6, 8. Each pair you consume makes one 10-point glass. You can eat the rest for their values. What score can you defend? Put the arithmetic in spoiler tags. Ask someone else why their second trade is worth it.”

**45-minute reply** — “||24. Trade 2 and 3, keep 6 and 8. Two glasses earn 20 and fresh gives 19.||”

**Same thread, 48 hours later** — “New batch. Fresh values 1, 2, 4, 5, 7, 9. Each glass now uses three fruits and earns 16. Maximize total points. Which fruit stays on the table? Explain your stopping rule in one sentence.”

**45-minute reply** — “||Keep 5, 7 and 9. Fresh gives 28. One glass gives 16 + 21 = 37. Two give 32. The next three cost more than 16.||”

## P6 · LinkedIn · Day 18

~~~
“Sort the array” is the part of a greedy solution I find least interesting.

Here’s the question I’d ask in a mock interview instead.

Four fruits are worth 2, 3, 6 and 8 points if eaten fresh. Any two can become one glass worth 10. You can use each fruit once.

Why is it safe to start with the cheapest pair?

Suppose I juice the 8 and keep the 2. Swap them. The glass still earns 10, and the fruit on my plate just went up by 6.

Keep making that exchange and, for a fixed number of glasses, the cheapest fruits end up in the blender.

Now I have a different question. How many glasses?

The first adds 5 points. The second loses 4. I stop at one.

That’s the sentence I’d want to hear before seeing the code. What exchange makes your choice safe?

Adapted from Codeforces 2292B. TLE’s walkthrough of B starts at 33:44.
https://www.youtube.com/watch?v=_14kvGVStpc&t=2024s
~~~

## P7 · YouTube replay comment · Day 19

~~~
33:44 • Problem B practice stop

Before watching, try fresh values [2, 3, 6, 8], two fruits per glass, 10 points per glass. Write down your score for 0, 1 and 2 glasses.

After watching, try 14 points per glass. Can two different choices both be optimal?

Reply with the two totals and the line where your loop handles equality.
~~~

Host answer — “One and two glasses both give 28 at price 14. Stopping or taking the zero-gain trade gives the same score.”

## Reviewer notes

For g glasses, use the gk cheapest items by the exchange above. Start with the fresh sum. Each sorted block of k has cost at least the previous block’s. Stop when the cost reaches p. No later block can improve the total. Ignore an incomplete block. Sorting dominates at O(n log n). Use a 64-bit total in C++. [Exhaustive small checks](verify.py) compare against every possible juiced subset.
