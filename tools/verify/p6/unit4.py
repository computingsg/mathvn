# Independent brute-force check of P6 Unit 4 (arrangements, groups, round tables).
from itertools import permutations as P, combinations as C, product
from math import comb
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
adj = lambda s, a, b: abs(s.index(a) - s.index(b)) == 1
# t13
B = 'PQabc'
chk('t13 explore all', len(list(P(B))), 120)
chk('t13 explore together', sum(adj(s, 'P', 'Q') for s in P(B)), 48)
chk('t13 explore apart', sum(not adj(s, 'P', 'Q') for s in P(B)), 72)
chk('t13 a', len(list(P('abcd'))), 24)
chk('t13 b', len(list(P(range(8), 3))), 336)
chk('t13 c', len(set(P('1357', 3))), 24)
chk('t13 d', sum(adj(s, 'M', 'H') for s in P('MHabcd')), 240)
chk('t13 e', sum(not adj(s, 'g', 'G') for s in P('bBxgG')), 72)
chk('t13 f', len([s for s in P('02468', 3) if s[0] != '0']), 48)
chk('t13 g', sum(s[0] == 'L' or s[-1] == 'L' for s in P('Labcdef')), 1440)
def no_two(s, group):
    return all(not (s[i] in group and s[i+1] in group) for i in range(len(s)-1))
chk('t13 h', sum(no_two(s, 'XYZ') for s in P('XYZabcd')), 1440)
chk('t13 i', len([s for s in P('124578', 4) if int(''.join(s)) > 7000 and int(s[-1]) % 2 == 0]), 60)
# t14
chk('t14 explore 2', len(list(C(range(5), 2))), 10)
chk('t14 explore 3', len(list(C(range(5), 3))), 10)
chk('t14 a', len(list(C(range(6), 2))), 15)
chk('t14 c', len(list(C(range(7), 3))), 35)
chk('t14 d', len(list(C(range(8), 2))), 28)
chk('t14 e', len(list(C(range(10), 3))), 120)
chk('t14 f', len(list(C(range(6), 2))) * 4, 60)
chk('t14 g', sum(1 for a, b, c in product(range(1, 16), repeat=3) if a + b + c == 15), 91)
chk('t14 h', sum(1 for s in C(range(20), 3) if any(x < 5 for x in s)), 685)
chk('t14 i', sum(1 for d in product(range(1, 11), repeat=7) if sum(d) == 10), 84)
# L2 round tables: count distinct seatings up to rotation (and reflection for bracelet)
def circ(people, cond=lambda s: True, flip=False):
    seen = set()
    for s in P(people):
        if not cond(s): continue
        n = len(s); reps = [s[i:] + s[:i] for i in range(n)]
        if flip: reps += [tuple(reversed(r)) for r in reps]
        seen.add(min(reps))
    return len(seen)
cadj = lambda s, a, b: (s.index(a) - s.index(b)) % len(s) in (1, len(s) - 1)
chk('L2 explore', circ('ABCDEF'), 120)
chk('L2 explore together', circ('ABCDEF', lambda s: cadj(s, 'A', 'B')), 48)
chk('L2 explore apart', circ('ABCDEF', lambda s: not cadj(s, 'A', 'B')), 72)
chk('L2 a', circ('ABCD'), 6); chk('L2 b', circ('ABCDE'), 24); chk('L2 c', 120 // 24, 5)
chk('L2 d', circ('ABCDEFG'), 720)
chk('L2 e', circ('ABCDEF', lambda s: cadj(s, 'A', 'B')), 48)
chk('L2 f', circ('ABCDEF', lambda s: not cadj(s, 'A', 'B')), 72)
chk('L2 g (seat 0 fixed for G)', sum(1 for s in P('GABCDE') if s[0] == 'G'), 120)
alt = lambda s: all((s[i] in 'xyz') != (s[(i+1) % 6] in 'xyz') for i in range(6))
chk('L2 h', circ('xyzXYZ', alt), 12)
chk('L2 i', circ('ABCDEF', flip=True), 60)
print('ALL OK' if ok else 'SOME CHECKS FAILED')
