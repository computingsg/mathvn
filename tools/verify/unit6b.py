# Independent verification for Unit 6 part B (t18 matching quantities, t19 patterns, S2 Counting the Phù Đổng Parade).
# Answers are recomputed by brute-force search (prices in đồng in 500-đồng steps, masses in 100 g steps,
# remainder puzzles by searching 1..N) or by generating the terms of each sequence,
# then compared with the answer keys stored in js/content/unit6b.js.
import json, subprocess, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
js = "import('./js/content/unit6b.js').then(m=>{const o={};for(const[t,v]of Object.entries(m.default))for(const q of v.practice)o[t+'/'+q.id]=q.type==='mcq'?{mcq:q.answer,options:q.options}:q.blanks.map(b=>[].concat(b.answer)[0]);console.log(JSON.stringify(o))})"
stored = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=ROOT))

def unique(cands, name):
    assert len(cands) == 1, f'{name}: {len(cands)} solutions {cands[:5]}'
    return cands[0]

res = {}
C = range(500, 300001, 500)   # prices 500 đồng .. 300,000 đồng (Vietnamese edition: money rescaled to đồng)

# ---------------- t18 ----------------
res['t18/a'] = list(unique([(t, c) for t in range(0, 40) for c in range(0, 40) if 3 * t + c == 31 and t + c == 15], 't18a'))
pf = unique([(p, f) for p in C for f in C if 3 * p + f == 61000 and 5 * p + f == 87000], 't18b')
res['t18/b'] = [pf[0], pf[1]]
k = unique([k for k in C if (7 + 4) * k - 7 * k == 68000], 't18c')     # Sa Ri pays 4 more boxes' worth
res['t18/c'] = [k, 7 * k]
bc = unique([(b, c) for b in range(1, 100) for c in range(1, 100) if 8 * b + c == 39 and 5 * b + c == 27], 't18d')  # 100 g units
res['t18/d'] = [bc[0] / 10, bc[1] / 10]
rl = unique([(r, l) for r in C for l in C if r + 2 * l == 77000 and 3 * r + l == 151000], 't18e')
res['t18/e'] = [rl[0], rl[1]]
T = range(10000, 600001, 10000)   # gift-shop prices in steps of 10,000 đồng
res['t18/f'] = list(unique([(c, k, m) for c in T for k in T for m in T if c + k == 150000 and k + m == 170000 and c + m == 220000], 't18f'))
lt = unique([(l, t) for l in C for t in C if 2 * l + 3 * t == 151000 and 3 * l + 2 * t == 184000], 't18g')
res['t18/g'] = [lt[0], lt[1]]
ga = unique([(g, a) for g in C for a in C if 5 * g + 8 * a == 126000 and 4 * g + a == 7 * a + g], 't18h')
res['t18/h'] = [ga[0], ga[1]]

# ---------------- t19: generate the terms ----------------
def seq(first, d, n): return [first + i * d for i in range(n)]
opts = ['5, 9, 13, 17, 21', '2, 4, 8, 16, 32', '30, 26, 22, 18, 14', '1, 3, 6, 10, 15']
def const_diff(s):
    v = [int(x) for x in s.split(', ')]; return len({b - a for a, b in zip(v, v[1:])}) == 1
res['t19/a'] = {'mcq': [i for i, o in enumerate(opts) if const_diff(o)]}
b = seq(7, 4, 20); res['t19/b'] = [b[1] - b[0], b[19]]
res['t19/c'] = [seq(5000, 3000, 12)[-1]]   # đồng
wp = [18 + 12 * i for i in range(9)]           # tenths of a km
res['t19/d'] = [wp[8] / 10]
lots = list(range(4, 155, 6)); assert lots[-1] == 154
res['t19/e'] = [len(lots), lots.index(100) + 1]
odd = list(range(1, 60, 2)); res['t19/f'] = [len(odd), sum(odd)]
cans = list(range(4, 16)); res['t19/g'] = [len(cans), sum(cans)]
rings = unique([(n, d) for n in range(2, 60) for d in range(1, 60) if seq(20, d, n)[-1] == 56 and sum(seq(20, d, n)) == 380], 't19h')
res['t19/h'] = list(rings)
dd = unique([d for d in range(500, 60001, 500) if sum(seq(6000, d, 9)) == 198000], 't19i')   # đồng
res['t19/i'] = [dd, seq(6000, dd, 9)[-1]]

# ---------------- S2: brute-force remainder searches ----------------
N = 100000
def fits(n, conds): return all(n % m == r for m, r in conds)
res['S2/a'] = {'mcq': [i for i, o in enumerate(['18', '21', '24', '26']) if int(o) % 4 == 1]}
res['S2/b'] = [unique([n for n in range(1, 12) if fits(n, [(3, 2), (4, 1)])], 'S2b')]
res['S2/c'] = [unique([n for n in range(31, 40) if fits(n, [(5, 4), (2, 1)])], 'S2c')]
res['S2/d'] = [min(n for n in range(1, N) if fits(n, [(3, 2), (5, 4)]))]
res['S2/e'] = [unique([n for n in range(31, 50) if fits(n, [(6, 4), (8, 6)])], 'S2e')]
res['S2/f'] = [unique([n for n in range(101, 150) if fits(n, [(8, 5), (10, 7)])], 'S2f')]
res['S2/g'] = [min(n for n in range(1, N) if fits(n, [(3, 1), (4, 2), (5, 3)]))]
res['S2/h'] = [min(n for n in range(1, N) if fits(n, [(3, 2), (5, 4), (7, 5)]))]
res['S2/i'] = [unique([n for n in range(101, 200) if fits(n, [(3, 1), (4, 1), (7, 0)])], 'S2i')]

bad = 0
for key in stored:
    got, st = res.get(key), stored[key]
    if isinstance(st, dict):
        gv, sv = got and got['mcq'], st['mcq']
        aslist = lambda v: sorted(v) if isinstance(v, list) else [v]
        ok = got is not None and aslist(gv) == aslist(sv)
    else:
        gv = [round(float(x), 6) for x in got] if got else None; sv = [round(float(x), 6) for x in st]; ok = gv == sv
    bad += not ok
    print(f"{key:7s} computed {gv}  stored {sv}  {'OK' if ok else 'MISMATCH'}")
missing = set(stored) - set(res)
print(f'{len(stored)} questions, {bad} mismatches, {len(missing)} unverified {sorted(missing)}')

# ---------------- explore numbers ----------------
ex = []
ex.append(('t18 Mai/Y Đăm -> bánh gối, soy (đồng)', unique([(p, s) for p in C for s in C if 2 * p + s == 37000 and 2 * p + 3 * s == 55000], 'x1'), (14000, 9000)))
ex.append(('t18 Minh/Mỷ -> bánh gối, soy (đồng)', unique([(p, s) for p in C for s in C if p + 2 * s == 32000 and 3 * p + 4 * s == 78000], 'x2'), (14000, 9000)))
ex.append(('t18 Minh x3 = 96,000; extra 2 soy = 18,000', (3 * 32000, 3 * 32000 - 78000), (96000, 18000)))
ex.append(('t18 key: 4 pencils 20,000 -> 1 pencil', 20000 // 4, 5000))
ex.append(('t18/h after swap each worth', (4 * 14000 + 7000, 7 * 7000 + 14000), (63000, 63000)))
ex.append(('t18 banner pens: 2p+b=46000, 5p+b=82000', unique([(p, b) for p in C for b in C if 2 * p + b == 46000 and 5 * p + b == 82000], 'x3')[0] * 3, 36000))
h = seq(12, 2, 15)
ex.append(('t19 hall row 15, total, rows to 50', (h[-1], sum(h), next(n for n in range(1, 99) if seq(12, 2, n)[-1] == 50)), (40, 390, 20)))
# S2 story: rows of 3 -> 2 left, rows of 5 -> 3 left, rows of 7 -> 4 left, between 150 and 200 cadets
CL = [(3, 2), (5, 3), (7, 4)]
ex.append(('S2 smallest fitting all three clues', min(n for n in range(1, N) if fits(n, CL)), 53))
ex.append(('S2 in 150..200 (unique)', unique([n for n in range(150, 201) if fits(n, CL)], 'x4'), 158))
ex.append(('S2 7-clue list starts', [n for n in range(0, 33) if n % 7 == 4], [4, 11, 18, 25, 32]))
ex.append(('S2 first of 7-list fitting 5-clue', min(n for n in range(0, 99) if fits(n, [(7, 4), (5, 3)])), 18))
ex.append(('S2 rows ÷5 table 4,11,18', [n % 5 for n in (4, 11, 18)], [4, 1, 3]))
ex.append(('S2 5&7 fits up to 200 (jumps of 35)', [n for n in range(0, 201) if fits(n, [(7, 4), (5, 3)])], [18, 53, 88, 123, 158, 193]))
ex.append(('S2 ...of those, ÷3 r2', [n for n in [18, 53, 88, 123, 158, 193] if n % 3 == 2], [53, 158]))
ex.append(('S2 ÷3 table remainders', [n % 3 for n in [18, 53, 88, 123, 158, 193]], [0, 2, 1, 0, 2, 1]))
ex.append(('S2 all fits up to 300 (jumps of 105)', [n for n in range(0, 301) if fits(n, CL)], [53, 158, 263]))
ex.append(('S2 check 158: quotients & remainders', [divmod(158, d) for d in (3, 5, 7)], [(52, 2), (31, 3), (22, 4)]))
ex.append(('S2 banner: 4 rows of 3 + 2 -> ÷3 r2', (4 * 3 + 2) % 3, 2))
# practice solution claims
ex.append(('S2/c list 30..40 r4 mod 5', [n for n in range(31, 40) if n % 5 == 4], [34, 39]))
ex.append(('S2/e 22,46,70 fit 6r4 & 8r6', [n for n in range(1, 80) if fits(n, [(6, 4), (8, 6)])], [22, 46, 70]))
ex.append(('S2/f ends in 7 list ÷8', [n % 8 for n in (107, 117, 127, 137, 147)], [3, 5, 7, 1, 3]))
ex.append(('S2/h jumps of 15 ÷7', [n % 7 for n in (14, 29, 44, 59, 74, 89)], [0, 1, 2, 3, 4, 5]))
ex.append(('S2/i fits list', [n for n in range(1, 250) if fits(n, [(3, 1), (4, 1), (7, 0)])], [49, 133, 217]))
for name, got, exp in ex:
    print(f"{name:42s} {'OK' if got == exp else 'MISMATCH'} {got}")
print(f"{len(ex)} explore/solution checks, {sum(got != exp for _, got, exp in ex)} mismatches")
