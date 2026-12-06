# Independent check of P3 Unit 4: perimeters and areas computed from polygon coordinates / unit grids.
ok = True
def chk(name, got, want):
    global ok
    good = abs(got - want) < 1e-9; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def per(p): return sum(abs(p[i][0]-p[(i+1)%len(p)][0]) + abs(p[i][1]-p[(i+1)%len(p)][1]) for i in range(len(p)))
def area(p): return abs(sum(p[i][0]*p[(i+1)%len(p)][1] - p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p))))/2
def cells(rs):  # union of axis rectangles (integer, or half-integer scaled) -> set of unit cells
    s=set()
    for x,y,w,h in rs:
        for i in range(int(x*2), int((x+w)*2)):
            for j in range(int(y*2), int((y+h)*2)): s.add((i,j))
    return s
def uper(s): return sum(((i+di,j+dj) not in s) for i,j in s for di,dj in ((1,0),(-1,0),(0,1),(0,-1)))/2
chk('t08 explore', per([[0,0],[9,0],[9,2],[6,2],[6,4],[3,4],[3,6],[0,6]]), 30)
chk('t08 a', per([[0,0],[8,0],[8,3],[5,3],[5,6],[0,6]]), 28)
chk('t08 b', per([[0,0],[12,0],[12,3],[8,3],[8,6],[4,6],[4,9],[0,9]]), 42)
chk('t08 c', per([[2,0],[4,0],[4,2],[6,2],[6,4],[4,4],[4,6],[2,6],[2,4],[0,4],[0,2],[2,2]]), 24)
chk('t08 d', per([[0,0],[10,0],[10,6],[7,6],[7,3],[3,3],[3,6],[0,6]]), 38)
# e: tiles L=5; 2L = 5W -> W=2; check the drawn tiles all are 5x2 and tile a 10x9 rectangle
L=5; W=2*L/5; tiles=[(0,7,5,2),(5,7,5,2)]+[(2*k,2,2,5) for k in range(5)]+[(0,0,5,2),(5,0,5,2)]
assert all(sorted((w,h))==[W,L] for _,_,w,h in tiles) and len(cells(tiles))==10*9*4
chk('t08 e', 2*(10+9), 38)
chk('t08 f', uper(cells([(0,8,8,3),(2.5,0,3,8)])), 38)
chk('t08 g chloe', uper(cells([(0,0,6,6)]) - cells([(4,4,2,2)])), 24)
chk('t08 g arjun', uper(cells([(0,0,6,6)]) - cells([(2,4,2,2)])), 28)
# h: long = 2 short, 2(long+short)=18
for s in range(1,20):
    if 2*(2*s+s)==18: chk('t08 h', 2*(2*s + (s+2*s)), 30)
chk('t08 i', per([[0,0],[14,0],[14,5],[11,5],[11,10],[7,10],[7,7],[4,7],[4,10],[0,10]]), 54)
chk('t09 explore', 10*6-3*2, 54); chk('t09 explore cut', 7*6+3*4, 54)
chk('t09 a', area([[0,0],[9,0],[9,4],[5,4],[5,7],[0,7]]), 51)
chk('t09 b', len(cells([(0,5,10,3),(3,0,4,5)]))/4, 50)
chk('t09 c', area([[0,0],[10,0],[10,6],[7,6],[7,3],[3,3],[3,6],[0,6]]), 48)
big=cells([(3,0,8,8)]); small=cells([(0,6,5,5)])
chk('t09 d', (len(big-small)-len(small-big))/4, 39)
chk('t09 e', (len(cells([(0,0,12,8)]))-len(cells([(1,1,10,6)])))/4, 36)
chk('t09 f', 4*6, 24); chk('t09 g', 9*(40/5), 72)
big=cells([(0,0,9,6)]); small=cells([(6,4,7,4)])
chk('t09 h', (len(big-small)-len(small-big))/4, 26)
chk('t09 i', len(cells([(0,0,10,10)]) - cells([(0,4,10,1),(6,0,1,10)]))/4, 81)
print('ALL OK' if ok else 'PROBLEMS')
