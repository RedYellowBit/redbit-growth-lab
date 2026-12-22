# Copy desk · Red Bit

Standalone sample copy. Only the text inside each block is intended for publication. For matched follow-ups, reply under the original. Use the answer blocks as threaded reveals. All times appear in the calendar.

## X01 · Break My Greedy
~~~
My coin algorithm passed amounts 1 through 5. Ship it?

Unlimited coins worth 1, 3 and 4. Always take the largest coin that fits. Goal is the fewest coins.

What's the smallest positive amount that breaks it? Show both ways to pay.
~~~

## X02 · Reveal
~~~
6 caught it.

Greedy takes 4 + 1 + 1.
Two 3s do the job.

For amounts 1 to 5, the best counts are 1, 2, 1, 1, 2. Greedy matches all five.

The trap was assuming the biggest first pick leaves the cheapest remainder.
~~~

## X03 · Run It Back
~~~
Same cashier, new drawer. Unlimited 1, 4 and 5 coins.

Take the largest coin that fits each time. What's the first positive amount where you use too many?

Bonus if you can explain why 7 survives.
~~~

## X04 · Meme
~~~
me at 11:58 pm
"probably needs a segment tree"

me at 11:59 pm
"probably needs to read the last element"
~~~

## X05 · One Line Before AC
~~~
Find the biggest sum of two neighbours. My Python code says 5.

a = [4, 1, 9]
n, k, best = 3, 2, 0
for i in range(n - k):
    best = max(best, sum(a[i:i+k]))
print(best)

Which start did it skip? Fix the range.
~~~

## X06 · Teaching reply
~~~
Start 1 went missing.

A window starting at i ends at i + k - 1. That index must be below n, so i can go all the way to n - k.

Python excludes the stop. Use range(n - k + 1).

Now [1, 9] wins with 10.
~~~

## X07 · Meme
~~~
Contest me: "I'll remember why I used <= here."

Upsolving me: "If I delete the equals sign and resubmit, the judge will tell me."
~~~

## X08 · Break My Greedy
~~~
One room. Touching endpoints are fine. Fit as many sessions as possible.

A [0,3)   B [2,4)   C [3,6)

I book the shortest session first, then keep anything compatible.

Beat my schedule. Which session would you pick first, and why?
~~~

## X09 · Proof
~~~
B is shortest and blocks both neighbours. A then C fits two.

For maximum count in one room, take the earliest finish. Swap it for the first session in an optimal schedule. Everything after that still fits.

Repeat on the remaining compatible sessions.
~~~

## X10 · Return invitation
~~~
Returning to CP after a break?

Open one problem you nearly solved. Give it 15 minutes. Leave yourself a comment before closing the editor.

"I tried ___. It fails when ___. Next I'll test ___."

Tomorrow you get to start with a lead.
~~~

## Reply bank · 45 minutes after each prompt

### X03
~~~
8. Greedy uses 5 + 1 + 1 + 1. Two 4s win. Up to 7 the optimal counts are 1, 2, 3, 1, 1, 2, 3. No pair makes 7, so 5 + 1 + 1 is fine there.
~~~

### X05 + 48h
~~~
Same Python loop, this time a = [7, 2, 6] and k = n = 3. The old range is range(n - k). How many times does it run? What should the best window sum be?
~~~
~~~
Zero iterations. range(0) is empty. range(n - k + 1) gives start 0, so the only window sums to 15.
~~~

### X08 + 48h
~~~
Same room, same goal. This time you need a full minute between sessions. A [0,3), B [3,5), C [4,7). Which two fit? Write the new condition for accepting the next session.
~~~
~~~
A then C. Require next_start >= last_end + 1. B starts too early after A and overlaps C. Earliest finish still works because adding the same cleanup time preserves finish order.
~~~

## L1 · LinkedIn · A useful help request
~~~
“I know the approach. I just can’t code it.”

Here’s what I’d put underneath that message before asking for help.

Goal — find the biggest sum of two adjacent numbers.
Input — [4, 1, 9].
Expected — 10.
Actual — 5.
Starts my loop visited — 0.

That last line changes the conversation. A friend can now ask why start 1 never ran.

In Python, range(n - k) stops just before the last legal start. Adding 1 to the stop brings that window back. The next test I’d run is k = n. There should be exactly one window.

If you’re helping someone upsolve tonight, ask them to print the indices first. Give them a chance to find the fix themselves.

What’s the smallest trace that helped you understand a bug?
~~~

## L2 · LinkedIn · Coming back
~~~
The hardest part of coming back to competitive programming might be deciding what to open on day one.

Here’s a three-evening reset I’d try.

Evening 1. Pick a problem you nearly solved. Write down one plausible idea and find an input that makes it fail. Stop there if that’s all the time you have.

Evening 2. Read just enough of a hint to get unstuck. Close it. Explain why the next step is safe, then implement it.

Evening 3. Change one condition. If two meetings used to be allowed to touch, give the room a one-minute cleanup rule. Which comparison changes? Does your proof still hold?

For a fresh problem, pick one unattempted task from TLE’s CP-31 sheet.
https://www.tle-eliminators.com/cp-sheet

I’d keep one line from the whole exercise in my notes.

“Next time I see ___, I’ll check ___ first.”

What would you put in those blanks?
~~~
