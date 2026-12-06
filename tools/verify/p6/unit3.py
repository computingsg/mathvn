# Independent check of P6 Unit 3 (circles, cylinders, cones, sprinklers). pi = 3.14 or 22/7 exactly as stated.
from fractions import Fraction as Fr
ok = True
P = Fr(314, 100); Q = Fr(22, 7)
def chk(name, got, want):
    global ok
    got = Fr(got).limit_denominator(10**9) if not isinstance(got, Fr) else got
    good = got == Fr(str(want)) if not isinstance(want, Fr) else got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {float(got)}, stored {want}")
circ = lambda d, p=P: p * d
area = lambda r, p=P: p * r * r
# t07
chk('t07 explore lap', 2*85 + circ(50), 327)
chk('t07 explore lane', circ(Fr('52.4')) - circ(50), Fr('7.536'))
chk('t07 a', circ(10)/2 + 10, '25.7')
chk('t07 b', circ(16)/4 + 16, '28.56')
chk('t07 d', circ(14, Q) + 28, 72)
chk('t07 e', circ(6)/2, '9.42')
chk('t07 f', 200 + circ(60), '388.4')
chk('t07 g', circ(Fr('0.7'), Q) * 500, 1100)
chk('t07 h', circ(Fr('62.5')) - circ(60), '7.85')
chk('t07 i', circ(12)/2 + circ(4)/2 + circ(8)/2, '37.68')
# t08 rope = perimeter of centre hull + one circumference
chk('t08 explore', 2*30 + circ(10), '91.4')
chk('t08 explore tri', 30 + circ(10), '61.4')
chk('t08 a', 2*8 + circ(8), '41.12')
chk('t08 b', 2*40 + circ(10), '111.4')
chk('t08 c', 2*(20+10) + circ(10), '91.4')
chk('t08 d', 2*(6+4) + circ(2), '26.28')
chk('t08 e', 2*circ(10), '62.8')
chk('t08 f', Fr(35200) / circ(56, Q), 200)
chk('t08 g', 3*14 + circ(14, Q), 86)
chk('t08 h', 6*8 + circ(8), '73.12')
chk('t08 i', circ(20) * Fr(3, 4), '47.1')
# t09
chk('t09 explore', 2*area(10)/4 - 100, 57)
chk('t09 a', area(6), '113.04'); chk('t09 b', area(10)/2, 157); chk('t09 c', area(14, Q)/4, 154)
chk('t09 d', area(10) - area(6), '200.96'); chk('t09 e', 64 - area(8)/4, '13.76')
chk('t09 f', 400 - area(10), 86); chk('t09 g', 2*area(6)/4 - 36, '20.52')
chk('t09 h', area(3)/2, '14.13'); chk('t09 i', 4*area(2)/2 - 16, '9.12')
# petal check by numeric integration (grid sampling) for t09 i
import itertools
n = 2000; cnt = 0
for i in range(n):
    for j in range(n):
        x, y = (i + .5) / n * 4, (j + .5) / n * 4
        c = [(x-2)**2 + y**2 <= 4, (x-2)**2 + (y-4)**2 <= 4, x**2 + (y-2)**2 <= 4, (x-4)**2 + (y-2)**2 <= 4]
        if sum(c) >= 2: cnt += 1
print('   t09 i numeric petals (true pi):', round(cnt / n / n * 16, 2), 'vs formula with pi=3.14 -> 9.12; with true pi', round(8*3.14159265 - 16, 2))
# t10
chk('t10 explore', area(20)/4 / 20, '15.7')
chk('t10 b', area(6)/3, '37.68'); chk('t10 c', area(10)/2/20, '7.85')
chk('t10 d', area(7) - area(5), '75.36'); chk('t10 e', area(4)/2 - 2*area(2)/2, '12.56')
chk('t10 g', area(6)/2, '56.52'); chk('t10 h', 256 - area(8), '55.04')
chk('t10 i', area(10) - 4*(10*10/Fr(2)), 114)
# t11
chk('t11 explore', circ(10)*12 + 2*area(5), '533.8')
chk('t11 a', circ(10)*20, 628); chk('t11 b', circ(7, Q)*10, 220)
chk('t11 d', circ(10)*10 + 2*area(5), 471); chk('t11 e', 6*circ(Fr('0.5'))*3, '28.26')
chk('t11 f', circ(20)*30 + area(10), 2198); chk('t11 g', 2*10*20, 400)
chk('t11 h', 4*area(4), '200.96')
r = Fr('31.4') / P / 2
chk('t11 i', Fr('31.4')*20 + 2*area(r), 785)
# t12
chk('t12 explore', area(4)*15, '753.6'); chk('t12 explore cone', area(4)*15/3, '251.2')
chk('t12 a', area(5)*10, 785); chk('t12 b', area(3)*10/3, '94.2')
chk('t12 c', area(1)*Fr('1.5'), '4.71'); chk('t12 c L', area(1)*Fr('1.5')*1000, 4710)
chk('t12 e', area(5)*15/area(10), '3.75'); chk('t12 f', area(6)*4*3/area(6), 12)
v = area(2)*Fr('1.5')/3; import math
chk('t12 g', v, '6.28'); chk('t12 g trips', math.ceil(v/2), 4)
chk('t12 i', area(6)*4, '452.16'); chk('t12 i2', area(4)*6, '301.44')
# L1
chk('L1 explore dry', 200 - 2*area(5), 43)
chk('L1 a', area(3), '28.26'); chk('L1 b', area(4)/4, '12.56')
chk('L1 d', area(1)*18, '56.52'); chk('L1 e', area(8)/4, '50.24')
chk('L1 f', area(6) - 4*area(3), 0)
chk('L1 g', Fr(3,4)*area(6) + 2*area(2)/4, '91.06')
chk('L1 h', 2*12*25*7, 4200); chk('L1 i', 144 - area(6), '30.96')
# L1 g brute-force check of the reachable region (true pi), compare with formula using true pi
import math
n = 1200; cnt = 0; R = 6
for i in range(n):
    for j in range(n):
        x, y = -6 + (i + .5) * 12 / n, -6 + (j + .5) * 12 / n   # store occupies [0,4]x[-4,0], hose at (0,0)
        if 0 < x < 4 and -4 < y < 0: continue
        d = math.hypot(x, y)
        if not (x > 0 and y < 0):
            if d <= R: cnt += 1; continue
        if x >= 4 and y <= 0 and math.hypot(x-4, y) <= 2: cnt += 1; continue
        if y <= -4 and x >= 0 and math.hypot(x, y+4) <= 2: cnt += 1; continue
print('   L1 g numeric (true pi):', round(cnt * 144 / n / n, 2), 'formula with true pi:', round(27*math.pi + 2*math.pi, 2))
print('ALL OK' if ok else 'SOME CHECKS FAILED')
