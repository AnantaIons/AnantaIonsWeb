"""Concept pictures for the Research page: an artificial hand, a personal AI
   assistant and new medicine. Concepts only, nothing here is a product.
   python3 research.py <out dir> [draft] [hand|assistant|medicine]   writes research-<name>.png"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'cycle.py').read().split("# ---- parts and shipping ----")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))+'/'",""))
k=.4 if DRAFT else 1
SOFT=mat('soft',(.10,.34,.26),0,.55); PETAL=[mat('pt%d'%i,c,0,.6) for i,c in enumerate([(.78,.26,.02),(.86,.36,.03),(.62,.17,.015)])]; CLAY=mat('clay',(.40,.15,.07),0,.8); TEA=mat('tea',(.32,.15,.06),0,.25); BRASS=mat('brass',(.62,.40,.14),1,.24); IVORY=mat('ivory',(.80,.72,.58),0,.32,coat=.6); WAVE=lit('wave',(1,.52,.14),2.0)
def seg(a,b,r0,r1,m,n=28):                                # tapered rod between two points
    a,b=Vector(a),Vector(b); d=(b-a); L=d.length; q=d.to_track_quat('Z','Y'); v=[]; prof=[(0,0),(r0*.7,0),(r0,.04*L),(r1,.96*L),(r1*.7,L),(0,L)]
    for r,z in prof: v+=[tuple(a+q@Vector((r*math.cos(2*math.pi*i/n),r*math.sin(2*math.pi*i/n),z))) for i in range(n)]
    return mesh('seg',v,[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)],m,True)
def lerp(a,b,t): return tuple(a[i]+(b[i]-a[i])*t for i in range(3))
def finger(pts,r=.105,tip=True):
    for i in range(len(pts)-1):
        a,b=pts[i],pts[i+1]; q=r*(1-.10*i); last=i==len(pts)-2
        seg(a,b,.034,.034,COPPER); seg(lerp(a,b,.17),lerp(a,b,.86 if not last else .62),q,q*.90,DARKM); seg(lerp(a,b,.23),lerp(a,b,.25),q*1.03,q*1.03,GOLDP); 
        o=cyl(0,0,-q*.98,q*.80,q*1.96,GOLD,.012,36); o.location=a; o.rotation_euler=(R(90),0,0); o=cyl(0,0,-q*1.04,q*.42,q*2.08,DARKM,.01,24); o.location=a; o.rotation_euler=(R(90),0,0)
        if last: seg(lerp(a,b,.66),b,q*.90,q*.80,SOFT); ball(*b,q*.80,SOFT); seg(lerp(a,b,.64),lerp(a,b,.68),q*.95,q*.95,GOLDP)
def marigold(x,y,z,s=1):
    rr=random.Random(4)
    for ring_,(rad,n,h,t) in enumerate(((.30,15,-.05,18),(.25,14,.03,34),(.19,12,.10,52),(.12,9,.16,68),(.05,5,.20,84))):
        for i in range(n):
            a=2*math.pi*(i+.5*(ring_%2))/n+rr.uniform(-.06,.06); o=sphere(0,0,0,.085*s,PETAL[(i+ring_)%3],16); o.scale=(1.25,.95,.42); o.location=(x+rad*s*math.cos(a),y+rad*s*math.sin(a),z+h*s); o.rotation_euler=(0,-R(t),a)
    cyl(x,y,z-.20*s,.12*s,.16*s,LEAF,.03,24)
def hand():
    cyl(0,.1,-1.42,1.05,.10,DARKM,.03,96); arc_band(.92,.95,.012,0,R(359.9),GOLDP,n=120).location=(0,.1,-1.325)
    seg((0,.08,-1.34),(0,.02,-.12),.33,.27,DARKM,64); [seg((0,.08-.05*t,-1.30+1.18*t),(0,.08-.05*t,-1.30+1.18*t+.05),.345-.055*t,.345-.055*t,m,64) for t,m in((.0,COPPER),(.10,GOLDP),(.86,COPPER),(.95,GOLDP))]
    for i in range(5): box(-.16+i*.08,-.300,-.86,.045,.02,.10+.13*[.3,.7,1,.55,.8][i],GRN,.004)
    o=cyl(0,0,-.17,.20,.34,GOLD,.02,48); o.location=(0,0,-.06); o.rotation_euler=(R(90),0,0)
    # palm: dark shell, copper plate, our ring
    prof=[(-.30,.02),(.30,.02),(.50,.42),(.47,.92),(.30,1.03),(-.34,1.03),(-.49,.90),(-.50,.40)]; n=len(prof)
    def slab(y0,y1,m,s=1,b=.05): o=mesh('palm',[(x*s,y0,.53+(z-.53)*s) for x,z in prof]+[(x*s,y1,.53+(z-.53)*s) for x,z in prof],[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m); q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=5; return o
    slab(-.17,.17,DARKM); slab(-.205,-.15,COPPER,.86,.03); slab(-.222,-.19,EPOXY,.78,.02)
    F=[[(-.37,-.04,1.02),(-.62,-.14,1.45),(-.93,-.28,1.44),(-1.08,-.34,1.20)],[(-.12,-.02,1.07),(-.14,-.06,1.57),(-.13,-.14,1.94),(-.10,-.26,2.20)],[(.13,-.02,1.05),(.19,-.06,1.52),(.23,-.14,1.87),(.25,-.26,2.12)],[(.36,-.02,.98),(.49,-.05,1.34),(.57,-.12,1.61),(.62,-.22,1.83)]]
    for i,f in enumerate(F): finger(f,.108 if i<3 else .092)
    finger([(-.40,-.06,.30),(-.78,-.20,.50),(-1.02,-.30,.80),(-1.09,-.35,1.06)],.118)
    for i,f in enumerate(F): tube([(-.12+.08*i,-.235,.06),(-.18+.12*i,-.242,.42),(f[0][0]*.92,-.232,.94)],.013,GOLDP,res=8)
    tube([(-.16,-.235,.10),(-.30,-.24,.26),(-.40,-.20,.34)],.013,GOLDP,res=8); up(lambda:body(),0,-.235,.55,90,0,.27)
    tube([(-1.09,-.42,.42),(-1.10,-.43,.95),(-1.10,-.44,1.44),(-1.06,-.42,1.86)],.026,LEAF,res=10); group(new(lambda:marigold(0,0,0,1.15)),(-1.05,-.46,2.02),(R(52),R(-8),0))
    for s_,z in((-1,.62),(1,.80)): o=sphere(0,0,0,.13,LEAF,20); o.scale=(1.5,.12,.55); o.location=(-1.09+s_*.17,-.43,z); o.rotation_euler=(0,-s_*R(30),0)
    lamp(-1.2,-1.2,2.3,16); lamp(.2,-1.6,.55,5)
def kulhad(x,y,z,s=1): lathe([(0,0),(.17*s,0),(.19*s,.03*s),(.25*s,.40*s),(.265*s,.44*s),(.245*s,.44*s),(.225*s,.36*s),(0,.36*s)],x,y,z,CLAY); cyl(x,y,z+.355*s,.222*s,.012,TEA,0,48)
def assistant():
    box(0,.1,-.12,12,2.7,.12,mat('wd2',(.115,.052,.024),0,.38,coat=.4),.03)
    cyl(-.95,.10,0,.56,.10,DARKM,.03,96); cyl(-.95,.10,.10,.52,.012,GOLD,.004,96); up(lambda:body(),-.95,.06,1.12,86,-6,1.10); lamp(-.3,-.9,1.8,34); lamp(1.6,-1.6,1.5,16)
    for i in range(17):                                    # a voice, drawn as light
        h=.10+.62*abs(math.sin(i*.92)*math.sin(i*.41+.6))*math.exp(-((i-6)/9.0)**2)+.03; cyl(.42+i*.125,.05,1.08-h/2,.026,h,WAVE,.02,16)
    kulhad(1.95,-.42,0,1.15)
    def nb(): box(0,0,0,1.06,.80,.05,COPPER,.02); box(.01,0,.045,1.0,.75,.035,PAPER,.006); [box(-.02,.25-i*.095,.081,.74-.16*(i%3),.012,.002,INK,0) for i in range(6)]
    group(new(nb),(.62,-.62,0),(0,0,R(10))); group(new(lambda:(cyl(0,0,0,.022,.78,GOLD,.003,6),cyl(0,0,.78,.022,.06,COPPER,.003,16))),(.62,-1.02,.11),(0,R(90),R(24)))
    def specs(): [setattr(o,'location',(s*.21,0,0)) for s in(-1,1) for o in [arc_band(.155,.178,.02,0,R(359.9),GOLD,n=60)]]; tube([(-.05,0,.01),(0,.03,.02),(.05,0,.01)],.012,GOLD,res=6); [tube([(s*.38,.02,.01),(s*.40,.30,.02),(s*.38,.62,.0)],.011,GOLD,res=6) for s in(-1,1)]
    group(new(specs),(-.28,-.86,.04),(R(6),0,R(-16)))
    cyl(3.05,.42,0,.24,.34,CLAY,.03,48); bush(3.05,.42,.95,5); [setattr(o,'location',(o.location.x,o.location.y,o.location.z+.32)) for o in bpy.data.objects if o.name.startswith('sph') and o.active_material==LEAF]
def medicine():
    cyl(-.25,.25,0,1.55,.07,DARKM,.02,128); arc_band(1.44,1.475,.012,0,R(359.9),GOLDP,n=160).location=(-.25,.25,.068)
    # a molecule: six-ring with branches (not a real drug)
    A=[(math.cos(R(60*i+30))*.52,0,math.sin(R(60*i+30))*.52) for i in range(6)]; B=[(0,3),(1,4),(2,5)]
    X_={0:(.98,.06,.62),2:(-1.0,-.10,.60),3:(-.95,.12,-.58),5:(1.02,-.08,-.60)}; Y_={0:(1.42,-.14,.42),2:(-1.02,-.22,1.12),5:(1.44,.12,-.34)}
    def mol():
        for i in range(6): a,b=A[i],A[(i+1)%6]; seg(a,b,.045,.045,GOLDP); ball(*a,.155,COPPER if i%2 else DARKM); i%2 or seg(tuple(c*.80 for c in a),tuple(c*.80 for c in b),.022,.022,GOLDP)
        for i,p in X_.items(): seg(A[i],p,.045,.045,GOLDP); ball(*p,.135,PAT if i in(0,3) else COPPER)
        for i,p in Y_.items(): seg(X_[i],p,.045,.045,GOLDP); ball(*p,.11,SPARK if i==0 else IVORY)
    group(new(mol),(-.25,.25,1.72),(R(-8),R(-12),R(14))); lamp(1.0,-.6,2.3,14)
    # vial
    v=(-1.15,-.42,.07); lathe([(0,0),(.25,0),(.27,.03),(.27,.62),(.15,.74),(.15,.86),(.17,.87)],*v,CLEAR); lathe([(0,.015),(.235,.02),(.25,.05),(.25,.40),(0,.40)],*v,LIQ); cyl(v[0],v[1],v[2]+.84,.185,.12,GOLD,.01,48); cyl(v[0],v[1],v[2]+.96,.12,.05,DARKM,.01,36); box(v[0],v[1]-.262,v[2]+.15,.30,.02,.22,PAPER,.004)
    # capsules
    def cap(m): seg((-.14,0,0),(.01,0,0),.088,.088,m); ball(-.13,0,0,.088,m); seg((.0,0,0),(.14,0,0),.082,.082,IVORY); ball(.13,0,0,.082,IVORY)
    for (x,y,a),m in zip(((-.42,-.92,18),(-.05,-1.02,-34),(.26,-.80,62)),(COPPER,PAT,GOLD)): group(new(lambda:cap(m)),(x,y,.155),(0,0,R(a)))
    # brass mortar and pestle
    lathe([(0,0),(.26,0),(.28,.05),(.16,.13),(.18,.20),(.38,.34),(.43,.72),(.46,.76),(.41,.77),(.36,.42),(0,.30)],.95,-.36,.07,BRASS,72); seg((.98,-.36,.48),(1.36,-.44,1.32),.095,.050,BRASS); ball(1.375,-.443,1.35,.075,BRASS)
    for i in range(3): o=sphere(0,0,0,.15,LEAF,20); o.scale=(1.35,.72,.10); o.location=(.52+i*.10,-1.05+.10*(i%2),.10+.02*i); o.rotation_euler=(R(8),R(-10+14*i),R(20+55*i))
VIEW={'hand':((-.12,0,.56),(-1.1,-9.6,1.7),55),'assistant':((.62,.0,.78),(.25,-9.2,3.5),49),'medicine':((-.05,0,1.06),(.6,-9.0,3.1),58)}
for name,f in(('hand',hand),('assistant',assistant),('medicine',medicine)):
    if ONLY and name not in ONLY: continue
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    setup(int(1500*k),int(1000*k),24 if DRAFT else 150); S.cycles.max_bounces=7
    z={'hand':-1.42,'assistant':-.12,'medicine':0}[name]; box(0,0,z-.3,60,60,.3,mat('fr'+name,(.0040,.0040,.0036),0,.17),0,'floor'); f()
    for w in bpy.data.worlds:
        for q in (w.node_tree.nodes if w.node_tree else []):
            if q.type=='BACKGROUND': q.inputs[1].default_value=0
    area((0,6,z+9.5),(0,0,.8),11,1.6,1500,(1,.82,.62)); area((-3.5,-6,7.5),(0,0,.8),5,3.5,430,(1,.93,.84)); a=area((-7,-2,4),(0,0,.8),2,3,300,(.72,1,.86)); b=area((7,-2.5,4),(0,0,.8),2,3,330,(1,.74,.48))
    t,c,lens=VIEW[name]; cam.type='PERSP'; cam.lens=lens; cam.dof.use_dof=False
    c=Vector(c); t=Vector(t); d=(c-t).normalized(); r=Vector((0,0,1)).cross(d).normalized(); M=Matrix((r,d.cross(r),d)).transposed().to_4x4(); M.translation=c; CO.matrix_world=M
    shot(OUT+'research-'+name+'.png'); print('RESEARCH',name,flush=True)
