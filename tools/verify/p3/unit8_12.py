# Independent check of P3 Units 8-12 by simulation and brute force.
from itertools import product, permutations, combinations
import heapq
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
find = lambda f, hi=5000: [x for x in range(1, hi) if f(x)]
# Unit 8
chk('t22 explore', [n * 6 for n in find(lambda n: n % 6 == 0 and n // 6 == 7)], [252])
chk('t22 explore b', [n * 36 for n in find(lambda n: n * 63 - n * 36 == 270)], [360])
chk('t22 a', [n // 4 for n in find(lambda n: n * 4 == 96)], [6]); chk('t22 b', [n * 8 for n in find(lambda n: n + 8 == 20)], [96])
chk('t22 c', find(lambda n: (n * 4 - 6) / 2 == 15), [9]); chk('t22 d', [n * 5 - 9 for n in find(lambda n: n / 5 == 9)], [216])
chk('t22 e', [n * 47 for n in find(lambda n: n * 41 == 246)], [282]); chk('t22 f', [n * 25 for n in find(lambda n: n * 52 - n * 25 == 81)], [75])
chk('t22 g', [(n - 15) * 3 for n in find(lambda n: (n + 15) * 3 == 99)], [9]); chk('t22 h', [n // 9 for n in find(lambda n: n / 6 == 12)], [8])
def chloe(n):
    if n % 2: return None
    r = n - (n // 2 + 2)
    if r % 2: return None
    return r - r // 2
chk('t22 i', find(lambda n: chloe(n) == 6), [28])
def monkeys(n, k, parts):   # returns remaining or None
    for _ in range(k):
        if n % parts != 1: return None
        n = (n - 1) // parts * (parts - 1)
    return n
chk('S3 explore', find(lambda n: monkeys(n, 3, 3) is not None)[0], 25); chk('S3 a', find(lambda n: 2 * n + 3 == 25), [11])
chk('S3 b', find(lambda n: n % 2 == 0 and n // 2 - 4 == 10), [28]); chk('S3 c', monkeys(25, 3, 3), 6)
chk('S3 d', find(lambda n: monkeys(n, 2, 3) is not None)[0], 7); chk('S3 e', find(lambda n: monkeys(n, 2, 4) is not None)[0], 13)
chk('S3 f', find(lambda n: monkeys(n, 3, 3) is not None)[1], 52)
def bus(n):
    if n % 2: return None
    n = n // 2 + 3
    if n % 2: return None
    return n // 2 + 2
chk('S3 g', find(lambda n: bus(n) == 9), [22]); chk('S3 h', 12 - 1, 11)
chk('S3 i', find(lambda n: monkeys(n, 5, 5) is not None)[0], 3121)
# Unit 9
def passes(n, k, start, end, banned=set()):
    c = 0
    for seq in product(range(n), repeat=k):
        cur = start; good = True
        for x in seq:
            if x == cur or (cur, x) in banned or (x, cur) in banned: good = False; break
            cur = x
        if good and cur == end: c += 1
    return c
chk('t23 explore', passes(3, 4, 0, 0), 6); chk('t23 a', passes(3, 2, 0, 0), 2); chk('t23 b', passes(3, 3, 0, 0), 2)
chk('t23 c', passes(3, 3, 0, 1), 3); chk('t23 d', passes(4, 2, 0, 0), 3); chk('t23 e', passes(4, 3, 0, 0), 6)
chk('t23 f', passes(3, 5, 0, 0), 10); chk('t23 g', passes(4, 4, 0, 0), 21); chk('t23 h', passes(4, 3, 0, 2, {(0, 1)}), 5)
routes = []
for seq in product('ESWN', repeat=5):
    prev, cur, good = None, 'E', True
    for x in seq:
        if x == cur or x == prev or {x, cur} == {'E', 'S'}: good = False; break
        prev, cur = cur, x
    if good and cur == 'N': routes.append('E-' + '-'.join(seq))
chk('t23 i', sorted(routes), sorted(['E-W-N-E-W-N', 'E-W-N-S-W-N', 'E-N-S-W-E-N']))
def postman(edges):
    adj = {}; tot = 0
    for a, b, w in edges: adj.setdefault(a, []).append((b, w)); adj.setdefault(b, []).append((a, w)); tot += w
    def dist(s):
        d = {s: 0}; pq = [(0, s)]
        while pq:
            c, u = heapq.heappop(pq)
            if c > d[u]: continue
            for v, w in adj[u]:
                if c + w < d.get(v, 1e9): d[v] = c + w; heapq.heappush(pq, (c + w, v))
        return d
    odd = [v for v in adj if len(adj[v]) % 2]
    D = {v: dist(v) for v in odd}
    def best(rest):
        if not rest: return 0
        a = rest[0]; return min(D[a][b] + best([x for x in rest[1:] if x != b]) for b in rest[1:])
    return tot + best(odd)
deg = lambda edges: sum(1 for v in {x for e in edges for x in e[:2]} if sum(v in e[:2] for e in edges) % 2)
house = [('a','b',1),('b','c',1),('c','d',1),('d','a',1),('c','e',1),('e','d',1)]
X = [('a','b',4),('b','c',4),('c','d',4),('d','a',4),('a','m',3),('m','c',3),('b','m',3),('m','d',3)]
chk('L4 explore', postman([('P','A',4),('A','B',3),('B','C',4),('C','P',3),('A','C',5)]), 24)
chk('L4 a', deg(house), 2); chk('L4 c', deg(X), 4); chk('L4 i', deg(X) // 2, 2)
chk('L4 d', postman([('s','x',5),('x','y',3),('y','z',5),('z','s',3)]), 16)
chk('L4 e', postman([('s','x',6),('x','y',4),('y','z',6),('z','s',4),('s','y',7)]), 34)
chk('L4 f', postman([('S','A',3),('A','B',2),('B','C',3),('C','S',3),('C','D',4),('D','S',5)]), 23)
chk('L4 g', postman([('g','m',4),('m','r',4),('r','R',3),('R','M',4),('M','G',4),('G','g',3),('m','M',3)]), 28)
chk('L4 h', postman(X), 36)
# Unit 10
def rects(cols, rows, need=()):
    c = 0
    for x0, x1 in combinations(range(cols + 1), 2):
        for y0, y1 in combinations(range(rows + 1), 2):
            cells = {(i, j) for i in range(x0, x1) for j in range(y0, y1)}
            if not need or any(n in cells for n in need): c += 1
    return c
chk('t24 explore', rects(3, 2), 18); chk('t24 a', len(list(combinations(range(5), 2))), 10); chk('t24 b', rects(4, 1), 10)
chk('t24 c', rects(2, 2), 9); chk('t24 d', rects(3, 3), 36); chk('t24 e', rects(4, 2), 30)
chk('t24 f', sum((3 - k + 1) ** 2 for k in range(1, 4)), 14); chk('t24 g', rects(4, 3, [(1, 1)]), 24)
chk('t24 h', rects(4, 3, [(0, 0)]), 12); chk('t24 i', rects(4, 3, [(0, 2), (2, 0)]), 28)
def nums(cards, k, rep=False, cond=lambda s: True):
    it = product(cards, repeat=k) if rep else permutations(cards, k)
    return len({p for p in it if p[0] != 0 and cond(p)})
chk('t25 explore', (nums([1, 3, 5], 2), nums([0, 2, 4, 6], 3)), (6, 18)); chk('t25 a', nums([2, 5, 8], 2), 6)
chk('t25 b', 3 * 2 * 2, 12); chk('t25 c', nums([1, 2, 3], 3), 6); chk('t25 d', nums([1, 2, 3], 3, True), 27)
chk('t25 e', nums([0, 1, 2, 3], 2), 9); chk('t25 f', nums([0, 2, 4, 6], 3), 18)
chk('t25 g', nums([1, 2, 3, 4], 3, cond=lambda p: p[-1] % 2 == 0), 12); chk('t25 h', nums([0, 1, 2, 3, 4], 3, cond=lambda p: p[-1] % 2 == 0), 30)
chk('t25 i', sum(1 for n in range(100, 1000) if sum(map(int, str(n))) == 4), 10)
# Unit 11
chk('t26 explore', 25 + 22 - 40, 7); chk('t26 a', 18 + 15 - 6, 27); chk('t26 b', 12 + 5, 17); chk('t26 c', 20 + 18 - (35 - 5), 8)
chk('t26 d', 19 - (19 + 14 - 26), 12); chk('t26 e', sum(1 for n in range(1, 31) if n % 2 == 0 or n % 3 == 0), 20)
chk('t26 f', 30 + 20 - 42, 8); chk('t26 g', sum(1 for n in range(1, 51) if n % 4 and n % 6), 34)
chk('t26 h', min(b for b in range(0, 29) for at in [28 + 30 - b] if at <= 40), 18)
chk('t26 i', [b for b in range(0, 19) for n in range(0, 37) if b == 2 * n and 22 + 18 - b + n == 36], [8])
# Unit 12
chk('CZ explore', sum(range(1, 13)), 78); chk('CZ a', find(lambda x: x % 4 == 0 and x // 2 + x // 4 == 18), [24])
chk('CZ b', find(lambda c: c + 2 * c == 54), [18]); chk('CZ c', 15 + 6, 21)
chk('CZ d', ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'][100 % 7], 'Mon')
chk('CZ e', [y for y in range(30) if 32 + y == 3 * (8 + y)], [4]); chk('CZ f', 2 * (10 + 7), 34)
chk('CZ g', sum(1 for n in range(1, 41) if n % 3 == 0 or n % 5 == 0), 19); chk('CZ h', 2 * (60 // 5), 24); chk('CZ i', sum(range(1, 21)), 210)
print('ALL OK' if ok else 'PROBLEMS')
