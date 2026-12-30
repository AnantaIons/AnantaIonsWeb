exec(open('scene.py').read())
import os,time
O='./final/'
def sz(w,h,spp,th=.05,b=5): setup(w,h,spp); S.cycles.max_bounces=b; S.cycles.adaptive_threshold=th
def go(n):
    if os.path.exists(O+n+'.png'): return
    t=time.time(); shot(O+n+'.png'); print('T',n,round(time.time()-t,1),flush=True)
sz(1400,1050,32)
for k in('eng','dig','dis','des','com','res'): still(k); go('s_'+k)
sz(1920,1080,28); path(0); go('hd0')
sz(860,1600,28); path(0,True); go('hm0')
ND,NM=44,36
def order(n):
    seen=[]
    for st in(8,4,2,1):
        for i in list(range(0,n,st))+[n-1]:
            if i not in seen: seen.append(i)
    return seen
sz(600,1116,10,.1,4)
for i in order(NM): path(i/(NM-1),True); go(f'm{i:02d}')
sz(1200,675,10,.1,4)
for i in order(ND): path(i/(ND-1)); go(f'd{i:02d}')
print('ALLDONE',flush=True)
