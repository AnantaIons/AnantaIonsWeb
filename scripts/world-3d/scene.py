import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix
random.seed(7)
R=1.0; ORB=3.05
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
col=S.collection
def link(o): col.objects.link(o); return o
def mat(name,base,metal=0,rough=.4,emit=None,es=0,trans=0,coat=0,ior=1.45,aniso=0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*base,1); b.inputs['Metallic'].default_value=metal
    b.inputs['Roughness'].default_value=rough; b.inputs['IOR'].default_value=ior
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if coat: b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08
    if aniso: b.inputs['Anisotropic'].default_value=aniso
    return m
GOLD=mat('gold',(.86,.55,.16),1,.22)
GOLDP=mat('goldp',(.90,.58,.17),1,.09)
TRACE=mat('trace',(.80,.49,.13),1,.30)
COPPER=mat('copper',(.74,.30,.15),1,.24)
WIRE=mat('wire',(.80,.30,.13),1,.17)
MASK=mat('mask',(.0045,.0044,.0045),0,.30,coat=.15)
MASK.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.32
UNDER=mat('under',(.0085,.008,.0075),0,.26,coat=.4)
IONM=mat('ionm',(.92,.60,.18),1,.12,emit=(1,.46,.08),es=.24)
UI=mat('ui',(.9,.82,.7),0,.4,emit=(1,.86,.66),es=.95)
UIC=mat('uic',(.8,.4,.2),0,.4,emit=(1,.30,.07),es=.55)
UID=mat('uid',(.10,.08,.06),0,.35,emit=(1,.62,.30),es=.07)
EPOXY=mat('epoxy',(.012,.012,.012),0,.48)
STEEL=mat('steel',(.42,.40,.38),1,.28)
DARKM=mat('darkmetal',(.10,.095,.09),1,.30)
CERAM=mat('ceram',(.30,.19,.11),0,.45)
WHITE=mat('white',(.78,.75,.70),0,.55)
SILK=mat('silk',(.62,.60,.56),0,.6)
GLASS=mat('glass',(.80,.78,.74),0,.03,trans=1,ior=1.25)
LEDOFF=mat('ledoff',(.05,.035,.02),0,.25,coat=.5)
LEDON=mat('ledon',(1,.45,.06),0,.3,emit=(1,.27,.004),es=2.6)
GLOW=mat('glow',(1,.7,.3),0,.3,emit=(1,.55,.18),es=5)
# machined grooves + faint wear on copper
def grooves(m,scale=150,strength=.05):
    nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); wv=n.new('ShaderNodeTexWave'); wv.wave_type='RINGS'; wv.rings_direction='Z'
    wv.inputs['Scale'].default_value=scale/20; wv.inputs['Distortion'].default_value=0
    ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=3.2; ns.inputs['Detail'].default_value=6
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=strength; bp.inputs['Distance'].default_value=.02
    mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.17; mr.inputs['To Max'].default_value=.36
    l.new(tc.outputs['Object'],wv.inputs['Vector']); l.new(tc.outputs['Object'],ns.inputs['Vector'])
    l.new(wv.outputs['Color'],bp.inputs['Height']); l.new(bp.outputs['Normal'],b.inputs['Normal'])
    l.new(ns.outputs[0],mr.inputs['Value']); l.new(mr.outputs['Result'],b.inputs['Roughness'])
grooves(COPPER,190,.10)
def board_tex(m):
    nt=m.node_tree; n=nt.nodes; l=nt.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.4; ns.inputs['Detail'].default_value=8
    mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.18; mr.inputs['To Max'].default_value=.42
    l.new(tc.outputs['Object'],ns.inputs['Vector']); l.new(ns.outputs[0],mr.inputs['Value']); l.new(mr.outputs['Result'],b.inputs['Roughness'])
board_tex(MASK)

def mesh(name,v,f,m,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.update()
    me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    return link(bpy.data.objects.new(name,me))
def bevel(o,w,seg=3):
    b=o.modifiers.new('b','BEVEL'); b.width=w; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(40)
    for p in o.data.polygons: p.use_smooth=True
    return o
def box(x,y,z,sx,sy,sz,m,bv=.01,name='box',rot=0):
    v=[(a*sx/2,b*sy/2,c*sz/2) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=mesh(name,v,f,m); o.location=(x,y,z+sz/2); o.rotation_euler[2]=rot
    if bv: bevel(o,bv)
    return o
def cyl(x,y,z,r,h,m,bv=.01,n=64,name='cyl'):
    v=[(r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),k*h) for k in(0,1) for i in range(n)]
    f=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    o=mesh(name,v,f,m); o.location=(x,y,z)
    if bv: bevel(o,bv)
    return o
def sphere(x,y,z,r,m,seg=48,name='sph'):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    o=link(bpy.data.objects.new(name,me)); o.location=(x,y,z); return o
def dup(o,x,y,z,rot=0):
    n=o.copy(); n.location=(x,y,z); n.rotation_euler[2]=rot; link(n); return n
def arc_band(r0,r1,h,a0,a1,m,z=0,n=200,bv=.0,name='arc',closed=False):
    v=[];f=[]
    for i in range(n+1):
        a=a0+(a1-a0)*i/n; c,s=math.cos(a),math.sin(a)
        v+=[(r0*c,r0*s,0),(r1*c,r1*s,0),(r1*c,r1*s,h),(r0*c,r0*s,h)]
    for i in range(n):
        k=4*i; j=k+4
        f+=[(k,j,j+1,k+1),(k+1,j+1,j+2,k+2),(k+2,j+2,j+3,k+3),(k+3,j+3,j,k)]
    f+=[(0,1,2,3),(4*n+3,4*n+2,4*n+1,4*n)]
    o=mesh(name,v,f,m); o.location[2]=z
    if bv: bevel(o,bv,4)
    return o
def tube(pts,r,m,cyc=False,name='tube',res=6):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res; cu.use_fill_caps=True
    sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    sp.use_cyclic_u=cyc; sp.use_smooth=True
    cu.materials.append(m); return link(bpy.data.objects.new(name,cu))

# ---- board ----
box(0,0,-.3,60,60,.3,MASK,0,'board')
# ---- traces: mitred strips merged into two meshes ----
class Strips:
    def __init__(s): s.v=[];s.f=[]
    def add(s,pts,w,h):
        P=[Vector(p) for p in pts]; n=len(P)
        if n<2: return
        L=[];Rr=[]
        for i in range(n):
            d0=(P[i]-P[i-1]).normalized() if i>0 else (P[1]-P[0]).normalized()
            d1=(P[i+1]-P[i]).normalized() if i<n-1 else d0
            t=(d0+d1); t=t.normalized() if t.length>1e-6 else d0
            nn=Vector((-t.y,t.x)); c=max(.3,nn.dot(Vector((-d0.y,d0.x))))
            L.append(P[i]+nn*(w/2/c)); Rr.append(P[i]-nn*(w/2/c))
        b=len(s.v)
        for a,c in zip(L,Rr): s.v+=[(a.x,a.y,0),(a.x,a.y,h),(c.x,c.y,h),(c.x,c.y,0)]
        for i in range(n-1):
            k=b+4*i;j=k+4
            s.f+=[(k,k+1,j+1,j),(k+1,k+2,j+2,j+1),(k+2,k+3,j+3,j+2)]
        s.f+=[(b,b+3,b+2,b+1),(b+4*(n-1),b+4*(n-1)+1,b+4*(n-1)+2,b+4*(n-1)+3)]
def offs(pts,d):
    P=[Vector(p) for p in pts];n=len(P);out=[]
    for i in range(n):
        d0=(P[i]-P[i-1]).normalized() if i>0 else (P[1]-P[0]).normalized()
        d1=(P[i+1]-P[i]).normalized() if i<n-1 else d0
        t=(d0+d1).normalized(); nn=Vector((-t.y,t.x)); c=nn.dot(Vector((-d0.y,d0.x)))
        out.append(tuple(P[i]+nn*(d/c)))
    return out
gs=Strips(); us=Strips()
ANG=[90,30,-30,-90,-150,150]
POS=[(ORB*math.cos(math.radians(a)),ORB*math.sin(math.radians(a))) for a in ANG]
def oct_path(p,q,diag_first=False,split=.5):
    dx,dy=q[0]-p[0],q[1]-p[1]; a=min(abs(dx),abs(dy)); sx=math.copysign(1,dx); sy=math.copysign(1,dy)
    if a<1e-3: return [p,q]
    rest=(dx-sx*a,dy-sy*a)
    m=(p[0]+rest[0]*split,p[1]+rest[1]*split); e=(m[0]+sx*a,m[1]+sy*a)
    out=[p,m,e,q]; r=[out[0]]
    for o in out[1:]:
        if (Vector(o)-Vector(r[-1])).length>1e-3: r.append(o)
    return r
for (x,y),a in zip(POS,ANG):
    ar=math.radians(a); p=(1.12*math.cos(ar),1.12*math.sin(ar)); d=Vector((x,y))
    if abs(x)<.1: path=[p,(0,y)]
    else: path=oct_path(p,(x,y),split=.45)
    for k in range(-4,5):
        w=.034 if k%4 else .055
        gs.add(offs(path,k*.085),w,.012)
# orbit line, as two fine gold rings with breaks at modules
for rr,w in((ORB,.02),(ORB+.09,.008)):
    for a in ANG:
        a0=math.radians(a+13); a1=math.radians(a+47); n=60
        gs.add([(rr*math.cos(a0+(a1-a0)*i/n),rr*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)],w,.010)
for rr,w in((1.62,.012),):
    n=240; gs.add([(rr*math.cos(2*math.pi*i/n),rr*math.sin(2*math.pi*i/n)) for i in range(n+1)],w,.010)
for i in range(180):
    a=2*math.pi*i/180; l=.09 if i%15==0 else .04
    gs.add([(1.66*math.cos(a),1.66*math.sin(a)),((1.66+l)*math.cos(a),(1.66+l)*math.sin(a))],.008,.010)
# under-mask routing across the whole board
def near_mod(x,y,r=.85): return any((x-a)**2+(y-b)**2<r*r for a,b in POS)
for _ in range(330):
    x,y=random.uniform(-13,13),random.uniform(-13,13); dirs=[(1,0),(1,1),(0,1),(-1,1),(-1,0),(-1,-1),(0,-1),(1,-1)]
    di=random.randrange(8); pts=[(x,y)]
    for s in range(random.randint(2,5)):
        L=random.uniform(.5,2.6); dx,dy=dirs[di]; nrm=math.hypot(dx,dy); x+=dx/nrm*L; y+=dy/nrm*L; pts.append((x,y)); di=(di+random.choice((-1,1)))%8
    hh=.004+.0055*_/330
    for k in range(random.randint(1,7)):
        us.add(offs(pts,k*.075),.036,hh)
# outward gold traces beyond the orbit
for (x,y),a in zip(POS,ANG):
    ar=math.radians(a); ux,uy=math.cos(ar),math.sin(ar)
    q=(x+ux*9,y+uy*9)
    if abs(x)<.1: path=[(x,y),(x,y+math.copysign(11,uy))]
    else: path=oct_path((x,y),q,split=.35)
    for k in(-3,-2,2,3): gs.add(offs(path,k*.12),.03,.011)
mesh('gtr',gs.v,gs.f,TRACE); mesh('utr',us.v,us.f,UNDER)
# vias + pads
via=arc_band(.022,.05,.014,0,2*math.pi,TRACE,n=20,name='via'); via.location=(20,20,0)
passive=[]
def chip0402(m,L=.16,W=.08,H=.06):
    v=[];f=[];mi=[]
    def bx(x0,x1,e,mid):
        b=len(v)
        for a in(x0,x1):
            for c in(-1,1):
                for d in(0,1): v.append((a,c*(W/2+e),d*(H+e)))
        for q in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)): f.append(tuple(b+i for i in q)); mi.append(mid)
    bx(-L*.3,L*.3,0,0); bx(-L/2,-L*.3,.004,1); bx(L*.3,L/2,.004,1)
    me=bpy.data.meshes.new('p'); me.from_pydata(v,[],f); me.materials.append(m); me.materials.append(STEEL)
    for p,i in zip(me.polygons,mi): p.material_index=i
    o=link(bpy.data.objects.new('p',me)); o.location=(22,22,0); return o
pc=chip0402(CERAM); pr=chip0402(EPOXY); pg=chip0402(DARKM,.22,.13,.08)
def soic(n=8,W=.42,Lp=.1):
    v=[];f=[];mi=[]
    H=n/2*Lp+.06
    def bx(cx,cy,cz,sx,sy,sz,mid):
        b=len(v)
        for a in(-1,1):
            for c in(-1,1):
                for d in(-1,1): v.append((cx+a*sx/2,cy+c*sy/2,cz+d*sz/2))
        for q in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)): f.append(tuple(b+i for i in q)); mi.append(mid)
    bx(0,0,.08,W,H,.11,0)
    for i in range(n//2):
        y=(i-(n/2-1)/2)*Lp
        for s in(-1,1): bx(s*(W/2+.05),y,.02,.11,.045,.025,1); bx(s*(W/2+.012),y,.055,.028,.045,.07,1)
    me=bpy.data.meshes.new('so'); me.from_pydata(v,[],f); me.materials.append(EPOXY); me.materials.append(GOLD)
    for p,i in zip(me.polygons,mi): p.material_index=i
    o=link(bpy.data.objects.new('so',me)); o.location=(24,24,0); return o
s8=soic(8); s16=soic(16,.5); s20=soic(24,.62)
placed=[]
def free(x,y,r):
    if math.hypot(x,y)<1.95 or near_mod(x,y,.8+r): return False
    # keep the main bundles clear
    for (px,py) in POS:
        d=Vector((px,py)).normalized(); t=x*d.x+y*d.y
        if t>0 and abs(-d.y*x+d.x*y)<.5+r: return False
    if abs(math.hypot(x,y)-ORB)<.16+r: return False
    if any((x-a)**2+(y-b)**2<(r+c)**2 for a,b,c in placed): return False
    placed.append((x,y,r)); return True
for _ in range(900):
    x,y=random.gauss(0,4.6),random.gauss(0,4.6)
    k=random.random(); rot=random.choice((0,math.pi/2))
    if k<.06:
        if free(x,y,.42): dup(random.choice((s8,s16,s20)),x,y,0,rot)
    elif k<.5:
        if free(x,y,.13):
            n=random.randint(1,4); o=random.choice((pc,pr,pc))
            for i in range(n):
                ox=(0,.13*i) if rot==0 else (.13*i,0); dup(o,x+ox[0],y+ox[1],0,rot)
    elif k<.6:
        if free(x,y,.16): dup(pg,x,y,0,rot)
    else:
        if free(x,y,.07): dup(via,x,y,0)
# ---- the ring ----
g=math.radians(20); c45=math.radians(45)
ring=arc_band(1-.1923,1+.1923,.30,c45+g,c45-g+2*math.pi,COPPER,z=.10,n=280,bv=.022,name='ring')
arc_band(1-.15,1+.15,.10,c45+g,c45-g+2*math.pi,EPOXY,z=0,n=160,name='foot')
# gold inlay line in the top face
arc_band(1-.012,1+.012,.004,c45+g+.03,c45-g+2*math.pi-.03,GOLDP,z=.40,n=260,name='inlay')
ION=(math.cos(c45),math.sin(c45),.30)
sphere(*ION,.2154,IONM,96,'ion')
arc_band(.10,.17,.05,0,2*math.pi,GOLD,z=0,n=64,name='seat').location=(ION[0],ION[1],0)
# inner floor of ring: fine concentric gold + central pad
for rr in(.30,.42,.54,.66): arc_band(rr-.006,rr+.006,.010,0,2*math.pi,TRACE,n=120)
cyl(0,0,0,.11,.018,TRACE,.004)
for i in range(24):
    a=2*math.pi*i/24; dup(via,.60*math.cos(a),.60*math.sin(a),0)
# ---- six modules ----
P=dict(zip(('eng','dig','dis','des','com','res'),POS))
def pad(x,y,s=1.24):
    box(x,y,0,s,s,.05,DARKM,.012,'pad')
    q=Strips(); h=s/2+.07; q.add([(x-h,y-h),(x+h,y-h),(x+h,y+h),(x-h,y+h),(x-h,y-h)],.016,.017); mesh('pf',q.v,q.f,TRACE)
# engineering: processor
x,y=P['eng']; pad(x,y)
box(x,y,.05,1.1,1.1,.05,EPOXY,.01); box(x,y,.10,.74,.74,.10,STEEL,.03)
m=arc_band(.20-.0385,.20+.0385,.006,c45+g,c45-g+2*math.pi,GOLDP,z=.20,n=80); m.location=(x,y,.20)
o=cyl(x+.2*math.cos(c45),y+.2*math.sin(c45),.20,.043,.006,GOLDP,0,32)
for i in range(18):
    t=(i-8.5)*.056
    for sx,sy in((t,.47),(t,-.47),(.47,t),(-.47,t)): box(x+sx,y+sy,.10,.032,.05 if abs(sy)>.4 else .032,.012,GOLD,0) if abs(sy)>.4 else box(x+sx,y+sy,.10,.05,.032,.012,GOLD,0)
# digital: page layers floating apart
x,y=P['dig']; pad(x,y)
def frame(cx,cy,z,W,H,mm,w=.010):
    q=Strips(); h1,h2=W/2,H/2; q.add([(-h1,-h2),(h1,-h2),(h1,h2),(-h1,h2),(-h1,-h2)],w,.010); o=mesh('fr',q.v,q.f,mm); o.location=(cx,cy,z)
LZ=[.10,.26,.42,.58]
box(x,y,LZ[0],1.0,.76,.03,EPOXY,.01); frame(x,y,LZ[0]+.03,1.0,.76,GOLD,.014)
for z in LZ[1:]: box(x,y,z,1.0,.76,.012,GLASS,.003); frame(x,y,z+.004,1.0,.76,GOLD,.009)
def bar(z,cx,cy,w,h,mm): box(x+cx,y+cy,z+.013,w,h,.006,mm,0)
for k in range(-4,5): bar(LZ[0]+.018,k*.11,0,.004,.70,TRACE)
for k in range(-3,4): bar(LZ[0]+.018,0,k*.11,.94,.004,TRACE)
bar(LZ[1],.24,.08,.38,.30,UIC); [bar(LZ[1],-.32+.32*k,-.24,.27,.17,UID) for k in range(3)]
bar(LZ[2],-.28,-.05,.16,.055,GOLDP); [bar(LZ[2],-.32+.32*k,-.27,.16,.014,UI) for k in range(3)]; [bar(LZ[2],-.32+.32*k,-.235,.21,.018,UI) for k in range(3)]
bar(LZ[3],-.42,.31,.06,.03,GOLDP); [bar(LZ[3],.14+.11*k,.31,.075,.014,UI) for k in range(4)]
bar(LZ[3],-.24,.18,.42,.05,UI); bar(LZ[3],-.30,.10,.30,.05,UI); bar(LZ[3],-.29,.035,.32,.013,UI)
# displays: led matrix
x,y=P['dis']; pad(x,y); box(x,y,.05,1.12,1.12,.12,EPOXY,.02)
N=18; pit=1.04/N
bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=8,radius=pit*.36)
def ledmesh(mm):
    me=bpy.data.meshes.new('led'); bm.to_mesh(me); me.materials.append(mm)
    for p in me.polygons: p.use_smooth=True
    return me
on,off=ledmesh(LEDON),ledmesh(LEDOFF)
for i in range(N):
    for j in range(N):
        px,py=(i-(N-1)/2),(j-(N-1)/2); r=math.hypot(px,py); a=math.degrees(math.atan2(py,px))
        lit=(4.7<=r<=7.6 and not(45-24<a<45+24)) or math.hypot(px-4.5,py-4.5)<1.5
        o=link(bpy.data.objects.new('l',on if lit else off)); o.location=(x+px*pit,y+py*pit,.168); o.scale=(1,1,.7)
# design studio: spiral ribbon with a white sphere
x,y=P['des']; pad(x,y); cyl(x,y,.05,.56,.05,WHITE,.012,96)
v=[];f=[];n=260
for i in range(n+1):
    t=i/n; a=t*2*math.pi*2.15+math.radians(30); rr=.13*math.exp(1.36*t); h=.62*(1-t)**1.25+.05
    for dr in(-.009,.009):
        for z in(0,h): v.append(((rr+dr)*math.cos(a),(rr+dr)*math.sin(a),z))
for i in range(n):
    k=4*i;j=k+4; f+=[(k,j,j+1,k+1),(k+2,k+3,j+3,j+2),(k+1,j+1,j+3,k+3)]
f+=[(0,1,3,2)]
o=mesh('spiral',v,f,WIRE,True); o.location=(x,y,.10)
sphere(x,y,.17,.075,GOLDP); sphere(x+.40,y-.33,.05+.05+.05,.05,WHITE)
# components: toroid, capacitors, resistor, dip
x,y=P['com']; pad(x,y)
tx,ty=x-.24,y+.22; tor=[]; turns=30
bm2=bmesh.new()
v=[];f=[];n1,n2=72,20
for i in range(n1):
    a=2*math.pi*i/n1
    for j in range(n2):
        b=2*math.pi*j/n2; q=.20+.062*max(-1,min(1,1.25*math.cos(b))); v.append((q*math.cos(a),q*math.sin(a),.075*max(-1,min(1,1.25*math.sin(b)))))
for i in range(n1):
    for j in range(n2): f.append((i*n2+j,((i+1)%n1)*n2+j,((i+1)%n1)*n2+(j+1)%n2,i*n2+(j+1)%n2))
o=mesh('core',v,f,EPOXY,True); o.location=(tx,ty,.16)
pts=[]
for i in range(turns*20+1):
    t=i/(turns*20); a=math.radians(20)+t*math.radians(320); b=2*math.pi*turns*t
    q=.20+.080*max(-1,min(1,1.2*math.cos(b))); pts.append((tx+q*math.cos(a),ty+q*math.sin(a),.16+.094*max(-1,min(1,1.2*math.sin(b)))))
tube(pts,.0125,WIRE,name='wind',res=3)
for cx,cy,r,h in((.27,.24,.17,.50),(.40,-.10,.095,.32),(.18,-.12,.095,.32)):
    cyl(x+cx,y+cy,.05,r,h,EPOXY,.02); cyl(x+cx,y+cy,.05+h-.004,r*.86,.008,STEEL,.003); arc_band(r+.0005,r+.002,h*.8,2.2,2.9,GOLD,n=20).location=(x+cx,y+cy,.05+h*.08)
    q=Strips(); q.add([(x+cx-r*.6,y+cy),(x+cx+r*.6,y+cy)],.008,.001); mesh('k',q.v,q.f,EPOXY).location[2]=.05+h+.005
d=dup(s16,x-.27,y-.34,.05,math.pi/2); d.scale=(.62,.62,.62)
for k in range(3):
    ry=y-.30-.09*k; tube([(x+.02,ry,.10),(x+.50,ry,.10)],.008,GOLD,res=3); tube([(x+.14,ry,.10),(x+.38,ry,.10)],.034,CERAM,res=6)
    for b,mm in((.18,GOLD),(.23,EPOXY),(.28,WIRE),(.33,GOLD)): tube([(x+b,ry,.10),(x+b+.018,ry,.10)],.0355,mm,res=6)
# research: diamond-like lattice
x,y=P['res']; pad(x,y)
a0=.40; atoms=[]
B=[(0,0,0),(0,.5,.5),(.5,0,.5),(.5,.5,0)]
for i in range(-1,3):
    for j in range(-1,3):
        for k in range(-1,3):
            for b in B:
                for t in(0,.25):
                    p=(i+b[0]+t,j+b[1]+t,k+b[2]+t)
                    if all(-.01<=c<=2.01 for c in p): atoms.append((p,t))
sm=sphere(30,30,0,.042,GOLDP,24); sm2=sphere(30,30,0,.034,WIRE,24)
def wp(p): return (x+(p[0]-1)*a0,y+(p[1]-1)*a0,.06+p[2]*a0)
deg=lambda p,t: sum(1 for q,u in atoms if u!=t and abs((Vector(p)-Vector(q)).length-.433)<.01)
atoms=[(p,t) for p,t in atoms if deg(p,t)>=2]
for p,t in atoms: dup(sm if t==0 else sm2,*wp(p))
bv=[]
for i,(p,t) in enumerate(atoms):
    for q,u in atoms[i+1:]:
        if t!=u and abs((Vector(p)-Vector(q)).length-.433)<.01: tube([wp(p),wp(q)],.010,STEEL,res=2)
# ---- light ----
def area(loc,tgt,sx,sy,power,color=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=power; l.color=color
    o=link(bpy.data.objects.new('a',l)); o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
LBACK=area((-7,7.5,5.5),(0,.5,0),9,1.6,760,(1,.90,.78))      # long back strip
LSIDE=area((8,5,4),(.5,0,0),1.2,7,420,(1,.80,.60))            # warm side strip
LFR=area((-3,-8,8),(0,0,0),5,5,250,(.92,.95,1))             # soft front fill
LTOP=area((1.5,2,9.5),(0,0,0),7,.8,260,(1,.94,.86))          # overhead strip
pl=bpy.data.lights.new('ion','POINT'); pl.energy=16; pl.color=(1,.62,.25); pl.shadow_soft_size=.12
o=link(bpy.data.objects.new('ion',pl)); o.location=(ION[0]+.35,ION[1]+.35,.55)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True
bg=w.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.9,.8,.7,1); bg.inputs[1].default_value=.012
# ---- camera ----
cam=bpy.data.cameras.new('c'); CO=link(bpy.data.objects.new('c',cam)); S.camera=CO; cam.sensor_fit='AUTO'
def aim(tgt,az,el,dist,lens=50,shift=(0,0),f=None,focus=None):
    az,el=math.radians(az),math.radians(el); t=Vector(tgt)
    d=Vector((math.cos(el)*math.cos(az),math.cos(el)*math.sin(az),math.sin(el)))
    loc=t+d*dist; right=Vector((-math.sin(az),math.cos(az),0)); up=d.cross(right)
    M=Matrix((right,up,d)).transposed().to_4x4(); M.translation=loc; CO.matrix_world=M
    cam.lens=lens; cam.shift_x,cam.shift_y=shift
    if f: cam.dof.use_dof=True; cam.dof.aperture_fstop=f; cam.dof.focus_distance=(loc-Vector(focus or tgt)).dot(d)
    else: cam.dof.use_dof=False
def setup(w,h,spp):
    S.render.engine='CYCLES'; c=S.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.04
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=7; c.transmission_bounces=6; c.glossy_bounces=4; c.diffuse_bounces=2
    c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
    S.render.resolution_x=w; S.render.resolution_y=h; S.render.resolution_percentage=100
    S.render.image_settings.file_format='PNG'; S.render.use_persistent_data=True
    S.view_settings.view_transform='AgX'
    try: S.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
def shot(path): S.render.filepath=path; bpy.ops.render.render(write_still=True)

def ease(t): return t*t*(3-2*t)
def lerp(a,b,t): return a+(b-a)*t
def path(u,mob=False):
    e=ease(u); az=lerp(64,-90,ease(min(1,u*1.04)))
    el=lerp(15 if not mob else 24,89.99,ease(u)**1.15); 
    d0,d1=(4.6,25) if not mob else (7.6,20.5)
    d=math.exp(lerp(math.log(d0),math.log(d1),e))
    tgt=(lerp(.12,0,e),lerp(.12,0,e),lerp(.22,0,e))
    sh=(lerp(-.17,0,e),lerp(.0,0,e)) if not mob else (0,lerp(-.225,0,e))
    q=min(1,ease(min(1,u*1.35)))
    for L,p0,p1,e0,e1 in((LSIDE,(8,5,4),(15,9,7),420,1500),(LTOP,(1.5,2,9.5),(-13,12,11),260,2700),(LBACK,(-7,7.5,5.5),(-14,13,8),760,4600),(LFR,(-3,-8,8),(-10,-16,11),250,1200)):
        L.data.energy=lerp(e0,e1,q); L.location=[lerp(i,j,q) for i,j in zip(p0,p1)]
        L.rotation_euler=(-L.location).to_track_quat('-Z','Y').to_euler()
    foc=ION if u<.02 else (lerp(ION[0],0,e),lerp(ION[1],0,e),lerp(ION[2],.1,e))
    aim(tgt,az,el,d,50,sh,lerp(1.8,11,min(1,e*1.6)),foc)
STILL={'eng':(-62,38,3.5),'dig':(-66,43,3.5),'dis':(-120,36,3.6),'des':(-60,30,3.5),'com':(-118,36,3.4),'res':(-58,20,4.0)}
HT={'eng':.12,'dig':.28,'dis':.12,'des':.26,'com':.18,'res':.42}
def still(k,lens=58,shift=(0,0),f=2.6,dist=1):
    for L,p,e in((LSIDE,(8,5,4),300),(LTOP,(1.5,2,9.5),170),(LBACK,(-7,7.5,5.5),520),(LFR,(-3,-8,8),190)):
        L.data.energy=e; L.location=p; L.rotation_euler=(-L.location).to_track_quat('-Z','Y').to_euler()
    x,y=P[k]; az,el,d=STILL[k]; aim((x,y,HT[k]),az,el,d*dist,lens,shift,f)
