"""Two scenes for the use cases on the Displays page, seen straight on, with empty boards that the
   page fills with live LED messages: one shop front at four times of the day, and a school corridor.
   python3 days.py <out dir> [draft] [name ...]   also writes days.json: where each board sits, in % of the picture."""
import sys,os
_a=sys.argv[:]; sys.argv=[_a[0],_a[1]]+[x for x in _a[2:]]
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'props.py').read().split("PARTS={")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))+'/'",""))
import json
from bpy_extras.object_utils import world_to_camera_view as wv
RECT={}
def blank(key,w,asp,x,y,z,glow=10,col=(1,.62,.28)):
    h=w/asp; box(x,y+.07,z-h/2-.055,w+.11,.14,h+.11,DARKM,.02); box(x,y-.004,z-h/2,w,.01,h,EPOXY,0)
    if glow: l=bpy.data.lights.new('s','AREA'); l.shape='RECTANGLE'; l.size=w; l.size_y=h; l.energy=glow*w; l.color=col; o=link(bpy.data.objects.new('s',l)); o.location=(x,y-.18,z); o.rotation_euler=(math.radians(62),0,0)
    RECT[key]=[(x-w/2,y-.01,z+h/2),(x+w/2,y-.01,z-h/2)]
def sky(lo,hi,k):
    w=bpy.data.worlds.new('sky'); S.world=w; w.use_nodes=True; n=w.node_tree.nodes; L=w.node_tree.links; bg=n['Background']; tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); rp=n.new('ShaderNodeValToRGB')
    rp.color_ramp.elements[0].position=.02; rp.color_ramp.elements[0].color=(*lo,1); rp.color_ramp.elements[1].position=.17; rp.color_ramp.elements[1].color=(*hi,1)
    L.new(tc.outputs['Generated'],sp.inputs[0]); L.new(sp.outputs['Z'],rp.inputs[0]); L.new(rp.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=k
def sun(az,el,e,c,soft=.02):
    l=bpy.data.lights.new('sun','SUN'); l.energy=e; l.color=c; l.angle=soft; o=link(bpy.data.objects.new('sun',l)); a,b=math.radians(az),math.radians(el); d=Vector((math.cos(b)*math.cos(a),math.cos(b)*math.sin(a),math.sin(b))); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
PLAS=mat('plas',(.50,.36,.25),0,.8); PLAS2=mat('plas2',(.26,.20,.16),0,.8); DADO=mat('dado',(.20,.085,.05),0,.55); CREAM=mat('cream',(.62,.52,.40),0,.75); SHUT=mat('shut',(.16,.15,.14),.7,.45); WOOD=mat('wood',(.23,.105,.045),0,.42,coat=.3)
LEAF=mat('leaf',(.045,.11,.04),0,.6); CLAY=mat('clay',(.42,.16,.08),0,.75); PAVE=mat('pave',(.20,.18,.16),0,.75); WET=mat('wet',(.075,.068,.062),0,.33,coat=.35); TILE=mat('tile',(.30,.25,.20),0,.16,coat=.5); BAGS=[mat('b%d'%i,c,0,.7) for i,c in enumerate([(.45,.13,.06),(.05,.12,.16),(.55,.33,.07),(.07,.13,.07)])]
def lit(k): return mat('lit%s'%k,(1,.75,.5),0,.5,emit=(1,.62,.32),es=k)
def shutter(x,w,y=.12):
    [box(x,y,.12+i*.105,w,.05,.095,SHUT,.012) for i in range(17)]; box(x,y-.03,.08,w,.06,.06,DARKM,.01); box(x,y-.05,.98,.16,.03,.05,STEEL,.01)
def shopday(when):
    K={'morning':dict(sky=((.98,.80,.62),(.36,.50,.70),.62),sun=(-128,24,3.4,(1,.80,.58)),inn=1.1,glow=3),
       'noon':dict(sky=((.80,.84,.90),(.24,.42,.72),.80),sun=(-112,48,4.6,(1,.93,.82)),inn=1.0,glow=2),
       'evening':dict(sky=((.95,.46,.26),(.20,.17,.30),.42),sun=(-40,11,1.1,(1,.56,.32)),inn=1.8,glow=8),
       'night':dict(sky=((.020,.016,.016),(.006,.007,.012),1),sun=None,inn=2.4,glow=13)}[when]; W=lit(K['inn'])
    box(0,-7,-.3,60,16,.3,WET,0); box(0,-.72,0,60,1.5,.10,PAVE,.02); [box(-9+i*.9,-.72,.10,.012,1.5,.003,EPOXY,0) for i in range(21)]
    rr=random.Random(4)
    for i in range(11): x=-11+i*2.2; h=rr.uniform(3.6,6.4); box(x,7+rr.uniform(0,2),0,2.0,1.6,h,PLAS2,0); (windows(x-.7,6.1,.9,4,int((h-1)/.5),.45,.5,.17,.24,.3 if when in('evening','night') else 0,i+3) if when in('evening','night') else None)
    # our shop
    for s in(-1,1): box(s*2.72,.55,0,.36,1.3,3.72,PLAS,.02)
    box(0,.75,1.72,5.2,.9,2.0,PLAS,.02); box(0,.55,3.66,5.9,1.4,.16,CREAM,.02); box(0,.75,3.82,5.3,.9,.34,PLAS,.02); box(0,.75,4.16,5.5,1.0,.06,CREAM,.01); box(0,-.36,1.60,5.3,.95,.07,COPPER,.015); [box(-2.6+i*.4,-.36,1.54,.03,.95,.06,DARKM,0) for i in range(14)]
    box(0,.95,.10,5.1,.03,1.5,W,0); box(0,.55,.08,5.1,1.0,.04,TILE,0)
    for s in(-1,1):
        box(s*1.55,.20,.10,1.95,.42,.62,WOOD,.02); box(s*1.55,.16,.72,2.0,.50,.035,GOLD,.008)
        for j in range(3): box(s*1.55,.80,.86+j*.24,1.9,.22,.02,WOOD,0); [cyl(s*1.55-.86+i*.172,.76,.88+j*.24,.058,.13,(GOLD,COPPER,CREAM,CLAY,PATINA)[(i*3+j)%5],.01,20) for i in range(11)]
        for i in range(5): b=sphere(s*1.55-.76+i*.38,.14,.80,.12,(CLAY,GOLD,CREAM,COPPER,CLAY)[i],20); cyl(s*1.55-.76+i*.38,.14,.755,.15,.03,STEEL,.006,28)
        cyl(s*2.72,-.62,.10,.20,.34,CLAY,.02,32); [sphere(s*2.72+.13*math.cos(k*1.3),-.62+.13*math.sin(k*1.3),.58+.10*(k%3),.17,LEAF,14) for k in range(8)]
        # neighbours
        x=s*4.72; box(x,.75,0,3.6,1.3,3.1,PLAS2,.02); shutter(x,2.5); box(x,-.2,1.98,2.9,.6,.05,SHUT,.01); box(x,.08,2.12,2.6,.05,.5,FACE2,.01); box(s*8.3,.95,0,3.4,1.5,4.0,PLAS2,.02); windows(s*8.3-1.0,.17,1.4,3,3,.8,.8,.42,.5,.4 if when!='noon' else 0,9)
    blank('shop',4.75,4,0,.24,2.66,K['glow'])
    if when in('evening','night'):
        for i in range(27): x=-2.55+i*5.1/26; sphere(x,-.84,1.50-.09*abs(math.sin(i*math.pi/6.5)),.03,GLOW,10)
        area((0,-.1,1.5),(0,.2,.4),4.6,.4,38,(1,.66,.36))
    sky(*K['sky'])
    if K['sun']: sun(*K['sun'])
    else: nlight()
    aim((0,0,1.98),-90,1.2,12.1,50)
def corridor():
    box(0,-4,-.2,30,10,.2,TILE,0); [box(-8+i*.8,-4,.0,.012,10,.002,DARKM,0) for i in range(21)]; [box(0,-.4-i*.8,.0,20,.012,.002,DARKM,0) for i in range(8)]
    box(0,.6,0,30,1.0,4.2,CREAM,0); box(0,.09,0,30,.03,1.12,DADO,0); box(0,.075,1.12,30,.04,.035,WOOD,.005)
    for s in(-1,1):
        x=s*3.02; box(x,.05,0,1.34,.12,2.32,WOOD,.015); box(x,-.02,0,1.12,.05,2.18,DADO,.01); box(x,-.055,1.28,.74,.02,.62,lit(1.5),0); box(x,-.065,1.28,.03,.03,.62,WOOD,0); box(x+s*.44,-.08,1.02,.04,.08,.16,GOLD,.01); blank('ab'[(s+1)//2],1.62,6,x,-.0,2.62,5)
        box(s*4.75,-.02,1.35,1.5,.05,1.15,DARKM,.01); box(s*4.75,-.05,1.41,1.38,.02,1.03,lit(1.0),0); [box(s*4.75-.35+i*.35,-.065,1.41,.02,.02,1.03,DARKM,0) for i in range(3)]
    blank('notice',3.45,3,0,.0,2.22,9)
    box(0,-.42,.42,3.3,.42,.05,WOOD,.015); [box(x,-.42,0,.05,.36,.42,DARKM,.01) for x in(-1.45,0,1.45)]
    for i,(x,h) in enumerate(((-1.15,.40),(-.72,.36),(.35,.42),(1.02,.37))): box(x,-.40,.47,.31,.20,h,BAGS[i],.07); box(x,-.52,.52,.22,.07,h*.45,BAGS[i],.03); tube([(x-.06,-.40,.47+h-.01),(x-.05,-.40,.47+h+.06),(x+.05,-.40,.47+h+.06),(x+.06,-.40,.47+h-.01)],.012,DARKM,res=6)
    cyl(1.98,-.10,.62,.075,.36,mat('ext',(.55,.05,.03),0,.3,coat=.5),.02,32); cyl(1.98,-.10,.98,.03,.07,DARKM,.005,20)
    sky((.05,.045,.04),(.05,.045,.04),1); area((0,-3.2,4.6),(0,0,1.4),9,1.2,250,(1,.86,.70)); area((-7,-5,3.2),(0,0,1.2),2,3,190,(1,.80,.60)); area((6,-6,3),(0,0,1.4),3,3,90,(.8,.88,1)); aim((0,0,1.72),-90,1.0,12.2,50)
LAWN=mat('lawn',(.035,.07,.022),0,.85); BRICK=mat('brick',(.30,.135,.085),0,.8); STONE=mat('stone',(.55,.46,.36),0,.75)
def tree(x,y,h=2.2,k=1.0,seed=1):
    rr=random.Random(seed); cyl(x,y,0,.09*k,h*.62,WOOD,.01,16)
    for i in range(16): a=rr.uniform(0,6.28); d=rr.uniform(0,.62)*k; sphere(x+d*math.cos(a),y+d*math.sin(a),h*.62+rr.uniform(.0,.95)*k,rr.uniform(.30,.46)*k,LEAF,14)
def quad():          # college front at dusk: a big board on the building, two on posts beside the path
    box(0,-3,-.2,40,14,.2,LAWN,0); box(0,-3.4,0,3.0,9,.03,PAVE,0); [box(0,-7+i*.7,.03,3.0,.012,.002,EPOXY,0) for i in range(10)]
    box(0,2.0,0,11.6,2.2,3.7,BRICK,.02); box(0,1.9,3.7,12.0,2.5,.16,STONE,.02); box(0,.82,1.76,11.6,.10,.12,STONE,.01); W=lit(1.25); W0=mat('dimwin',(.03,.03,.035),0,.2,coat=.5)
    for s in(-1,1):
        for i in range(4):
            x=s*(2.75+i*.86)
            for z,j in((.50,0),(2.20,1)): box(x,.90,z-.05,.62,.06,1.05,STONE,.01); box(x,.865,z,.50,.04,.95,W if (i*3+j*5+s)%4 else W0,0); box(x,.84,z,.02,.03,.95,DARKM,0); box(x,.84,z+.46,.5,.03,.02,DARKM,0)
    box(0,.55,0,4.7,1.2,4.35,STONE,.02); box(0,.55,4.35,5.0,1.45,.14,CREAM,.02); box(0,.55,4.49,3.0,1.0,.26,STONE,.02)
    for x in(-2.05,-1.05,1.05,2.05): cyl(x,-.22,.18,.13,1.72,CREAM,.02,32)
    box(0,-.18,1.90,4.7,.55,.14,CREAM,.02); box(0,-.06,.10,1.5,.03,1.72,lit(1.5),0); [box(x,-.09,.10,.04,.05,1.72,WOOD,0) for x in(-.75,0,.75)]; [box(0,-.75-i*.26,0,4.6-.0*i,.26,.18-i*.06,STONE,.01) for i in range(3)]
    blank('main',4.0,3,0,-.09,3.18,11)
    for s,k in((-1,'left'),(1,'right')):
        x=s*3.62; [cyl(x+q*.78,-2.3,0,.045,2.05,DARKM,.01,20) for q in(-1,1)]; blank(k,2.02,2,x,-2.42,1.52,7)
        cyl(s*2.05,-3.1,0,.035,2.05,DARKM,.01,16); sphere(s*2.05,-3.1,2.14,.13,GLOW,24); l=bpy.data.lights.new('p','POINT'); l.energy=26; l.color=(1,.66,.36); l.shadow_soft_size=.13; o=link(bpy.data.objects.new('p',l)); o.location=(s*2.05,-3.3,2.14)
        tree(s*6.2,-.6,3.0,1.35,5+s); tree(s*7.6,-2.6,2.6,1.2,9+s); [sphere(s*(1.75+i*.0),-1.9-i*.62,.10,.20,LEAF,14) for i in range(6)]
    sky((.86,.44,.26),(.10,.13,.30),.62); area((-6,-9,7),(0,0,1.5),6,5,260,(.70,.78,1)); area((7,-7,4),(0,0,1.5),4,4,190,(1,.66,.40)); aim((0,0,2.12),-90,2.0,16.4,50)
def clear():
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
JOBS={**{w:(lambda w=w: shopday(w)) for w in('morning','noon','evening','night')},'corridor':corridor,'quad':quad}
P=OUT+'days.json'; D=json.load(open(P)) if os.path.exists(P) else {}
for n,f in JOBS.items():
    if ONLY and n not in ONLY: continue
    k=.4 if DRAFT else 1; setup(int(1600*k),int(800*k),10 if DRAFT else 36); S.cycles.max_bounces=5; clear(); f(); bpy.context.view_layer.update()
    for key,(a,b) in RECT.items(): p,q=[wv(S,CO,Vector(c)) for c in(a,b)]; D[key]=[round(p.x*100,3),round((1-p.y)*100,3),round((q.x-p.x)*100,3),round((p.y-q.y)*100,3)]
    RECT.clear(); shot(OUT+n+'.png'); print('T',n,flush=True)
json.dump(D,open(P,'w')); print('DAYSDONE',D)
