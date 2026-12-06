# Independent check of P6 Unit 9 Challenge Zone: brute-force tilings and selections, exact arithmetic otherwise.
from fractions import Fraction as Fr
from itertools import permutations
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def tilings(n, tiles):  # tiles: list of (length, colour) ; enumerate sequences explicitly
    if n == 0: return 1
    return sum(tilings(n - L, tiles) for L, c in tiles if L <= n)
chk('explore', tilings(5, [(1, 'w'), (2, 'b'), (2, 'r')]), 21)
chk('explore len3', tilings(3, [(1, 'w'), (2, 'b'), (2, 'r')]), 5)
chk('a', tilings(6, [(1, 'w')] + [(2, c) for c in 'abcd']), 181)
chk('b', sum(1 for m in range(1 << 8) if m & (m >> 1) == 0), 55)
chk('c', tilings(8, [(2, 'w'), (3, 'r'), (3, 'b')]), 13)
x = Fr('0.2') + Fr('0.3'); chk('d', (1 + x) * (x + Fr('0.4')) - (1 + x + Fr('0.4')) * x, Fr('0.4'))
chk('e', Fr(1, 2) * Fr(22, 7) * 14 + 14, 36)
def round_plans(people, ok_fn):
    first = people[0]; cnt = 0
    for p in permutations(people[1:]):
        seat = (first,) + p
        if ok_fn(seat): cnt += 1
    return cnt
adj = lambda s, a, b: (s.index(a) - s.index(b)) % len(s) in (1, len(s) - 1)
chk('f', round_plans('SMabc', lambda s: not adj(s, 'S', 'M')), 12)
chk('g', 1 / (Fr(1, 12) - Fr(1, 20)), 30)
def angle(h, m):
    a = abs((h % 12) * 30 + Fr(m) / 2 - 6 * Fr(m)) % 360
    return min(a, 360 - a)
ms = [Fr(k, 11) for k in range(0, 660) if angle(4, Fr(k, 11)) == 180]
chk('h', ms, [Fr(600, 11)])
chk('i', [x for x in range(1000, 20000000, 1000) if x * Fr(125, 100) * Fr(80, 100) == 3600000], [3600000])  # đồng
print('ALL OK' if ok else 'PROBLEMS')
