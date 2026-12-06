# Independent verification for js/content/unit10.js (t24 Lining Up with Special Conditions).
# Every count is recomputed by brute force: itertools generates every selection / arrangement,
# and the special condition is applied as a filter. Nothing uses the multiplication formula.
import json, os, subprocess
from itertools import permutations, product

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
js = """
import u from './js/content/unit10.js';
const out = {};
for (const [tid, t] of Object.entries(u)) for (const q of t.practice)
  out[tid + '/' + q.id] = q.type === 'mcq' ? q.answer : q.type === 'compare' ? q.pairs.map(p => p[2]) : q.blanks.map(b => b.answer);
console.log(JSON.stringify(out));
"""
stored = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
computed, notes = {}, {}

def adjacent(row, a, b):              # a and b side by side in a straight row
    return abs(row.index(a) - row.index(b)) == 1

# ---------- explore ----------
sets = list(product(['Phở', 'Cơm tấm', 'Bún chả'], ['Iced tea', 'Soy milk']))
assert len(sets) == 6
kids = ['Minh', 'Mai', 'Y Đăm', 'Mỷ']
rows = list(permutations(kids))
assert len(rows) == 24
assert sum(adjacent(r, 'Mai', 'Y Đăm') for r in rows) == 12
assert sum(not adjacent(r, 'Minh', 'Mỷ') for r in rows) == 12
assert len(list(product(range(3), range(2)))) == 6        # key card: 3 T-shirts x 2 shorts

# ---------- practice ----------
# a: 5 mains x 3 drinks
mains = ['Phở', 'Cơm tấm', 'Bún chả', 'Bánh mì', 'Xôi']
drinks = ['Iced tea', 'Soy milk', 'Sugarcane juice']
computed['t24/a'] = [len(set(product(mains, drinks)))]
# b: routes A/B/C then 1/2; options are the strings '5 ways', '6 ways', ...
trips = list(product('ABC', '12'))
opts_b = [5, 6, 8, 9]
assert opts_b.count(len(trips)) == 1 and 3 + 2 == 5
computed['t24/b'] = opts_b.index(len(trips))
# c: 3-digit numbers from cards 2,4,7,9, different cards
c = {int(''.join(p)) for p in permutations('2479', 3)}
assert min(c) == 247 and max(c) == 974
computed['t24/c'] = [len(c)]
# d: cards 0,3,6,8, no leading zero
d = {''.join(p) for p in permutations('0368', 3) if p[0] != '0'}
assert len({''.join(p) for p in permutations('0368', 3)}) == 24      # the "forgot the 0 rule" distractor in the solution
computed['t24/d'] = [len(d)]
# e: 5 Young Pioneers, Páo and Y Khoa at the two ends
scouts = ['Páo', 'Y Khoa', 'Huy', 'Gia Hào', 'Danh Út']
computed['t24/e'] = [sum(1 for r in permutations(scouts) if {r[0], r[-1]} == {'Páo', 'Y Khoa'})]
# f: 5 dancers, Hoa and Lan together; also the two intermediate blanks
dancers = ['Hoa', 'Lan', "H'Nhi", 'Vy', 'Linh']
f_total = sum(adjacent(r, 'Hoa', 'Lan') for r in permutations(dancers))
f_block = len(list(permutations(['NF-block', "H'Nhi", 'Vy', 'Linh'])))
f_inside = len(list(permutations(['Hoa', 'Lan'])))
assert f_block * f_inside == f_total
computed['t24/f'] = [f_block, f_inside, f_total]
# g: 5 friends, Gia Hào and Huy NOT together; options 48, 72, 96, 120
friends = ['Gia Hào', 'Huy', 'Linh', 'Vy', 'Páo']
g = sum(not adjacent(r, 'Gia Hào', 'Huy') for r in permutations(friends))
g_together = sum(adjacent(r, 'Gia Hào', 'Huy') for r in permutations(friends))
opts_g = [48, 72, 96, 120]
assert opts_g.count(g) == 1 and g_together == 48 and len(list(permutations(friends))) == 120
# gaps method: line up the other 3, choose 2 different gaps (ordered)
gaps = sum(1 for _ in permutations(['Linh', 'Vy', 'Páo'])) * len(list(permutations(range(4), 2)))
assert gaps == g
computed['t24/g'] = opts_g.index(g)
# h: books M1 M2 S1 S2 S3 D; Maths together and Science together
books = ['M1', 'M2', 'S1', 'S2', 'S3', 'D']
def together(row, group):
    pos = sorted(row.index(b) for b in group)
    return pos[-1] - pos[0] == len(group) - 1
computed['t24/h'] = [sum(1 for r in permutations(books) if together(r, ['M1', 'M2']) and together(r, ['S1', 'S2', 'S3']))]
# i: round table, seats 1..5, Grandpa in seat 1, Ngọc & Bảo in neighbouring seats
def round_next(s, t, n=5):
    return (s - t) % n in (1, n - 1)
people = ['Ngọc', 'Bảo', 'Mum', 'Dad']
i_count = 0
for p in permutations(people):
    seat = {name: k + 2 for k, name in enumerate(p)}     # seats 2..5
    if round_next(seat['Ngọc'], seat['Bảo']): i_count += 1
assert not round_next(2, 5) and round_next(1, 5) and round_next(1, 2)
computed['t24/i'] = [i_count]

bad = 0
for k in stored:
    ok = json.dumps(computed.get(k)) == json.dumps(stored[k])
    bad += not ok
    print(f"{'OK ' if ok else 'BAD'} {k:7} computed={computed.get(k)} stored={stored[k]} {notes.get(k, '')}")
missing = set(computed) - set(stored)
if missing: print('computed but not stored:', missing); bad += 1
print(f'{len(stored)} questions, {bad} problems (explore counts 6, 24, 12, 12 also checked)')
