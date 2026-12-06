# Independent check of P2 Units 1-4 by recomputation and brute force.
from itertools import permutations
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
# t01
chk('t01 explore', divmod(11, 2), (5, 1))
chk('t01 a', [i for i, n in enumerate([24, 37, 50, 63, 88]) if n % 2 == 0], [0, 2, 4])
chk('t01 b', list(divmod(15, 2)), [7, 1]); chk('t01 c', max(n for n in range(10, 100) if n % 2), 99)
chk('t01 d', {(a + b) % 2 for a in range(1, 40, 2) for b in range(1, 40, 2)}, {0})
chk('t01 e', sum(1 for n in range(1, 26) if n % 2), 13)
light = False
for _ in range(9): light = not light
chk('t01 f light on', light, True)
cup_up = False
for _ in range(27): cup_up = not cup_up
chk('t01 g right way up', cup_up, True)
chk('t01 h', any(a + b + c == 20 for a in range(1, 20, 2) for b in range(1, 20, 2) for c in range(1, 20, 2)), False)
cards = [1, 2, 3, 4, 5]
chk('t01 i', any(sum(c for i, c in enumerate(cards) if m >> i & 1) * 2 == sum(cards) for m in range(32)), False)
# t02
chk('t02 b', [4 * 100, 600 // 100], [400, 6])
cmp = lambda a, b: '<' if a < b else '>' if a > b else '='
chk('t02 c', [cmp(100, 90), cmp(300, 300), cmp(200, 250), cmp(505, 550)], ['>', '=', '<', '<'])
chk('t02 d', 100 + 28, 128); chk('t02 e', 200 // 4, 50); chk('t02 f', list(divmod(160 + 80, 100)), [2, 40])
chk('t02 g', 300 // 30, 10)
L = {'A': 109, 'B': 190, 'C': 190, 'D': 119}
chk('t02 h order', sorted(L, key=lambda k: (L[k], k)), ['A', 'D', 'B', 'C'])
chk('t02 i', 24 * 50 // 100, 12)
# t03
chk('t03 explore', 2 * 2, 4); chk('t03 b', [3000, 2300], [3 * 1000, 2 * 1000 + 300])
chk('t03 d', 3 * 200, 600); chk('t03 e', 5000 - 1200, 3800); chk('t03 f', 3 * 2, 6)
chk('t03 g', [o for o in range(1, 3000) if 4 * o + 1000 == 3000], [500])
chk('t03 h', (700 - 100) // 10, 60)
# papaya = 2 mango; mango = orange + apple; apple = 2 orange  (in orange units)
apple = 2; mango = 1 + apple; chk('t03 i', 2 * mango, 6)
# t04
chk('t04 explore', [4 * 3, 12 // 4], [12, 3]); chk('t04 a', [20 // 5, 5 * 4], [4, 20])
chk('t04 b', 3 * 6, 18); chk('t04 c', 12 // 3, 4)
n, c = 20, 0
while n: n -= 5; c += 1
chk('t04 d', c, 4)
chk('t04 f', [i for i, v in enumerate([4 * 6, 6 * 4, 4 * 6, 6 + 4]) if v == 24], [0, 1, 2])
chk('t04 g', [24 // 4 == 6, 3 * 8 == 24], [True, True]); chk('t04 h', (5 * 8 - 8) // 8, 4)
chk('t04 i', (30 // 6 - 2) * 6, 18)
# t05 (Python follows the same order of operations)
chk('t05 explore', [20 - 4 * 3, (20 - 4) * 3, 60 // (2 * (1 + 2))], [8, 48, 10])
chk('t05 a', [18 - (6 + 2), 3 * (4 + 1)], [10, 15]); chk('t05 b', 12 + 8 // 4, 14); chk('t05 c', 30 - 10 + 5, 25)
chk('t05 d', [i for i, v in enumerate([4 + 4 * 4, (4 + 4) * 4, 4 * 4 + 4, 4 * (4 + 4)]) if v == 20], [0, 2])
chk('t05 e', [(6 + 4) * 2, 6 + (4 * 2)].index(20), 0)
chk('t05 f', 40 // (2 * (3 + 2)), 4); chk('t05 g', (30 - (4 + 6)) // 5, 4); chk('t05 h', 3 * 5 - 2, 13)
v = [2 + 3 * 4 - 1, (2 + 3) * 4 - 1, 2 + 3 * (4 - 1), (2 + 3) * (4 - 1)]
chk('t05 i', v.index(max(v)), 1)
# t06
chk('t06 explore', [438 + 98, 226 + 305, 352 - 99], [536, 531, 253])
chk('t06', [245 + 302, 167 + 99, 26 + 38 + 4, 453 - 98, 199 + 199, 17 + 25 + 13 + 5, 500 - 198 - 49, 9 + 99 + 999, 600 - 297 - 103],
    [547, 266, 68, 355, 398, 60, 253, 1107, 200])
# t07
chk('t07 explore', [14 * 3, 23 * 4], [42, 92])
chk('t07', [[10 * 4, 2 * 4, 12 * 4], [30 * 5, 40 * 2], 13 * 3, 24 * 5, 16 - 10, 15 * 4, 123 * 3, 19 * 5, 12 * 5 * 4],
    [[40, 8, 48], [150, 80], 39, 120, 6, 60, 369, 95, 240])
# t08
chk('t08 explore', [48 // 2, 52 // 4], [24, 13])
chk('t08', [[60 // 2, 4 // 2, 64 // 2], [80 // 4, 90 // 3], 36 // 3, 56 // 4, 12 * 5, 75 // 5, 248 // 2, 51 // 3, 23 * 4 // 2],
    [[30, 2, 32], [20, 30], 12, 14, 60, 15, 124, 17, 46])
# S1: magic squares
def magic(sq):
    r = [sq[i:i + 3] for i in (0, 3, 6)]
    lines = r + [list(c) for c in zip(*r)] + [[sq[0], sq[4], sq[8]], [sq[2], sq[4], sq[6]]]
    return len({sum(l) for l in lines}) == 1, sum(r[0])
def fill(pattern, nums=range(1, 10)):
    blanks = [i for i, v in enumerate(pattern) if v is None]
    rest = [n for n in nums if n not in pattern]
    sols = []
    for p in permutations(rest, len(blanks)):
        sq = list(pattern)
        for i, v in zip(blanks, p): sq[i] = v
        if magic(sq)[0]: sols.append(sq)
    return sols
N = None
s = fill([8, N, 6, 3, 5, N, 4, N, 2]); chk('S1 explore unique', len(s), 1); chk('S1 explore ABC', [s[0][1], s[0][5], s[0][7]], [1, 7, 9])
s = fill([2, 7, 6, 9, 5, 1, 4, N, 8]); chk('S1 a', [x[7] for x in s], [3])
chk('S1 b', magic([4, 9, 2, 3, 5, 7, 8, 1, 6]), (True, 15))
s = fill([6, 1, 8, N, 5, 3, 2, N, 4]); chk('S1 c', [[x[3], x[7]] for x in s], [[7, 9]])
s = fill([9, N, 7, 4, 6, 8, 5, 10, 3], range(2, 11)); chk('S1 d', [[magic(x)[1], x[1]] for x in s], [[18, 2]])
s = fill([8, 3, N, 1, N, 9, N, 7, 2]); chk('S1 e', [[x[2], x[4], x[6]] for x in s], [[4, 5, 6]])
chk('S1 f', magic([2, 9, 4, 7, 5, 3, 6, 1, 8])[0], True)
chk('S1 g', sum(range(1, 10)) // 3, 15); chk('S1 h', 15 + 30, 45)
s = fill([2, N, N, N, 5, N, N, 3, N]); chk('S1 i unique', len(s), 1); chk('S1 i', s[0][2], 6)
# L1
chk('L1 explore', (35 + 45) - (30 + 40), 10)
chk('L1', [9 - 6, 30 + 40, 35 + 45, (25 + 30) - (20 + 28), (8 - 5) + (9 - 10), 10 * 2 - 12, (50 - 40) + (60 - 45), 80 - 15, 2 * 20 + 10 - 3 * 15],
    [3, 70, 80, 7, 2, 8, 25, 65, 5])
print('ALL OK' if ok else 'PROBLEMS FOUND')
