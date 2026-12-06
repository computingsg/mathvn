# Independent check of P2 Units 5-10 by simulation and brute force.
from itertools import product
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
# ---- t09: perimeter / area on a grid
def per(cells):
    s = set(map(tuple, cells))
    return sum((c + dc, r + dr) not in s for c, r in s for dc, dr in ((1, 0), (-1, 0), (0, 1), (0, -1)))
rect = [(c, r) for c in range(4) for r in range(3)]
stair = [(0, 0), (0, 1), (1, 1), (0, 2), (1, 2), (2, 2), (3, 2)]
chk('t09 explore', [per(rect), len(rect), per(stair), len(stair)], [14, 12, 14, 7])
chk('t09 a', [per([(c, r) for c in range(3) for r in range(2)]), 6], [10, 6])
L = [(0, 0), (0, 1), (0, 2), (1, 2), (2, 2)]
chk('t09 b,c', [len(L), per(L)], [5, 12]); chk('t09 d', 4 + 2 * 0.5, 5)
chk('t09 e', [per([(i, 0) for i in range(4)]), per([(0, 0), (1, 0), (0, 1), (1, 1)])], [10, 8])
chk('t09 f', per([(0, 0), (0, 1), (1, 1), (0, 2), (1, 2), (2, 2), (0, 3), (1, 3), (2, 3), (3, 3), (4, 3)]), 18)
notch = [(c, r) for c in range(5) for r in range(3) if (c, r) != (2, 0)]
chk('t09 g', per(notch), 18)
chk('t09 h', max(a * (6 - a) for a in range(1, 6)), 9)
chk('t09 i', per([(1, 0), (0, 1), (1, 1), (2, 1), (1, 2)]), 12)
# ---- t10, t11: cubes as height maps
def total(h): return sum(map(sum, h))
def to_add_cube(h):
    n = max(max(map(max, h)), len(h), max(map(len, h)))
    return n ** 3 - total(h)
chk('t10 explore', [total([[3, 2, 1], [2, 1, 0], [1, 0, 0]]), to_add_cube([[3, 2, 1], [2, 1, 0], [1, 0, 0]])], [10, 17])
chk('t10 a,b,c', [2 ** 3, sum([3, 2, 1, 2]), 8 - 5], [8, 8, 3])
chk('t10 d', to_add_cube([[2, 2], [2, 1]]), 1)
chk('t10 e', 27 - total([[3, 3, 3], [2, 2, 2], [1, 1, 1]]), 9)
chk('t10 f', 4 * 3 - sum([3, 1, 2, 1]), 5)
chk('t10 g', to_add_cube([[3, 1, 1], [1, 1, 0], [1, 0, 0]]), 19)
chk('t10 h,i', [27 - 8, 20 - max(n ** 3 for n in range(1, 4) if n ** 3 <= 20)], [19, 12])
def wall_moves(hs, length, height):
    best = None
    for start in range(0, max(len(hs), length) - length + 1 + 0):
        inside = sum(min(hs[i] if i < len(hs) else 0, height) for i in range(start, start + length))
        m = sum(hs) - inside
        best = m if best is None else min(best, m)
    return best
def best_wall(hs, height=None):
    n = sum(hs); opts = []
    for hgt in range(1, n + 1):
        if n % hgt: continue
        if height and hgt != height: continue
        ln = n // hgt
        if ln > len(hs) + 5: continue
        width = max(len(hs), ln)
        padded = hs + [0] * (width - len(hs))
        opts.append(wall_moves(padded, ln, hgt))
    return min(opts)
chk('t11 explore', best_wall([2, 2, 1, 1]), 1)
chk('t11 a', best_wall([2, 1, 1], 1), 1)
chk('t11 b', [sum([2, 1, 2, 3]), sum([2, 1, 2, 3]) // 2], [8, 4]); chk('t11 c', best_wall([2, 1, 2, 3], 2), 1)
chk('t11 d', best_wall([3, 1, 1, 3]), 2)
chk('t11 e', 6 - 2, 4)
chk('t11 f', min(wall_moves([1, 3, 1, 1], 3, 2), wall_moves([1, 3, 1, 1], 3, 2)), 2)
def cube2_moves(h):   # h as rows (back..front) of columns; place 2x2x2 anywhere
    R, C = len(h), len(h[0]); best = None
    for r0 in range(R - 1):
        for c0 in range(C - 1):
            inside = sum(min(h[r][c], 2) for r in (r0, r0 + 1) for c in (c0, c0 + 1))
            m = total(h) - inside; best = m if best is None else min(best, m)
    return best
chk('t11 g', [total([[3, 2, 1], [2, 0, 0]]), cube2_moves([[3, 2, 1], [2, 0, 0]])], [8, 2])
chk('t11 h', 12 - 4, 8); chk('t11 i', best_wall([1, 3, 3, 1, 2], 2), 2)
# ---- L2
lay = lambda k: 2 ** k
chk('L2', [4 * 3, lay(2), lay(2), lay(3) * 2, 4 * 4 // 2, next(k for k in range(10) if lay(k) == 16)], [12, 4, 4, 16, 8, 4])
# ---- t12: column multiplication puzzles by brute force
def solve(pattern_top, mult, pattern_res, extra=lambda d: True):
    letters = sorted(set(ch for ch in pattern_top + mult + pattern_res if ch.isalpha()))
    sols = []
    for digs in product(range(10), repeat=len(letters)):
        d = dict(zip(letters, map(str, digs)))
        f = lambda p: ''.join(d.get(ch, ch) for ch in p)
        t, m, r = f(pattern_top), f(mult), f(pattern_res)
        if t[0] == '0' or r[0] == '0' or m == '0': continue
        if int(t) * int(m) == int(r) and extra(d): sols.append({k: int(v) for k, v in d.items()})
    return sols
chk('t12 explore', solve('2A', '3', 'B9'), [{'A': 3, 'B': 6}])
chk('t12 a', solve('1A', '2', '28'), [{'A': 4}]); chk('t12 b', solve('32', '3', 'A6'), [{'A': 9}])
chk('t12 c', solve('A1', '5', '205'), [{'A': 4}]); chk('t12 d', solve('2A', '4', 'B2'), [{'A': 3, 'B': 9}])
chk('t12 e', solve('2A', '3', '7A'), [{'A': 5}]); chk('t12 f', solve('A5', '2', '150'), [{'A': 7}])
chk('t12 g', solve('AA', '3', '132'), [{'A': 4}]); chk('t12 h', solve('A3', 'B', '92'), [{'A': 2, 'B': 4}])
chk('t12 i', max(int(f'{a}{b}') * c for a, b, c in __import__('itertools').permutations([2, 3, 4])), 128)
# ---- t13
chk('t13 explore', [n for n in range(40, 50) if n % 3 == 0 and 10 <= n // 3 <= 19], [42, 45, 48])
chk('t13 a,b,c', [12 * 4, [d for d in range(1, 10) if 35 == d * 7], 13 * 2 - 20], [48, [5], 6])
chk('t13 d', len([n for n in range(40, 50) if n % 3 == 0 and 10 <= n // 3 <= 19]), 3)
chk('t13 e', [a for a in range(1, 10) if (a * 10 + 6) == 14 * 4], [5]); chk('t13 f', 15 * 3, 45)
chk('t13 g', [n for n in range(10, 100) if n % 4 == 0 and 20 <= n // 4 <= 29 and n % 10 == 2], [92])
chk('t13 h,i', [9 * 5, 3 * 5 * 2], [45, 30])
# ---- t14: signs
def ways(nums, target, ops='+-'):
    out = []
    for signs in product(ops, repeat=len(nums) - 1):
        e = str(nums[0]) + ''.join(s + str(n) for s, n in zip(signs, nums[1:]))
        if eval(e.replace('÷', '/')) == target: out.append(signs)
    return out
chk('t14 explore', len(ways([1, 2, 3, 4, 5], 5)), 2)
chk('t14 a', ways([9, 3, 2], 8), [('-', '+')]); chk('t14 c', ways([10, 4, 3], 3), [('-', '-')])
chk('t14 b', [4 * 5, 20 / 5], [20, 4.0])
v = [1 + 2 + 3 - 4, 1 - 2 + 3 + 4, 1 + 2 - 3 + 4, 1 * 2 + 3 - 4]; chk('t14 d', [i for i, x in enumerate(v) if x == 4], [2])
chk('t14 e', len(ways([1, 2, 3, 4, 5], 5)), 2); chk('t14 f', ways([1, 2, 3, 4], 5), [])
chk('t14 g', [s for s in product('+-*/', repeat=2) if len(set(s)) == 2 and eval(f'8{s[0]}2{s[1]}3') == 12], [('/', '*')])
sols = ways([8, 7, 6, 5, 4, 3, 2, 1], 0); chk('t14 h', min(s.count('-') for s in sols), 3)
v = [2 / 2 + 2 - 2, 2 * 2 / 2 / 2, 2 + 2 - 2 * 2, 2 - 2 / 2 + 2]; chk('t14 i', [i for i, x in enumerate(v) if x == 1], [0, 1])
# ---- t15
chk('t15 explore', [14 + 3, 11 + 5], [17, 16])
chk('t15', [18, 24, 48, 9 + 4, 11, 15 - 9, 14, 4 + 3 * 5, 4 * 5 - 1], [15 + 3, 28 - 4, 24 * 2, 13, 9 + 2, 6, 16 - 2, 19, 19])
# ---- t16: shapes, brute force small values
R = range(0, 40)
chk('t16 explore', [(s, t, c) for s in R for t in R for c in R if 5 * s == 25 and s * t == 15 and s + c + t == 15], [(5, 3, 7)])
chk('t16 a', [h for h in R if 3 * h == 12], [4]); chk('t16 b', [(s, c) for s in R for c in R if 2 * s == 16 and s - c == 5], [(8, 3)])
chk('t16 c', [t for s in R for t in R if 2 * s == 10 and s + t == 12], [7])
chk('t16 d', sorted({c for s in R for c in R if s + c == 9 and s + 2 * c == 13}), [4])
chk('t16 e', sorted({t for s in R for c in R for t in R if 2 * s + 2 * c == 38 and 2 * s + 2 * c + t == 45}), [7])
chk('t16 f', [(s, h) for s in R for h in R if s + h == 11 and s - h == 3], [(7, 4)])
chk('t16 g', [s for s in R for c in R if 2 * s + 2 * c == 38 and s + 4 * c == 58], [6])
chk('t16 h', [(t, c, h) for t in R for c in R for h in range(1, 40) if 3 * t == 18 and t * c == 30 and c == h], [(6, 5, 5)])
chk('t16 i', 3 * (6 * 30 // 2), 270)  # thousand đồng
# ---- L3, L4
chk('L3', [23 * 7, 20 * 7, 18 * 7, 26 * 7, 175 // 7, (24 - 17) * 7, (40 + 10) // 2, (42 + 10) // 2 * 7, 540 // 9, 133 - 12 * 7],
    [161, 140, 126, 182, 25, 49, 25, 182, 60, 49])
chk('L4', [1 + 1 + 3 * 4 + 5 * 6 + 7 * 8, 3 * 4, 5 * 6 + 7 * 8, 2 * 5 + 4 * 10, 6 * 5 + 3 * 2 + 1, 56, (100 - 50) // 5, 4 * 3 + 4 * 4 + 4 * 5, (28 - 1) // 9, 2 + 12 + 30 + 15],
    [100, 12, 86, 50, 37, 7 * 8, 10, 48, 3, 59])
# ---- t17-t19: gaps
both = lambda L, d: L // d + 1; none = lambda L, d: L // d - 1; circ = lambda L, d: L // d
chk('t17', [both(20, 5), both(30, 10), 5 * 5, none(24, 4), 7 * 1, circ(36, 3), 2 * both(40, 10), 9 * 3, 8 // 4 * 8, both(20, 5) - both(20, 10)],
    [5, 4, 25, 5, 7, 12, 10, 27, 16, 2])
chk('t18 explore', 6 // (4 - 1) * (7 - 1), 12)
chk('t18', [5 - 1, 3 * 10, 5 * 2, 4 // 2 * 8, 5 * 12, 1 + 45 // 15, 8 * 3, 8 // 4 // 2 * 8, 6 // 3 * 6], [4, 30, 10, 16, 60, 4, 24, 8, 12])
chk('t19', [(4 - 1) * 3, 5 + 1, 7 - 1, 4 * 2, 12 // 2 - 1, 10 // 2 * 5, 5 * 2, 24 // 4 + 1, 6, min(9 // 3, 8 // 2)], [9, 6, 6, 8, 5, 25, 10, 7, 6, 3])
# ---- S2: remainders
first = lambda f, lo=1, hi=200: [n for n in range(lo, hi) if f(n)]
crt = first(lambda n: n % 3 == 2 and n % 5 == 3 and n % 7 == 2)
chk('S2 explore', [n for n in crt if n < 50], [23]); chk('S2 a', list(divmod(17, 5)), [3, 2])
chk('S2 b', first(lambda n: n % 3 == 1 and n % 5 == 1, 2, 20), [16]); chk('S2 c', first(lambda n: n % 3 == 2 and n % 4 == 2, 3, 15), [14])
chk('S2 d', first(lambda n: n % 2 == 1 and n % 5 == 0, 20, 31), [25]); chk('S2 e', first(lambda n: n % 4 == 3 and n % 5 == 3, 20, 31), [23])
chk('S2 f', first(lambda n: n % 3 == 1 and n % 4 == 1, 11)[0], 13); chk('S2 g', crt[1], 128)
chk('S2 h', first(lambda n: n % 2 == 1 and n % 3 == 2 and n % 4 == 3)[0], 11)
chk('S2 i', first(lambda n: n % 6 == 4 and n % 5 == 3, 1, 40), [28])
# ---- t20 queues
chk('t20', [6 + 4 - 1, 7 - 1, 4 + 1 + 5, 3 + 3 - 1, 12 - 5 + 1, 10 - 4 - 1, 7 + 1 + 3 + 1 + 7, (8 - 4) + 8 - 1, 5 * (3 + 4 - 1), 15 // 3],
    [9, 6, 10, 5, 8, 5, 19, 11, 30, 5])
# ---- t21, t22: brute force on the stories
def find(f, hi=200): return [x for x in range(1, hi) if f(x)]
chk('t21 explore', [(a, 3 * a) for a in find(lambda a: a + 3 * a == 24)], [(6, 18)])
chk('t21', [find(lambda c: 3 * c == 15)[0], 4 * find(lambda r: 5 * r == 20)[0], find(lambda d: 6 * d == 30)[0], 2 * find(lambda a: 4 * a == 40)[0],
            2 * find(lambda c: 3 * c == 36)[0], 2 * find(lambda a: 4 * a == 80)[0], find(lambda w: 4 * w - 6 == w + 6)[0], 2 * 3 * find(lambda r: 4 * r == 12)[0],
            find(lambda a: 5 * a == 40)[0] + 5],
    [5, 16, 5, 20, 24, 40, 4, 18, 13])
chk('t22 explore', [(w, 4 * w) for w in find(lambda w: 4 * w - w == 9)], [(3, 12)])
chk('t22', [find(lambda p: 2 * p - p == 3)[0], find(lambda a: 4 * a - a == 15)[0], 5 * find(lambda b: 5 * b - b == 8)[0], 4 * find(lambda b: 3 * b - b == 16)[0],
            4 * find(lambda c: 4 * c - c == 24)[0], 4 * find(lambda p: 3 * p - p == 4)[0], 2 * find(lambda b: 2 * b - 10 == b + 10)[0], find(lambda a: 5 * a - 12 == a)[0],
            3 * find(lambda b: 3 * b - (b + 6) == 10)[0]],
    [3, 5, 10, 32, 32, 8, 40, 3, 24])
# ---- S3: degrees
def degs(edges):
    d = {}
    for a, b in edges: d[a] = d.get(a, 0) + 1; d[b] = d.get(b, 0) + 1
    return d
def walk_possible(edges):
    return sum(v % 2 for v in degs(edges).values()) in (0, 2)
K = [('N', 'I'), ('N', 'I'), ('S', 'I'), ('S', 'I'), ('I', 'E'), ('N', 'E'), ('S', 'E')]
chk('S3 explore', (degs(K), walk_possible(K)), ({'N': 3, 'I': 5, 'S': 3, 'E': 3}, False))
chk('S3 a', degs(K)['I'], 5); chk('S3 b', walk_possible([('A', 'B'), ('B', 'C'), ('C', 'A')]), True)
K2 = K[1:]; chk('S3 d', walk_possible(K2), True); chk('S3 e', sorted(k for k, v in degs(K2).items() if v % 2), ['E', 'S'])
chk('S3 g', min(k for k in range(4) if any(walk_possible(K + list(extra)) for extra in product([('N', 'S'), ('N', 'E'), ('S', 'E'), ('I', 'N'), ('I', 'S'), ('I', 'E')], repeat=k))), 1)
chk('S3 h', sum(v % 2 for v in [2, 4, 3, 3, 2]), 2)
# ---- L5
chk('L5', [2 ** 5, 2 ** 3, 2 ** 6, 4, 2 ** 7, 2 ** 5, min(k for k in range(12) if 2 ** k > 100), max(2 ** 6, 1 + 60), 8, 10 - 2],
    [32, 8, 64, 4, 128, 32, 7, 64, 8, 8])
# ---- t23 (simulate forwards)
def fwd(n, steps):
    for s in steps:
        if s == 'half':
            if n % 2: return None
            n //= 2
        else: n += s
    return n
chk('t23 explore', find(lambda n: fwd(n, ['half', 'half']) == 4), [16])
chk('t23 a,b,c', [find(lambda n: fwd(n, ['half']) == 9), find(lambda n: fwd(n, ['half', 'half']) == 5), find(lambda n: fwd(n, ['half', 'half']) == 3)], [[18], [20], [12]])
chk('t23 d', find(lambda n: fwd(n, ['half', -2]) == 5), [14]); chk('t23 e', find(lambda n: n % 2 == 0 and n - (n // 2 + 1) == 6), [14])
chk('t23 f', find(lambda n: fwd(n, ['half'] * 3) == 4), [32]); chk('t23 g', find(lambda n: fwd(n, ['half', 'half', 3]) == 10), [28])
def grandpa(n, k):
    for _ in range(k):
        if n % 2: return None
        n = n - (n // 2 + 1)
    return n
chk('t23 h', find(lambda n: grandpa(n, 2) == 1), [10]); chk('t23 i', find(lambda n: fwd(n, ['half'] * 3) == 2), [16])
# ---- t24
chk('t24 explore', (100 - 63) + 36, 73)
chk('t24', [(70 - 52) + 25, (90 - 40) + 4, (21 + 9) + 9, (20 + 71) - 17, 95 - 5, 80 - 30, (8 + 92) - 29, 62 - ((62 - 15) - 15), 64 - 27],
    [43, 54, 39, 74, 90, 50, 71, 30, 37])
# ---- CZ
chk('CZ explore', 7 * 6 + 7 * 6 // 2, 63)
chk('CZ a-f', [2 + 4 + 6 + 8 + 10, 100 // 20 - 1, (25 - 5) // 4 + 3 * 2, 36 // 3 + 6, 8 // 4 * 9, 31 * 2 + 1], [30, 4, 11, 18, 18, 63])
chk('CZ g', find(lambda n: fwd(n, ['half', -3, 'half']) == 4), [22]); chk('CZ h', 2 * (6 * 250 // 3), 1000)
tot = sorted({eval('1' + ''.join(s + str(n) for s, n in zip(signs, range(2, 7)))) for signs in product('+-', repeat=5)})
chk('CZ i', min(t for t in tot if t >= 0), 1)
print('ALL OK' if ok else 'PROBLEMS FOUND')
