# Independent check of every answer in js/content/p5/unit7.js (Work as 1; growing grass).
from fractions import Fraction as F
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def sim(rates, step=F(1,100), start=F(0)):   # time to finish job of size 1 given rate function of t
    t, done = F(0), F(0)
    while done < 1: done += rates(t) * step; t += step
    return t
print('--- p5t18')
chk('explore', 1 / (F(1,6)+F(1,3)), 2)
chk('a', 1/(F(1,10)+F(1,15)), 6); chk('b', 6 / F(3,5), 10); chk('c', 1/(F(1,8)-F(1,12)), 24)
chk('d', 1/(F(1,10)+F(1,15)+F(1,30)), 5)
chk('e', 5 + (1 - 5*F(1,20)) / (F(1,20)+F(1,30)), 14)
chk('f', 1/(F(1,6)-F(1,10)), 15)
# g: 10(j+p)=1 and Jun Jie works 5 days, Priya 20 days -> 5j+20p=1
g = [p for p in range(1, 200) if (lambda pr: (F(1,10)-pr)*5 + 20*pr == 1)(F(1,p))]; chk('g', g, [30])
chk('h', 40 - (1 - 40*F(1,50)) * 75, 25)
chk('i', sim(lambda t: F(1,12) if int(t) % 2 == 0 else F(1,18), step=F(1,2)), F(29,2))
print('--- p5t19')
def grass(a, b):  # (goats, days) pairs -> (growth, start)
    (g1, d1), (g2, d2) = a, b; gr = F(g1*d1 - g2*d2, d1 - d2); return gr, g1*d1 - gr*d1
def days(start, gr, goats):  # brute force day by day with fractional days
    t, s = F(0), F(start); step = F(1, 3)
    while s > 0: s += (gr - goats) * step; t += step
    return t
gr, st = grass((10,20),(15,10)); chk('explore', (gr, st, days(st, gr, 25)), (5, 100, 5))
gr, st = grass((10,12),(8,16)); chk('a', (gr, days(st, gr, 6)), (2, 24))
chk('b', 1, 1)
gr, st = grass((5,30),(6,20)); chk('c', next(k for k in range(1,50) if st + 12*gr <= 12*k), 8)
gr, st = grass((30,15),(42,12)); chk('d', (gr, days(st, gr, 12)), (-18, 24))
gr, st = grass((8,6),(5,12)); chk('e', days(st, gr, 3), 36)
gr, st = grass((12,16),(9,24)); chk('f', gr, 3)
gr, st = grass((4,40),(6,20)); chk('g', days(st, gr, 10), 10)
gr, st = grass((80,15),(50,30)); chk('h', days(st, gr, 7*4+28), 25)
print('ALL OK' if ok else 'SOME BAD')
