# Independent check of P3 Unit 6: meeting / catching up by minute-by-minute simulation, overlaps, Josephus by simulation.
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def meet(d, a, b, delay_b=0):   # walkers towards each other; b starts delay_b minutes later; returns minutes after b starts
    t = 0; pa = 0; pb = d
    while pa < pb:
        t += 1; pa += a
        if t > delay_b: pb -= b
    return t - delay_b
def chase(gap, fast, slow):
    t = 0; pf = 0; ps = gap
    while pf < ps: t += 1; pf += fast; ps += slow
    return t
chk('t14 explore', (meet(800, 45, 55), 45 * 8), (8, 360))
chk('t14 a', meet(600, 40, 60), 6); chk('t14 b', (50 + 70) * 5, 600); chk('t14 c', meet(360, 25, 20), 8)
chk('t14 d', [b for b in range(1, 400) if meet(900, 100, b) == 4 and (100 + b) * 4 == 900], [125])
chk('t14 e', [d for d in range(0, 3000, 10) if d % 120 == 0 and (70 - 50) * (d // 120) == 240], [1440])
chk('t14 f', max(600, 400) // 5, 120); chk('t14 g', meet(920, 60, 40, 2), 8)
chk('t14 h', 150 * meet(600, 50, 50), 900); chk('t14 i', (70 + 50) * 2, 240)
chk('t15 explore', chase(60 * 5, 160, 60), 3)
chk('t15 a', chase(200, 80, 60), 10); chk('t15 b', (90 - 70) * 6, 120); chk('t15 c', chase(50 * 4, 70, 50), 10)
chk('t15 d', chase(30, 11, 1), 3); chk('t15 e', [f for f in range(41, 200) if chase(450, f, 40) == 15 and (f - 40) * 15 == 450], [70])
chk('t15 f', chase(400, 250, 200), 8)
t = chase(600, 260, 60); chk('t15 g', 10 + t, 13); chk('t15 h', 260 * t, 780)
chk('t15 i', sum(1 for m in range(1, 21) if (160 - 100) * m % 300 == 0), 4)
def line(lens, ov): return sum(lens) - ov * (len(lens) - 1)
chk('t16 explore', line([50] * 6, 5), 275); chk('t16 a', 5 - 1, 4); chk('t16 b', line([100, 100], 20), 180)
chk('t16 c', line([30] * 4, 3), 111); chk('t16 d', 40 + 45 - 70, 15); chk('t16 e', line([20] * 10, 2), 182)
chk('t16 f', [o for o in range(1, 30) if line([30] * 6, o) == 150], [6])
chk('t16 g', [n for n in range(1, 30) if line([25] * n, 5) == 185], [9]); chk('t16 h', 8 * 20 - 8 * 2, 144)
chk('t16 i', [o for o in range(1, 40) if 60 + 50 + 40 - 2 * o == 130], [10])
def jos(n, k=2):
    people = list(range(1, n + 1)); i = 0; order = []
    while len(people) > 1:
        i = (i + k - 1) % len(people); order.append(people.pop(i))
    return people[0], order
w, order = jos(10); chk('L3 explore', (w, order), (5, [2, 4, 6, 8, 10, 3, 7, 1, 9]))
w, order = jos(40); chk('L3 explore 40', w, 17)
chk('L3 a', jos(5)[0], 3); chk('L3 b', jos(6), (5, [2, 4, 6, 3, 1])); chk('L3 c', jos(8)[0], 1); chk('L3 d', jos(12)[0], 9)
chk('L3 e', jos(16)[0], 1); chk('L3 f', jos(25)[0], 19); chk('L3 g', jos(50)[0], 37)
chk('L3 h', [n for n in range(1, 16) if jos(n)[0] == 11], [13]); chk('L3 i', jos(6, 3), (1, [3, 6, 4, 2, 5]))
print('ALL OK' if ok else 'PROBLEMS')
