"""The site's product, night, research and device pictures, in the same metals as the main board.
   python3 props.py <out dir> [draft] [name ...]"""
import sys,os,time
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(HERE+'scene.py').read(); exec(src.split('# ---- board ----')[0])
OUT=os.path.abspath(sys.argv[1])+'/'; os.makedirs(OUT,exist_ok=True); A=sys.argv[2:]; DRAFT='draft' in A; ONLY=[a for a in A if a!='draft']
L0=src.split('# ---- light ----')[1]; exec(L0.split('LBACK=')[0]); exec("w=bpy"+L0.split('w=bpy',1)[1].split('def ease')[0])
KEEP=set(bpy.data.objects)
FLOOR=mat('floor',(.0045,.0042,.0040),0,.5); FACE=mat('face',(.060,.047,.038),0,.75); FACE2=mat('face2',(.13,.095,.072),0,.65)
ROAD=mat('road',(.012,.011,.011),0,.22,coat=.5); WARM=mat('warm',(1,.6,.3),0,.5,emit=(1,.50,.16),es=1.5); DIM=mat('dimw',(1,.6,.3),0,.5,emit=(1,.42,.12),es=.35)
SHELL=mat('shell',(.055,.052,.050),0,.30,coat=.5); PALE=mat('pale',(.60,.56,.50),0,.34,coat=.4); PATINA=mat('patina',(.05,.20,.15),0,.4)
PGLOW=mat('pglow',(.3,.9,.6),0,.4,emit=(.16,.8,.42),es=3); LEDC=mat('ledc',(1,.3,.1),0,.3,emit=(1,.18,.02),es=5); LINE=mat('line',(.6,.5,.35),0,.6,emit=(1,.62,.25),es=.25)
def img(name,file,es=1.0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; b=n['Principled BSDF']; t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(HERE+'tex/'+file)
    b.inputs['Base Color'].default_value=(.01,.01,.01,1); b.inputs['Roughness'].default_value=.9; b.inputs['Specular IOR Level'].default_value=.05
    m.node_tree.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=es; return m
def pic(m,w,h,loc,rot=(0,0,0)):           # flat picture, facing +z before rotation
    me=bpy.data.meshes.new('pic'); me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)]); u=me.uv_layers.new()
    for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))): u.data[i].uv=c
    me.materials.append(m); o=link(bpy.data.objects.new('pic',me)); o.location=loc; o.rotation_euler=rot; return o
UPR=(math.pi/2,0,0)                       # stands upright, facing -y
def group(objs,loc=(0,0,0),rot=(0,0,0)):
    e=link(bpy.data.objects.new('g',None)); 
    for o in objs:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=rot; return e
def new(f):
    b=set(bpy.data.objects); f(); return [o for o in bpy.data.objects if o not in b]
def fit(objs,az,el,lens=60,pad=1.12,f=None,lift=0,side=0):
    bpy.context.view_layer.update(); pts=[o.matrix_world@Vector(c) for o in objs if o.type in('MESH','CURVE') for c in o.bound_box]
    lo=Vector([min(p[i] for p in pts) for i in range(3)]); hi=Vector([max(p[i] for p in pts) for i in range(3)]); c=(lo+hi)/2
    a,e=math.radians(az),math.radians(el); d=Vector((math.cos(e)*math.cos(a),math.cos(e)*math.sin(a),math.sin(e))); r=Vector((-math.sin(a),math.cos(a),0)); u=d.cross(r)
    asp=S.render.resolution_x/S.render.resolution_y; tx=18/lens; ty=tx/asp; D=max(max(abs((p-c).dot(r))/tx,abs((p-c).dot(u))/ty)+(p-c).dot(d) for p in pts)*pad
    aim(c+u*lift+r*side,az,el,D,lens,(0,0),f,c-d*-.0)
def lights(k=1,back=520,side=300,top=190,front=170):
    s=.55
    area((-7*s,7.5*s,5.5*s),(0,0,0),6,1.2,back*k*.30,(1,.86,.70)); area((7*s,-1*s,4*s),(0,0,0),1.2,5,side*k*.30,(1,.72,.48))
    area((0,1,6),(0,0,0),5,.8,top*k*.30,(1,.94,.86)); area((-3,-7,6),(0,0,0),5,5,front*k*.36,(.95,.95,1))
def floor(m=FLOOR): box(0,0,-.3,60,60,.3,m,0,'floor')
FNT=dict(I='111 010 010 010 010 010 111',O='01110 10001 10001 10001 10001 10001 01110',N='10001 11001 10101 10101 10011 10001 10001',S='01111 10000 10000 01110 00001 00001 11110',W='10001 10001 10001 10101 10101 11011 10001',
 A='01110 10001 10001 11111 10001 10001 10001',R='11110 10001 10001 11110 10100 10010 10001',E='11111 10000 10000 11110 10000 10000 11111',L='10000 10000 10000 10000 10000 10000 11111',C='01111 10000 10000 10000 10000 10000 01111',M='10001 11011 10101 10101 10001 10001 10001')
def leds(cols,rows,pit,z,word,sy=1):
    on=set(); x=0; g=[FNT[c].split() for c in word]; wd=sum(len(q[0])+1 for q in g)-1; x=(cols-wd)//2; y0=(rows-7*sy)//2
    for q in g:
        for r,row in enumerate(q):
            for c,b in enumerate(row):
                if b=='1': [on.add((x+c,rows-1-(y0+r*sy+k))) for k in range(sy)]
        x+=len(q[0])+1
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=10,v_segments=6,radius=pit*.33)
    def me_(mm):
        me=bpy.data.meshes.new('led'); bm.to_mesh(me); me.materials.append(mm)
        for p in me.polygons: p.use_smooth=True
        return me
    a,b=me_(LEDON),me_(LEDOFF)
    for i in range(cols):
        for j in range(rows): o=link(bpy.data.objects.new('l',a if (i,j) in on else b)); o.location=((i-(cols-1)/2)*pit,(j-(rows-1)/2)*pit,z)
def pins(x,y,n,step,z=0,d=(1,0),h=.12): [box(x+d[0]*i*step,y+d[1]*i*step,z,.028,.028,h,GOLDP,0) for i in range(n)]
def header(x,y,n,step,z,d=(1,0)):
    L=n*step; cx,cy=x+d[0]*(L-step)/2,y+d[1]*(L-step)/2; box(cx,cy,z,L if d[0] else step,step if d[0] else L,.17,EPOXY,.008); [box(x+d[0]*i*step,y+d[1]*i*step,z+.165,step*.42,step*.42,.008,GOLD,0) for i in range(n)]
def pcb(w,h,t=.05,m=None):
    box(0,0,.10,w,h,t,m or SHELL,.02); e=.03
    for sx in(-1,1): box(sx*(w/2+.002),0,.115,.008,h*.985,.018,GOLD,0)
    for sy in(-1,1): box(0,sy*(h/2+.002),.115,w*.985,.008,.018,GOLD,0)
    route(w,h,.10+t,int(w*100+h*10),int(w*h*7)); return .10+t
def route(w,h,z,seed,n=26):
    rr=random.Random(seed)
    for k in range(n):
        x,y=rr.uniform(-w/2+.15,w/2-.3),rr.uniform(-h/2+.12,h/2-.12); L=rr.uniform(.2,.6); d=rr.choice((-1,1))*rr.uniform(.05,.18)
        p=[(x,y),(x+L*.5,y),(x+L*.5+abs(d),y+d),(x+L*.9+abs(d),y+d)]; p=[(min(a,w/2-.07),max(-h/2+.07,min(h/2-.07,b))) for a,b in p]
        strip(p,.012,z-.0035,TRACE); [cyl(q[0],q[1],z,.018,.004,TRACE,0,14) for q in(p[0],p[-1])]
def strip(pts,w,z,m=GOLD): # flat trace from short boxes
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]): L=math.hypot(x1-x0,y1-y0); box((x0+x1)/2,(y0+y1)/2,z,L+w,w,.006,m,0,rot=math.atan2(y1-y0,x1-x0))
def bits(z,spots):
    for x,y,r in spots: box(x,y,z,.11,.06,.05,CERAM,.004,rot=r); box(x-.045*math.cos(r),y-.045*math.sin(r),z,.026,.064,.052,STEEL,.002,rot=r); box(x+.045*math.cos(r),y+.045*math.sin(r),z,.026,.064,.052,STEEL,.002,rot=r)
def ringmark(x,y,z,r,m=GOLDP): o=arc_band(r*.81,r*1.19,.006,math.radians(65),math.radians(385),m,n=60); o.location=(x,y,z); cyl(x+r*.707,y+r*.707,z,r*.2,.006,m,0,24)
# ---------- parts ----------
def p10():
    box(0,0,.05,3.3,1.7,.16,EPOXY,.03); leds(32,16,.1,.215,'IONS',1); [cyl(x,y,.21,.035,.012,STEEL,0,20) for x in(-1.55,1.55) for y in(-.4,.4)]
def smps():
    box(0,.12,.05,2.6,1.25,.52,DARKM,.03)
    for i in range(22):
        for j in range(8): cyl(-1.1+i*.105+(.05 if j%2 else 0),-.26+j*.105,.567,.034,.006,EPOXY,0,6)
    box(0,-.66,.05,2.4,.34,.24,EPOXY,.02)
    for i in range(7): x=-1.02+i*.34; box(x,-.66,.28,.26,.24,.05,STEEL,.01); cyl(x,-.66,.33,.085,.05,GOLDP,.012,32); box(x,-.66,.378,.12,.018,.006,EPOXY,0)
    for i in range(8): box(-1.19+i*.34,-.66,.05,.03,.34,.36,EPOXY,.006)
def cables():
    N=16; pit=.055
    for k in range(N):
        off=(k-(N-1)/2)*pit; pts=[]
        for i in range(61): t=i/60; x=-1.45+2.9*t; y=.32*math.sin(t*2*math.pi)+.38; z=.22+.30*math.sin(math.pi*t)**2; pts.append((x+off*.0,y+off,z))
        tube(pts,.026,GOLD if k==0 else (WIRE if k%2 else COPPER),res=3)
    for s in(-1,1): box(s*1.55,.38,.08,.26,1.06,.24,EPOXY,.02); box(s*1.55,.38,.32,.2,.98,.06,DARKM,.01); [box(s*1.69,.38+(i-3.5)*.11,.16+j*.09,.03,.045,.045,GOLDP,0) for i in range(8) for j in(0,1)]
    for q,m in((0,WIRE),(1,EPOXY)):
        tube([(-1.6+3.2*i/60,-.62-.16*q+.16*math.sin(i/60*2*math.pi+q*.5),.12+.03*q) for i in range(61)],.062,m,res=5)
        for s in(-1,1): e=1.6*s; y=-.62-.16*q+.16*math.sin((2*math.pi if s>0 else 0)+q*.5); tube([(e,y,.12+.03*q),(e+.26*s,y,.12+.03*q)],.045,GOLDP,res=5)
def board():
    def f(): box(0,0,0,4.3,1.62,.18,DARKM,.03); box(0,0,.02,4.14,1.46,.18,EPOXY,.01); leds(50,17,.081,.205,'WELCOME',1)
    group(new(f),(0,0,.95),(math.radians(78),0,0)); [box(x,.25,0,.12,.5,.16,GOLD,.02) for x in(-1.4,1.4)]
def esp():
    z=pcb(1.5,2.7); box(0,.62,z,1.05,1.0,.13,STEEL,.03)
    x0=-.5; P=[(-.52,1.2)]
    for i in range(6): xx=-.52+.2*i; P+=[(xx,1.30 if i%2==0 else 1.18),(xx+.2,1.30 if i%2==0 else 1.18)]
    strip([(p[0],p[1]) for p in P],.03,z)
    for s in(-1,1):
        for i in range(19): y=-1.24+i*.128; box(s*.68,y,.0,.034,.034,.24,GOLDP,0); cyl(s*.68,y,z,.045,.008,GOLD,0,20)
        box(s*.68,-.09,.03,.11,2.45,.07,EPOXY,0)
    box(0,-1.28,z,.36,.3,.12,STEEL,.02); box(0,-.45,z,.36,.36,.05,EPOXY,.008)
    for s in(-1,1): box(s*.42,-1.12,z,.2,.16,.07,STEEL,.01); cyl(s*.42,-1.12,z+.07,.045,.03,GOLD,.004,24)
    bits(z,[(-.3,-.05,0),(-.3,-.17,0),(.35,-.1,1.57),(.35,-.35,1.57),(-.4,-.6,1.57),(.3,-.78,0),(-.1,-.85,0)]); box(.4,-.62,z,.07,.05,.04,LEDC,0)
def uno_base(w,h):
    z=pcb(w,h); box(-w/2+.18,h*.18,z,.62,.5,.4,STEEL,.02); box(-w/2-.135,h*.18,z+.05,.02,.38,.3,EPOXY,0); box(-w/2+.26,-h*.32,z,.62,.4,.36,EPOXY,.03); cyl(-w/2-.05,-h*.32,z+.18,.11,.02,GOLD,0,32).rotation_euler=(0,-math.pi/2,0); return z
def dip(x,y,z,n,L,W,m=EPOXY):
    box(x,y,z+.06,L,W,.16,m,.02); [box(x-L/2+.08+i*(L-.16)/(n-1),y+s*(W/2+.03),z,.045,.05,.15,GOLD,0) for i in range(n) for s in(-1,1)]; cyl(x-L/2+.12,y,z+.22,.04,.002,DARKM,0,20)
def uno():
    z=uno_base(2.9,2.1); header(-.35,.93,10,.1,z); header(.72,.93,8,.1,z); header(-.05,-.93,8,.1,z); header(.86,-.93,6,.1,z); dip(.5,-.42,z,14,1.5,.32)
    box(-.35,.18,z,.3,.3,.06,EPOXY,.006,rot=.785); cyl(-.55,-.55,z,.12,.26,DARKM,.02); cyl(-.25,-.6,z,.12,.26,DARKM,.02); box(-.55,.72,z,.16,.16,.08,STEEL,.01); cyl(-.55,.72,z+.08,.045,.03,GOLD,.004)
    bits(z,[(.1,.5,0),(.3,.5,0),(.5,.5,0),(.1,.35,0),(.75,.45,1.57),(-.1,.1,1.57),(.1,.05,0)]); box(1.2,.5,z,.07,.05,.04,LEDC,0); pins(1.3,-.05,3,.1,z,(0,1)); pins(1.2,-.05,3,.1,z,(0,1))
def mega():
    z=uno_base(4.3,2.1); header(-.95,.93,10,.1,z); header(.15,.93,8,.1,z); header(1.1,.93,8,.1,z); header(-.75,-.93,8,.1,z); header(.2,-.93,8,.1,z); header(1.15,-.93,8,.1,z); [header(x,-.8,17,.1,z,(0,1)) for x in(1.88,2.0)]
    box(.45,0,z,.62,.62,.07,EPOXY,.01,rot=.785)
    for s in range(4):
        for i in range(16): a=math.pi/4+s*math.pi/2; t=(i-7.5)*.036; box(.45+.335*math.cos(a)-t*math.sin(a),.335*math.sin(a)+t*math.cos(a),z,.06,.018,.02,GOLD,0,rot=a)
    cyl(-1.0,-.5,z,.12,.26,DARKM,.02); cyl(-.7,-.5,z,.12,.26,DARKM,.02); box(-.75,.3,z,.3,.3,.06,EPOXY,.006,rot=.785)
    bits(z,[(-.3,.5,0),(-.1,.5,0),(1.1,.5,0),(1.3,.5,0),(1.2,-.5,1.57),(-.35,-.3,1.57),(-.2,-.5,0),(1.35,-.2,0)]); box(-.4,.65,z,.07,.05,.04,LEDC,0)
def tiny():
    box(0,0,.22,1.5,1.0,.46,EPOXY,.06); cyl(-.55,.28,.678,.07,.004,DARKM,0,40); arc_band(.09,.13,.004,-1.57,1.57,DARKM,z=.678,n=30).location=(-.75,0,.678)
    for i in range(4):
        for s in(-1,1): x=-.54+i*.36; box(x,s*.56,.40,.2,.14,.05,GOLDP,.012); box(x,s*.625,.12,.2,.05,.33,GOLDP,.012); box(x,s*.625,0,.09,.045,.14,GOLDP,.008)
def gsm():
    z=pcb(2.4,1.9); box(-.45,.2,z,1.0,1.0,.15,STEEL,.03); box(.62,.2,z,.86,1.06,.05,DARKM,.01); box(.62,.12,z+.05,.62,.78,.03,GOLD,.02)
    for i in range(3):
        for j in(-1,1): box(.62+j*.15,-.1+.22*i,z+.08,.2,.14,.006,GOLDP,.004)
    for i in range(12): x=-.95+i*.17; box(x,-.82,0,.034,.034,.42,GOLDP,0)
    box(0,-.82,z,2.1,.12,.09,EPOXY,0); pts=[(1.05+.085*math.cos(t*.42),.82,z+.12) for t in range(1)]
    tube([(1.0+.09*math.cos(t*.45),.72+.09*math.sin(t*.45),z+.10+t*.0062) for t in range(150)],.02,WIRE,res=3); bits(z,[(-1.05,-.45,0),(-.8,-.45,0),(-.5,-.5,1.57),(.1,-.5,0),(.4,-.52,0)]); box(.95,-.5,z,.07,.05,.04,LEDC,0)
def relay():
    z=pcb(2.7,1.5); box(-.25,.08,z,1.05,.86,.82,SHELL,.03); box(.88,0,z,.52,1.24,.46,EPOXY,.02)
    for i in range(3): y=-.4+i*.4; cyl(.86,y,z+.46,.13,.02,GOLDP,.008,32); box(.86,y,z+.478,.2,.026,.006,EPOXY,0); box(1.145,y,z+.08,.02,.24,.22,DARKM,0)
    [box(-1.24,-.2+.2*i,z,.04,.04,.34,GOLDP,0) for i in range(3)]; box(-1.24,0,z,.12,.62,.09,EPOXY,0); bits(z,[(-.98,.45,0),(-.98,.3,0),(-.98,-.4,1.57)]); box(-.98,-.1,z,.08,.06,.05,LEDC,0); box(-.98,.1,z,.2,.12,.06,EPOXY,.005)
# ---------- night ----------
def windows(x,y,z,nx,nz,sx,sz,w,h,p,seed): 
    rr=random.Random(seed)
    for i in range(nx):
        for j in range(nz):
            q=rr.random(); box(x+i*sx,y,z+j*sz,w,.02,h,WARM if q<p*.45 else DIM if q<p else EPOXY,0)
def sign(k,w,x,y,z,es=3.4):
    h=w/2; box(x,y+.06,z-h/2-.05,w+.1,.12,h+.1,DARKM,.02); pic(img('b',f'b_{k}.png',es),w,h,(x,y-.012,z),UPR)
    l=bpy.data.lights.new('s','AREA'); l.shape='RECTANGLE'; l.size=w; l.size_y=h; l.energy=9*w; l.color=(1,.62,.28); o=link(bpy.data.objects.new('s',l)); o.location=(x,y-.15,z); o.rotation_euler=(math.radians(68),0,0)
def ncam(tgt,az,el,dist,lens=38): aim(tgt,az,el,dist,lens)
def nlight(): area((-6,-5,9),(0,0,1),6,6,420,(.85,.88,1)); area((5,-7,4),(0,0,1),4,4,260,(1,.72,.46)); area((6,6,7),(0,0,1.5),7,1,300,(1,.75,.5))
def city(y=4,n=9,seed=1):
    rr=random.Random(seed)
    for i in range(n): x=-9+i*2.2+rr.uniform(-.3,.3); h=rr.uniform(1.6,4.8); box(x,y+rr.uniform(0,2),0,1.8,1.6,h,FACE,0); windows(x-.6,y-.82,.5,4,int((h-.6)/.45),.4,.45,.16,.22,.35,seed*50+i)
def shop(k,seed,extra):
    floor(ROAD); city(3.4,9,seed); box(0,1.2,0,5.2,2.2,3.5,FACE,.02); windows(-2.1,.09,2.6,2,1,.5,.5,.24,.5,.0,1); sign(k,3.3,0,-.02,2.55); box(0,-.35,1.5,4.6,.8,.06,COPPER,.01); extra(); ncam((0,0,1.62),-76,7,8.4); nlight()
def shoes():
    def e():
        for s in(-1,1):
            box(s*1.45,.06,.25,1.7,.02,1.15,WARM,0); 
            for j in range(3): box(s*1.45,-.05,.42+j*.36,1.6,.2,.025,DARKM,0); [ (box(s*1.45-.6+i*.3,-.07,.445+j*.36,.2,.09,.045,(COPPER,EPOXY,GOLD,PALE,EPOXY)[(i+j)%5],.015),box(s*1.45-.55+i*.3,-.07,.48+j*.36,.09,.08,.07,(COPPER,EPOXY,GOLD,PALE,EPOXY)[(i+j)%5],.015)) for i in range(5)]
        box(0,.05,0,.9,.04,1.45,DIM,0); box(0,.0,0,.03,.05,1.45,GOLD,0)
    shop('shoes',3,e)
def medical():
    def e():
        box(0,.08,.0,4.4,.02,1.42,WARM,0); 
        for j in range(4): box(0,-.02,.72+j*.19,4.3,.14,.02,DARKM,0); [box(-2.05+i*.128,-.03,.74+j*.19,.075,.07,.075+.05*((i*7+j*3)%3)/2,(PALE,GOLD,EPOXY,COPPER,PATINA)[(i*5+j*3)%5],.004) for i in range(33)]
        box(0,-.28,0,4.4,.4,.62,FACE2,.02); box(0,-.28,.62,4.5,.5,.03,GOLD,.006)
        for a,b in((.12,.44),(.44,.12)): box(2.95,-.12,2.35+(.22-b/2),a,.06,b,PGLOW,0)
        box(2.75,.0,2.55,.3,.03,.03,DARKM,0)
    shop('medical',5,e)
def restaurant():
    def e():
        for s in(-1,1):
            box(s*1.45,.06,.35,1.7,.02,.95,WARM,0); [box(s*1.45-.85+i*.34,.03,.35,.025,.04,.95,EPOXY,0) for i in range(6)]; box(s*1.45,.03,.82,1.7,.04,.025,EPOXY,0)
            cyl(s*1.7,-1.35,0,.02,1.15,GOLD,0,16); v=[(0,0,.24)]+[(.62*math.cos(i*math.pi/8),.62*math.sin(i*math.pi/8),0) for i in range(16)]; o=mesh('u',v,[(0,i+1,(i+1)%16+1) for i in range(16)],COPPER if s<0 else GOLD); o.location=(s*1.7,-1.35,1.05)
            cyl(s*1.7,-1.35,.42,.36,.03,FACE2,.005,40); [cyl(s*1.7+.5*q,-1.35,0,.13,.28,FACE2,.01,24) for q in(-1,1)]
        box(0,.05,0,.85,.04,1.4,DIM,0)
        for i in range(27): x=-2.5+i*5/26; sphere(x,-.78,1.44-.10*abs(math.sin(i*math.pi/6.5)),.035,GLOW,12)
    shop('restaurant',8,e)
def billboard():
    floor(ROAD); city(9,11,2)
    for i in range(7): box(-1.6,-5+i*2.2,.001,.07,1.1,.004,LINE,0)
    for x in(-3.3,.15): box(x,4,.001,.04,24,.004,LINE,0)
    for i in range(9): o=tube([(-3.05+(.02*i),-6,.35+.04*i),(-2.9+.01*i,9,.35)],.006,GLOW,res=2); p=tube([(-1.0+.04*i,-6,.3+.03*i),(-1.3,9,.33)],.006,LEDC,res=2)
    for x in(1.35,3.05): cyl(x,1.6,0,.07,1.7,DARKM,0,24)
    box(2.2,1.62,1.62,3.6,.35,.05,DARKM,0); sign('billboard',3.7,2.2,1.4,2.62,3.6); ncam((.45,0,1.55),-93,5,8.6,36); nlight()
def hospital():
    floor(ROAD); city(5,9,6); box(0,2.2,0,6.6,2.6,4.6,FACE,.02); windows(-3.0,.88,3.75,13,1,.5,.5,.3,.42,.75,4); windows(-3.0,.88,1.75,3,4,.42,.5,.28,.34,.7,7); windows(2.2,.88,1.75,3,4,.42,.5,.28,.34,.7,9)
    sign('hospital',3.3,0,.84,2.7); box(0,.45,1.28,2.4,1.1,.08,COPPER,.01); [cyl(s*1.05,0,0,.05,1.3,DARKM,0,20) for s in(-1,1)]; box(0,.87,0,1.9,.03,1.2,WARM,0); [box(-.95+i*.475,.84,0,.025,.03,1.2,EPOXY,0) for i in range(5)]
    x=2.35;y=-.75; box(x,y,.18,1.5,.66,.66,PALE,.06); box(x-.88,y,.18,.42,.62,.42,PALE,.07); box(x-.78,y-.32,.45,.24,.02,.18,EPOXY,0); box(x,y-.335,.48,1.4,.01,.07,WIRE,0); box(x-.3,y,.84,.2,.4,.06,LEDC,.01); [cyl(x+d,y-.36,.15,.15,.06,EPOXY,.01).__setattr__('rotation_euler',(math.pi/2,0,0)) for d in(-.72,.45)]
    ncam((0,0,1.75),-78,6,8.8); nlight()
def school():
    floor(ROAD); city(6,9,9); box(0,2.6,0,7.4,2,2.6,FACE,.02); windows(-3.4,1.58,.5,14,2,.52,1.0,.28,.5,.6,3); 
    for s in(-1,1): box(s*1.95,0,0,.42,.42,3.0,FACE2,.02); box(s*1.95,0,3.0,.56,.56,.1,COPPER,.02); sphere(s*1.95,0,3.26,.16,GLOW,24); box(s*3.7,0,0,3.0,.18,.9,FACE2,.02); [box(s*2.4+s*i*.2,0,.9,.02,.02,.5,DARKM,0) for i in range(13)]; box(s*3.6,0,1.35,2.6,.03,.03,GOLD,0)
    sign('school',3.3,0,-.05,2.28); [box(-1.68+i*.14,0,0,.022,.03,1.28,GOLD if i in(0,12,24) else DARKM,0) for i in range(25)]; [box(0,0,z,3.4,.03,.03,GOLD,0) for z in(.12,1.2)]
    ncam((0,0,1.7),-80,6,8.6); nlight()
def bsign(k,w,asp,x,y,z,es=3.4,glow=9):          # board of any shape: asp = width / height
    h=w/asp; box(x,y+.06,z-h/2-.05,w+.1,.12,h+.1,DARKM,.02); pic(img('b',f'b_{k}.png',es),w,h,(x,y-.012,z),UPR)
    l=bpy.data.lights.new('s','AREA'); l.shape='RECTANGLE'; l.size=w; l.size_y=h; l.energy=glow*w; l.color=(1,.62,.28); o=link(bpy.data.objects.new('s',l)); o.location=(x,y-.15,z); o.rotation_euler=(math.radians(68),0,0)
def campus():       # one notice, three boards
    floor(ROAD); city(8,11,12); box(0,3.0,0,5.6,2.0,3.9,FACE,.02); windows(-2.5,1.98,.55,11,2,.5,.62,.28,.42,.65,3); box(0,1.95,3.9,5.9,.4,.14,COPPER,.01); [box(-2.4+i*.96,1.88,0,.13,.16,3.9,FACE2,.01) for i in range(6)]
    bsign('campus',2.7,2,0,1.78,2.72); box(0,1.9,0,1.0,.06,1.35,WARM,0)
    for s,x,y in((-1,-3.5,.1),(1,3.5,.5)):
        [cyl(x+q*.62,y+.06,0,.045,1.35,DARKM,0,20) for q in(-1,1)]; bsign('campus',1.75,2,x,y,1.62,3.4,7)
    for a,b in(((-3.5,.0,2.25),(0,1.7,3.62)),((0,1.7,3.62),(3.5,.4,2.25))):
        P=[Vector(a).lerp(Vector(b),t/40)+Vector((0,-.10,.75*math.sin(math.pi*t/40))) for t in range(41)]; tube([tuple(p) for p in P],.011,GLOW,res=3); [sphere(*p,.05,GLOW,16) for p in(P[0],P[-1])]; sphere(*P[22],.075,GLOW,20)
    for x in(-2.0,2.05): cyl(x,-.4,0,.03,2.0,DARKM,0,16); sphere(x,-.4,2.08,.13,GLOW,20)
    ncam((0,0,1.95),-88,7,10.6,36); nlight()
def token():        # waiting hall
    fl=mat('hall',(.030,.026,.022),0,.18,coat=.4); box(0,0,-.3,30,30,.3,fl,0); box(0,2.6,0,16,.2,5,FACE,0); box(0,2.42,3.55,16,.3,.06,COPPER,0)
    for i in range(4):
        x=-3.6+i*2.4; box(x,2.0,0,2.2,.7,1.0,FACE2,.02); box(x,1.95,1.0,2.3,.85,.05,GOLD,.008); box(x,2.42,1.05,2.0,.03,1.15,WARM if i==1 else DIM,0); box(x+1.15,2.0,1.05,.04,.6,1.2,DARKM,0); box(x-.45,2.05,1.05,.5,.05,.36,EPOXY,.01)
        cyl(x+.3,2.2,1.05,.17,.38,EPOXY,.05,32); sphere(x+.3,2.2,1.62,.13,FACE2,28)
    bsign('token',4.4,3.5,0,2.28,3.0-.15,3.6,8); [cyl(s*1.9,2.3,3.5,.025,1.5,DARKM,0,12) for s in(-1,1)]
    for r,y in enumerate((-.4,-1.7)):
        for i in range(6):
            x=-3.0+i*1.2; box(x,y,.45,.92,.72,.08,SHELL,.03); o=box(x,y-.38,.5,.92,.07,.72,SHELL,.03); o.rotation_euler[0]=math.radians(10); [box(x+q*.36,y,0,.04,.6,.45,STEEL,0) for q in(-1,1)]
            if (i*3+r*2)%4==1: cyl(x,y-.02,.53,.2,.62,(COPPER,PATINA,FACE2)[(i+r)%3],.09,32); sphere(x,y-.02,1.32,.145,FACE2,28)
    ncam((0,.6,1.75),-82,9,9.4,36); nlight(); area((0,-2,5.5),(0,1,1),7,2,150,(1,.80,.58))
def temple():
    floor(ROAD); city(9,11,15); 
    for i in range(4): box(0,1.6-.0*i,i*.16,6.6-i*.5,3.4-i*.45,.16,FACE2,.01)
    box(0,2.0,.64,3.6,1.9,1.9,FACE2,.02); [cyl(x,.86,.64,.12,1.75,FACE2,.02,32) for x in(-1.6,-.62,.62,1.6)]; box(0,1.4,2.39,4.0,2.6,.14,COPPER,.02); box(0,1.02,.64,.98,.04,1.45,WARM,0)
    def tower(x,y,z,s):
        pr=[(1.0,0)]; 
        for k in range(9): t=k/9; r=1.0-(t**1.6)*.86; pr+=[(r,k*.27),(r*.97+.02,k*.27+.2),(r*.90,k*.27+.22)]
        pr+=[(.24,2.46),(.30,2.52),(.30,2.62),(.10,2.72),(.10,2.80),(.16,2.88),(.02,3.05)]
        n=40;v=[];f=[]
        for r,h in pr:
            for i in range(n): a=2*math.pi*i/n; q=r*(1+.05*math.cos(8*a)); v.append((q*math.cos(a)*s,q*math.sin(a)*s,h*s))
        for j in range(len(pr)-1):
            for i in range(n): k=j*n; f.append((k+i,k+(i+1)%n,k+n+(i+1)%n,k+n+i))
        o=mesh('tw',v,f,FACE2,False); o.location=(x,y,z); cyl(x,y,z+3.0*s,.018,.7*s,GOLD,0,10); box(x+.17*s,y,z+3.38*s,.34*s,.01,.2*s,LEDC,0)
    tower(0,2.2,2.5,1.0); [tower(s*1.55,2.2,2.5,.5) for s in(-1,1)]
    for i in range(33): x=-2.0+i*4/32; sphere(x,.80,2.36-.16*abs(math.sin(i*math.pi/8)),.03,GLOW,10)
    for k in range(3):
        for i in range(15): x=-(2.95-k*.25)+i*(5.9-k*.5)/14; y=-.02+k*.21-.08; cyl(x,y,.16*(k+1),.045,.03,COPPER,0,14); sphere(x,y,.16*(k+1)+.06,.024,GLOW,10)
    [cyl(3.35+q*.7,-.15,0,.045,1.0,DARKM,0,20) for q in(-1,1)]; bsign('temple',2.1,2,3.35,-.2,1.5,3.5,8)
    ncam((.75,0,2.15),-94,6,10.6,36); nlight(); area((-5,-5,5),(0,1.5,2.5),3,3,260,(1,.66,.36))
def rates():
    def e():
        for s in(-1,1):
            box(s*1.45,.06,.35,1.7,.02,1.05,WARM,0)
            for i in range(4):
                x=s*1.45-.62+i*.41; cyl(x,-.05,.35,.12,.05,DARKM,.01,32); sphere(x,-.05,.78,.10,DARKM,24); q=cyl(x,-.05,.4,.10,.30,DARKM,.03,28); t=arc_band(.115,.145,.03,math.radians(195),math.radians(345),GOLDP,n=40); t.rotation_euler=(math.radians(68),0,0); t.location=(x,-.12,.76); sphere(x,-.20,.61,.03,GOLDP,16)
            box(s*1.45,-.05,.30,1.75,.3,.05,GOLD,.006)
        box(0,.05,0,.9,.04,1.45,DIM,0); box(0,.0,0,.03,.05,1.45,GOLD,0); [box(q,.0,0,.05,.07,1.47,GOLD,0) for q in(-.47,.47)]
    shop('rates',21,e)
def factory():
    fl=mat('fl2',(.022,.020,.018),0,.24,coat=.35); box(0,0,-.3,40,40,.3,fl,0); box(0,5,0,18,.2,7,FACE,0)
    for i in range(4):
        y=-1.2+i*1.9; [box(s*4.6,y,0,.22,.22,4.6,DARKM,.01) for s in(-1,1)]; box(0,y,4.6,9.4,.12,.12,DARKM,0); box(0,y,5.2,9.4,.1,.1,DARKM,0); [tube([(-4.6+k*.92,y,4.66 if k%2 else 5.24),(-3.68+k*.92,y,5.24 if k%2 else 4.66)],.03,DARKM,res=2) for k in range(10)]
        if i<3: [ (cyl(x,y+.9,4.05,.34,.22,DARKM,.02,40),cyl(x,y+.9,4.03,.29,.02,GLOW,0,40)) for x in(-2.4,2.4)]
    bsign('factory',4.6,2.333,0,4.86,2.75,3.6,9)
    for s in(-1,1):
        for k in range(3):
            x,y=s*3.1,-.2+k*1.9; box(x,y,0,1.7,1.1,.85,FACE2,.03); box(x-.35*s,y,.85,.85,.9,.75,SHELL,.04); cyl(x+.45*s,y,.85,.2,.95,STEEL,.02,32); cyl(x+.45*s,y,1.8,.28,.12,COPPER,.02,32); box(x-.35*s,y-.46,1.15,.42,.02,.24,WARM,0); box(x,y-.56,.35,1.3,.02,.06,GOLD,0); box(x+.65*s,y-.57,.55,.08,.02,.08,PGLOW if k!=1 else LEDC,0)
    box(0,1.2,.55,1.0,6.4,.08,EPOXY,.01); [cyl(-.5,-1.8+i*.35,.52,.05,1.0,STEEL,0,14).__setattr__('rotation_euler',(0,math.pi/2,0)) for i in range(18)]; [box(q*.42,-1.6+i*2.9,0,.07,.07,.5,DARKM,0) for q in(-1,1) for i in range(3)]
    [box(.02*((i*7)%5-2),-1.35+i*1.15,.63,.55,.55,.42,(PALE,COPPER,PALE,GOLD,PALE)[i],.02,rot=.06*((i*3)%5-2)) for i in range(5)]
    ncam((0,0,2.15),-84,7,9.6,32); nlight(); area((0,-3,6),(0,1,1),7,3,190,(1,.80,.60))
def smsb():
    floor(); W=2.9*1.12
    def f(): box(0,0,0,W+.14,1.24,.2,DARKM,.03); pic(img('b','b_sms.png',3.2),W,W/3,(0,0,.205))
    group(new(f),(-.45,.9,1.05),(math.radians(80),0,math.radians(9))); [box(x,1.12+.16*x,0,.12,.5,.36,GOLD,.02) for x in(-1.5,.7)]
    def g(): box(0,0,0,.98,1.98,.10,DARKM,.05); pic(img('p','sms_phone.png',.62),.90,.90*800/390,(0,0,.1008)); box(0,0,-.002,1.0,2.0,.05,GOLD,.02)
    group(new(g),(1.62,-.85,.98),(math.radians(72),0,math.radians(-17))); box(1.66,-.62,0,.55,.35,.16,DARKM,.02)
    for k in range(3): r=.22+.17*k; o=arc_band(r-.018,r+.018,.012,math.radians(100),math.radians(170),GLOW,n=30); o.rotation_euler=(math.radians(85),0,math.radians(-5)); o.location=(1.05,-.55,1.95)
    lights(2.0,front=300); aim((.38,0,.98),-86,9,9.2,58,(0,0),6,(0,.2,1))
# ---------- research ----------
def chakra():
    floor(); q=Strips2=None
    def rbox(w,d,h,r,m,z,name='r',n=14):
        v=[];pr=[]
        for cx,cy,a0 in((w/2-r,d/2-r,0),(-w/2+r,d/2-r,90),(-w/2+r,-d/2+r,180),(w/2-r,-d/2+r,270)):
            for i in range(n+1): a=math.radians(a0+90*i/n); pr.append((cx+r*math.cos(a),cy+r*math.sin(a)))
        N=len(pr); v=[(x,y,k*h) for k in(0,1) for x,y in pr]; o=mesh(name,v,[tuple(range(N-1,-1,-1)),tuple(range(N,2*N))]+[(i,(i+1)%N,N+(i+1)%N,N+i) for i in range(N)],m); o.location[2]=z; return bevel(o,.02)
    rbox(1.62,1.02,.09,.2,EPOXY,0); rbox(1.7,1.1,1.95,.24,PALE,.09); rbox(1.715,1.115,.022,.245,GOLD,2.03); rbox(1.5,.9,.10,.17,EPOXY,1.99); rbox(1.7,1.1,.05,.24,SHELL,2.05); rbox(1.42,.82,.02,.15,EPOXY,2.092)
    box(0,-.553,1.80,1.22,.012,.022,PGLOW,0); box(0,-.553,.30,.010,.012,1.38,EPOXY,0)
    for s in(-1,1): box(s*.36,-.553,.29,.70,.008,.008,DARKM,0); box(s*.36,-.553,1.68,.70,.008,.008,DARKM,0); box(s*.71,-.553,.29,.008,.008,1.4,DARKM,0); box(s*.14,-.556,1.5,.05,.012,.05,GLOW if s<0 else PGLOW,.004)
    # a kolam-like floor inlay in gold, and a jaali screen behind
    for rr in(1.55,1.62,2.1,2.9): arc_band(rr-.006,rr+.006,.004,0,2*math.pi,TRACE,n=160)
    for i in range(24): a=i*math.pi/12; o=arc_band(.225,.24,.004,0,2*math.pi,TRACE,n=40); o.location=(1.86*math.cos(a),1.86*math.sin(a),0)
    for i in range(17):
        for j in range(8):
            o=arc_band(.30,.335,.09,0,2*math.pi,COPPER if (i+j)%2 else GOLD,n=28); o.rotation_euler=(math.pi/2,0,0); o.location=(-4.4+i*.55,2.75,.3+j*.55)
    box(0,3.5,0,12,.05,7,FACE,0); area((0,3.3,2.2),(0,2,2.0),7,3,75,(1,.55,.22)); lights(1.55); aim((0,0,1.18),-68,11,9.4,58,(0,0),4,(0,-.5,1.2))
# ---------- device pictures ----------
def devices(hm='home.png',pn='phone.png',es=.62):
    floor()
    def lap(): 
        box(0,.0,.02,3.1,2.05,.07,DARKM,.03); [box(-1.3+i*.2,.62-j*.2,.088,.165,.165,.012,EPOXY,.008) for i in range(14) for j in range(5)]; box(0,-.68,.089,.95,.5,.004,SHELL,0)
        def lid(): box(0,0,0,3.1,2.02,.05,DARKM,.02); box(0,0,.046,3.04,1.96,.008,EPOXY,0); pic(img('h',hm,es),2.94,1.84,(0,.01,.056))
        group(new(lid),(0,1.28,1.03),(math.radians(75),0,0))
    group(new(lap),(-.35,.15,0),(0,0,math.radians(9)))
    def ph(): box(0,0,0,.92,1.86,.07,EPOXY,.05); box(0,0,-.002,.94,1.88,.05,GOLD,.05); pic(img('p',pn,es),.85,1.742,(0,0,.0715))
    group(new(ph),(1.75,-.75,.86),(math.radians(72),0,math.radians(-13))); box(1.77,-.60,0,.6,.35,.05,DARKM,.02,rot=math.radians(-13))
    for k in range(-3,4): tube([(-6,2.6+k*.12,.004),(6,2.6+k*.12,.004)],.012,TRACE,res=1)
    lights(1.25); aim((.32,.1,.92),-84,13,8.2,55)
def exploded():
    global MARKS
    floor(); T=(math.radians(90),0,0); 
    def back(): box(0,0,0,4,2,.12,DARKM,.04); [box(x,1.02,.0,.5,.12,.1,GOLD,.02) for x in(-1.3,1.3)]; [box(0,y,.12,3.7,.03,.02,COPPER,0) for y in(-.8,.8)]
    def mid():
        box(0,0,0,4,2,.05,SHELL,.03); box(-1.4,.55,.05,.9,.55,.07,EPOXY,.01); box(-1.4,.55,.12,.3,.3,.05,STEEL,.01); ringmark(-1.4,.55,.171,.08); [box(-1.75+i*.1,.31,.12,.05,.05,.03,GOLD,0) for i in range(8)]
        for y in(.55,-.05): box(.1,y,.05,1.0,.45,.24,DARKM,.02); [cyl(-.28+i*.12,y,.29,.035,.004,EPOXY,0,6) for i in range(7)]
        box(1.4,-.5,.05,.9,.6,.22,COPPER,.05); box(1.4,-.5,.265,.5,.02,.008,GOLD,0); cyl(1.8,.8,.05,.09,.06,GOLDP,.01)
        for k in range(3): tube([(-.95,.6-.05*k,.1),(-.6,.6-.05*k,.16),(-.42,.6-.05*k,.1)],.02,WIRE,res=3); tube([(.6,-.05-.05*k,.12),(.85,-.05-.05*k,.16),(.95,-.5-.05*k,.16),(1.0,-.5-.05*k,.14)],.02,WIRE,res=3); tube([(-1.5+.05*k,.25,.1),(-1.5+.05*k,-.6,.12),(-.2,-.72-.05*k,.12),(.9,-.72-.05*k,.12)],.02,WIRE if k else GOLD,res=3)
    def front(): box(0,0,0,4.1,2.1,.14,DARKM,.03); box(0,0,.02,4,2,.14,EPOXY,0); leds(50,25,.079,.166,'WELCOME',1)
    zs=1.12; G3=[group(new(back),(0,3.1,zs),T),group(new(mid),(0,.7,zs),T),group(new(front),(0,-1.9,zs),T)]
    lights(3.2,front=420); aim((.15,.45,.98),-46,22,13.2,55)
    MARKS=[(0,(-1.7,-.72,.2),2),(1,(-1.4,.55,.2),1),(2,(.1,.55,.3),1),(3,(1.8,.8,.12),1),(4,(-1.45,-.35,.14),1),(5,(1.2,.75,.12),0),(6,(1.4,-.5,.3),1)]
    bpy.context.view_layer.update(); from bpy_extras.object_utils import world_to_camera_view as wv
    import json; json.dump([[n+1,round(q.x*1160),round((1-q.y)*760)] for n,p,g in MARKS for q in [wv(S,CO,G3[g].matrix_world@Vector(p))]],open(OUT+'anat.json','w'))
def learn():
    floor(); group(new(lambda:(box(0,0,.05,3.3,1.7,.16,EPOXY,.03),leds(32,16,.1,.215,'LEARN',1))),(-.1,1.0,.0),(math.radians(24),0,math.radians(-8))); group(new(esp),(.45,-1.25,0),(0,0,math.radians(62)))
    for k in range(4):
        pts=[]
        for i in range(41): t=i/40; pts.append((-1.0-.09*k+(-.62)*math.sin(math.pi*t)+t*(.55),-1.25+.07*k+t*1.5,.17+.35*math.sin(math.pi*t)))
        tube(pts,.026,(GOLD,WIRE,COPPER,EPOXY)[k],res=3)
    cyl(2.35,-.6,0,.13,.05,GOLDP,.01); b=new(lambda:(cyl(0,0,0,.055,2.3,DARKM,.01,32),cyl(0,0,2.3,.032,.22,STEEL,.01,24),cyl(0,0,-.02,.057,.5,COPPER,.01,32))); group(b,(2.2,-1.5,.07),(math.radians(90),0,math.radians(-28)))
    lights(2.0,front=330); aim((-.75,-.1,.2),-66,32,10.2,55,(0,0),5)
ANT=mat('ant',(.86,.55,.17),1,.42)
SOL=mat('sol',(.017,.016,.0155),0,.34,coat=.35)
def gull(x,y,z,L,W,n,h=.15,sides=2,pin=None):          # chip with bent gold legs on two or four sides
    box(x,y,z+.03,L,W,h,EPOXY,.018); p=pin or (L-.12)/(n-1)
    def leg(cx,cy,ux,uy): box(cx+ux*.035,cy+uy*.035,z+.06,.05 if ux else p*.5,.05 if uy else p*.5,.05,GOLD,0); box(cx+ux*.075,cy+uy*.075,z,.03 if ux else p*.5,.03 if uy else p*.5,.10,GOLD,0); box(cx+ux*.125,cy+uy*.125,z,.09 if ux else p*.5,.09 if uy else p*.5,.022,GOLD,0)
    for i in range(n):
        t=(i-(n-1)/2)*p
        for q in(-1,1):
            leg(x+t,y+q*W/2,0,q)
            if sides==4: leg(x+q*L/2,y+t,q,0)
    cyl(x-L/2+.09,y-W/2+.09 if sides==4 else y-W/2+.08,z+.03+h,.028,.002,DARKM,0,20)
def bus(path,k,pit,z,sh=(0,1),w=.015):
    for i in range(k):
        o=(i-(k-1)/2)*pit; strip([(x+sh[0]*o,y+sh[1]*o) for x,y in path],w,z-.0035,TRACE)
    for i in range(k): o=(i-(k-1)/2)*pit; [cyl(q[0]+sh[0]*o,q[1]+sh[1]*o,z,.02,.005,TRACE,0,14) for q in(path[0],path[-1])]
def label(t,x,y,z,size,m=None,rot=0,al='CENTER'):
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.size=size; cu.align_x=al; cu.align_y='CENTER'; cu.extrude=.0006; cu.materials.append(m or SILK); o=link(bpy.data.objects.new('t',cu)); o.location=(x,y,z); o.rotation_euler[2]=rot; return o
MARK_=mat('laser',(.20,.19,.18),0,.7)
def controller():
    global MARKS
    floor(); W,H=5.3,3.4; box(0,0,.10,W,H,.075,SOL,.05); z=.175
    for sy in(-1,1): box(0,sy*(H/2+.001),.128,W*.97,.006,.02,GOLD,0)
    for sx in(-1,1): box(sx*(W/2+.001),0,.128,.006,H*.95,.02,GOLD,0)
    for x in(-1,1):
        for y in(-1,1): o=arc_band(.075,.14,.008,0,2*math.pi,ANT,z=z,n=48); o.location=(x*(W/2-.2),y*(H/2-.2),z); cyl(x*(W/2-.2),y*(H/2-.2),z,.074,.003,EPOXY,0,32)
    rr=random.Random(5)                                  # quiet routing under everything, kept out of the antenna corner
    for k in range(120):
        x,y=rr.uniform(-2.3,1.9),rr.uniform(-1.4,1.4); L=rr.uniform(.25,.8); d=rr.choice((-1,1))*rr.uniform(.06,.24)
        p=[(x,y),(x+L*.45,y),(x+L*.45+abs(d),y+d),(x+L+abs(d),y+d)]
        if any(a>1.02 and b>.42 for a,b in p) or any(abs(a)>2.42 or abs(b)>1.5 for a,b in p): continue
        strip(p,.010,z-.0045,UNDER if k%3 else TRACE); [cyl(q[0],q[1],z,.016,.004,TRACE,0,12) for q in(p[0],p[-1])]
    bus([(.62,.06),(.86,.06),(.96,-.04),(1.14,-.04)],7,.062,z); bus([(-.02,-.62),(-.02,-.74),(.18,-.94),(.28,-.94)],6,.055,z,(.8,.6)); bus([(1.18,-1.0),(1.42,-1.0),(1.58,-1.16),(1.78,-1.16)],5,.09,z)
    bus([(-1.42,.80),(-1.05,.80),(-.80,.55),(-.80,.38),(-.68,.30)],3,.06,z,(.7,.7),.026); bus([(.18,.68),(.18,.86),(.46,1.12),(1.16,1.12)],1,.05,z,(0,1),.03); bus([(-2.12,-.62),(-1.62,-.62),(-1.12,-.12),(-.70,-.12)],2,.07,z); bus([(-.98,-.50),(-.86,-.38),(-.70,-.30)],2,.07,z,(.7,-.7))
    gull(-.06,.06,z,1.06,1.06,16,.13,4)                                                  # microcontroller
    ax,ay=1.24,.90; P=[(ax-.08,1.12),(ax,1.12)]                                          # antenna
    for i in range(6): P+=[(ax+i*.19,ay+(.50 if i%2==0 else .02)),(ax+(i+1)*.19,ay+(.50 if i%2==0 else .02))]
    strip(P,.05,z,ANT)
    for i in range(16): t=i/15; box(1.10+1.30*t,.70,z,.045,.012,.003,SILK,0); (box(1.08,.70+.84*t,z,.012,.03,.003,SILK,0) if i%2==0 else None)
    box(-1.92,.80,z+.03,.62,.36,.17,EPOXY,.02); box(-1.92,1.03,z,.34,.16,.03,STEEL,.006); [box(-1.92+q*.21,.56,z,.09,.18,.035,GOLD,.004) for q in(-1,0,1)]   # regulator
    for x,y in((-1.22,1.22),(-1.60,1.38)): box(x,y,z,.26,.26,.05,EPOXY,.02); cyl(x,y,z+.04,.115,.25,STEEL,.02,48); cyl(x,y,z+.286,.10,.006,DARKM,0,40)
    box(-2.28,.22,z,.36,.36,.16,EPOXY,.05); arc_band(.05,.13,.01,0,2*math.pi,WIRE,z=z+.16,n=40).location=(-2.28,.22,z+.158)
    box(-1.12,-.62,z,.40,.18,.10,STEEL,.045); [box(-1.12+q*.23,-.62,z,.07,.13,.03,GOLD,0) for q in(-1,1)]                                                   # crystal
    gull(.72,-.94,z,.86,.40,10,.13)                                                      # level shifter
    box(1.72,-.06,z,1.06,.92,.05,DARKM,.01); box(1.72,-.06,z+.05,.98,.84,.15,STEEL,.035); [box(1.72+(i-4.5)*.10,-.06+q*.475,z,.05,.05,.056,GOLD,0) for i in range(10) for q in(-1,1)]; cyl(1.36,.26,z+.2,.028,.002,DARKM,0,20)   # gsm
    cyl(2.42,.30,z,.075,.07,GOLDP,.008,32); cyl(2.42,.30,z+.07,.03,.03,GOLD,.004,20)
    box(2.20,-1.16,z,.52,.86,.36,EPOXY,.025)                                             # connector
    for i in range(4): y=-1.46+i*.20; cyl(2.16,y,z+.36,.072,.012,GOLDP,.006,32); box(2.16,y,z+.370,.11,.018,.004,EPOXY,0); box(2.462,y,z+.07,.006,.13,.15,DARKM,0)
    box(-2.46,-.62,z,.52,.60,.21,STEEL,.07); box(-2.721,-.62,z+.055,.006,.42,.10,EPOXY,.0); [box(-2.17,-.62+i*.055,z,.10,.028,.018,GOLD,0) for i in range(-4,5)]     # usb
    bits(z,[(-.78,.92,0),(-.52,.92,0),(-.26,.92,0),(.46,.86,1.57),(.80,.62,0),(.80,.48,0),(-1.42,.28,1.57),(-1.24,.28,1.57),(-1.42,-.95,0),(-1.42,-1.10,0),(-.62,-.86,1.57),(-.46,-.86,1.57),(-.30,-1.12,0),(1.30,-.72,0),(1.52,-.72,0),(1.94,-.68,1.57),(-1.80,-1.05,1.57),(-1.96,-1.05,1.57),(.72,-1.36,0),(.96,-1.36,0),(.48,-1.36,0),(-1.86,-.20,0),(-1.86,-.05,0)])
    box(-.72,-1.36,z,.09,.06,.05,LEDC,.004); box(-.50,-1.36,z,.09,.06,.05,PGLOW,.004); [ (box(x,-1.32,z,.24,.20,.09,STEEL,.012),cyl(x,-1.32,z+.09,.05,.03,GOLD,.006,24)) for x in(-1.16,-1.02+.0) if x<-1.1]
    header(-2.05,1.42-.02,2,.1,z)
    for t,x,y,q in(('U1',-.80,.74,.10),('U2',.18,-1.20,.09),('U3',1.26,-.62,.09),('U4',-2.30,1.06,.09),('Y1',-1.12,-.46,.085),('L1',-2.28,.48,.085),('J1',-2.10,-1.02,.09),('J2',1.80,-1.50,.09),('C7',-1.60,1.18,.07),('C8',-1.22,1.02,.07),('R1',-.78,1.02,.065),('R2',-.52,1.02,.065),('R3',-.26,1.02,.065),('C1',1.30,-.82,.065),('C2',1.52,-.82,.065),('D1',-.72,-1.26,.065),('D2',-.50,-1.26,.065),('RESET',-1.16,-1.50,.065),('ANT1',1.36,1.50,.08),('3V3',-1.50,.62,.07),('USB',-2.42,-1.02,.07)): label(t,x,y,z,q)
    label('Ananta Ions',-1.72,-1.40,z,.17); [label(c,1.90,-1.46+i*.20,z,.07) for i,c in enumerate(('GND','OUT','IN','5V'))]
    for t,x,y,h,q in(('MCU',-.06,.18,.181,.17),('32-BIT',-.06,-.01,.181,.10),('2650',-.06,-.16,.181,.08),('3.3 / 5 V',.72,-.90,.161,.09),('2650',.72,-1.01,.161,.07),('3.3 V',-1.92,.79,.2,.10)): label(t,x,y,z+h,q,MARK_)
    label('GSM',1.72,.02,z+.2005,.17,DARKM); label('4G  GPS',1.72,-.18,z+.2005,.075,DARKM) if False else None
    for x,y in[(a,b) for a in(-1.7,-.3,1.1) for b in(-1.55,1.55)]+[(-2.5,-.1),(2.5,.72)]: cyl(x,y,z,.034,.006,TRACE,0,16)
    lights(2.3,front=380); area((-1.5,-4.2,2.2),(0,0,.2),4,.7,60,(1,.80,.55)); area((5,3.5,3.2),(1.6,.6,.2),2.6,2.6,70,(1,.86,.66)); aim((-.02,.0,.08),-83,50,11.0,62,(0,0),9,(0,0,.2))
    bpy.context.view_layer.update(); from bpy_extras.object_utils import world_to_camera_view as wv
    import json; M={'mcu':(-.06,.06,.34),'antenna':(1.80,1.16,.18),'regulator':(-1.92,.80,.38),'crystal':(-1.12,-.62,.28),'shifter':(.72,-.94,.34),'gsm':(1.72,-.06,.38),'connector':(2.20,-1.16,.55),'usb':(-2.42,-.62,.40)}
    json.dump({k:[round(q.x*100,1),round((1-q.y)*100,1)] for k,p in M.items() for q in [wv(S,CO,Vector(p))]},open(OUT+'pcb.json','w'))
def nameword():      # the word Ananta in Devanagari, cut from solid copper, with an ion in orbit
    import json
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    J=json.load(open(HERE+'tex/ananta.json')); k=1/300
    def area_(p): return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1]))
    big=max(J['p'],key=lambda p:abs(area_(p))); sg=1 if area_(big)>0 else -1
    U=unary_union([Polygon(p).buffer(0) for p in J['p'] if area_(p)*sg>0]); U=U.difference(unary_union([Polygon(p).buffer(0) for p in J['p'] if area_(p)*sg<0])).simplify(.6)
    x0,y0,x1,y1=U.bounds; cx=(x0+x1)/2; G=list(U.geoms) if U.geom_type=='MultiPolygon' else [U]
    cu=bpy.data.curves.new('word','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=.26; cu.bevel_depth=.032; cu.bevel_resolution=3; cu.offset=-.03
    for g in G:
        for r in [g.exterior]+list(g.interiors):
            c=list(r.coords)[:-1]; sp=cu.splines.new('POLY'); sp.points.add(len(c)-1); sp.use_cyclic_u=True
            for q,(x,y) in zip(sp.points,c): q.co=((x-cx)*k,(y-y0)*k,0,1)
    CW=mat('cword',(.82,.36,.17),1,.27); cu.materials.append(CW); o=link(bpy.data.objects.new('word',cu)); o.rotation_euler=UPR; o.location=(0,0,.05); H=(y1-y0)*k; W=(x1-x0)*k
    print('WORD',round(W,2),round(H,2))
    FL=mat('fl',(.0045,.0042,.0040),0,.20); FL.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.17; floor(FL)
    rr=random.Random(4)                                   # traces in the floor, running out from under the word
    for i in range(34):
        x=-W/2+.1+i*(W-.2)/33; s=-1 if i%2 else 1; L=rr.uniform(.8,3.6); d=rr.choice((-1,1))*rr.uniform(.3,1.4); y=s*.45
        p=[(x,y),(x,y+s*L),(x+d,y+s*(L+abs(d))),(x+d,y+s*(L+abs(d)+rr.uniform(.5,5)))]; strip(p,.022,0,TRACE); cyl(p[-1][0],p[-1][1],0,.05,.008,TRACE,0,20)
    # the orbit: open, like the ring in the mark, with the ion in its gap
    R=W*.60; tilt=(math.radians(17),math.radians(-9),0); a_=math.radians(-52); gap=math.radians(7)
    ring=[]; N=240
    for i in range(N+1): t=a_+gap+(2*math.pi-2*gap)*i/N; ring.append((R*math.cos(t),R*.62*math.sin(t),0))
    b=new(lambda:(tube(ring,.030,GOLDP,res=6),sphere(R*math.cos(a_),R*.62*math.sin(a_),0,.21,IONM)))
    group(b,(0,0,.05+H*.50),tilt)
    lights(2.6,back=620,side=150,front=260); area((-6,-3.5,3.2),(0,0,1),2.2,3.2,150,(1,.66,.42)); area((0,5,4.5),(0,0,1),8,.8,260,(1,.74,.48))
    for p,sx,sy,pw,c in(((-4.5,-8,.5),1.6,3,42,(1,.72,.50)),((3.6,-9,.2),5,.9,22,(1,.78,.56)),((.5,-8,3.6),6,.5,30,(1,.84,.66))):
        area(p,(0,0,1.1),sx,sy,pw,c); bpy.context.scene.collection.all_objects[-1].visible_camera=False
    for q in bpy.data.objects:
        if q.type=='LIGHT': q.visible_camera=False
    e=link(bpy.data.objects.new('il',bpy.data.lights.new('il','POINT'))); e.data.energy=14; e.data.color=(1,.62,.25); e.data.shadow_soft_size=.2; bpy.context.view_layer.update(); e.location=[q for q in b if q.name.startswith('sph')][0].matrix_world.translation+Vector((0,-.32,.1))
    aim((0,0,.05+H*.44),-94,11,16.6,60,(0,0),4,(0,-.3,H*.5))
PARTS={'p10-led-module':(p10,-66,42),'smps-5v':(smps,-62,36),'panel-cables':(cables,-70,38),'led-board-complete':(board,-72,9),'esp32-devkit':(esp,-38,38),'arduino-uno':(uno,-62,42),'arduino-mega':(mega,-66,42),'attiny85':(tiny,-58,30),'sim800-gsm':(gsm,-62,38),'relay-module':(relay,-60,34)}
SC={'n_billboard':billboard,'n_shoes':shoes,'n_medical':medical,'n_hospital':hospital,'n_school':school,'n_restaurant':restaurant,'n_campus':campus,'n_token':token,'n_temple':temple,'n_rates':rates,'n_factory':factory,'n_sms':smsb,'chakra':chakra,'devices':lambda: devices('t_home.png','t_phone.png'),'saree':lambda: devices('s_home.png','s_item.png',.60),'vilasta':lambda: devices('tv_home.png','tv_phone.png',.95),'anatomy':exploded,'learn':learn,'controller':controller,'name':nameword}
SZ={'n_campus':(1400,875),'name':(2000,1000),'controller':(1800,1125),'learn':(1400,1050),'chakra':(1500,1000),'devices':(1500,1000),'vilasta':(1500,1000),'saree':(1500,1000),'anatomy':(1160,760)}
def clear():
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    bpy.ops.outliner.orphans_purge(do_local_ids=False,do_recursive=False) if False else None
for name in list(SC)+list(PARTS):
    if ONLY and name not in ONLY: continue
    if os.path.exists(OUT+name+'.png') and not DRAFT: continue
    w_,h_=SZ.get(name,(900,562)); k=.4 if DRAFT else 1; setup(int(w_*k),int(h_*k),8 if DRAFT else int(os.environ.get('SPP',40))); S.cycles.max_bounces=5; S.cycles.adaptive_threshold=.05
    clear(); t=time.time()
    if name in PARTS: f,az,el=PARTS[name]; o=new(f); floor(); lights(2.1,front=330); fit(o,az,el,62,1.10,5.6)
    else: SC[name]()
    shot(OUT+name+'.png'); print('T',name,round(time.time()-t,1),flush=True)
print('PROPSDONE',flush=True)
