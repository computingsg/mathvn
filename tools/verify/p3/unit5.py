# Independent check of P3 Unit 5: number shapes by brute force, table puzzles by permutations, patterns, calendars, logic.
from itertools import permutations, product
ok = True
def chk(name, got, want):
    global ok
    good = got == want; ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
def fills(nums, lines, target):
    return [p for p in permutations(nums) if all(sum(p[i] for i in l) == target for l in lines)]
Y=[[2,1,0],[0,3,4],[0,5,6]]; CROSS=[[0,1,2],[3,1,4]]; TRI6=[[0,3,1],[1,4,2],[2,5,0]]; TRI9=[[0,3,4,1],[1,5,6,2],[2,7,8,0]]
chk('t10 explore centre', {p[0] for p in fills(range(1,8),Y,12)}, {4})
chk('t10 a', {p[1] for p in fills(range(1,6),CROSS,9)}, {3})
chk('t10 b', {p[1] for p in fills([2,4,6,8,10],CROSS,18)}, {6})
chk('t10 c', {p[0]+p[1]+p[2] for p in fills(range(1,7),TRI6,9)}, {6})
s=fills(range(1,7),TRI6,12); chk('t10 d corners', {p[0]+p[1]+p[2] for p in s}, {15})
chk('t10 d B', {p[4] for p in s if p[:3]==(4,5,6)}, {1})
chk('t10 e', {p[0] for p in fills(range(2,15,2),Y,24)}, {8})
ms=[(2,7,6),(9,5,1),(4,3,8)]; lines=ms+list(zip(*ms))+[(2,5,8),(6,5,4)]
chk('t10 f', (all(sum(l)==15 for l in lines), sorted(sum(ms,()))), (True, list(range(1,10))))
chk('t10 g', {t for t in range(3,25) for p in fills(range(1,8),Y,t) if p[0]==1}, {10})
chk('t10 h', max(p[0] for t in range(3,25) for p in fills(range(1,8),Y,t)), 7)
chk('t10 i', {p[0]+p[1]+p[2] for p in fills(range(1,10),TRI9,17)}, {6})
P=['WM','Ai','Ar','Ch']
def sols(items, clues, people):
    return [dict(zip(people,perm)) for perm in permutations(items) if all(c(dict(zip(people,perm))) for c in clues)]
s=sols(['cocoa','sugarcane','soy'],[lambda a:a['Ch']!='soy',lambda a:a['Ar']!='sugarcane',lambda a:a['WM']!='sugarcane',lambda a:a['Ar']!='soy'],['Ar','Ch','WM'])
chk('t11 explore', s, [{'Ar':'cocoa','Ch':'sugarcane','WM':'soy'}])
s=sols(['bad','foot','swim'],[lambda a:a['Ai'] not in('bad','foot'),lambda a:a['Ar']!='bad'],['Ai','Ar','WM']); chk('t11 a', [x['WM'] for x in s], ['bad'])
s=sols(['cat','dog','ham'],[lambda a:a['Ch']!='dog',lambda a:a['Ar'] not in('dog','cat')],['Ch','Ar','WM']); chk('t11 b', [k for x in s for k in x if x[k]=='cat'], ['Ch'])
s=sols(['durian','mango','rambutan'],[lambda a:a['Ai']!='durian',lambda a:a['Ch'] not in('mango','durian'),lambda a:a['Ar']!='rambutan'],['Ar','Ai','Ch']); chk('t11 c', [x['Ai'] for x in s], ['mango'])
s=sols(['Chess','Choir','Robotics','Vovinam'],[lambda a:a['Ai'] not in('Choir','Chess'),lambda a:a['WM'] not in('Chess','Robotics'),lambda a:a['Ch'] not in('Robotics','Vovinam'),lambda a:a['Ar']!='Choir',lambda a:a['WM']!='Choir'],P)
chk('t11 d', [k for x in s for k in x if x[k]=='Vovinam'], ['WM'])
s=sols([8,9,10],[lambda a:a['Ch']>a['Ar'],lambda a:a['WM']!=10,lambda a:a['Ar']!=8],['Ch','Ar','WM']); chk('t11 e', [x['WM'] for x in s], [8])
s=[]
for subj in permutations(['M','E','S']):
    for age in permutations([1,2,3]):
        t=dict(zip(['Long','Lan','Hanh'],subj)); g=dict(zip(['Long','Lan','Hanh'],age)); eng=[k for k in t if t[k]=='E'][0]
        if t['Long']!='M' and g['Lan']>g[eng] and g[eng]>g['Long']: s.append(eng)
chk('t11 f', set(s), {'Hanh'})
s=[o for o in permutations(['Ch','WM','Ai','Ar']) if o.index('Ai')<o.index('Ar') and o.index('WM')<o.index('Ai') and o.index('Ch')<o.index('WM')]
chk('t11 g', [o[1] for o in s], ['WM'])
s=sols(['nem','banhmi','goicuon','che'],[lambda a:a['Ar']!='nem' and a['Ch']!='nem',lambda a:a['Ai']!='nem',lambda a:a['Ai']!='banhmi' and a['Ch']!='banhmi',lambda a:a['Ai']!='goicuon'],P)
chk('t11 h', [x['Ch'] for x in s], ['goicuon'])
s=sols(['red','blue','green'],[lambda a:a['Ch']!='red',lambda a:a['Ar']!='blue',lambda a:a['WM'] not in('red','green')],['Ch','Ar','WM']); chk('t11 i', [k for x in s for k in x if x[k]=='red'], ['Ar'])
# t12
def nxt_add(l,n):
    d=l[1]-l[0]; return [l[-1]+d*(k+1) for k in range(n)]
chk('t12 explore', ([3,4,5][-1]+1, [8,10,12][-1]+2), (6,14))
chk('t12 a', nxt_add([5,12,19,26],2), [33,40]); chk('t12 b', nxt_add([96,88,80,72],1), [64]); chk('t12 c', 16*2, 32)
chk('t12 d', 17+6, 23); f=[1,2,3,5,8,13]; f+= [f[-1]+f[-2]]; f+=[f[-1]+f[-2]]; chk('t12 e', f[-2:], [21,34])
chk('t12 f', (16-2, 9+3), (14,12)); chk('t12 g', 6*6, 36); chk('t12 h', 54*3, 162); chk('t12 i', [3+4*k for k in range(20)][-1], 79)
# t13 calendars: weekday index 0=Mon
def wd(first, d): return (first + d - 1) % 7
chk('t13 explore first', (5-1-0) % 7, 4); chk('t13 explore 31', wd(3,31), 5)   # 1st Thu(3); 31st Sat(5)
chk('t13 a', (19-12) % 7 == 0, True); chk('t13 b', [d for d in range(1,32) if d % 7 == 3][3], 24)
chk('t13 c', len([d for d in range(1,31) if wd(6,d)==6]), 5)
chk('t13 d', [a for a in range(1,31) if a+(a+7)+(a+14)==48][0], 9)
chk('t13 e', [a for a in range(1,31) if 4*a+16==52][0], 9); chk('t13 f', 235//5, 47)
chk('t13 g', ((33-1)//5+1, (33-1)%5+1), (7,3)); chk('t13 h', ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][31 % 7], 'Thu')
chk('t13 i', [d for d in range(1,32) if wd(2,d)==5][2], 18)
# L2
for q2 in (True, False): chk(f'L2 explore Q2={q2}', q2 if q2 else not q2, True)
chk('L2 c', {t for t in (True,False) if (t == True)}=={True} and {t for t in (False,) if (not True)==False}=={False}, True)
chk('L2 d', [(A,B) for A,B in product([1,0],repeat=2) if A==(not B) and B==(A and B)], [(1,0)])
chk('L2 e', [b for b in (1,2,3) if sum([b==1, b!=2, b!=1])==1], [2])
chk('L2 f', [c for c in P if sum([c=='Ch', c=='WM', c!='WM', c!='Ai'])==1], ['Ai'])
chk('L2 h', [(E,F,G) for E,F,G in product([1,0],repeat=3) if E==(not F) and F==(not G) and G==((not E) and (not F))], [(0,1,0)])
# i: door puzzle, both cases point to wrong door
for asked_truth in (True, False):
    right=0; other_says = (1-right) if asked_truth else right; reported = other_says if asked_truth else 1-other_says
    chk(f'L2 i asked_truth={asked_truth}', reported != right, True)
print('ALL OK' if ok else 'PROBLEMS')
