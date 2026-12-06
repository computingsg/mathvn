# Independent check of P3 Unit 3 (grouping, base numbers, Sudoku by brute-force solver).
from itertools import permutations
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
# t05 explore and e: money in thousands of đồng (small-number rule), so the numbers are unchanged
chk('t05 explore', (37 + 26 + 63 + 74 + 45, 85 - 27 + 15 - 13), (245, 60))
chk('t05 a', 143 + 18 + 57 + 82, 300); chk('t05 b', 357 + 42 - 57 + 58, 400); chk('t05 c', 500 - 46 - 54, 400)
chk('t05 d', 15 - 14 + 13 - 12 + 11 - 10 + 9 - 8 + 7 - 6, 5); chk('t05 e', 452 + 189 - 97 + 211 - 103, 652)
chk('t05 f', sum([24, 32, 28, 35, 26]) - sum([16, 25, 14, 28, 22]), 40); chk('t05 g', 9 - 8 + 7 - 6 + 5 - 4 + 3 - 2 + 1, 5)
chk('t05 h', 25 - 22 + 19 - 16 + 13 - 10 + 7 - 4, 12); chk('t05 i', 1 + 2 - 3 + 4 + 5 - 6 + 7 + 8 - 9 + 10 + 11 - 12, 18)
chk('t06 explore', (25 * 4 * 17, 25 * 28, 360 // 15), (1700, 700, 24))
chk('t06 a', 25 * 17 * 4, 1700); chk('t06 b', 5 * 39 * 2, 390); chk('t06 c', 125 * 3 * 8, 3000); chk('t06 d', 25 * 36, 900)
chk('t06 e', 125 * 24, 3000); chk('t06 f', 420 // 14, 30); chk('t06 g', 25 * 16 * 5, 2000); chk('t06 h', 48 * 5 // 8, 30); chk('t06 i', 125 * 25 * 32, 100000)
chk('t07 explore', sum([152, 148, 151, 149, 153, 147, 150]), 1050)
chk('t07 a', 41 + 38 + 39 + 44 + 37 + 42, 241); chk('t07 b', sum(range(96, 100)) + sum(range(101, 105)), 800)
chk('t07 c', 53 + 47 + 46 + 52 + 49 + 51, 298); chk('t07 d', 396 + 409 + 399 + 407, 1611)
chk('t07 e', 1980 + 2015 + 1995 + 2020 + 1990, 10000); chk('t07 f', (92 + 88 + 91 + 89 + 95) / 5, 91)
chk('t07 g', 148 + 149 + 150 + 152 + 153 - 750, 2); chk('t07 h', 314 - 298 + 305, 321); chk('t07 i', 507 - 495 + 506 + 489 + 505, 1512)
def solve(g, n):
    br, bc = (2, 2) if n == 4 else (2, 3); g = [list(r) for r in g]; sols = []
    def okv(r, c, v):
        return v not in g[r] and all(g[i][c] != v for i in range(n)) and all(g[i][j] != v for i in range(r // br * br, r // br * br + br) for j in range(c // bc * bc, c // bc * bc + bc))
    def rec():
        if len(sols) > 1: return
        for r in range(n):
            for c in range(n):
                if g[r][c] == '.':
                    for v in map(str, range(1, n + 1)):
                        if okv(r, c, v): g[r][c] = v; rec(); g[r][c] = '.'
                    return
        sols.append([''.join(x) for x in g])
    rec(); return sols
def one(p, n):
    s = solve(p, n); assert len(s) == 1, (p, len(s)); return s[0]
e = one(['1..3', '.2..', '43..', '...4'], 4); chk('S2 explore', (e[0][1], e[1][3], e[0][2]), ('4', '1', '2'))
a = one(['12.4', '34..', '2..1', '41.3'], 4); chk('S2 a', (a[0][2], a[3][2]), ('3', '2'))
b = one(['..1.', '3.24', '....', '1.3.'], 4); chk('S2 b', (b[1][1], b[3][3]), ('1', '2'))
chk('S2 c', e[1][0], '3')
chk('S2 d', one(['1..4', '.4..', '...3', '.14.'], 4)[3], '3142')
chk('S2 e', one(['..2.', '32..', '.31.', '.4..'], 4)[0], '4123')
chk('S2 f', sum(1 for x in permutations('123') for y in permutations('123') if len({x, y}) == 2 and all(len({'123'[i], x[i], y[i]}) == 3 for i in range(3))), 2)
g = one(['..216.', '.3..5.', '.134..', '6..3..', '2..631', '......'], 6); chk('S2 g', (g[2][0], g[2][4]), ('5', '2'))
chk('S2 h', one(['..61..', '45.2..', '1..53.', '.3.41.', '.....1', '...32.'], 6)[2], '164532')
chk('S2 i', one(['.1....', '...6.3', '.5..64', '.....2', '.21.36', '.35.2.'], 6)[5], '635421')
print('ALL OK' if ok else 'PROBLEMS')
