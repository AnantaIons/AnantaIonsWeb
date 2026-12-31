"""The still pictures of the board, in both themes.
   python3 stills.py d|l   writes mat_d/ or mat_l/ (hd0, hm0 and one s_* per division)"""
import os,sys,time
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
T=sys.argv[1]
exec(open(HERE+('light' if T=='l' else 'scene')+'.py').read()); exec(open(HERE+'finish.py').read())
O=HERE+'mat_'+T+'/'; os.makedirs(O,exist_ok=True)
def sz(w,h,spp,th=.05,b=5): setup(w,h,spp); S.cycles.max_bounces=b; S.cycles.adaptive_threshold=th
def go(n):
    if os.path.exists(O+n+'.png'): return
    t=time.time(); shot(O+n+'.png'); print('T',T,n,round(time.time()-t,1),flush=True)
sz(1920,1080,20); path(0); go('hd0')
sz(860,1600,18); path(0,True); go('hm0')
sz(1400,1050,18)
for k in('eng','dis','dig','des','com','res'): still(k); go('s_'+k)
print('ALLDONE',T,flush=True)
