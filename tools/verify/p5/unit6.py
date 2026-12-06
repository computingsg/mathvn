# Independent check of every answer in js/content/p5/unit6.js (Draw a diagram; excess and shortage).
from fractions import Fraction as F
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
print('--- p5t17')
chk('a', F(1,2)+F(1,4)+F(1,8), F(7,8)); chk('b', 1-sum(F(1,2**k) for k in range(1,5)), F(1,16))
chk('c', sum(range(1,10,2)), 25); chk('d', sum(range(1,40,2)), 400)
chk('e', (20*3, 3*20, 23*23), (60, 60, 529)); chk('f', 51*51-50*50, 101); chk('g', 52*48-53*47, 5)
chk('h', sum(F(1,3**k) for k in range(1,5)), F(40,81)); chk('i', 2026**2-2025**2, 4051)
print('--- p5S2')
def solve(cond):  # brute force over (people, items)
    return [(n, m) for n in range(1, 200) for m in range(0, 2000) if cond(n, m)]
chk('explore', solve(lambda n,m: m == 28 and n == 5) != [], True)
chk('a', solve(lambda n,m: m == 4*n+6 and m == 6*n-4), [(5, 26)])
chk('b', solve(lambda n,m: m == 5*n+12 and m == 7*n+2), [(5, 37)])
chk('c', solve(lambda n,m: m == 8*n-10 and m == 6*n-2), [(4, 22)])
chk('d', solve(lambda n,m: m == 8*n+14 and m == 10*n-6), [(10, 94)])
chk('e', solve(lambda n,m: m == 4*n+3 and m == 5*(n-1)), [(8, 35)])
chk('f', solve(lambda n,m: m == 6*n+5 and m == 8*(n-1)+3), [(5, 35)])
chk('g', solve(lambda n,m: m == 40*n+10 and m == 45*n-20), [(6, 250)])
chk('h', solve(lambda n,m: n % 6 == 0 and m == 5*(n//2)+10 and m == 8*(n//3)+2), [(48, 130)])
print('ALL OK' if ok else 'SOME BAD')
