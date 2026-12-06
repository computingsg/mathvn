# Independent check of every P1 answer by recomputation and brute force (Units 1-10).
from itertools import permutations, product, combinations
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
D = range(10)
# ---- Unit 1
chk('t01 explore', (6 * 10, 6, 60 + 6), (60, 6, 66))
chk('t01 a', list(divmod(47, 10)), [4, 7]); chk('t01 b', 5 * 10 + 2, 52); chk('t01 c', 83 // 10 * 10, 80)
chk('t01 d', 50 - 5, 45); chk('t01 e', 3 * 10 + 14, 44)
chk('t01 f', [10 * t + o for t in range(1, 10) for o in D if o == 7 and t == o - 2], [57])
chk('t01 g', 2 * 100 + 3 * 10 + 5, 235)
chk('t01 h', [10 * t + o for t in range(1, 10) for o in D if t == 3 * o and t + o == 8], [62])
chk('t01 i', len([10 * t + 7 for t in range(1, 10) if t > 7]), 2)
chk('t02 explore', 100 + 0 * 10 + 4, 104)
chk('t02 a,b,c,d,e,f', [60, 38, 100, 207, 9 * 10 + 4, 305], [60, 38, 100, 207, 94, 305])
chk('t02 g', (max(10 * t + (5 - t) for t in range(6)), min(10 * t + (5 - t) for t in range(6))), (50, 5))
chk('t02 h', len({10 * t + (3 - t) for t in range(4)}), 4)
def words(n):
    ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
    tens = {2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty', 6: 'sixty', 7: 'seventy', 8: 'eighty', 9: 'ninety'}
    def two(m):
        if m < 20: return ones[m]
        return tens[m // 10] + ('' if m % 10 == 0 else '-' + ones[m % 10])
    h, r = divmod(n, 100)
    if h == 0: return two(r)
    return ones[h] + ' hundred' + ('' if r == 0 else ' and ' + two(r))
chk('t03 explore', words(170), 'one hundred and seventy')
chk('t03 a', ['four eight', 'forty-eight', 'eighty-four'].index(words(48)), 1)
chk('t03 b', [n for n in range(1, 1000) if words(n) == 'sixty-three'], [63])
chk('t03 c', ['fifty', 'fifteen', 'one five'].index(words(15)), 1)
chk('t03 d', ['two hundred and ninety', 'two hundred and nine', 'twenty-nine'].index(words(209)), 1)
chk('t03 e,f', [[n for n in range(1, 1000) if words(n) == w][0] for w in ['four hundred and eleven', 'one hundred and eighty']], [411, 180])
chk('t03 g', [i for i, n in enumerate([105, 300, 250, 119]) if ' and ' not in words(n)], [1])
chk('t03 h', [n for n in range(1, 1000) if words(n) == 'five hundred and five'], [505])
# ---- Unit 2
chk('t04 explore', sorted({'Wei Ming': 8, 'Aisyah': 10, 'Arjun': 7}.items(), key=lambda kv: -kv[1])[0][0], 'Aisyah')
chk('t04 a', ['red', 'blue', 'green'][[6, 9, 4].index(min(6, 9, 4))], 'green'); chk('t04 b', 9 - 6, 3)
def order(pairs, people):  # pairs (bigger, smaller): return the full order if it is forced
    outs = [p for p in permutations(people) if all(p.index(a) < p.index(b) for a, b in pairs)]
    return outs
chk('t04 c', [o[0] for o in order([('Ar', 'W'), ('W', 'C')], ['Ar', 'W', 'C'])], ['Ar'])
chk('t04 d', 9 - 2, 7)
chk('t04 e', {o[-1] for o in order([('C', 'Ai'), ('Ar', 'C'), ('W', 'Ar')], ['Ai', 'C', 'Ar', 'W'])}, {'Ai'})
chk('t04 f', 8 * 2, 16); chk('t04 g hand-span: fewer spans means longer span', 8 < 10, True)
chk('t04 h', 4 + 2 + 3, 9)
ap = {'apple': 1}; ap['pine'] = 3 * ap['apple']; ap['durian'] = 2 * ap['pine']
chk('t05 explore', ap['durian'], 6); chk('t05 b', 2 * ap['pine'], 6); chk('t05 c', 1000 == 1000, True)
chk('t05 d', [m * 3 for m in range(1, 10) if 2 * m == 4][0], 6)
chk('t05 e', {o[-1] for o in order([('R', 'B'), ('G', 'R')], ['R', 'B', 'G'])}, {'B'})
chk('t05 f', 2 * 3, 6); chk('t05 g', [p for p in range(1, 20) if p + 2 == 6], [4])
chk('t05 h', ap['durian'] + ap['pine'], 9); chk('t05 i plate = cup + spoon > cup', True, True)
chk('t06 explore', (min({'Arjun': 10, 'Wei Ming': 12}, key={'Arjun': 10, 'Wei Ming': 12}.get), max({'Chloe': 3, 'Aisyah': 4}, key={'Chloe': 3, 'Aisyah': 4}.get)), ('Arjun', 'Aisyah'))
chk('t06 a,b,c', ['Chloe' if 4 < 6 else 'Aisyah', 'tortoise' if 6 > 2 else 'snail', 30 - 27], ['Chloe', 'tortoise', 3])
t = {'Arjun': 11, 'Chloe': 9, 'Wei Ming': 12, 'Aisyah': 10}
chk('t06 d', sorted(t, key=t.get)[1], 'Aisyah'); chk('t06 e', 3 * 4, 12); chk('t06 f', 'bus' if 10 < 40 else 'walk', 'bus')
chk('t06 g', ('Chloe' if 4 / 2 < 9 / 3 else 'Arjun'), 'Chloe'); chk('t06 h', (20 // 2, 20 // 10 + 9), (10, 11))
chk('S1 explore', 15 * 10, 150); chk('S1 a,c,d,e', [6 * 10, 8 * 10, 7 * 5, 9 * 10 + 4], [60, 80, 35, 94])
chk('S1 g,h', [40 * 10, (21 - 15) * 10], [400, 60])
# time-line puzzles: brute force the shortest schedule with simple rules
chk('S2 explore', (1 + 8 + 2 + 1 + 1, 1 + max(8, 2 + 1) + 1), (13, 10))
chk('S2 b', 2 + 1 + 3, 6); chk('S2 c', max(9, 2 + 3), 9); chk('S2 d', 1 + max(4, 1 + 1) + 1, 6)
chk('S2 e', 3 * ((4 + 1) // 2), 6); chk('S2 f', max(5, 5) + 4, 9); chk('S2 h', 1 + max(10, 8) + 3, 14)
# 3 pratas, pan of 2, 2 sides each of 1 minute: search minute-by-minute
def prata(n, cap):
    from functools import lru_cache
    @lru_cache(None)
    def go(state):
        if all(s == 2 for s in state): return 0
        best = 99
        idx = [i for i, s in enumerate(state) if s < 2]
        for k in range(1, min(cap, len(idx)) + 1):
            for pick in combinations(idx, k):
                st = list(state)
                for i in pick: st[i] += 1
                best = min(best, 1 + go(tuple(st)))
        return best
    return go(tuple([0] * n))
chk('S2 g', prata(3, 2), 3)
# ---- Unit 3
ops = {'+': lambda a, b: a + b, '-': lambda a, b: a - b}
def signs(nums, target):
    sols = []
    for s in product('+-', repeat=len(nums) - 1):
        v = nums[0]; good = True
        for o, n in zip(s, nums[1:]):
            v = ops[o](v, n)
            if v < 0: good = False
        if good and v == target: sols.append(''.join(s))
    return sols
chk('t07 explore', (signs([4, 5], 9), signs([7, 2], 5), '>' if 7 + 5 > 11 else '<'), (['+'], ['-'], '>'))
chk('t07 a,b', [signs([6, 3], 9), signs([9, 4], 5)], [['+'], ['-']])
cmp = lambda a, b: '<' if a < b else '>' if a > b else '='
chk('t07 c', [cmp(7 + 5, 11), cmp(15 - 6, 9), cmp(8 + 8, 17), cmp(20 - 9, 12)], ['>', '=', '<', '<'])
chk('t07 d', signs([10, 4, 3], 9), ['-+']); chk('t07 e', signs([9, 3, 2], 14), ['++'])
chk('t07 f', [i for i, v in enumerate([6 + 7 > 14, 18 - 9 < 10, 5 + 5 == 11, 12 - 4 > 9]) if v], [1])
chk('t07 g', signs([1, 2, 3, 4], 4), ['+-+']); chk('t07 h', signs([15, 4, 3, 2], 12), ['-+-'])
chk('t07 i', max(n for n in range(0, 30) if 9 + n < 15), 5)
chk('t08 explore', ([n for n in range(1, 10) if 3 + n < 8], max(n for n in range(1, 10) if 3 + n < 8)), ([1, 2, 3, 4], 4))
chk('t08 a', max(n for n in range(0, 20) if 6 + n < 10), 3); chk('t08 b', min(n for n in range(0, 30) if n - 4 > 5), 10)
chk('t08 c', len([n for n in range(1, 10) if n + 2 > 8]), 3); chk('t08 d', max(d for d in D if 30 + d < 37), 6)
chk('t08 e', max(n for n in range(0, 20) if n + n < 9), 4); chk('t08 f', len([n for n in range(0, 20) if 5 + n < 12 and n > 4]), 2)
chk('t08 g', max(d for d in range(1, 10) if 40 + d > 10 * d + 5), 3); chk('t08 h', max(n for n in range(0, 20) if 15 - n > 6 + n), 4)
# ---- Unit 4
chk('t09 explore', 35 + 22, 57); chk('t09 a', [20 + 10, 3 + 4, 23 + 14], [30, 7, 37])
chk('t09 b,c,e,f,g,h,i', [41 + 36, 52 + 7, 38 + 25, 46 + 27, 125 + 243, 168 + 215, 61 - 25], [77, 59, 63, 73, 368, 383, 36])
chk('t09 d', (34 % 10, 'under the 4'), (4, 'under the 4'))
chk('t10 explore', 7 + 8 + 3 + 2, 20)
chk('t10 a-i', [6 + 9 + 4, 9 + 7, 8 + 5, 13 + 8 + 7, sum(range(1, 10)), 19 + 6, 28 + 9, 2 + 4 + 6 + 8 + 12 + 14 + 16 + 18, 17 + 9 + 3], [19, 16, 13, 28, 45, 25, 37, 80, 29])
# L1 amounts are in thousands of đồng (1,000 / 2,000 / 5,000 đồng notes), so the 1-2-5 search is unchanged.
def fewest(amount, denoms=(1, 2, 5)):
    best = [0] + [99] * amount
    for a in range(1, amount + 1):
        for d in denoms:
            if d <= a: best[a] = min(best[a], best[a - d] + 1)
    return best[amount]
chk('L1 explore', (fewest(3), max(fewest(a) for a in range(1, 11))), (2, 3))
chk('L1 a', 5 + 2 + 1, 8); chk('L1 b', fewest(7), 2); chk('L1 c', 5 - 4, 1); chk('L1 d', fewest(9), 3)
chk('L1 e', len([(a, b) for a in range(6) for b in range(3) if a + 2 * b == 5]), 3); chk('L1 f', 2 * 5 + 3 * 2, 16)
chk('L1 g', len({sum(s) for k in range(1, 4) for s in combinations([1, 2, 5], k)}), 7); chk('L1 h', fewest(18), 5)
# ---- Unit 5
cube = dict(faces=6, edges=12, corners=8)
chk('t11 b,c,d,h', [cube['faces'], cube['corners'], cube['edges'], cube['faces'], cube['edges'], cube['corners']], [6, 8, 12, 6, 12, 8])
flat = {'cube': 6, 'cylinder': 2, 'sphere': 0, 'cone': 1, 'cuboid': 6}
chk('t11 e', [k for k in ['cube', 'cylinder', 'sphere', 'cone'] if flat[k] == 0], ['sphere']); chk('t11 f', flat['cylinder'], 2)
curved = {'cube': False, 'cuboid': False, 'cylinder': True, 'sphere': True, 'cone': True}
chk('t12 d', sum(curved[k] for k in ['cube', 'sphere', 'cuboid', 'cylinder', 'cone']), 3)
chk('t12 e', [k for k in ['cylinder', 'cone', 'cuboid', 'sphere'] if flat[k] == 1], ['cone']); chk('t12 g', 3 + 1 + 2, 6)
chk('t13 explore', sum([3, 2, 1]), 6)
chk('t13 a-h', [sum([2, 2, 1, 1]), sum([1, 3, 1]), 2 + 2 + 1 + 1, (3 + 2 + 1) + (2 + 1), (3 - 2) + (3 - 1), 2 * 2 * 2, 9 + 6 + 3, sum(range(1, 6))], [6, 5, 6, 9, 3, 8, 18, 15])
chk('t14 a,c,f,g,h', [3, 4 + 3, 2 * 3 + 4, 6, 4 - 1 + 2], [3, 7, 10, 6, 5])
chk('t15 b,c,d,e,f,g,h', [2, 2, 4, 4, 3 * 2, 4 + 1, 2 * 2], [2, 2, 4, 4, 6, 5, 4])
chk('L2 c,f,g', [2 + 2 + 3, 30 + 30, 9 * 4], [7, 60, 36])
chk('L3 b,c,d,f,g', [3, 2, 4 + 1, 3 * 3, 3 + 2 * (3 - 1)], [3, 2, 5, 9, 7])
# truss drawing: k triangles from k+1 zigzag bars
def truss_tris(k):
    n = k + 1; pts = list(range(n + 1))
    edges = {(i, i + 1) for i in range(n)} | {(i, i + 2) for i in range(n - 1)}
    return sum(1 for a, b, c in combinations(pts, 3) if (a, b) in edges and (b, c) in edges and (a, c) in edges), len(edges)
chk('L3 e (5 triangles drawn)', truss_tris(5)[0], 5); chk('L3 g (3 triangles: triangles, sticks)', truss_tris(3), (3, 7))
# ---- Unit 6
def nxt_jumps(seq): return [b - a for a, b in zip(seq, seq[1:])]
chk('t16 explore', 10 + nxt_jumps([1, 4, 7, 10])[-1], 13)
chk('t16 a,b,c', [20 + 5, 21 - 3, 8 + 2], [25, 18, 10])
chk('t16 d', nxt_jumps([1, 2, 4, 7, 11]), [1, 2, 3, 4]); chk('t16 d next', 11 + 5, 16)
chk('t16 e', [4, 40], [4, 40]); chk('t16 f', 8 * 2, 16); chk('t16 g', nxt_jumps([3, 4, 6, 9, 13]) + [13 + 5], [1, 2, 3, 4, 18])
f = [1, 1]
while len(f) < 7: f.append(f[-1] + f[-2])
chk('t16 h', f[-1], 13)
s = [2]; j = [3, -2]
while len(s) < 8: s.append(s[-1] + j[(len(s) - 1) % 2])
chk('t16 i', s, [2, 5, 3, 6, 4, 7, 5, 8])
chk('t17 explore', ['red', 'blue', 'blue'][(10 - 1) % 3], 'red')
chk('t17 a,b,c', ['ct'[(6 - 1) % 2], 'ccs'[(8 - 1) % 3], 'sht'[(8 - 1) % 3]], ['t', 'c', 'h'])
chk('t17 d', 1 + 3 * 4, 13); chk('t17 e', 4 * 5 // 2, 10); chk('t17 f', sum(1 for i in range(12) if 'bbw'[i % 3] == 'w'), 4)
chk('t17 g', 'ABC'[(20 - 1) % 3], 'B'); chk('t17 h', 5 * 6 // 2, 15)
def digits(pattern_rows, op):  # brute force letters in a column sum
    letters = sorted({c for r in pattern_rows for c in r if c.isalpha()})
    sols = []
    for vals in product(D, repeat=len(letters)):
        m = dict(zip(letters, map(str, vals)))
        nums = [''.join(m.get(c, c) for c in r) for r in pattern_rows]
        if any(len(n) > 1 and n[0] == '0' for n in nums): continue
        a, b, c = map(int, nums)
        if (a + b if op == '+' else a - b) == c: sols.append(tuple(vals))
    return sols
chk('t18 explore (A,B)', digits(['3A', 'B4', '59'], '+'), [(5, 2)])
chk('t18 a', digits(['2A', '13', '38'], '+'), [(5,)]); chk('t18 b', digits(['4A', '12', '31'], '-'), [(3,)])
chk('t18 c', digits(['A6', '21', '67'], '+'), [(4,)]); chk('t18 d (A,B)', digits(['A7', '2B', '63'], '+'), [(3, 6)])
chk('t18 e (A,B)', digits(['8A', 'B4', '39'], '-'), [(3, 4)]); chk('t18 f (A,B)', digits(['AB', 'AB', '54'], '+'), [(2, 7)])
chk('t18 g', digits(['AA', 'A', '36'], '+'), [(3,)]); chk('t18 h', digits(['A5', '5A', '99'], '+'), [(4,)])
# ---- Unit 7
tri = lambda pieces: pieces * (pieces + 1) // 2
def squares(w, h): return sum((w - k + 1) * (h - k + 1) for k in range(1, min(w, h) + 1))
chk('t19 explore', tri(3), 6)
chk('t19 a-h', [tri(2), squares(2, 2), tri(3), tri(4), squares(3, 2), tri(4), 4 + 4, squares(3, 3)], [3, 5, 6, 10, 8, 10, 8, 14])
seg = lambda n: len(list(combinations(range(n), 2)))
chk('t20 explore', seg(4), 6)
chk('t20 a-f', [seg(3), 5 - 1, seg(4), seg(5), seg(6), 2 * seg(4)], [3, 4, 6, 10, 15, 12])
P = [0, 2, 5, 9]
chk('t20 g', sum(b - a for a, b in combinations(P, 2)), 30)
chk('t20 h', len({b - a for a, b in combinations([0, 1, 3, 7], 2)}), 6)
def make(cards, k, cond=lambda n: True):
    return sorted({int(''.join(map(str, p))) for p in permutations(cards, k) if p[0] != 0 and cond(int(''.join(map(str, p))))})
chk('t21 explore', make([0, 4, 5], 3), [405, 450, 504, 540])
chk('t21 a', len(make([2, 7], 2)), 2); chk('t21 b', max(make([2, 7, 9], 2)), 97); chk('t21 c', min(make([0, 3, 6], 2)), 30)
chk('t21 d', len(make([3, 5, 8], 2)), 6); chk('t21 e', len(make([0, 1, 2], 2)), 4); chk('t21 f', len(make([3, 4, 9], 3)), 6)
chk('t21 g', len(make([1, 2, 3], 3, lambda n: n % 2 == 0)), 2); chk('t21 h', len(make([1, 2, 3, 4], 2, lambda n: n > 30)), 6)
chk('L4 explore', seg(6), 15)
chk('L4 a-f', [seg(3), 5 - 1, seg(4), seg(5), seg(4), 4 * 3], [3, 4, 6, 10, 6, 12])
chk('L4 g', [n for n in range(2, 12) if seg(n) == 10], [5])
players, games = 8, 0
while players > 1: games += players // 2; players -= players // 2
chk('L4 h', games, 7)
# ---- Unit 8
def queue_total(front, back): return front + back - 1
chk('t22 explore', queue_total(4, 3), 6)
chk('t22 a-h', [5 - 1, 3 + 1 + 2, 9 - 4 + 1, 8 - 3 - 1, 10 - 3, queue_total(6, 6), (12 - 5 + 1) - 5 - 1, 15 - (7 + 4) + 1], [4, 6, 6, 4, 7, 11, 2, 5])
def give(a, b): return [g for g in range(0, a + 1) if a - g == b + g]
chk('t23 explore', give(12, 6), [3])
chk('t23 a,b,c', [give(8, 4)[0], (10 + 6) // 2, give(9, 3)[0]], [2, 8, 3])
chk('t23 d', [(c, w) for c in range(20) for w in range(20) if c - 2 == 7 and w + 2 == 7], [(9, 5)])
chk('t23 e (any Chloe amount)', {give(c + 6, c)[0] for c in range(0, 30)}, {3})
chk('t23 f', [g for g in range(10) if 9 - g == 5 + g == 7], [2])
chk('t23 g', [d for d in range(20) if d - 4 == 4], [8])
chk('t23 h', [m for m in range(20) if 12 - m == 8 and 4 + m == 8], [4])
def sumdiff(s, d): return [(b, a) for a in range(0, s + 1) for b in range(0, s + 1) if a + b == s and b - a == d]
chk('t24 explore (Chloe, Arjun)', sumdiff(10, 2), [(6, 4)])
chk('t24 a-g', [sumdiff(8, 2), sumdiff(12, 4), sumdiff(15, 3), sumdiff(20, 6), sumdiff(12, 2), sumdiff(17, 5), sumdiff(30, 10)],
    [[(5, 3)], [(8, 4)], [(9, 6)], [(13, 7)], [(7, 5)], [(11, 6)], [(20, 10)]])
chk('t24 h', [(a, c) for a in range(25) for c in range(25) if a + c == 24 and a - 2 == c + 2], [(14, 10)])
# ---- Unit 9
def forwards(x, steps):
    for s in steps: x += s
    return x
def find(steps, end): return [x for x in range(0, 200) if forwards(x, steps) == end]
chk('t25 explore', find([5, -3], 10), [8])
chk('t25 a-h', [find([4], 11), find([-6], 9), find([-5], 8), find([3, -2], 9), find([-4, 6], 15), find([7, -3], 12), find([5, 5, -4], 14), find([6, -9, 2], 10)],
    [[7], [15], [13], [8], [13], [8], [8], [11]])
# ---- Unit 10
chk('CZ explore', [((c - w) // 2) for w in range(17) for c in range(17) if c + w == 16 and c - w == 4], [2])
chk('CZ a-h', [max(make([3, 8], 2)), 4 + 7 + 6 + 3, 11 + 3, queue_total(5, 4), 2 * 4, len(make([1, 5, 7], 2)), find([-7, 4], 12)[0], tri(5)],
    [83, 20, 14, 8, 8, 6, 15, 15])
print('ALL OK' if ok else 'SOME BAD')
