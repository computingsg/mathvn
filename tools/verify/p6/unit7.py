# Independent check of P6 Unit 7 (equations for fraction/percentage problems; displacement).
from fractions import Fraction as Fr
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def solve(f, lo=0, hi=100000, step=Fr(1, 1000)):  # brute-force the unique x (in steps) making f(x) true
    xs = []; x = Fr(lo)
    while x <= hi:
        if f(x): xs.append(x)
        x += step
    return xs
# t20 explore: simulate the story for x
def left(x): r = x - Fr(2, 5) * x; return r - Fr(1, 3) * r
# money in dong (x 10,000 from the Malaysian version); search whole thousands of dong
chk('t20 explore', [x for x in range(1000, 10**7 + 1, 1000) if left(x) == 240000], [600000])
chk('t20 explore %', [x for x in range(1000, 10**7 + 1, 1000) if Fr(80, 100) * x == 360000], [450000])
chk('t20 a', Fr(27) / Fr(3, 4), 36)
chk('t20 b', [x for x in range(1000, 10**7 + 1, 1000) if x * Fr(75, 100) == 540000], [720000])
chk('t20 c', [x for x in range(1, 2000) if x - Fr(3, 8) * x == 150], [240])
chk('t20 d', [h for h in range(1000, 10**7 + 1, 1000) if h + Fr(3, 4) * h == 2100000], [1200000])
chk('t20 e', [c for c in range(1, 1000) if Fr(70, 100) * c - Fr(40, 100) * c == 36], [120])
chk('t20 f', [x for x in range(1000, 10**7 + 1, 1000) if x * Fr(120, 100) * Fr(80, 100) == 480000], [500000])
def ravi(x): r = x - x / 4; return r - Fr(2, 3) * r
chk('t20 g', [x for x in range(1000, 10**7 + 1, 1000) if ravi(x) == 150000], [600000])
chk('t20 h', [m for m in range(1, 1000) if (Fr(40, 100) * m + 10) == Fr(50, 100) * (m + 10) and (Fr(40, 100) * m).denominator == 1], [50])
chk('t20 i', [c for c in range(1000, 10**7 + 1, 1000) if 1000000 * Fr(90, 100) == Fr(125, 100) * c], [720000])
# L4
chk('L4 explore', 20 * 15 * (Fr('12.4') - 10), 720)
xs = [x for x in range(1, 500) if 500 * 8 == (500 - x) * 10]
chk('L4 explore rod', (xs, xs[0] * 15, 10 <= 15), ([100], 1500, True))
chk('L4 a', 30 * 20 * 2, 1200)
chk('L4 b', 350, 350)
chk('L4 c', 40 * 25 * Fr('1.5'), 1500)
chk('L4 d', Fr(6 ** 3, 20 * 18), Fr('0.6'))
chk('L4 e', 15 * 10 * Fr('0.8') / 5, 24)
space = 30 * 20 * (25 - 22); chk('L4 f', 2400 - space if 2400 > space else 0, 600)
chk('L4 g', round(3.14 * 25 * 2, 2), 157.0)
h = Fr(600 * 10, 600 - 100); chk('L4 h', (h, h < 30), (12, True))
# i: decide by consistency
h_tall = Fr(600 * 12, 600 - 225)
h_cov = 12 + Fr(15 ** 3, 600)
ans = h_tall if h_tall <= 15 else h_cov
chk('L4 i', (h_tall > 15, h_cov >= 15, ans), (True, True, Fr('17.625')))
print('ALL OK' if ok else 'PROBLEMS')
