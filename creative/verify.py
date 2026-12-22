"""Offline checks for the Red Bit proposal. Run with Python 3, assertions enabled."""
from pathlib import Path
from itertools import combinations, combinations_with_replacement
import csv
import re

root = Path(__file__).resolve().parent
if not __debug__:
    raise RuntimeError("Run without -O")

def coin_counts(coins):
    best = [0]
    greedy = []
    for target in range(1, 21):
        best.append(1 + min(best[target-c] for c in coins if c <= target))
        n, count = target, 0
        for c in reversed(coins):
            used, n = divmod(n, c)
            count += used
        greedy.append(count)
    return best[1:], greedy

for coins, first, prefix, wasted in [
    ((1,3,4), 6, [1,2,1,1,2], 3),
    ((1,4,5), 8, [1,2,3,1,1,2,3], 4)
]:
    opt, g = coin_counts(coins)
    assert opt[:first-1] == g[:first-1] == prefix
    assert opt[first-1] == 2 and g[first-1] == wasted

for a,k,old,new in [([4,1,9],2,5,10),([4,1,9],3,0,14),([7,2,6],3,0,15)]:
    for extra, answer in enumerate([old,new]):
        best = 0
        for i in range(len(a)-k+extra):
            best = max(best,sum(a[i:i+k]))
        assert best == answer
assert 5 // 2 == 2 and 5.0 / 2 == 2.5

def schedules(items,gap):
    return [s for n in range(len(items)+1) for s in combinations(sorted(items),n)
            if all(x[1]+gap <= y[0] for x,y in zip(s,s[1:]))]

def earliest(items,gap):
    end, count = -1, 0
    for a,b in sorted(items,key=lambda s:s[1]):
        if a >= end + gap:
            count += 1
            end = b
    return count

abc = [(0,3),(2,4),(3,6)]
assert schedules(abc,0)[-1] == ((0,3),(3,6))
assert max(map(len,schedules(abc,1))) == 1
assert schedules([(0,3),(3,5),(4,7)],1)[-1] == ((0,3),(4,7))
for intervals in combinations(list(combinations(range(7),2)),4):
    for gap in (0,1):
        assert earliest(intervals,gap) == max(map(len,schedules(intervals,gap)))

def exhaustive(a,k,p):
    return [max(sum(a)-sum(chosen)+p*(m//k) for chosen in combinations(a,m))
            for m in range(0,len(a)+1,k)]

def glass(a,k,p):
    a = sorted(a)
    total = sum(a)
    for i in range(0,len(a)-k+1,k):
        cost = sum(a[i:i+k])
        if cost >= p:
            break
        total += p-cost
    return total

assert exhaustive([2,3,6,8],2,10) == [19,24,20]
assert exhaustive([2,3,6,8],2,14) == [19,28,28]
assert exhaustive([1,2,4,5,7,9],3,16) == [28,37,32]
cases = 0
for n in range(1,7):
    for a in combinations_with_replacement(range(1,6),n):
        for k in range(1,n+1):
            for p in range(1,17):
                assert glass(a,k,p) == max(exhaustive(a,k,p))
                cases += 1
print("Passed coins, windows, division arithmetic, schedules and", cases, "fruit cases")

def read(name):
    return (root/name).read_text(encoding="utf-8-sig")
days = list(csv.DictReader(read("calendar.csv").splitlines()))
assert [int(row["day"]) for row in days] == list(range(1,31))
assert all(None not in row and len(row)==7 for row in days)
assert len(re.findall("^## X[0-9]{2}",read("posts.md"),re.M)) == 10
assert len(re.findall("^## P[1-7] ",read("round-1138.md"),re.M)) == 7
for f in root.glob("*.md"):
    for target in re.findall(r"\]\(([^)]+)\)",read(f.name)):
        assert target.startswith("https://") or (root/target).exists(), target
    short_copy = read(f.name).split("## L1")[0].split("## P3")[0]
    for post in re.findall(r"~~~\n(.*?)\n~~~",short_copy,re.S):
        assert len(post) <= 280, post
        print(f.name,len(post),post[:18])
print("Calendar, local links and short copy lengths passed")
