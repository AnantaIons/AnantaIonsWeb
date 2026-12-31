"""The five pictures of the story on the home page: one ring, one camera, five colours.
     1 black   a hard problem: the ring with an empty gap
     2 green   research scans it and finds the missing piece
     3 fire    technology builds it, breaks it, builds it again
     4 blue    services put it to work
     5 day     solved: the gold ion sits in the gap
   The camera never moves, so on the page one picture fades into the next.
   python3 story.py <out dir> [draft] [1 2 3 4 5] [tall]   writes story-<n>.png, or story-<n>-tall.png for phones"""
import sys,os,time
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'props.py').read().split("PARTS={")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))+'/'",""))
R=math.radians; A0,A1=R(65),R(385); R0,R1,DEP=.80,1.20,.40; ZC=1.23; TALL='tall' in ONLY; STEPS=[int(a) for a in ONLY if a.isdigit()] or [1,2,3,4,5]
YAW=R(-24)
def nodes(m): return m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
def rough_metal(name,base,r0,r1,bump,scale=5,metal=1):
    m=mat(name,base,metal,.4); n,l,b=nodes(m); tc=n.new('ShaderNodeTexCoord'); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=scale; ns.inputs['Detail'].default_value=10; ns.inputs['Roughness'].default_value=.62
    mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.35; mr.inputs['From Max'].default_value=.65; mr.inputs['To Min'].default_value=r0; mr.inputs['To Max'].default_value=r1
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.05
    l.new(tc.outputs['Object'],ns.inputs['Vector']); l.new(ns.outputs[0],mr.inputs[0]); l.new(mr.outputs[0],b.inputs['Roughness']); l.new(ns.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal']); return m
def hot(name):
    m=mat(name,(.05,.01,.005),0,.6); n,l,b=nodes(m); tc=n.new('ShaderNodeTexCoord'); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=12; ns.inputs['Roughness'].default_value=.52
    sep=n.new('ShaderNodeSeparateXYZ'); add=n.new('ShaderNodeMath'); add.operation='MULTIPLY_ADD'; add.inputs[1].default_value=.215; add.inputs[2].default_value=.02   # hotter towards the gap (upper right)
    s2=n.new('ShaderNodeMath'); s2.operation='ADD'; s1=n.new('ShaderNodeMath'); s1.operation='ADD'
    cr=n.new('ShaderNodeValToRGB'); e=cr.color_ramp; e.elements[0].position=.24; e.elements[0].color=(.010,.0012,.0004,1); e.elements[1].position=.92; e.elements[1].color=(1,.66,.20,1)
    for p,c in((.40,(.13,.006,.0006,1)),(.53,(.62,.040,.002,1)),(.66,(1,.135,.008,1)),(.79,(1,.32,.035,1))): q=e.elements.new(p); q.color=c
    l.new(tc.outputs['Object'],ns.inputs['Vector']); l.new(tc.outputs['Object'],sep.inputs[0]); l.new(sep.outputs[0],s1.inputs[0]); l.new(sep.outputs[1],s1.inputs[1]); l.new(s1.outputs[0],add.inputs[0]); l.new(ns.outputs[0],s2.inputs[0]); l.new(add.outputs[0],s2.inputs[1]); l.new(s2.outputs[0],cr.inputs[0]); l.new(cr.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=3.2; return m
def lit(n,c,e): return mat(n,c,0,.4,emit=c,es=e)
IRON=rough_metal('iron',(.055,.052,.050),.34,.72,.55,6); DARKG=rough_metal('darkg',(.018,.060,.042),.18,.34,.10,4,.6); HOT=hot('hot'); COPB=rough_metal('copb',(.62,.27,.15),.20,.32,.05,9); COPD=rough_metal('copd',(.80,.36,.19),.22,.34,.04,9)
def ring(m,bv=.022):
    o=arc_band(R0,R1,DEP,A0,A1,m,z=-DEP/2,n=220,bv=bv); return [o]
RING=bpy.data.collections.new('ring')
FONT=HERE+'tex/jost500.ttf'                              # Jost 500 without overlapping outlines: the name lies in the face of the ring, in silver
def engrave(text='Ananta Ions',size=.315,mid=133,r=1.0):
    f=bpy.data.fonts.load(FONT); silver=mat('silver',(.88,.91,.95),.75,.30,emit=(.80,.88,1),es=.16); groove=mat('groove',(.10,.035,.015),1,.5); out=[]; X=[]
    def glyph(ch,m,ex=0,off=0,bev=0):
        c=bpy.data.curves.new('g','FONT'); c.body=ch; c.font=f; c.size=size; c.extrude=ex; c.offset=off; c.bevel_depth=bev; c.resolution_u=12; c.materials.append(m); q=bpy.data.objects.new('g',c); bpy.context.scene.collection.objects.link(q); return q
    def wide(t): q=glyph(t,silver); bpy.context.view_layer.update(); w=q.dimensions.x; bpy.data.objects.remove(q,do_unlink=True); return w
    bar=wide('||'); X=[wide('|'+text[:i]+'|')-bar for i in range(len(text)+1)]; base=r-size*.35
    for i,ch in enumerate(text):
        if ch==' ': continue
        w=X[i+1]-X[i]; a=R(mid)-((X[i]+X[i+1])/2-X[-1]/2)/r
        for m,z,ex,off,bev in((groove,.0012,.0004,.0065,0),(silver,.0016,.0012,-.0015,.0015)):
            q=glyph(ch,m,ex,off,bev); q.rotation_euler=(0,0,a-R(90)); t=Vector((-w/2,0,0)); t.rotate(q.rotation_euler); q.location=Vector((base*math.cos(a),base*math.sin(a),DEP/2+z))+t; out.append(q)
    return out
def stand(objs):
    for o in objs: RING.objects.link(o)
    return group(objs,(0,0,ZC),(R(90),0,YAW))
def spot(loc,tgt,e,c,size=R(50),blend=1,r=.6):
    l=bpy.data.lights.new('s','SPOT'); l.energy=e; l.color=c; l.spot_size=size; l.spot_blend=blend; l.shadow_soft_size=r; o=link(bpy.data.objects.new('s',l)); o.visible_glossy=False; o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def rim(*a,**k):                                  # lights the ring and nothing else, so no lamp shows in the floor
    o=area(*a,**k); o.light_linking.receiver_collection=RING; return o
def point(loc,e,c,r=.1):                           # one lamp for the metal, one for the room: its mirror image must not show in the floor
    for ring in(True,False):
        l=bpy.data.lights.new('p','POINT'); l.energy=e; l.color=c; l.shadow_soft_size=r; o=link(bpy.data.objects.new('p',l)); o.location=loc
        if ring: o.light_linking.receiver_collection=RING
        else: o.visible_glossy=False
def room(name,floor,wall,rough=.28,y=7.5):
    """a floor that bends up into a wall, so there is no edge behind the ring"""
    v=[];f=[];prof=[(-14,0)]+[(y-3+3*math.sin(R(a)),3-3*math.cos(R(a))) for a in range(0,91,9)]+[(y,16)]
    for q,z in prof: v+=[(-26,q,z),(26,q,z)]
    for i in range(len(prof)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    return mesh('room',v,f,mat('room'+name,floor,0,rough),True)
def world(c,s): bg.inputs[0].default_value=(*c,1); bg.inputs[1].default_value=s
gx,gy=math.cos(R(45)),math.sin(R(45))
def at(a,r=1,d=0): p=Vector((r*math.cos(a),r*math.sin(a),d)); p.rotate(__import__('mathutils').Euler((R(90),0,YAW))); return p+Vector((0,0,ZC))
def name_light(e,c): p=at(R(140),1.0); spot((p.x-1.6,p.y-4.2,p.z+1.1),(p.x,p.y,p.z),e,c,R(17),1,.5)   # a small lamp for the letters
def s1():
    world((.5,.6,.8),.0015); room('1',(.010,.0105,.012),0,.22); stand(ring(IRON,.03)+engrave()); name_light(46,(.90,.95,1))
    rim((-4.4,2.2,3.0),(0,0,1.3),.7,4.6,620,(.78,.87,1)); rim((3.8,2.4,3.8),(0,0,1.3),.6,4,300,(1,.88,.76)); rim((0,.6,6.0),(0,0,1.2),4,.7,260,(.9,.95,1)); rim((-6,-7,3.5),(0,0,1.2),2.4,5,150,(.80,.88,1))
    spot((3.4,3.2,7),(1.6,6.6,2.6),150,(.62,.70,.86),R(70)); p=at(R(45),1.0); point(p,34,(1,.66,.34),.05)
    trace=[(math.cos(R(27+36*i/30)),math.sin(R(27+36*i/30)),0) for i in range(31)]; stand([tube(trace,.0075,lit('tr',(1,.60,.24),9),res=2)])
def points(P,r,m):
    """thousands of small lights as one mesh: P is a list of (x,y,z,size)"""
    import numpy as np
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1); bv=np.array([v.co[:] for v in bm.verts]); bf=np.array([[v.index for v in f.verts] for f in bm.faces]); bm.free()
    A=np.array(P,dtype=float); n=len(A); v=(A[:,None,:3]+bv[None]*(A[:,3]*r)[:,None,None]).reshape(-1,3); f=(bf[None]+(np.arange(n)*len(bv))[:,None,None]).reshape(-1,3)
    return mesh('points',v.tolist(),f.tolist(),m)
def s2():
    """research: the ring as a laser scan. The scanner finds what is missing and shows it in gold."""
    world((.1,.6,.4),.004); room('2',(.022,.092,.060),0,.20); rr=random.Random(11); o=ring(mat('scanb',(.004,.014,.010),.4,.46),.02)
    M=[lit('p%d'%i,c,e) for i,(c,e) in enumerate((((.05,.62,.30),.55),((.07,.80,.38),1.5),((.14,1,.50),3.6),((.55,1,.78),9)))]; L=[[] for _ in M]; hw=DEP/2+.004; da=.0165; side=[]
    k=int((R1-R0)/da)+1; side+=[(R0+(R1-R0)*i/(k-1),hw,0) for i in range(k)]; side+=[(R0+(R1-R0)*i/(k-1),-hw,0) for i in range(k)]; k=int(DEP/da)+1; side+=[(R1+.004,-hw+2*hw*i/(k-1),1) for i in range(1,k-1)]+[(R0-.004,-hw+2*hw*i/(k-1),1) for i in range(1,k-1)]
    scan=R(212)
    for q,z,_ in side:
        n=int((A1-A0)*q/da)
        for i in range(n+1):
            a=A0+(A1-A0)*i/n+rr.uniform(-.18,.18)*da/q; g=min(a-A0,A1-a); near=math.exp(-(g/.55)**2); s=abs(a-scan); hot=math.exp(-(s/.020)**2); tail=math.exp(-((scan-a)/.75)**2) if a<scan else 0
            b=.10+.55*near+.42*tail+rr.uniform(-.10,.16); c=3 if hot>.30 else 2 if b>.60 else 1 if b>.26 else 0
            if c==0 and rr.random()<.16: continue
            L[c].append((q*math.cos(a)+rr.uniform(-.0022,.0022),q*math.sin(a)+rr.uniform(-.0022,.0022),z+rr.uniform(-.0022,.0022),rr.uniform(.82,1.14)*(1.35 if c==3 else 1.12 if c==2 else 1)))
    for a in(A0,A1):                                     # the two cut faces, measured closest
        for i in range(25):
            for j in range(25): q=R0+(R1-R0)*i/24; z=-hw+2*hw*j/24; L[2].append((q*math.cos(a),q*math.sin(a),z,1.1))
    o+=[points(P,.0043,m) for P,m in zip(L,M) if P]
    G=[lit('g0',(1,.42,.05),1.5),lit('g1',(1,.60,.16),4.2)]; N=1500; S_=[[],[]]                 # what is missing: found, not there yet
    for i in range(N):
        y=1-2*(i+.5)/N; w=math.sqrt(1-y*y); t=i*2.39996; q=.205*(1+rr.gauss(0,.012)); S_[rr.random()<.22].append((gx+q*w*math.cos(t),gy+q*w*math.sin(t),q*y,rr.uniform(.85,1.2)))
    for _ in range(420):                                  # points on their way from the cut faces to it
        a,e=(A0,1) if rr.random()<.5 else (A1,-1); t=rr.random()**1.6; q=R0+(R1-R0)*rr.random(); z=rr.uniform(-hw,hw); x0,y0=q*math.cos(a),q*math.sin(a); d=rr.uniform(0,6.28); h=rr.uniform(-1,1); w=math.sqrt(1-h*h); x1,y1,z1=gx+.21*w*math.cos(d),gy+.21*w*math.sin(d),.21*h; S_[0].append((x0+(x1-x0)*t,y0+(y1-y0)*t,z+(z1-z)*t,rr.uniform(.45,.85)))
    o+=[points(P,.0046,m) for P,m in zip(S_,G)]; stand(o)
    c=at(R(45),1.0); point(c,11,(1,.56,.18),.20); spot((3,4,7),(1.6,6,2.4),1050,(.20,1,.56),R(74)); rim((-4,3,4),(0,0,1.2),.6,4,90,(.4,1,.7)); rim((3.4,2.4,4),(0,0,1.2),.6,4,80,(.6,1,.8))
def s3():
    world((1,.35,.1),.003); room('3',(.115,.034,.010),0,.30); o=ring(HOT,.03); rr=random.Random(7); SP=lit('sp',(1,.50,.14),26); SP2=lit('sp2',(1,.26,.04),12)
    for i in range(260):
        a=R(45)+rr.gauss(0,.60); v=rr.uniform(.5,3.0); z0=rr.uniform(-.12,.16); vz=rr.uniform(-.5,1.5); x,y=gx+rr.uniform(-.10,.10),gy+rr.uniform(-.10,.10); t0=rr.uniform(.05,.95); dt=rr.uniform(.035,.12); pts=[]
        for k in range(7): t=t0+dt*k/6; pts.append((x+v*math.cos(a)*t,y+v*math.sin(a)*t-1.15*t*t,z0+vz*t))
        o.append(tube(pts,rr.uniform(.0018,.0052)*(1.25-t0*.6),SP if t0<.55 else SP2,res=1))
    stand(o); point(at(R(45),1.0),170,(1,.50,.16),.16); spot((2.4,3.2,6.6),(1.4,6.2,2.2),620,(1,.42,.10),R(76)); rim((-4,3,4),(0,0,1.2),.5,4,90,(1,.45,.16)); rim((-6,-7,3.5),(0,0,1.2),2.4,5,60,(1,.62,.40))
def s4():
    B=(.20,.52,1); world((.2,.45,1),.004); room('4',(.020,.060,.150),0,.20); L=lit('bl',(.10,.40,1),5); L2=lit('bl2',(.10,.38,1),2.4); W=lit('wh',(.75,.88,1),16); stand(ring(COPB,.02)+engrave()); name_light(40,(.90,.95,1)); rr=random.Random(3)
    for i,r in enumerate((1.75,2.35,3.1,4.0,5.1,6.4)):
        w=math.acos(max(-1,-2.3/r)) if not TALL else math.pi; c=arc_band(r-.006-.001*i,r+.006+.001*i,.004,-w,w,L if i<3 else L2,n=220); c.location=(0,0,.004)   # the words stand on the left
    for i in range(46):
        a=rr.uniform(0,2*math.pi); r=rr.choice((1.75,2.35,3.1,4.0,5.1,6.4)); x,y=r*math.cos(a),r*math.sin(a)
        if y<-4.4 or (x<-2.2 and not TALL): continue
        h=rr.uniform(.05,.30); cyl(x,y,0,.012,h,L2,0,10); sphere(x,y,h+.02,.026,W,16)
    spot((2.6,4,7),(1.1,6.4,2.6),900,(.36,.60,1),R(74)); rim((-4,3,4),(0,0,1.2),.6,4,240,(.45,.66,1)); rim((3.4,2.4,4.2),(0,0,1.2),.6,4,220,(.62,.78,1)); rim((-5,-7,4.4),(0,0,1.2),4,5,260,(1,.90,.80))
def s5():
    world((1,.96,.90),.55); room('5',(.80,.755,.69),0,.55); o=ring(COPD,.022); o=o+engrave(); stand(o); p=at(R(45),1.0); sphere(p.x,p.y,p.z,.185,mat('ion5',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=.10),64)
    area((-5,-6,8),(0,0,1.0),4,4,900,(1,.95,.88)); area((5,3,6),(0,0,1.2),1.2,5,420,(1,.90,.78)); area((-4.5,3.5,4),(0,0,1.2),1,4,200,(1,.97,.93)); point((p.x+.05,p.y-.5,p.z+.1),6,(1,.7,.35),.2)
def view():
    cam.type='PERSP'; cam.sensor_fit='HORIZONTAL' if not TALL else 'VERTICAL'
    if TALL: aim((0,0,1.18),-90,7,9.4,37,(0,-.20))
    else: aim((0,0,1.20),-90,7,9.4,60,(-.232,.010))
for s in STEPS:
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    [bpy.data.collections.remove(c) for c in list(bpy.data.collections) if c.name.startswith('ring')]; RING=bpy.data.collections.new('ring'); k=.4 if DRAFT else 1; W,H=(900,1600) if TALL else (1920,1080); setup(int(W*k),int(H*k),20 if DRAFT else 56); S.cycles.max_bounces=6; S.cycles.adaptive_threshold=.05; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure={5:.15}.get(s,0)
    globals()['s%d'%s](); view(); t=time.time(); shot(OUT+'story-%d%s.png'%(s,'-tall' if TALL else '')); print('STORY',s,'tall' if TALL else 'wide',round(time.time()-t),'s',flush=True)
