# Independent check of P6 Unit 2 answers.
from fractions import Fraction as Fr
from math import gcd, isqrt
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def rec(pre, block, whole=0):
    """value of whole.pre(block)(block)... as a Fraction"""
    n, k = len(pre), len(block)
    a = int(pre + block) if pre + block else 0
    b = int(pre) if pre else 0
    return whole + Fr(a - b, (10**k - 1) * 10**n)
def lcm(a, b): return a * b // gcd(a, b)

# t02
chk('t02 a', Fr(4,9)*Fr(5,7)*Fr(9,4)*14, 10)
chk('t02 b', Fr(3,8)*Fr(5,11)+Fr(3,8)*Fr(6,11), Fr(3,8))
chk('t02 c', sum(Fr(1, n*(n+1)) for n in range(3,7)), Fr(4,21))
chk('t02 d', sum(Fr(3, n*(n+3)) for n in [2,5,8,11]), Fr(3,7))
chk('t02 e', sum(Fr(1, n*(n+2)) for n in range(1,20,2)), Fr(10,21))
chk('t02 f', Fr(1,15)*Fr(2,3)+Fr(1,15)*Fr(1,4)+Fr(1,30)*Fr(1,6), Fr(1,15))
chk('t02 g', Fr(437+436*438, 437*438-1), 1)
A = Fr(1,3)+Fr(1,4)+Fr(1,5); B = A + Fr(1,6)
chk('t02 h', (2+A)*B - (2+B)*A, Fr(1,3))
chk('t02 i', sum((-1)**(n-1)*Fr(2*n+1, n*(n+1)) for n in range(1,6)), Fr(7,6))
# t03
chk('t03 a', (rec('', '7'), rec('', '45')), (Fr(7,9), Fr(5,11)))
chk('t03 b', rec('', '36'), Fr(4,11))
chk('t03 c', rec('2', '5'), Fr(23,90))
chk('t03 d', rec('', '12', 1), 1 + Fr(4,33))
chk('t03 e', rec('3', '18'), Fr(7,22))
chk('t03 f', (rec('', '3') + rec('', '6'), rec('', '12') * 33), (1, 4))
chk('t03 g', [f'{a}/{b}' for a in range(1,10) for b in range(1,10) if Fr(a,b) == rec('', '285714')][0], '2/7')
k = (rec('', '72') - rec('', '27'))
mult = Fr(5) / k
chk('t03 h', (mult, rec('', '27') * mult), (11, 3))
chk('t03 i', rec('', '123') + rec('', '231') + rec('', '312'), Fr(2,3))
# t04
dot = lambda a, b: 3*a + 2*b
tri = lambda m, n: m*n - (m+n)
dia = lambda a, b: 2*max(a,b) - min(a,b)
chk('t04 explore', [x for x in range(1, 100) if dot(dia(5, x), 4) == 47], [9])
chk('t04 a', (dot(4,7), dot(7,4)), (26, 29))
chk('t04 b', (tri(6,5), tri(tri(3,4),2)), (19, 3))
chk('t04 c', (Fr(5,6), Fr(4+12, 48)), (Fr(2+3, 6), Fr(1,3)))
chk('t04 d', [x for x in range(100) if dot(x,5) == 34], [8])
star = lambda m, n: 2*m - 3*n; ring = lambda m, n: Fr(1,2)*m*n
chk('t04 e', [x for x in range(-50, 50) if ring(4, star(10, x)) == 22], [3])
rem = lambda a, b: max(a,b) % min(a,b)
chk('t04 f', (rem(50,7), rem(6,45)), (1, 3))
chk('t04 g', [x for x in range(1, 200) if dia(x, 8) == 10], [6, 9])
diam = lambda x, y: lcm(x,y) - gcd(x,y)
chk('t04 h', (diam(6,8), diam(12,18), [a for a in range(1,20) if diam(a,6) == 28]), (22, 30, [10]))
ot = lambda a, b: a*b + a + b
chk('t04 i', ot(ot(ot(1,2),3),4), 119)
# t05
chk('t05 explore', max(x for x in range(100) if 40000 + 30000*x <= 200000), 5)  # money in dong
chk('t05 b', min(x for x in range(100) if 3*x + 5 > 26), 8)  # so boundary is x > 7
chk('t05 d', len([x for x in range(1, 100) if 2*x + 7 < 25]), 8)
chk('t05 e', min(p for p in range(200) if 350000 + 40000*p >= 1500000), 29)  # money in dong
chk('t05 e check', (350000 + 40000*28, 350000 + 40000*29), (1470000, 1510000))
chk('t05 explore check', (40000 + 30000*5, 40000 + 30000*6), (190000, 220000))
chk('t05 f', max(x for x in range(-100, 100) if 5*x - 12 <= 3*x + 9), 10)
chk('t05 g', max(x for x in range(-100, 100) if Fr(x+3, 2) < 8), 12)
chk('t05 h', len([x for x in range(-100, 100) if 3*x - 4 > 20 and 2*x + 1 < 25]), 3)
chk('t05 i', max(a for a in range(-100, 100) if Fr(5*3 - a, 2) > a), 4)
# t06
chk('t06 a', (3**4, 10**5, 1**100), (81, 100000, 1))
opts = [2*6, 6**2, 4**3, 2**3 + 2**3]
chk('t06 b', [i for i, v in enumerate(opts) if v == 2**6], [2])
chk('t06 d', [('<' if a < b else '>' if a > b else '=') for a, b in [(2**5, 5**2), (3**4, 4**3), (2**10, 10**3), (1**20, 20)]], ['>', '>', '>', '<'])
chk('t06 e', (2+2+2, [n for n in range(20) if 2**5 + 2**5 == 2**n][0]), (6, 6))
chk('t06 f', 2**(120//20), 64)
sols = [(a, m, n) for a in range(2, 40) for m in range(1, 10) for n in range(1, 10) if a**m == 32 and a**n == 4]
chk('t06 g', sorted({a**(m-n) for a, m, n in sols}), [8])
chk('t06 h', pow(7, 2026, 10), 9)
chk('t06 i', ([c for c in range(10) if 3**c == 81][0], [c for c in range(10) if 2**c == 64][0], 5**3), (4, 6, 125))
# S2
hyp = lambda a, b: isqrt(a*a + b*b) if isqrt(a*a + b*b)**2 == a*a + b*b else None
chk('S2 explore', hyp(3, 4), 5)
chk('S2 a', hyp(6, 8), 10)
chk('S2 b', isqrt(13*13 - 5*5), 12)
sets = [(3,4,5), (5,12,13), (4,5,6), (8,15,17), (2,3,4)]
chk('S2 c', [i for i, (a,b,c) in enumerate(sets) if a*a + b*b == c*c], [0, 1, 3])
chk('S2 d', isqrt(25 - 9), 4)
chk('S2 e', (64 + 36, isqrt(100)), (100, 10))
chk('S2 f', hyp(900, 1200), 1500)
chk('S2 g', hyp(20, 21), 29)
chk('S2 h', (5 + 12 + 13, 13 * 20), (30, 260))
chk('S2 i (unique)', sorted({l*w for l in range(1, 17) for w in range(1, 17) if l + w == 17 and l*l + w*w == 169}), [60])
print('ALL OK' if ok else 'SOME CHECKS FAILED')
