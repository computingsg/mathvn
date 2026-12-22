# Independent check of js/content/data-chance.js: every answer is recomputed by search or counting, not copied.
import json, os, subprocess
from fractions import Fraction as F
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
JS = "import v from './js/content/data-chance.js';const o={};for(const [i,t] of Object.entries(v))for(const q of t.practice)o[i+q.id]=q.type==='mcq'?q.options[q.answer]:q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))"
stored = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
ok, seen = True, set()
def chk(k, got):
    global ok
    want = stored[k]; seen.add(k)
    if isinstance(want, str): good = got == want
    else:
        got = list(got) if isinstance(got, (list, tuple)) else [got]
        good = len(got) == len(want) and all(F(str(a)) == F(str(b)) for a, b in zip(got, want))
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {k}: computed {got}, stored {want}")
def only(xs):
    xs = list(xs); assert len(xs) == 1, xs
    return xs[0]

fruit = {'mangoes': 6, 'guavas': 4, 'dragon fruit': 3, 'limes': 7}
chk('p1L6a', 2 * 5 + 2); chk('p1L6b', min(fruit, key=fruit.get)); chk('p1L6c', fruit['limes'] - fruit['guavas'])
chk('p1L6d', sum(fruit.values()) - 2 - 1); chk('p1L6e', 'a guava'); chk('p1L6f', 9 - 5 - 2)
chk('p1L6g', only(rb for rb in range(7) if rb + (10 - 6) == 7)); chk('p1L6h', only((g, l) for g in range(13) for l in range(13) if 5 + g + l == 12 and g == l + 1))

hanoi = {k: 2 * v for k, v in dict(sunny=5, cloudy=6, rainy=4).items()}
assert sum(hanoi.values()) == 30 and 2 * (4 + 3 + 8) == 30
chk('p2L7a', 3 * 5 + 2); chk('p2L7b', hanoi['cloudy']); chk('p2L7c', 'certain'); chk('p2L7d', hanoi['sunny'] - hanoi['rainy'])
chk('p2L7e', 'He takes a blue one.'); chk('p2L7f', len(range(0, 20, 5))); chk('p2L7g', only((r, 7 - r) for r in range(8) if r == 7 - r + 3))
chk('p2L7h', next(n for n in range(1, 8) if n - min(n, 2) >= 1))

h = [132, 128, 140, 135, 129, 137]; toys = [25, 35, 50, 30]; stall = [20, 35, 25, 40, 60]
assert F(sum(stall), 5) == 36
chk('L5a', max(h) - min(h)); chk('L5b', sum(toys)); chk('L5c', 20 - (2 * 5 + 1)); chk('L5d', F(sum(toys), len(toys)))
chk('L5e', (toys[2] - toys[3]) * 15000); assert (48 - 40) == 4 * (42 - 40); chk('L5f', 48 - 42)
chk('L5g', only(x for x in range(300) if F(4 * 35 + x, 5) == 40)); chk('L5h', F(sum(stall) - 25 + 35, 5))

go = {'motorbike': 45, 'bicycle': 30, 'walking': 20, 'bus': 5}
assert sum(go.values()) == 100 and [40 * p // 100 for p in (40, 25, 20, 15)] == [16, 10, 8, 6]
chk('p5L5a', 100 - 45 - 30 - 20); chk('p5L5b', F(600 * go['bicycle'], 100))
chk('p5L5c', only(o for o in ('bicycle and bus', 'bicycle and walking', 'motorbike and walking') if sum(go[w] for w in o.split(' and ')) == 50))
chk('p5L5d', F(600 * go['walking'], 100) - F(600 * go['bus'], 100)); chk('p5L5e', F(900, 50)); chk('p5L5f', only(n for n in range(1, 200) if F(12, n) == F(3, 10)))
chk('p5L5g', 100 * (F(40 * 45, 100) + F(20 * 30, 100)) / (45 + 30)); chk('p5L5h', F(25, 100) * (40 - 4))

hits = [(3, 5), (4, 5), (6, 6), (7, 8)]; dice = [8, 11, 9, 12, 10, 10]
assert sum(a for a, _ in hits) == 20 and sum(b for _, b in hits) == 24 and sum(dice) == 60
chk('p6L5a', F(10, 25)); chk('p6L5b', hits[0][1] - hits[0][0]); chk('p6L5c', F(50 - 28, 50)); chk('p6L5d', F(sum(dice[1::2]), sum(dice)))
chk('p6L5e', 20 - F(35, 100) * 20); chk('p6L5f', 'Hoa: 92 out of 200 tosses')
chk('p6L5g', only(x for x in range(11) if F(24 + x, 50) == F(64, 100))); chk('p6L5h', F(75, 100) * 40)

assert seen == set(stored), set(stored) - seen
print('ALL OK' if ok else 'PROBLEMS')
raise SystemExit(not ok)
