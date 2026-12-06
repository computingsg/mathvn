# Independent check of every answer in js/content/p5/unit8.js (Equations: journeys, heads and legs, give-and-take).
from fractions import Fraction as F
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def search(cond, rng):
    return [x for x in rng if cond(x)]
R = [F(k, 4) for k in range(1, 4000)]
print('--- p5t20')
chk('explore', search(lambda d: d/12 + d/4 == 2, R), [6])
chk('a', search(lambda t: 40*t + 60*t == 900, R), [9])
chk('b', search(lambda t: 900*t == 600*(t+10), R), [20])
chk('c', 60 / (F(30, 10) + F(30, 15)), 12)
chk('d', search(lambda d: d/10 + d/5 == F(3, 2), R), [5])
chk('e', [80*t for t in search(lambda t: 80*t == 60*(t+5), R)], [1200])
t = F(4, 5+7); chk('f', (t*60, 15*t), (20, 5))
chk('g', [(b, c) for b in range(1, 200) for c in range(0, 200) if b+c == 80 and b-c == 60], [(70, 10)])
chk('h', search(lambda d: d/12 + d/20 == 2, R), [15])
chk('i', search(lambda d: d/60 - d/80 == F(1, 4), R), [60])
print('--- p5t21')
pairs = lambda n, a, b, tot: [(x, n-x) for x in range(n+1) if a*x + b*(n-x) == tot]
chk('explore', pairs(20, 4, 2, 56), [(8, 12)])
chk('a', [(c, r) for r, c in pairs(15, 4, 2, 48)], [(6, 9)])
chk('b', pairs(30, 4, 2, 100), [(20, 10)])
chk('c', pairs(18, 8, 6, 124), [(8, 10)])
chk('d', [c for c in range(21) if 5*c - 2*(20-c) == 72], [16])
chk('e', [f for f in range(26) if 5000*f + 3000*(25-f) == 105000], [15])  # đồng
chk('f', [b for b in range(101) if 30000*(100-b) - 90000*b == 2160000], [7])  # đồng
chk('g', pairs(30, 3, 2, 72), [(12, 18)])
chk('h', [(c, b, t) for c in range(19) for b in range(19) for t in range(19) if c+b+t == 18 and 4*c+2*b+3*t == 52 and b == t+1], [(5, 7, 6)])
chk('i', [r for r in range(16) if 4*r == 2*(15-r) + 6], [6])
print('--- p5S3')
both = lambda g, cond: [(x, y) for x in range(1, 200) for y in range(1, 200) if cond(x, y)]
chk('explore', both(0, lambda d, h: h-1 == d+1 and h+1 == 2*(d-1)), [(5, 7)])
chk('a', [b-a for a in range(1, 50) for b in range(1, 50) if b-2 == a+2][:1], [4])
chk('b', [n for n in range(50) if 39+n == 3*(11+n)], [3])
chk('c', both(0, lambda h, d: d-2 == h+2 and d+2 == 3*(h-2)), [(6, 10)])
chk('d', both(0, lambda s, f: f-s == 24 and f == 4*s), [(8, 32)])
chk('e', both(0, lambda a, b: a == 3*b and a-20 == b+20), [(60, 20)])
chk('f', both(0, lambda a, b: a+b == 100 and a+26 == b-26), [(24, 76)])
chk('g', [(x, x, x+15) for x in range(100) if 3*x+15 == 120], [(35, 35, 50)])
chk('h', both(0, lambda d, h: h-3 == d+3 and h+3 == 2*(d-3)), [(15, 21)])
print('ALL OK' if ok else 'SOME BAD')
