# Independent check of P3 Unit 2 (area units, volume/capacity, Pick's rule by brute-force area).
from fractions import Fraction as Fr
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
chk('t03 explore', 8 * 5, 40)
chk('t03 a', 6 * 4, 24); chk('t03 b', (9 * 7, 12 * 12), (63, 144)); chk('t03 d', 48 // 8, 6)
chk('t03 e', 100 * 100, 10000); chk('t03 f', 6 * 2 * 150000, 1800000); chk('t03 g', 5 * 5 - 8 * 3, 1)
chk('t03 h', 100 * 30, 3000); chk('t03 i', (9 + 4) ** 2, 169)
chk('t04 explore', 1000 - 650, 350)
chk('t04 a', (3000, 5000 // 1000, 2040), (3000, 5, 2040))
chk('t04 c', 6, 6); chk('t04 e', 2000 - 4 * 350, 600); chk('t04 f', 4 * 3 * 2, 24)
chk('t04 g', 9000 // 300, 30); chk('t04 h', (24 - 15) * 1000 // 750, 12); chk('t04 i', 427 - 400, 27)
def shoelace(p):
    return abs(Fr(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p))), 2))
def dots(p, n):
    def onseg(q, a, b):
        cr = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
        return cr == 0 and min(a[0], b[0]) <= q[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= q[1] <= max(a[1], b[1])
    def inside(q):
        c = False; j = len(p) - 1
        for i in range(len(p)):
            a, b = p[i], p[j]
            if (a[1] > q[1]) != (b[1] > q[1]) and q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]: c = not c
            j = i
        return c
    B = I = 0
    for x in range(n):
        for y in range(n):
            if any(onseg((x, y), p[i], p[(i + 1) % len(p)]) for i in range(len(p))): B += 1
            elif inside((x, y)): I += 1
    return B, I
def pick(p, n): B, I = dots(p, n); return I + Fr(B, 2) - 1
ex = [(1, 0), (4, 1), (3, 4), (0, 3)]
chk('S1 explore dots', dots(ex, 6), (4, 9)); chk('S1 explore area', (pick(ex, 6), shoelace(ex)), (10, 10))
sq = [(1, 1), (3, 1), (3, 3), (1, 3)]; chk('S1 explore square', (dots(sq, 5), pick(sq, 5)), ((8, 1), 4))
a = [(0, 0), (3, 0), (3, 2), (0, 2)]; chk('S1 a', dots(a, 5), (10, 2)); chk('S1 b', (pick(a, 5), shoelace(a)), (6, 6))
c = [(0, 0), (1, 0), (0, 1)]; chk('S1 c', (dots(c, 4), pick(c, 4)), ((3, 0), Fr(1, 2)))
d = [(0, 0), (4, 0), (2, 3)]; chk('S1 d', (dots(d, 5), pick(d, 5), shoelace(d)), ((6, 4), 6, 6))
e = [(2, 0), (4, 2), (2, 4), (0, 2)]; chk('S1 e', (dots(e, 5), pick(e, 5), shoelace(e)), ((8, 5), 8, 8))
chk('S1 f', 7 + Fr(12, 2) - 1, 12)
g = [(0, 0), (2, 0), (2, 2), (4, 2), (4, 4), (0, 4)]; chk('S1 g', (dots(g, 5), pick(g, 5), shoelace(g)), ((16, 5), 12, 12))
chk('S1 h', [B for B in range(3, 40) if 6 + Fr(B, 2) - 1 == 9], [8])
chk('S1 i', (1 + Fr(3, 2) - 1) - (0 + Fr(3, 2) - 1), 1)
print('ALL OK' if ok else 'PROBLEMS')
