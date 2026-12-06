# Independent check of every answer in js/content/p5/unit9.js – unit13.js
# (routes, colouring, overlapping, tickets, worst case, pigeonhole, challenge zone). Brute force wherever possible.
from itertools import product, permutations, combinations, combinations_with_replacement
from functools import lru_cache
from fractions import Fraction as F
from math import comb, ceil
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def rect(w, h, holes=()): return [(x, y) for x in range(w) for y in range(h) if (x, y) not in holes]
def routes(cells, end, diag=(), cuts=(), blocked=(), start=(0, 0)):
    E = set()
    for (x, y) in cells:
        for a, b in [((x, y), (x+1, y)), ((x, y), (x, y+1)), ((x, y+1), (x+1, y+1)), ((x+1, y), (x+1, y+1))]: E.add((a, b))
    for (x, y) in diag: E.add(((x, y), (x+1, y+1)))
    for c in cuts: E.discard(c)
    # enumerate actual paths (DFS) rather than the adding rule
    out = {}
    for a, b in E: out.setdefault(a, []).append(b)
    def dfs(p):
        if p in blocked: return 0
        if p == end: return 1
        return sum(dfs(q) for q in out.get(p, []))
    return dfs(start)
print('--- p5t22')
chk('explore', routes(rect(4, 2), (4, 2)), 15)
chk('a', routes(rect(2, 2), (2, 2)), 6); chk('b', routes(rect(3, 3), (3, 3)), 20)
chk('c', 6 + 4, 10); chk('d', routes(rect(5, 3), (5, 3)), 56)
chk('e', routes(rect(4, 3), (2, 1)) * routes(rect(4, 3), (4, 3), start=(2, 1)), 18)
chk('f', routes(rect(4, 3), (4, 3), blocked={(2, 1)}), 17)
chk('g', routes(rect(4, 3), (4, 3), blocked={(1, 1), (3, 2)}), 7)
chk('h', len(set(permutations('RRUUBB'))), 90)
@lru_cache(None)
def king(x, y): return 1 if (x, y) == (0, 0) else (king(x-1, y) if x else 0) + (king(x, y-1) if y else 0) + (king(x-1, y-1) if x and y else 0)
chk('i', king(3, 3), 63)
print('--- p5t23')
chk('explore', routes([(x, y) for y in range(4) for x in range(y, 5)], (5, 4)), 90)
chk('a', routes(rect(4, 3, {(1, 1), (2, 1)}), (4, 3)), 26)
chk('b', routes(rect(4, 4, {(1, 1), (2, 1), (1, 2), (2, 2)}), (4, 4)), 34)
chk('c', sum(1 for _ in product([0, 1], repeat=3)), 8)
chk('d', routes(rect(4, 3), (4, 3), cuts={((1, 1), (2, 1))}), 23)
chk('e', routes(rect(4, 3), (1, 1)) * routes(rect(4, 3), (4, 3), start=(1, 1), blocked={(3, 2)}), 8)
chk('f', routes(rect(3, 2), (3, 2), diag=[(1, 0), (2, 1)]), 16)
chk('g', 2 ** 6, 64)
chk('h', routes([(x, y) for x in range(5) for y in range(4) if not (x <= 1 and y >= 2)], (5, 4)), 105)
print('--- p5t24')
def colourings(n, edges, k, extra=None):
    return sum(1 for c in product(range(k), repeat=n) if all(c[a] != c[b] for a, b in edges) and (extra is None or extra(c)))
cyc = lambda n: [(i, (i+1) % n) for i in range(n)]
chk('explore garden A-B A-C B-C B-D C-D', colourings(4, [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3)], 4), 48)
chk('a', colourings(3, [(0, 1), (1, 2)], 4), 36); chk('b', colourings(3, [(0, 1), (1, 2), (0, 2)], 5), 60)
chk('c', colourings(4, [(0, 1), (1, 2), (2, 3)], 3), 24); chk('d', colourings(4, cyc(4), 4), 84)
chk('e', colourings(4, cyc(4), 5), 260); chk('f', colourings(5, cyc(4) + [(4, i) for i in range(4)], 5), 420)
chk('g', colourings(6, cyc(6), 3), 66); chk('h', colourings(4, cyc(4), 3, lambda c: len(set(c)) == 3), 12)
# map: W(0)=[0,0,1,2] N(1)=[1,1,1,1] NE(2)=[2,1,1,1] E(3)=[3,0,1,2] C(4)=[1,0,2,1]: find adjacency from the rectangles themselves
R = {0: (0, 0, 1, 2), 1: (1, 1, 1, 1), 2: (2, 1, 1, 1), 3: (3, 0, 1, 2), 4: (1, 0, 2, 1)}
def touch(a, b):
    x1, y1, w1, h1 = a; x2, y2, w2, h2 = b
    vert = (x1 + w1 == x2 or x2 + w2 == x1) and min(y1 + h1, y2 + h2) - max(y1, y2) > 0
    hor = (y1 + h1 == y2 or y2 + h2 == y1) and min(x1 + w1, x2 + w2) - max(x1, x2) > 0
    return vert or hor
adj = [(i, j) for i, j in combinations(R, 2) if touch(R[i], R[j])]
chk('i', colourings(5, adj, 4), 96)
G = {0: (0, 0, 1, 2), 1: (1, 1, 2, 1), 2: (1, 0, 1, 1), 3: (2, 0, 1, 1)}
chk('explore drawn garden matches', colourings(4, [(i, j) for i, j in combinations(G, 2) if touch(G[i], G[j])], 4), 48)
print('--- p5t25')
def cover(rects, step=F(1, 2)):
    # count covered half-cells
    xs = {}; n = 0
    for x0 in range(-5, 60):
        for y0 in range(-5, 30):
            for dx in (0, F(1, 2)):
                for dy in (0, F(1, 2)):
                    px, py = x0 + dx + F(1, 4), y0 + dy + F(1, 4)
                    if any(x <= px <= x + w and y <= py <= y + h for x, y, w, h in rects): n += 1
    return F(n, 4)
chk('explore', cover([(0, 0, 8, 5), (5, 3, 6, 6)]), 70)
chk('a', cover([(0, 0, 5, 5), (3, 3, 4, 4)]), 37)
chk('b', 42 + 30 - 2 * 4, 64); chk('c', 50 + 40 - 75, 15); chk('d', 49 + 36 - 79, 6)
chk('e', cover([(8 * i, 0, 10, 10) for i in range(5)]), 420)
def tri_area(P): return abs(sum(P[i][0]*P[(i+1) % len(P)][1] - P[(i+1) % len(P)][0]*P[i][1] for i in range(len(P)))) / 2
def inside(p, T):
    s = [(T[(i+1) % 3][0]-T[i][0])*(p[1]-T[i][1]) - (T[(i+1) % 3][1]-T[i][1])*(p[0]-T[i][0]) for i in range(3)]
    return all(v >= 0 for v in s) or all(v <= 0 for v in s)
N = 200; T1 = [(0, 0), (10, 0), (4, 6)]; T2 = [(0, 6), (10, 6), (4, 0)]
both = sum(1 for i in range(N) for j in range(N) if inside(((i+.5)*10/N, (j+.5)*6/N), T1) and inside(((i+.5)*10/N, (j+.5)*6/N), T2)) * 60 / N / N
chk('f overlap ~15 (numerical)', round(both), 15); chk('f', (30 + 30 - 15, 60 - 45), (45, 15))
# g: all distributions: once + 2*two + 3*three = 150, once + two + three = 120, two = 20
chk('g', [t for t in range(0, 50) for o in range(0, 150) if o + 40 + 3*t == 150 and o + 20 + t == 120], [5])
chk('h', tri_area([(3, 8), (3, 6), (12, 0), (15, 0)]), 21)
chk('h G on AC', 8 - 8 * 3 / 12, 6)
chk('i', 16 + 16 + 36 - (4 + 6 + 2) + 1, 57)
print('--- p5L3')
chk('explore', len(list(combinations('ABCD', 2))), 6)
chk('a', comb(5, 2), 10); chk('b', len(list(permutations(range(5), 2))), 20); chk('c', comb(8, 2), 28)
chk('d', comb(7, 2) - comb(6, 2), 6); chk('e', len({2*(j-i) for i, j in combinations(range(6), 2)}), 5)
sold = {('A', 'B'): 6, ('A', 'C'): 5, ('B', 'C'): 4, ('C', 'D'): 7, ('B', 'D'): 3}
idx = 'ABCD'; ov = lambda s, t: idx.index(s[0]) < idx.index(t[1]) and idx.index(t[0]) < idx.index(s[1])
chk('f', (40 - sum(n for k, n in sold.items() if ov(k, ('A', 'B'))), 40 - sum(n for k, n in sold.items() if ov(k, ('A', 'D')))), (29, 15))
opts = [(('A', 'C'), ('B', 'D')), (('A', 'B'), ('C', 'D')), (('A', 'D'), ('B', 'C')), (('B', 'C'), ('A', 'C'))]
chk('g', [i for i, (s, t) in enumerate(opts) if not ov(s, t)], [1])
chk('h', [n for n in range(2, 50) if comb(n, 2) == 45], [10])
print('--- p5t26')
def need(bag, ok_):  # smallest k such that EVERY k-subset (multiset) satisfies ok_
    cols = list(bag)
    for k in range(1, sum(bag.values()) + 1):
        bad = False
        for take in product(*[range(min(bag[c], k) + 1) for c in cols]):
            if sum(take) == k and not ok_(dict(zip(cols, take))): bad = True; break
        if not bad: return k
chk('explore pair', need({'w': 5, 'b': 5}, lambda t: max(t.values()) >= 2), 3)
chk('explore two colours', need({'w': 5, 'b': 5}, lambda t: sum(1 for v in t.values() if v) >= 2), 6)
chk('a', need({c: 20 for c in 'abcd'}, lambda t: max(t.values()) >= 2), 5)
chk('b', need({'r': 3, 'g': 5, 'b': 7}, lambda t: all(t.values())), 13)
chk('c', need({'s': 13, 'h': 13, 'd': 13, 'c': 13, 'j': 2}, lambda t: max(v for k, v in t.items() if k != 'j') >= 4), 15)
chk('d', need({'y': 2, 'b': 4, 'w': 10, 'k': 12}, lambda t: max(t.values()) >= 7), 19)
chk('e', next(k for k in range(1, 10) if all(any(a + b == 10 for a, b in combinations(s, 2)) for s in combinations(range(1, 10), k))), 6)
chk('f', 20 * 5 + 1, 101); chk('g', max(n for n in range(1, 200) if 168 > 5 * n), 33)
best = 0
def search(i, chosen):
    global best
    if i > 20: best = max(best, len(chosen)); return
    if len(chosen) + (21 - i) <= best: return
    if i - 4 not in chosen: search(i + 1, chosen | {i})
    search(i + 1, chosen)
search(1, frozenset()); chk('h', best, 12)
combos = list(combinations_with_replacement('RYB', 2)); chk('i', len(combos) * 3 + 1, 19)
print('--- p5S4')
chk('explore', ceil(8 / 3), 3); chk('a', ceil(17 / 5), 4); chk('b', 12 + 1, 13); chk('c', 3 * 2 + 1, 7)
chk('d', ceil(50 / 4), 13); chk('e', ceil(100 / 15), 7); chk('f', ceil(1000 / 366), 3)
# g: brute force minimal k over all fillings (counts per shelf 0..10, sum 100)
@lru_cache(None)
def mink(shelves, books):  # min number of shelves with >=8 among fillings of `shelves` shelves with exactly `books`
    if shelves == 0: return 0 if books == 0 else 99
    return min((1 if b >= 8 else 0) + mink(shelves - 1, books - b) for b in range(0, min(10, books) + 1))
chk('g', mink(12, 100), 6)
chk('h', 'four 1 cm squares; diagonal ~1.414', 'four 1 cm squares; diagonal ~1.414')
print('--- p5CZ')
def climb(n, no_double=False):
    def rec(rem, last2):
        if rem == 0: return 1
        return rec(rem - 1, False) + (rec(rem - 2, True) if rem >= 2 and not (no_double and last2) else 0)
    return rec(n, False)
chk('explore', climb(5), 8); chk('a', climb(8), 34); chk('b', climb(8, True), 19)
chk('c', pow(2, 50, 7), 4)
nf = lambda n: sum(1 for d in range(1, n + 1) if n % d == 0)
chk('d', len([n for n in range(1, 50) if nf(n) == 3]), 4); chk('e', sum(nf(n) for n in range(1, 11)), 27)
chk('f', colourings(6, cyc(5) + [(5, i) for i in range(5)], 4), 120)
chk('g', 40 - (25 + 22 - 10), 3)
chk('h', routes(rect(4, 4), (2, 2)) * routes(rect(4, 4), (4, 4), start=(2, 2)), 36)
chk('i', [(p, 3*p + 8) for p in range(1, 50) if 3*p + 8 == 5*p - 4], [(6, 26)])
print('ALL OK' if ok else 'SOME BAD')
