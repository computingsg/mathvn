# Independent check of every answer in js/content/p5/unit2.js (P5 Unit 2: Calculation Power).
from math import gcd, isqrt
ok = True
def chk(qid, got, stored):
    global ok
    good = got == stored; ok &= good
    print(f"{'OK ' if good else 'BAD'} {qid}: computed {got}  stored {stored}")
facs = lambda n: [d for d in range(1, n + 1) if n % d == 0]
def is_prime(n): return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))

print('--- p5t02 Factors and Multiples')
chk('explore 36', (facs(36), len(facs(36))), ([1, 2, 3, 4, 6, 9, 12, 18, 36], 9))
# a: 6x8=48 statements
st = [48 % 6 == 0 and 48 % 8 == 0, 8 % 48 == 0, 48 % 6 == 0 and 48 % 8 == 0, 6 % 48 == 0]
chk('a', [i for i, t in enumerate(st) if t], [0, 2])
chk('b', (40 // 2, 40 // 10, 40 // 5, len(facs(40))), (20, 4, 8, 8))
# c: "always true" statements tested on 1..200
st = [all(min(k * n for k in range(1, 5)) == n for n in range(1, 201)),
      all(all(f < n for f in facs(n)) for n in range(1, 201)),
      all(n % 1 == 0 for n in range(1, 201)),
      all(len(facs(a)) <= len(facs(b)) for a in range(1, 60) for b in range(a + 1, 60))]
chk('c', [i for i, t in enumerate(st) if t], [0, 2])
chk('d', [n for n in range(31, 60) if n % 6 == 0 and n % 8 == 0], [48])
chk('e', ([n for n in facs(45) if n % 3 == 0 and 10 < n < 40], [n for n in facs(48) if n % 6 == 0 and 20 < n < 40]), ([15], [24]))
N = 2 * 5 * 7
chk('f', (len(facs(N)), max(f for f in facs(N) if f < N)), (8, 35))
chk('g', sum(1 for d in facs(60) if d > 1 and 60 // d > 1), 10)
chk('h', sum(1 for n in range(1, 51) if len(facs(n)) % 2), 7)
chk('i', [n for n in range(31, 100) if n % 2 and len(facs(n)) == 3], [49])

print('--- p5t03 HCF and LCM')
from math import lcm
chk('explore', (gcd(42, 30), (42 // 6) * (30 // 6), lcm(42, 30), gcd(42, 30) * lcm(42, 30) == 42 * 30), (6, 35, 210, True))
chk('a', (gcd(12, 18), lcm(12, 18)), (6, 36))
chk('b', (gcd(45, 75), 45 // 15 + 75 // 15), (15, 8))
chk('c', (lcm(4, 6), gcd(24, 36), lcm(5, 8), gcd(20, 28)), (12, 12, 40, 4))
t = 6 * 60 + 30 + lcm(12, 15); chk('d', (t // 60, t % 60), (7, 30))
# e: brute force greatest prefects p: 62 = p*k + 2 (p > 2) and 45 + 3 = p*m
chk('e', max(p for p in range(3, 63) if 62 % p == 2 and 48 % p == 0), 12)
chk('f', min(n for n in range(1, 1000) if n % 3 == 2 and n % 4 == 3 and n % 5 == 4), 59)
chk('g', [n for n in range(51, 100) if n % 4 == 1 and n % 6 == 1 and n % 9 == 1], [73])
chk('h', [(x, y) for x in range(1, 80) for y in range(x, 80) if x + y == 80 and gcd(x, y) == 8 and lcm(x, y) == 168], [(24, 56)])
chk('i', sum(1 for s in range(0, 601) if s % 6 == 0 and s % 8 == 0 and s % 10 == 0), 6)

print('--- p5t04 Primes and composites')
P = [n for n in range(2, 200) if is_prime(n)]
chk('explore', ([n for n in range(1, 51) if is_prime(n)], is_prime(91), facs(13), facs(1)), ([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], False, [1, 13], [1]))
chk('a', [i for i, n in enumerate([21, 29, 39, 41, 51, 57]) if is_prime(n)], [1, 3])
pr = sum(1 for n in range(1, 31) if is_prime(n)); chk('b', (pr, 30 - pr - 1, 1), (10, 19, 1))
def two_primes(n): return [(a, n // a) for a in P if a * a <= n and n % a == 0 and is_prime(n // a)]
chk('c', (two_primes(26), two_primes(65), two_primes(91)), ([(2, 13)], [(5, 13)], [(7, 13)]))
chk('d', [(a, b) for a in P for b in P if a < b and a + b == 45], [(2, 43)])
chk('e', [(c, 125 // c) for c in range(1, 126) if 125 % c == 0 and is_prime(c) and len(facs(125 // c)) > 2], [(5, 25)])
chk('f', [a + b + c for a in P for b in P for c in P if a < b < c and a + b == 16 and b + c == 24], [29])
chk('g', sum(1 for n in range(60, 81) if is_prime(n)), 5)
chk('h', [(p, q) for p in P for q in P if 3 * p + 5 * q == 43], [(11, 2)])
# i: smallest M such that 8 primes <= M (repeats allowed) can sum to 200 (DP)
def can(M):
    ps = [p for p in P if p <= M]; reach = {0}
    for _ in range(8): reach = {r + p for r in reach for p in ps if r + p <= 200}
    return 200 in reach
chk('i', min(M for M in P if can(M) and M in P and any(True for _ in [0])), 29)

print('--- p5t05 Prime factorisation')
def pf(n):
    out=[]; d=2
    while d*d<=n:
        while n%d==0: out.append(d); n//=d
        d+=1
    if n>1: out.append(n)
    return out
chk('explore', (pf(1001), len(facs(360))), ([7, 11, 13], 24))
chk('a', pf(84), [2, 2, 3, 7])
chk('c', [(L, 91 // L) for L in range(2, 91) if 91 % L == 0 and L > 91 // L], [(13, 7)])
chk('d', len(facs(72)), 12)
chk('e', [n for n in range(1, 702) if n * (n + 1) == 702], [26])
chk('f', [a + b + c for a in range(2, 106) for b in range(a + 1, 106) for c in range(b + 1, 106) if a * b * c == 105], [15])
chk('g', min(n for n in range(1, 1000) if len(facs(n)) == 6), 12)
chk('h', min(k for k in range(1, 100) if isqrt(72 * k) ** 2 == 72 * k), 2)
from math import factorial
f20 = str(factorial(20)); chk('i', len(f20) - len(f20.rstrip('0')), 4)
print('--- p5t06 Divisibility')
chk('explore', [n for n in range(10000, 100000) if str(n)[1:4] == '679' and n % 72 == 0], [36792]); chk('explore grams per bag', 36792 // 72, 511)
chk('a', [i for i, n in enumerate([4572, 3681, 9098, 7245, 6312]) if n % 9 == 0], [0, 1, 3])
chk('b', [d for d in range(10) if int(f'37{d}4') % 9 == 0], [4])
chk('c', [i for i, n in enumerate([5318, 7524, 2036, 9142, 6100]) if n % 4 == 0], [1, 2, 4])
chk('d', [i for i, n in enumerate([7392, 4851, 6251, 90827]) if n % 11 == 0], [0, 1, 3])
from itertools import permutations
chk('e', max(int(''.join(p)) for p in permutations('0357') if p[0] != '0' and int(''.join(p)) % 15 == 0), 7530)
chk('f', sum(1 for n in range(1, 201) if n % 6 == 0 and n % 4), 17)
chk('g', all(int(f'{n}{n}') % m == 0 for n in range(100, 1000) for m in (7, 11, 13, 1001)), True)
chk('h', max(int(f'4{a}32{b}') for a in range(10) for b in range(10) if int(f'4{a}32{b}') % 36 == 0), 49320)
chk('i', sum(1 for n in range(100, 1000) if n % 9 == 0 and (n // 10) % 13 == 0), 7)
print('--- p5t07 Decimal shortcuts')
from fractions import Fraction as Fr
F = Fr
chk('explore', (8 * F('4.25') + 2 * F('4.25'), F('0.125') * 72, F('9.9') * F('7.4') + F('0.74'), F('6.25') * F('4.37') + F('62.5') * F('0.563')), (F('42.5'), 9, 74, F('62.5')))
chk('a', (F('0.25') * F('3.7') * 4, F('1.25') * F('2.3') * 8), (F('3.7'), 23))
chk('b (đồng)', F('4.6') * 73000 + F('4.6') * 27000, 460000)
chk('c', F('0.125') * 72, 9)
chk('d', F('1.25') * F('3.2') * F('2.5'), 10)
chk('e', F('9.9') * F('7.4') + F('0.74'), 74)
chk('f (m of ribbon)', 25 * F('3.99'), F('99.75'))
chk('g', F('6.25') * F('4.37') + F('62.5') * F('0.563'), F('62.5'))
chk('h', sum(F(11 * k, 10) for k in range(1, 10)), F('49.5'))
chk('i', F('4.8') * F('7.25') + F('0.48') * F('37.5') - F('2.4') * 2, 48)
print('--- p5t08 Defined operations')
chk('explore', (2*6-4+5, 2*4-6+5, 2*6-(2*3-4+5)+5, [x for x in range(50) if 2*x-3+5 == 20], 4+5+6), (13, 7, 10, [9], 15))
chk('a', 3*7-2*4, 13); chk('b', 6*5-(6+5), 19); chk('c', (2*5+2, 2*2+5), (12, 9))
chk('d', (2*3+1)*4+1, 29); chk('e', [x for x in range(100) if 3*x-5+1 == 23], [9])
tri = lambda a, b: sum(range(a, a + b)); chk('f', (tri(10, 4), [x for x in range(100) if tri(x, 4) == 50]), (46, [11]))
chk('g', min(max(F('2.5'), F('1.9')), min(3, F('2.2'))), F('2.2'))
op = lambda a, b: a*b+a+b; chk('h', (op(op(1, 2), 3), [x for x in range(100) if op(x, x) == 35]), (23, [5]))
m = lambda a, b: F(a + b, 2); chk('i', m(1, m(2, m(3, 5))), 2)
print('--- p5S1 Fibonacci')
def ways(n, k=2):
    w=[1]+[0]*n
    for i in range(1,n+1): w[i]=sum(w[i-j] for j in range(1,k+1) if i-j>=0)
    return w[n]
fib=[1,1]
while len(fib)<40: fib.append(fib[-1]+fib[-2])
chk('explore', [ways(n) for n in range(1,11)], [1,2,3,5,8,13,21,34,55,89])
chk('a', fib[7:10], [21,34,55]); chk('b', ways(6), 13)
chk('c', [i for i,n in enumerate([21,40,89,100,144]) if n in fib], [0,2,4])
chk('d', ways(12), 233); chk('e', ways(8), 34); chk('f', sum(1 for x in fib[:30] if x%2==0), 10)
chk('g', ways(6,3), 24)
# h: count paths 0->10 avoiding step 5 by brute force
from itertools import product
def paths(n, banned):
    cnt=0
    def go(p):
        nonlocal cnt
        if p==n: cnt+=1; return
        for s in (1,2):
            q=p+s
            if q<=n and q not in banned: go(q)
    go(0); return cnt
chk('h', paths(10,{5}), 25)
chk('i', (sum(fib[:10]), fib[11]), (143, 144))
print('ALL OK' if ok else 'PROBLEMS FOUND')
