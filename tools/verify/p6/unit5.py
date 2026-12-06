# Independent check of P6 Unit 5 (clock hands, work problems, golden rectangle).
# Clocks: exact angles with Fractions + a fine scan to confirm "first" times.
# Work: plug the stored answers back into the story and confirm the job adds up.
from fractions import Fraction as Fr
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")

def angle(h, m):  # smaller angle between hands at h:m (m may be a Fraction)
    a = abs((h % 12) * 30 + Fr(m) / 2 - 6 * Fr(m)) % 360
    return min(a, 360 - a)
def first_time(h, target, start=Fr(0)):
    # scan in 1/1100-minute steps to find where angle crosses target, then solve exactly
    step = Fr(1, 1100); m = start
    while m < 60:
        a0, a1 = angle(h, m), angle(h, m + step)
        if a0 == target: return m
        if (a0 - target) * (a1 - target) < 0:
            # linear between (no turning point inside such a small step except at 0/180)
            return m + (target - a0) / (a1 - a0) * step
        m += step
    return None
mixed = lambda f: (f.numerator // f.denominator, f - f.numerator // f.denominator)

# t15
chk('t15 explore overlap after 3', first_time(3, 0), Fr(180, 11))
chk('t15 explore then straight line', first_time(3, 180, Fr(180, 11)) - Fr(180, 11), Fr(360, 11))
chk('t15 a', (15 * 6, 40 * Fr(1, 2)), (90, 20))
chk('t15 b', angle(4, 0), 120)
chk('t15 c', angle(3, 30), 75)
chk('t15 d', mixed(first_time(6, 0)), (32, Fr(8, 11)))
chk('t15 e', mixed(first_time(2, 90)), (27, Fr(3, 11)))
chk('t15 f', mixed(first_time(7, 180)), (5, Fr(5, 11)))
# g: next overlap after 12:00 — minutes since 12
nxt = next(m for m in (Fr(k, 11) for k in range(1, 11 * 120)) if (Fr(m) * 6 - Fr(m) / 2) % 360 == 0)
chk('t15 g', mixed(nxt), (65, Fr(5, 11)))
ov = first_time(3, 0); st = first_time(3, 180, ov)
chk('t15 h', mixed(st - ov), (32, Fr(8, 11)))
# i: count right angles strictly between 12 noon and 12 midnight (720 min); relative angle = 5.5 m
cnt = sum(1 for k in range(1, 4 * 11 * 12 + 10) if 0 < Fr(90 * k, Fr(11, 2)) < 720 and True)
# right angle when 5.5m ≡ 90 or 270 (mod 360): m = (90 + 180j)/5.5
ra = [Fr(90 + 180 * j) * Fr(2, 11) for j in range(0, 100)]
chk('t15 i', len([m for m in ra if 0 < m < 720]), 22)

# t16
A, B = Fr(1, 20), Fr(1, 30)
chk('t16 explore rates', (A + B == Fr(1, 12), 8 * A + 18 * B == 1), (True, True))
chk('t16 a', 1 / (Fr(1, 6) + Fr(1, 3)), 2)
chk('t16 b', 1 / (Fr(1, 10) + Fr(1, 15)), 6)
chk('t16 c', 1 / (Fr(1, 4) - Fr(1, 12)), 6)
X, Y = Fr(1, 40), Fr(1, 60)
chk('t16 d', (X + Y == Fr(1, 24), 16 * X + 36 * Y == 1), (True, True))
X, Y = Fr(1, 30), Fr(1, 60)
chk('t16 e', (X + Y == Fr(1, 20), 10 * X + 40 * Y == 1), (True, True))
chk('t16 f', 1 / (Fr(1, 20) - Fr(1, 30)), 60)
chk('t16 g', mixed(1 / (Fr(1, 12) + Fr(1, 18))), (7, Fr(1, 5)))
X = Fr(1, 24); Y = Fr(1, 15) - X
chk('t16 h', (6 * X + 10 * Y), Fr(1, 2))
a, b, c = Fr(1, 24), Fr(1, 10) - Fr(1, 24), None; c = Fr(1, 15) - a
chk('t16 i pairs', (b + c == Fr(1, 12)), True)
chk('t16 i', (1 / (a + b + c), 1 / a), (8, 24))

# t17
chk('t17 explore', 10 * Fr(1, 20) + 6 * Fr(1, 12), 1)
chk('t17 a', 1 - 6 * Fr(1, 10), Fr(2, 5))
chk('t17 b', 1 - 3 * (Fr(1, 15) + Fr(1, 10)), Fr(1, 2))
chk('t17 c', mixed((1 - 2 * Fr(1, 8)) / (Fr(1, 8) + Fr(1, 12))), (3, Fr(3, 5)))
chk('t17 d', 9 * (Fr(1, 20) + Fr(1, 30)) + 5 * Fr(1, 20), 1)
chk('t17 e', 15 * Fr(1, 25) + 10 * Fr(1, 25), 1)
t = 2 + (1 - 2 * (Fr(1, 9) + Fr(1, 18))) / Fr(1, 9)
chk('t17 f', t, 8)
chk('t17 g', 10 * Fr(1, 15) + 4 * Fr(1, 12), 1)
rest = 1 - 2 * (Fr(1, 10) + Fr(1, 15))
chk('t17 h', mixed(rest / (Fr(1, 10) + Fr(1, 15) + Fr(1, 30))), (3, Fr(1, 3)))
chk('t17 i', 10 * Fr(1, 15) + 9 * Fr(1, 27), 1)

# t18 (units)
job = 2 * (2 * 2 + 4 * 5)
chk('t18 explore', (Fr(job, 3), Fr(job, 2)), (16, 24))
chk('t18 a', (6 * 5 // 3, 6 * 5 // 2), (10, 15))
from math import gcd
g = gcd(18, 12); chk('t18 b', (18 // g, 12 // g), (3, 2))
g = gcd(125, 100); chk('t18 c', (125 // g, 100 // g), (5, 4))
chk('t18 d', Fr(20 * 4, 5), 16)
chk('t18 e', Fr(4 * 1 + 6 * 3, 2), 11)
chk('t18 f', Fr(15 * 8, 5), 24)
chk('t18 g', Fr(12 * 5, 2), 30)
chk('t18 h', mixed(Fr(5 * 3 + 9 * 2, 5)), (6, Fr(3, 5)))
job = 20 * 5; chk('t18 i', 4 + Fr(job - 4 * 5, 2 + 6), 14)

# S3
f = [1, 1]
while len(f) < 12: f.append(f[-1] + f[-2])
chk('S3 a', (f[9], f[10]), (55, 89))
chk('S3 b', round(21 / 13 + 1e-12, 2), 1.62)
chk('S3 c', (sum(x * x for x in f[:6]) == 13 * 8), True)
chk('S3 d', sum(x * x for x in f[:7]), 273)
chk('S3 e', round(50 * 1.618, 1), 80.9)
chk('S3 f', (21, 34 - 21), (21, 13))
opts = [(10, 6), (16, 10), (13, 8), (20, 15), (30, 10)]
chk('S3 g', min(range(5), key=lambda i: abs(opts[i][0] / opts[i][1] - 1.618)), 2)
L, W, n = 89, 55, 0
while L != W:
    L, W = max(W, L - W), min(W, L - W); n += 1
chk('S3 h', n + 1, 10)
w = round(100 / 1.618); chk('S3 i', (w, w, 100 - w), (62, 62, 38))
print('ALL OK' if ok else 'PROBLEMS')
