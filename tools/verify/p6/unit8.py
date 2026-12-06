# Independent brute-force check of P6 Unit 8 (biggest and smallest).
from itertools import combinations, permutations
from math import prod
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
chk('explore max area', max(l * (18 - l) for l in range(1, 18)), 81)
chk('explore fence', (min(2 * (a + 36 // a) for a in range(1, 37) if 36 % a == 0), max(2 * (a + 36 // a) for a in range(1, 37) if 36 % a == 0)), (24, 74))
chk('a', max(a * (20 - a) for a in range(0, 21)), 100)
chk('b', (max(l * (20 - l) for l in range(1, 20)), min(l * (20 - l) for l in range(1, 20))), (100, 19))
chk('c', max(max(c) for c in combinations(range(1, 31), 5) if sum(c) == 30), 20)
pairs = [(a, 840 // a) for a in range(1, 841) if 840 % a == 0]
chk('d', (max(a + b for a, b in pairs), min(a + b for a, b in pairs)), (841, 58))
# e: smallest k such that every multiset draw of k from (5,7,9) has 3 of a colour
def worst(k):
    return all(max(r, b, g) >= 3 for r in range(6) for b in range(8) for g in range(10) if r + b + g == k)
chk('e', min(k for k in range(1, 22) if worst(k)), 7)
chk('f', min(max(c) for c in combinations(range(1, 60), 6) if sum(c) == 60), 13)
chk('g', max(int(''.join(p[:3])) * int(''.join(p[3:])) for p in permutations('134689')), 812083)
chk('h', 4 * min(a + b + 2520 // (a * b) for a in range(1, 2521) for b in range(1, 2521) if 2520 % a == 0 and (2520 // a) % b == 0), 164)
def parts(n, m=1):
    if n == 0: yield []; return
    for k in range(m, n + 1):
        for r in parts(n - k, k): yield [k] + r
chk('i', max(prod(p) for p in parts(10)), 36)
print('ALL OK' if ok else 'PROBLEMS')
