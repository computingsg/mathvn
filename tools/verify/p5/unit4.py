# Independent check of every answer in js/content/p5/unit4.js (P5 Unit 4: Logical Thinking).
from functools import lru_cache
ok = True
def chk(q, got, stored):
    global ok
    g = got == stored; ok &= g; print(f"{'OK ' if g else 'BAD'} {q}: computed {got}  stored {stored}")
def spread(start, target, per=1):   # rounds until (people told) >= target; each knower recruits `per` per round
    know, r = start, 0
    while know - start < target: know += know * per; r += 1
    return r
print('--- p5t12')
chk('explore', spread(1, 30), 5)
chk('a', (2**4 - 1, 2**6 - 1), (15, 63))
chk('b', spread(1, 50), 6); chk('c', 1, 1)
chk('d', spread(2, 60), 5); chk('e', spread(1, 20) * 3, 15)
n, c = 0, 1
while c < 64: c *= 2; n += 1
chk('f', n * 30 / 60, 3)
chk('g', spread(2, 98) * 2, 12)   # all 100 tablets have it: 98 new
w, m = 0, 3
while m < 500: m *= 2; w += 1
chk('h', w, 8)
mi, p = 1, 1
while p < 500: p *= 3; mi += 1
chk('i', mi, 7)
print('--- p5t13 (game solver: True = player to move wins)')
def win_take(n, lo, hi, last_wins=True):
    @lru_cache(None)
    def W(k):
        if k == 0: return not last_wins   # no move: previous player took the last one
        return any(not W(k - t) for t in range(lo, hi + 1) if t <= k)
    return W
W = win_take(30, 1, 3); chk('explore first move', [t for t in (1, 2, 3) if not W(30 - t)], [2])
W = win_take(25, 1, 3); chk('a', [t for t in (1, 2, 3) if not W(25 - t)], [1])
W = win_take(40, 1, 4); chk('b first player wins?', W(40), False)
# c: race to 30 saying 1-3 numbers: same as taking 1-3 from 30
W = win_take(30, 1, 3); chk('c', [t for t in (1, 2, 3) if not W(30 - t)], [2])
W = win_take(21, 1, 3, last_wins=False); chk('d first player wins?', W(21), False)
W = win_take(50, 1, 6); chk('e', [t for t in range(1, 7) if not W(50 - t)], [1])
@lru_cache(None)
def nim(a, b):
    if a == 0 and b == 0: return False
    return any(not nim(a - t, b) for t in range(1, a + 1)) or any(not nim(a, b - t) for t in range(1, b + 1))
chk('f', [(t, 31) for t in range(1, 32) if not nim(23, 31 - t)] + [(t, 23) for t in range(1, 24) if not nim(23 - t, 31)], [(8, 31)])
# g: stones 1..50, landing on 50 loses: position k = stone you are on; moves to k+1..k+3 <= 50; moving onto 50 loses
@lru_cache(None)
def hop(k):  # True if player to move (standing on k) can force a win
    moves = [k + t for t in (1, 2, 3) if k + t <= 50]
    return any(m != 50 and not hop(m) for m in moves)
chk('g', [t for t in (1, 2, 3) if not hop(t)], [1])
W = win_take(50, 1, 4, last_wins=False); chk('h', [t for t in range(1, 5) if not W(50 - t)], [4])
@lru_cache(None)
def king(a, b):
    if a == 0 and b == 0: return False
    return any(not king(a - x, b - y) for x, y in [(1, 0), (0, 1), (1, 1)] if a - x >= 0 and b - y >= 0)
chk('i first player wins?', king(4, 4), False)
print('--- p5t14')
seats = lambda n: 4 * n + 4
chk('explore', (seats(1), seats(2), seats(3), seats(15), [n for n in range(1, 50) if seats(n) == 100]), (8, 12, 16, 64, [24]))
chk('a', 3 * 10 + 1, 31); chk('b', seats(20), 84); chk('c', 5 * 8 + 1, 41)
chk('d', min(n for n in range(1, 50) if seats(n) >= 60), 14)
chk('e', sum(range(1, 11)), 55)
chk('f', ((10 + 2) ** 2 - 100, (10 + 2) ** 2), (44, 144))
chk('g', sum(range(1, 16, 2)), 64)
chk('h', (3 * 20 + 1, [n for n in range(1, 100) if 3 * n + 1 == 100]), (61, [33]))
grid = lambda n: 2 * n * (n + 1); chk('i', (grid(1), grid(2), grid(5)), (4, 12, 60))
print('--- p5L2 (fewest weighings by search)')
@lru_cache(None)
def need(n):   # fewest weighings guaranteed to find the 1 light item among n
    if n <= 1: return 0
    return 1 + min(max(need(k), need(n - 2 * k)) for k in range(1, n // 2 + 1))
def most(w): return max(n for n in range(1, 400) if need(n) <= w)
chk('explore', need(9), 2); chk('a', need(27), 3); chk('b', most(2), 9)
chk('c', min(range(1, 5), key=lambda k: (max(need(k), need(9 - 2 * k)), k != 3)), 3)
chk('d', need(12), 3); chk('e', (4, need(4)), (4, 2)); chk('f', need(80), 4); chk('g', most(4), 81)
chk('h', need(100), 5); chk('i', (max(need(3), need(2)) + 1, max(need(2), need(4)) + 1), (2, 3))
print('ALL OK' if ok else 'PROBLEMS FOUND')
