# Independent check of every answer in js/content/p5/unit3.js (P5 Unit 3: Seeing Shapes).
from fractions import Fraction as F
from itertools import permutations
import math
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def area(pts):
    s = 0
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]): s += F(x1) * F(y2) - F(x2) * F(y1)
    return abs(s) / 2
def surf(cubes):
    S = set(cubes); return sum(1 for (x, y, z) in cubes for d in [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)] if (x+d[0], y+d[1], z+d[2]) not in S)
def box_s(l, w, h): return 2 * (l*w + w*h + l*h)
def best(n, dims):
    r = []
    for p in range(1, n+1):
        for q in range(1, n+1):
            if n % (p*q): continue
            for a, b, c in set(permutations(dims)): r.append(box_s(p*a, q*b, (n//(p*q))*c))
    return min(r)
print('--- p5t09')
# explore & d: rectangle in corner of right triangle with gaps t (top) and r (right): any width w works; check several
def corner(t, r):
    vals = set()
    for w in [F(1), F(3, 2), F(r) * F(6, 5), F(7)]:
        h = F(t) * r / w; vals.add(w * h)
        # check corner (w,h) lies on hypotenuse from (0, h+t) to (w+r, 0)
        a, b = h + t, w + r; assert w / b + h / a == 1
    return vals
chk('explore', corner(3, 5), {15}); chk('d', corner(4, 6), {24})
chk('a', area([(0,0),(10,0),(10,5),(6,5),(6,8),(0,8)]), 68)
chk('b', area([(0,0),(9,0),(12,6),(3,6)]), 54)
chk('c', area([(0,0),(6,0),(6,6),(4,6),(4,4),(2,4),(2,2),(0,2)]), 24)
chk('e', area([(20,60),(40,40),(20,0),(0,40)]), 1200)
chk('f', area([(0,0),(10,0),(6,4),(0,4)]), 32)
chk('f 45deg', (10-6) == 4, True)
chk('g', area([(3,0),(9,0),(12,3),(12,9),(9,12),(3,12),(0,9),(0,3)]), 126)
chk('h', area([(0,0),(6,2),(2,5)]), 13)
L = 12; sq1 = (L/2)**2; sq2 = (L*math.sqrt(2)/3)**2
chk('i', (sq1, round(sq2, 9)), (36, 32))
print('--- p5t10')
chk('explore flags', [area(t) for t in [[(0,0),(4,0),(1,3)],[(5,0),(9,0),(9.5,3)],[(10,0),(13,0),(11,3)]]], [6, 6, F(9,2)])
chk('explore squares', area([(0,0),(10,10),(16,6)]), 50)
chk('a', [n for n, t in zip('BCD', [[(5,0),(9,0),(9.5,3)],[(10,0),(13,0),(11,3)],[(13.4,0),(15.4,0),(14.2,3)]]) if area(t) == area([(0,0),(4,0),(1,3)])], ['B'])
chk('b', F(40, 2), 20)
chk('c', {area([(0,0),(12,0),(px,7)]) for px in range(0, 13)}, {42})
chk('d', area([(0,0),(8,8),(13,5)]), 32)
chk('e', F(30*40, 2) * 2 / 24, 50)
chk('f story', 60 - 30, 30)
chk('g', {area([(0,0),(12,0),(px,py)]) + area([(0,8),(12,8),(px,py)]) for px in range(1, 12) for py in range(1, 8)}, {48})
# h: B(0,0) C(12,0) A(3,7), D at 2/3 of BC, E midpoint of AD; scale areas to ABC=60
B, C, A = (0,0), (12,0), (3,7); D = (8, 0); E = (F(11,2), F(7,2))
k = F(60) / area([A, B, C]); chk('h', area([A, B, E]) * k, 20)
# i: trapezium, ABO vs DCO
A_, B_, C_, D_ = (2,4), (0,0), (10,0), (7,4); O = (F(14,3), F(8,3))
chk('i', area([A_, B_, O]) == area([D_, C_, O]), True)
print('--- p5t11')
stair = [(0,0,0),(1,0,0),(1,0,1),(2,0,0),(2,0,1),(2,0,2)]
chk('explore', surf(stair), 24)
chk('a', 6 * 144, 864); chk('b', surf([(0,0,0),(1,0,0)]) * 16, 160)
full = [(x,y,z) for x in range(3) for y in range(3) for z in range(3)]
chk('c', surf([c for c in full if c != (0,0,2)]) == surf(full), True)
chk('d', surf(stair) * 4, 96)
chk('e', min(range(4), key=lambda i: box_s(*[(1,1,12),(1,2,6),(1,3,4),(2,2,3)][i])), 3)
# f: cube 10 with 2x2 hole through; build with 1 cm voxels
cube10 = [(x,y,z) for x in range(10) for y in range(10) for z in range(10) if not (4 <= x < 6 and 4 <= z < 6)]
chk('f', surf(cube10), 672)
cube6 = [(x,y,z) for x in range(6) for y in range(6) for z in range(6) if not (2 <= x < 4 and 2 <= y < 4 and z >= 4)]
chk('g', surf(cube6), 232)
H = [[3,2,1],[2,1,1]]; c = [(x,y,z) for y,row in enumerate(H) for x,h in enumerate(row) for z in range(h)]
chk('h', surf(c) * 9, 306)
chk('i', surf([(x,y,z) for x in range(3) for y in range(3) for z in range(3) if [x,y,z].count(1) < 2]), 72)
print('--- p5L1')
chk('explore', (best(3,(8,5,2)), box_s(8,5,6), box_s(8,15,2), box_s(24,5,2)), (236, 236, 332, 356))
chk('a', best(2,(6,4,2)), 128); chk('c', 3 * box_s(8,5,2) - 236, 160)
chk('d', best(4,(5,5,5)), 400); chk('e', best(6,(3,3,3)), 198)
chk('f', best(8,(6,4,2)), 320); chk('g', best(4,(10,6,4)), 592)
print('ALL OK' if ok else 'PROBLEMS FOUND')
