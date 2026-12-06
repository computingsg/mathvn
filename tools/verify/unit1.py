# Independent check of P4 Unit 1 (Number Sense), including the money amounts changed to đồng.
from fractions import Fraction as Fr
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def digits(a, b, n):  # first n decimal digits of a/b
    r, out = a % b, []
    for _ in range(n): r *= 10; out.append(r // b); r %= b
    return out
# t01
def term(a, b):
    d = Fr(a, b).denominator
    for p in (2, 5):
        while d % p == 0: d //= p
    return d == 1
chk('t01 a', [i for i, (a, b) in enumerate([(3, 4), (2, 3), (7, 8), (5, 6), (9, 5)]) if term(a, b)], [0, 2, 4])
chk('t01 b', Fr(5, 8), Fr(625, 1000)); chk('t01 c', digits(5, 9, 3), [5, 5, 5])
chk('t01 f', digits(4, 11, 10)[9], 6); chk('t01 g', digits(1, 7, 20)[19], 4)
chk('t01 h', sum(digits(3, 7, 12)), 54); chk('t01 i', digits(3, 7, 2026)[2025], 5)
# t02 h: digits d with 0.6d7 < 2/3
chk('t02 h', len([d for d in range(10) if Fr(600 + 10 * d + 7, 1000) < Fr(2, 3)]), 6)
# t03
chk('t03 b', divmod(11, 4), (2, 3)); chk('t03 c', 3 * 5 + 2, 17); chk('t03 d', divmod(17, 6), (2, 5)); chk('t03 e', divmod(23, 4), (5, 3))
chk('t03 i', len([a for a in range(0, 100) if a >= 5 and a < 8]), 3)
# t04: breakfast set 40,000 đồng (was RM4, scaled × 10,000)
SET = 40000
chk('t04 explore 2 sets', 2 * SET, 80000); chk('t04 explore 5 sets', 5 * SET, 200000)
chk('t04 explore table (thousand đồng)', [n * SET // 1000 for n in (1, 2, 3, 5)], [40, 80, 120, 200])
chk('t04 explore 7 sets', 7 * SET, 280000)
# t04 c: m thousand đồng minus 70 thousand đồng (was RM7); option 0 is (m − 70) thousand đồng
chk('t04 c', all((m * 1000 - 70000) == (m - 70) * 1000 for m in range(70, 500)), True)
chk('t04 b', 4 * 5 + 3, 23); chk('t04 d', 2 * (9 + 6), 30); chk('t04 h', 3 * 20 + 1, 61)
chk('t04 i', [(a, b) for a in range(16) for b in range(16) if a + b == 15 and a - b == 3], [(9, 6)])
# L1
chk('L1 b', 2 * (12 // 3), 8); chk('L1 c', (12, 4 + 4 + 4), (12, 12)); chk('L1 e', (20 // 4, 16 // 4), (5, 4)); chk('L1 f', (4 - 2) * (5 + 4), 18)
import subprocess, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
js = "import u from './js/content/unit1.js'; const q = u.t04.practice.find(q => q.id === 'c'); console.log(JSON.stringify([q.answer, q.options[q.answer]]));"
ans, opt = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
chk('t04 c stored option', (ans, opt), (0, '(<i>m</i> − 70) thousand đồng'))
print('ALL OK' if ok else 'PROBLEMS')
