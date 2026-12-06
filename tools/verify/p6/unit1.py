# Independent check of P6 Unit 1 answers (numbers below zero; quiz-bee story).
from fractions import Fraction as Fr
import math
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")

# t01
vals = {'−4.2': -4.2, '0': 0, '+8': 8, '−2/5': -0.4, '3.5': 3.5, '−15': -15}
chk('t01 a negatives', [i for i, v in enumerate(vals.values()) if v < 0], [0, 3, 5])
chk('t01 b', 4 - (-18), 22)
chk('t01 c', [('<' if a < b else '>' if a > b else '=') for a, b in [(-7, -3), (-2.5, -2.05), (0, -0.1), (Fr(-1, 2), Fr(-1, 3))]], ['<', '<', '>', '<'])
chk('t01 d', sorted([-1.5 - 4, -1.5 + 4]), [-5.5, 2.5])
a, b = 1.6, -0.4
items = {'-a': -a, '-1': -1, 'b': b, '-b': -b, '1': 1, 'a': a}
chk('t01 e order', sorted(items, key=items.get), ['-a', '-1', 'b', '-b', '1', 'a'])
fr = {'11/12': Fr(-11, 12), '101/102': Fr(-101, 102), '1001/1002': Fr(-1001, 1002)}
chk('t01 f order', sorted(fr, key=fr.get), ['1001/1002', '101/102', '11/12'])
chk('t01 g', -14 + 9 - 6, -11)
lo, hi = Fr(-71, 4), Fr(28, 3)
chk('t01 h', len([n for n in range(-100, 100) if lo < n < hi]), 27)
sols = [(A, A - 9 + 3) for A in range(-50, 51) if abs(A) == abs(A - 9 + 3) and A != A - 6]
chk('t01 i (unique)', sols, [(3, -3)])

# S1
chk('S1 a', [-7 + -12, 15 + -22, 0 + -19], [-19, -7, -19])
chk('S1 b', [-30 - 8, -9 - (-14), 6 - 13], [-38, 5, -7])
run, s = [], 0
for r in 'WWCWC':
    s += 10 if r == 'C' else -5; run.append(s)
chk('S1 c', (run[-1], min(run)), (5, -10))
chk('S1 d', -6 + 19 + 11 - 14, 10)
x = -9
for op in [7, -12, 5, -3]: x += op
chk('S1 e', x, -12)
exprs = [4 + -9, -4 - (-9), -2 + -3, 7 - 10, 0 - (-6)]
chk('S1 f negatives', [i for i, v in enumerate(exprs) if v < 0], [0, 2, 3])
scores = [25, -15, 40, -20]
chk('S1 g', max(scores) - min(scores), 60)
chk('S1 h (unique)', [c for c in range(13) if 10 * c - 5 * (12 - c) == -15], [3])
chk('S1 i', min(k for k in range(5) if -35 + 20 * k - 10 * (4 - k) > 0), 3)
print('ALL OK' if ok else 'SOME CHECKS FAILED')
