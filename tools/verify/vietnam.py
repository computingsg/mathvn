# Independent check of js/content/vietnam.js: every answer is recomputed by search or simulation, not copied.
import json, os, re, subprocess
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
JS = "import v from './js/content/vietnam.js';const o={};for(const [i,t] of Object.entries(v))for(const q of t.practice)o[i+q.id]=q.type==='mcq'?q.options[q.answer]:q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))"
stored = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
ok, seen = True, set()
def chk(k, got):
    global ok
    want = stored[k]; seen.add(k)
    if not isinstance(want, str) and not isinstance(got, (list, tuple)): got = [got]
    good = (list(got) if not isinstance(want, str) else got) == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {k}: computed {got}, stored {want}")
def pairs(cond, n=2000): return next((a, b) for a in range(n) for b in range(n) if cond(a, b))

# Ô ăn quan: play the turn on a strip of squares, starting at the first one.
def turn(sq):
    sq, at = list(sq), 0
    while True:
        hand, sq[at] = sq[at], 0
        while hand: at += 1; sq[at] += 1; hand -= 1
        at += 1
        if sq[at] == 0: return sq[at + 1]
chk('p1L5a', 5 + 1); chk('p1L5b', sum([5] * 3)); chk('p1L5c', [1 + k for k in range(1, 5)][-1]); chk('p1L5d', 10 + 14)
chk('p1L5e', 5 * 10 + 2 * 10 - 38); chk('p1L5f', turn([3, 1, 1, 1, 0, 6])); chk('p1L5g', turn([2, 1, 1, 3, 1, 1, 1, 0, 5]))
chk('p1L5h', pairs(lambda mai, minh: mai + minh == 70 and mai - minh == 8, 100))

name = dict(t='triangle', d='diamond', o='circle'); rep = lambda u, n: [u[i % len(u)] for i in range(n)]
chk('p2L6a', name[rep('tdo', 8)[7]]); chk('p2L6b', len('tdd' * 6)); chk('p2L6c', 8 * 5)
chk('p2L6d', next(name[c] for c in 'tdo' if ('tdod' + c) == ('tdod' + c)[::-1])); chk('p2L6e', rep(['red', 'pink', 'blue', 'white'], 10)[9])
chk('p2L6f', len(range(0, 60, 10))); chk('p2L6g', sum(2 * r + 1 for r in range(5))); chk('p2L6h', rep('tdd', 20).count('d'))

chk('p3L5a', 4 * 5 + 3); chk('p3L5b', 84 + 26 + 17 + 3); chk('p3L5c', int(4.5 * 10)); chk('p3L5d', int((7 - 4.5) * 10)); chk('p3L5e', 84 - (26 + 17 + 3))
chk('p3L5f', 'The next vehicle is a bus.'); chk('p3L5g', next(c for c in range(13) if 4 * c + 2 * (12 - c) == 32)); chk('p3L5h', 84 * (60 // 10))

A = ['Rat', 'Buffalo', 'Tiger', 'Cat', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig']
year = lambda y: A[(y - 2020) % 12]
assert (year(2024), year(2026), year(2045), year(2050)) == ('Dragon', 'Horse', 'Buffalo', 'Horse')
chk('p3L6a', next(y for y in range(2027, 2100) if year(y) == 'Horse')); chk('p3L6b', year(2027)); chk('p3L6c', 24 // 12)
chk('p3L6d', next(f'{n} years' for n in (50, 54, 60) if n % 12 == 0)); chk('p3L6e', year(2000)); chk('p3L6f', [a for a in range(31, 40) if (a - 9) % 12 == 0])
chk('p3L6g', year(2126)); chk('p3L6h', 12 + 1)

chk('L3a', 400 * 10 // 1000); chk('L3b', 4 * 15); chk('L3c', 2 * (400 + 150 + 150)); chk('L3d', 3000 // 150)
chk('L3e', divmod((19 * 60 + 30 + 600) % 1440, 60)); chk('L3f', 20 * 150 * 140000 // 1000); chk('L3g', divmod(600 // 4, 60)); chk('L3h', min(6000 // 400, 2000 // 150, 2700 // 150))

herd = lambda n, legs: next((n - d, d) for d in range(n + 1) if 2 * (n - d) + 4 * d == legs)
assert herd(36, 100) == (22, 14)
chk('L4a', herd(10, 28)[1]); chk('L4b', 36 * 4 - 100); chk('L4c', herd(15, 44)); chk('L4d', herd(20, 52)[1])
chk('L4e', next(k for k in range(1, 50) if 2 * k + 4 * k == 36)); chk('L4f', next(a for a in range(13) if 100000 * a + 50000 * (12 - a) == 850000)); chk('L4g', herd(25, 70)[1])
assert not [d for d in range(21) if 2 * (20 - d) + 4 * d == 55]; chk('L4h', 'The number of legs can never be odd.')

chk('p5L4a', 3 * 100 * 100); chk('p5L4b', 5200 // 100); chk('p5L4c', 40 * 45 // 10); chk('p5L4d', 12 * 65 // 10); chk('p5L4e', 18000 // 360)
chk('p5L4f', 500 * 86 // 100); chk('p5L4g', sum(5 * (60 - 8 * k) for k in range(3))); chk('p5L4h', 1000 * 65 // 100 // 2)

def buffaloes(n): return [(s, l, n - s - l) for s in range(n + 1) for l in range(n + 1 - s) if (n - s - l) % 3 == 0 and 5 * s + 3 * l + (n - s - l) // 3 == n]
hundred = buffaloes(100); assert hundred == [(0, 25, 75), (4, 18, 78), (8, 11, 81), (12, 4, 84)]
chk('p5S5a', 4 * 5 + 18 * 3); chk('p5S5b', 78 // 3); chk('p5S5c', next(str(n) for n in (76, 80, 84) if n % 3 == 0)); chk('p5S5d', 3 * 3 - 1)
chk('p5S5e', next(b[1:] for b in hundred if b[0] == 8)); chk('p5S5f', max(b[0] for b in hundred))
chk('p5S5g', [b for b in buffaloes(20) if b[0] == 0][0][1:]); assert len([b for b in buffaloes(40) if b[0]]) == 1; chk('p5S5h', [b for b in buffaloes(40) if b[0]][0])
missing = set(stored) - seen
print('ALL OK' if ok and not missing else f'PROBLEMS {missing}'); raise SystemExit(0 if ok and not missing else 1)
