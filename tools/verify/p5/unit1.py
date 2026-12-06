# Independent check of every answer in js/content/p5/unit1.js (P5 Unit 1: whole part / decimal part).
from fractions import Fraction as Fr
from math import floor, ceil
W = lambda x: floor(x)
D = lambda x: x - floor(x)
ok = True
def chk(qid, got, stored):
    global ok
    good = (got == stored) if not isinstance(got, (list, tuple)) else list(got) == list(stored)
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {qid}: computed {got}  stored {stored}")

# a: which statements are true (indexes)
stmts = [W(Fr('6.8')) == 7, W(Fr('40.07')) == 40, W(Fr(5, 8)) == 0, D(Fr(9, 4)) == Fr('0.25'), D(Fr('0.384')) == Fr('0.3'), D(Fr(36)) == 0]
chk('a', [i for i, t in enumerate(stmts) if t], [1, 2, 3, 5])
# b: bánh bao (steamed buns)
chk('b', (W(Fr(75, 8)), 75 - 8 * W(Fr(75, 8)), D(Fr(75, 8)) * 8), (9, 3, 3))
# c
chk('c', (W(Fr('12.6') - Fr('4.9')), 3 * W(Fr('4.5')), W(Fr('2.75')) + D(Fr('2.75'))), (7, 12, Fr('2.75')))
# d
chk('d', (W(Fr('2.6') * 3), 3 * W(Fr('2.6'))), (7, 6))
# e: buses needed = ceil(230/45); option 1 ([230/45]+1) must equal it, others must not
need = ceil(Fr(230, 45))
opts = [W(Fr(230, 45)), W(Fr(230, 45)) + 1, round(230 / 45), D(Fr(230, 45)) * 45]
chk('e', [i for i, v in enumerate(opts) if v == need], [1])
# f: car park 09:40 -> 11:50, 6,000 đồng per 30 min or part
mins = (11 * 60 + 50) - (9 * 60 + 40)
chk('f', ceil(Fr(mins, 30)) * 6000, 30000)
# g: [x]=2,[y]=5 -> possible [x+y], brute force over hundredths
vals = {W(Fr(2) + Fr(i, 100) + Fr(5) + Fr(j, 100)) for i in range(100) for j in range(100)}
chk('g', (min(vals), max(vals)), (7, 8))
# h
chk('h', sum(W(Fr(4 * k, 7)) for k in range(1, 7)), 9)
# i: [x] + 2{x} = 7.4, search x = n + f with f in steps of 0.001 (exact fractions)
sols = [Fr(n) + Fr(f, 1000) for n in range(0, 20) for f in range(1000) if n + 2 * Fr(f, 1000) == Fr('7.4')]
chk('i', sols, [Fr('6.7'), Fr('7.2')])
# explore: 50 mooncakes, boxes of 6
chk('explore', (W(Fr(50, 6)), 50 - 6 * W(Fr(50, 6)), ceil(Fr(50, 6))), (8, 2, 9))
print('ALL OK' if ok else 'PROBLEMS FOUND')
