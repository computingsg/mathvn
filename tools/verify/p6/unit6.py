# Independent check of P6 Unit 6 (repeated parts, continued fractions, pizza areas).
from fractions import Fraction as Fr
from itertools import product
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def cf(parts):  # 1/(p0 + 1/(p1 + ...))
    v = Fr(parts[-1])
    for p in reversed(parts[:-1]): v = p + 1 / v
    return 1 / v
chk('t19 explore', 123456790 * 987654321 - 123456789 * 987654322, 864197532)
chk('t19 a', 24681 * 4682 - 4681 * 24682, 20000)
x = Fr(1, 2) + Fr(1, 3) + Fr(1, 4); c = Fr(1, 5)
chk('t19 b', (1 + x) * (x + c) - (1 + x + c) * x, Fr(1, 5))
chk('t19 c', 2026 * 2027 - 2025 * 2028, 2)
chk('t19 d', cf([1, 2, 3]), Fr(7, 10))
x = Fr('0.23') + Fr('0.34'); c = Fr('0.65')
chk('t19 e', (1 + x) * (x + c) - (1 + x + c) * x, Fr('0.65'))
chk('t19 f', 98765 * 98765 - 98764 * 98766, 1)
sols = [(a, b, cc) for a, b, cc in product(range(1, 50), repeat=3) if cf([a, b, cc]) == Fr(10, 43)]
chk('t19 g', sols, [(4, 3, 3)])
chk('t19 h', cf([1, 1, 1, 2]), Fr(5, 8))
xs = [x for x in range(1, 200) if 1 + cf([1, 2, x]) == Fr(17, 10)]
chk('t19 i', xs, [3])
# L3 (areas as multiples of pi)
A = lambda d: Fr(d, 2) ** 2
chk('L3 explore', (A(30), 2 * A(20), A(30) - 2 * A(20)), (225, 200, 25))
chk('L3 explore 2d', A(24) / A(12), 4)
chk('L3 a', A(20) / A(10), 4)
chk('L3 b', A(3) / A(1), 9)
chk('L3 c', round(3.14 * float(A(20)), 2), 314.0)
chk('L3 d', A(30) / A(10), 9)
# prices in dong; compare cm^2 (as multiples of pi) per 10,000 dong
chk('L3 e', ((A(24) / Fr(180000, 10000)) > (3 * A(12) / Fr(150000, 10000)), A(24) / Fr(180000, 10000), 3 * A(12) / Fr(150000, 10000)), (True, 8, Fr(36, 5)))
chk('L3 f', round(3.14 * float(A(32) - 2 * A(20)), 2), 175.84)
chk('L3 g', A(Fr(3, 2)) / A(1), Fr(9, 4))
crust = lambda d, w: (A(d) - A(d - 2 * w)) / A(d)
chk('L3 h', (crust(20, 2), crust(40, 2)), (Fr(9, 25), Fr(19, 100)))
chk('L3 i', round(3.14 / 4 * 100, 2), 78.5)
print('ALL OK' if ok else 'PROBLEMS')
