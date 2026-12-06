# Independent check of every answer in js/content/p5/unit5.js (P5 Unit 5: Journey graphs, catching up).
from fractions import Fraction as F
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def pos(pts, t):   # distance at time t on a piecewise-linear graph
    for (t1, d1), (t2, d2) in zip(pts, pts[1:]):
        if t1 <= t <= t2: return F(d1) + (F(d2) - d1) * (F(t) - t1) / (F(t2) - t1)
HAFIZ = [(0, 0), (12, 2400), (18, 2400), (34, 0)]; LEO = [(0, 0), (20, 1600), (30, 1600), (40, 0)]; BUS = [(0, 0), (10, 8), (15, 8), (30, 14)]
print('--- p5t15')
chk('a', (18 - 12, 34), (6, 34)); chk('b', (F(2400, 12), F(2400, 16)), (200, 150))
sp = [F(d2 - d1, t2 - t1) for (t1, d1), (t2, d2) in zip(BUS, BUS[1:])]; chk('c', sp.index(max(sp)), 0)
chk('d', F(14) / F(1, 2), 28)
# e: brute force minute by minute (fractions) where sister catches Wei Ming
t = next(t for t in [F(k, 100) for k in range(801, 2001)] if 180 * (t - 8) >= 60 * t); chk('e', (t, 60 * t), (12, 720))
chk('e graph pt', 180 * (12 - 8), 720)
chk('f', (F(1500, 70 + 80), 70 + 80, (14 - 10) * 150), (10, 150, 600))
chk('g', sorted(t for t in [F(k, 4) for k in range(0, 161)] if pos(LEO, t) == 800), [10, 35])
t = next(t for t in [F(k, 100) for k in range(1001, 3001)] if 450 * (t - 10) >= 150 * t); chk('h', (t, 150 * t), (15, 2250))
# i: simulate back-and-forth walkway
def walk(va, vb, T, L=60):
    pa, da = F(0), 1; pb, db = F(L), -1; dt = F(1, 200); t = F(0); out = []; prev = pb - pa
    while t < T:
        t += dt; pa += da * va * dt; pb += db * vb * dt
        if pa >= L: pa = 2 * L - pa; da = -1
        if pa <= 0: pa = -pa; da = 1
        if pb >= L: pb = 2 * L - pb; db = -1
        if pb <= 0: pb = -pb; db = 1
        cur = pb - pa
        if (prev > 0 and cur <= 0) or (prev < 0 and cur >= 0): out.append((t, da != db))
        prev = cur
    return out
m = walk(F(3, 2), F(1), 100); chk('i', [(float(t), f) for t, f in m], [(24.0, True), (72.0, True)])
print('--- p5t16')
def catch(head, fast, slow): return F(head, fast - slow)
chk('explore', (catch(400, 250, 200), catch(800, 250, 200), catch(300, 160, 60)), (8, 16, 3))
chk('a', catch(5 * 60, 160, 60), 3); chk('c', catch(400, 220, 180), 10); chk('d', catch(1200, 250, 210), 30)
chk('e', (catch(120, 90, 70), 90 * catch(120, 90, 70)), (6, 540))
chk('f', (catch(150, 190, 160), catch(150 + 1200, 190, 160)), (5, 45))
chk('g', (catch(15 * 80, 200, 80), 200 * catch(1200, 200, 80)), (10, 2000))
# h: solve for motorcyclist speed v and gap g: g = 6(1000-v) = 10(800-v)
v = next(v for v in range(1, 1000) if 6 * (1000 - v) == 10 * (800 - v)); g = 6 * (1000 - v)
chk('h', next(b for b in range(v + 1, 3000) if 8 * (b - v) == g), 875)
chk('i', sum(1 for t in range(1, 46) if (240 - 200) * t % 400 == 0), 4)
from fractions import Fraction as _F
_D = 1; _b = [(vb, vw) for vb in [_F(k, 120) for k in range(1, 240)] for vw in [_F(k, 120) for k in range(1, 240)] if vb > vw and _D / (vb - vw) == 12 and _D / (vb + vw) == 4]
chk('j', [int(_D / vb) for vb, vw in _b], [6])
print('ALL OK' if ok else 'PROBLEMS FOUND')
