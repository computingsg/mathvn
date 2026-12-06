# Independent check of P3 Unit 7 by brute-force search over whole numbers.
from fractions import Fraction as Fr
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def solve(f, lo=1, hi=2000): return [x for x in range(lo, hi) if f(Fr(x))]
chk('t17 explore', solve(lambda x: x*2 + x/3 == 35), [15])
chk('t17 a', solve(lambda x: x + x/2 == 24), [16]); chk('t17 b', solve(lambda x: x*3 + x/4 == 39), [12])
chk('t17 c', solve(lambda x: x*2 - x/5 == 36), [20]); chk('t17 d', solve(lambda x: x/2 + x/3 == 30), [36])
chk('t17 e', solve(lambda x: x*5 - x/3 + x/6 == 58), [12]); chk('t17 f', solve(lambda x: x/2 + x/4 == 27), [36])
chk('t17 g', solve(lambda x: x*4 + x/5 - x/10 == 82), [20]); chk('t17 h', solve(lambda x: x*4 + x/2 - x/3 - x/4 == 141), [36])
chk('t17 i (đồng)', [x for x in range(0, 2000001, 1000) if Fr(x, 3) + Fr(x, 6) == 450000], [900000])
pairs = lambda cond: [(a, b) for a in range(0, 300) for b in range(0, 300) if cond(a, b)]
chk('t18 explore', pairs(lambda a, w: a + w == 96 and w == 3*a), [(24, 72)])
chk('t18 a', [s for s, c in pairs(lambda s, c: s + c == 60 and c == 4*s)], [12])
chk('t18 b', [a for a, c in pairs(lambda a, c: c == 5*a and c - a == 36)], [9])
chk('t18 c', [l for s, l in pairs(lambda s, l: s + l == 84 and l == 2*s)], [56])
chk('t18 d', pairs(lambda d, c: c == 3*d and c - d == 34), [(17, 51)])
chk('t18 e', [b for a, b in pairs(lambda a, b: a == 4*b and a - 15 == b + 15)], [10])
chk('t18 f', [f - a for a, f in pairs(lambda a, f: a + f == 108 and f == 3*a)], [54])
chk('t18 g', [b for b, g in pairs(lambda b, g: b + g == 56 and g == 2*b + 8)], [16])
chk('t18 h (đồng)', [a for a in range(0, 1000001, 1000) for c in [3*a] if c - 180000 == a], [90000])
chk('t18 i', [p for p, t in pairs(lambda p, t: t == 5*p and t - 12 == 2*(p + 12))], [12])
chk('t19 explore', [a for a in range(10, 100) if a + (a - 9) == 51], [30])
chk('t19 a', (66 + 10) - (9 + 10), 57); chk('t19 b', [y for y in range(50) if 37 + y == 3*(9 + y)], [5])
chk('t19 c', 20 + 8, 28); chk('t19 d', [s for s, f in pairs(lambda s, f: f == 4*s and f - s == 30)], [10])
chk('t19 e', [c for c, m in pairs(lambda c, m: m - c == 28 and m + c == 46)], [9])
chk('t19 f', [y for y in range(10) if 59 - y == 11*(9 - y)], [4])
chk('t19 g', [d for d, m in pairs(lambda d, m: d + m == 42 and m + 3 == 3*(d + 3))], [9])
chk('t19 h', [a for a, u in pairs(lambda a, u: u > a and a - (u - a) == 2 and u + (u - a) == 44)], [16])
chk('t19 i', [y for y in range(40) if (y + 5) + (y + 7) + (y + 9) == 45], [8])
def nth(seq, n): return seq[(n - 1) % len(seq)]
RYB = ['red', 'yellow', 'blue']; days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
chk('t20 explore', (nth(RYB, 50), nth(RYB, 48)), ('yellow', 'blue'))
chk('t20 a', nth(['red', 'white'], 15), 'red'); chk('t20 b', nth(RYB, 30), 'blue'); chk('t20 c', days[20 % 7], 'Sun')
chk('t20 d', nth([1, 2, 3, 4], 43), 3); chk('t20 e', sum(nth([1, 2, 3, 4], k) for k in range(1, 31)), 73)
chk('t20 f', sum(nth(['o', 'o', 'f', 'c'], k) == 'o' for k in range(1, 27)), 14)
chk('t20 g', days[(3 + 59) % 7], 'Sun'); chk('t20 h', 2**21 % 10, 2); chk('t20 i', nth('PHANTHIET', 100), 'P')
chk('t21 explore', 60 // 10 + 1, 7); chk('t21 a', 100 // 20 + 1, 6); chk('t21 b', (5 - 1) * 3, 12); chk('t21 c', 48 // 4, 12)
chk('t21 d', 36 // (4 - 1) * (10 - 1), 108); chk('t21 e', 8 // (5 - 1) * (12 - 1), 22); chk('t21 f', 38 // 2 + 1, 20)
chk('t21 g', 2 * (90 // 9 + 1), 22)
posts = {(x, y) for x in range(5) for y in range(5) if x in (0, 4) or y in (0, 4)}; chk('t21 h', len(posts), 16)
chk('t21 i', 40 // (6 - 1) * (15 - 1), 112)
print('ALL OK' if ok else 'PROBLEMS')
