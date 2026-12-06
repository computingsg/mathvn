# Independent check of P3 Unit 1 (decimals, fractions, binary).
from fractions import Fraction as Fr
from itertools import permutations
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
D = lambda s: Fr(s)
cmp = lambda a, b: '<' if a < b else '>' if a > b else '='
chk('t01 explore', sorted(['18.59', '18.61', '17.50'], key=D), ['17.50', '18.59', '18.61'])
chk('t01 b', [cmp(D(a), D(b)) for a, b in [('7.2', '7.6'), ('6.28', '5.9'), ('0.49', '0.53'), ('3.50', '3.5')]], ['<', '>', '<', '='])
chk('t01 c', max(['0.9', '0.85', '0.099', '0.8'], key=D), '0.9')
chk('t01 d', max([D('2.85'), D('3.5'), D('3.45')]), D('3.5'))
chk('t01 e', min(d for d in range(10) if D(f'5.{d}2') > D('5.46')), 5)
chk('t01 f', sorted(['4.09', '4.90', '4.19', '4.1'], key=D), ['4.09', '4.1', '4.19', '4.90'])
vals = [D(f'{a}.{b}{c}') for a, b, c in permutations('371')]
chk('t01 g', (max(vals), min(vals)), (D('7.31'), D('1.37')))
# h: assign 4 values to Mary, Ken, Hafiz, Nurul satisfying clues
w = ['3.8', '4.15', '3.94', '4.2']
sols = set()
for p in permutations(w):
    m, k, h, n = map(D, p)
    if m == max(map(D, w)) and k == min(map(D, w)) and h > n: sols.add(p[2])
chk('t01 h', sols, {'4.15'})
sols = [f'{a}.{b}{c}' for a in range(10) for b in range(10) for c in range(10) if len({a, b, c}) == 3 and D('8.9') < D(f'{a}.{b}{c}') < 9 and c == a - 6]
chk('t01 i', sols, ['8.92'])
chk('t02 b', [cmp(a, b) for a, b in [(Fr(3, 9), Fr(7, 9)), (Fr(1, 4), Fr(1, 9)), (Fr(5, 6), Fr(5, 8)), (Fr(4, 4), Fr(6, 6))]], ['<', '>', '>', '='])
chk('t02 c', max([Fr(2, 9), Fr(2, 3), Fr(2, 5), Fr(2, 7)]), Fr(2, 3))
chk('t02 d', max(k for k in range(0, 13) if Fr(k, 12) < Fr(7, 12)), 6)
chk('t02 e', min(k for k in range(1, 50) if Fr(5, k) < Fr(5, 9)), 10)
chk('t02 f', max([('Jun Jie', Fr(7, 10)), ('Siti', Fr(9, 10)), ('Ravi', Fr(6, 10))], key=lambda t: t[1])[0], 'Siti')
chk('t02 g', sorted([Fr(3, 8), Fr(3, 5), Fr(1, 8), Fr(7, 8)]), [Fr(1, 8), Fr(3, 8), Fr(3, 5), Fr(7, 8)])
chk('t02 h', max([('Mei Ling', Fr(5, 6)), ('Hafiz', Fr(7, 8)), ('Ken', Fr(4, 5))], key=lambda t: t[1])[0], 'Hafiz')
chk('t02 i', [cmp(a, b) for a, b in [(Fr(14, 15), Fr(16, 17)), (Fr(9, 10), Fr(99, 100)), (Fr(5, 6), Fr(6, 7))]], ['<', '<', '<'])
chk('L1 explore', (int('1101', 2), bin(13)[2:]), (13, '1101'))
chk('L1 a', int('1010', 2), 10)
chk('L1 b', (int('111', 2), int('1001', 2), int('10000', 2)), (7, 9, 16))
chk('L1 c', bin(6)[2:], '110')
chk('L1 d', bin(18)[2:], '10010')
chk('L1 e', (bin(25)[2:], bin(37)[2:]), ('11001', '100101'))
chk('L1 f', int('11111', 2), 31)
chk('L1 g', bin(int('111', 2) + 1)[2:], '1000')
chk('L1 h', bin(int('1011', 2) + int('110', 2))[2:], '10001')
chk('L1 i', [x for x in range(32) if [(x >> b) & 1 for b in range(5)] == [1, 0, 1, 0, 1]], [21])
print('ALL OK' if ok else 'PROBLEMS')
