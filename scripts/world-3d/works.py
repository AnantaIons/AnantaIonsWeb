"""One strong object for each kind of work, in the light of its own colour. They
   stand in the same dark room as the ring of the story, seen by the same camera.
     eng  gold   a processor with our ring inlaid
     res  green  an artificial hand that holds a marigold
     dig  blue   websites on a row of phones (real screens of our sample sites)
     dis  red    an LED board, near enough to see every LED
     job  rose   a free place: a chair whose back is our ring
     des  rose   a line, a clay model, the finished ring
     abt  gold   our ring with our name in silver
     com  copper parts, lined up like a town at night
     chk  green  the Chakra bin and its four containers
   and the cards for the Research page, in the green room:
     touch assist medic chkcard   research-hand, -assistant, -medicine, -chakra
   The left half stays empty for the words.
   python3 works.py <out dir> [draft] [eng|res|dig|dis|job|des|com|touch|assist|medic]   writes work-<name>.png"""
import sys,os,time
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'research.py').read().split("VIEW={")[0])
exec('\n'.join(l for l in open(HERE+'story.py').read().split("def s1():")[0].split('\n') if not l.startswith("exec(open(HERE+'props.py')")))
W_,H_=1920,1080
def own(objs): [RING.objects.link(o) for o in objs if o.name not in RING.objects]; return objs
def view(tgt,az,el,dist,lens,x=-.20,y=0,f=None,focus=None): cam.type='PERSP'; cam.sensor_fit='HORIZONTAL'; aim(tgt,az,el,dist,lens,(x,y),f,focus)
def grad(name,c0,c1,metal,rough): return mat(name,c0,metal,rough)

# ---- gold: a processor, standing like a monument ----
def eng():
    world((1,.7,.3),.004); room('e',(.060,.034,.010),0,.15); CER=mat('cer',(.013,.012,.011),0,.42,coat=.25); LID=mat('lid2',(.34,.31,.27),1,.30,aniso=.75); GP=mat('gp',(.98,.62,.20),1,.16); ION=mat('ionw',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=.5)
    def chip():
        box(0,0,-.14,2.36,2.36,.24,CER,.035); box(0,0,.10,1.60,1.60,.10,LID,.035)
        for s_ in range(4):
            a=s_*math.pi/2; c,q=round(math.cos(a)),round(math.sin(a))
            for i in range(21): t=(i-10)*.0965; box(c*1.00-q*t,q*1.00+c*t,.10,.19 if c else .054,.054 if c else .19,.012,GP,.003)
            for i in range(21): t=(i-10)*.0965; box(c*1.19-q*t,q*1.19+c*t,-.12,.03 if c else .054,.054 if c else .03,.20,GP,0)
        arc_band(.395,.605,.050,A0,A1,GP,z=.195,n=220,bv=.012); sphere(.50*math.cos(R(45)),.50*math.sin(R(45)),.215,.100,ION,56); cyl(-.98,.98,.10,.035,.012,GP,0,24)
    o=own(new(chip)); group(o,(0,0,1.19),(R(90),0,R(-26)))
    # tracks in the floor, all running to the chip, and some of them carry a signal
    rr=random.Random(5); TR=mat('trk',(.95,.60,.20),1,.24,emit=(1,.50,.12),es=.075); LIT=lit('sig',(1,.58,.20),17); c,q=math.cos(R(-26)),math.sin(R(-26)); loc=lambda x,y:(x*c-y*q,x*q+y*c)
    for i in range(21):
        x=(i-10)*.0965; k=abs(i-10); side=(1 if i>10 else -1) if i!=10 else 0; d1=.35+.15*k; d2=.13*k+.30*(k%3); end=11
        for back in(0,1):
            m=1 if back else -1; p=[loc(*v) for v in((x,m*.16),(x,m*(.16+d1)),(x+side*d2,m*(.16+d1+d2)),(x+side*d2,m*end))]; strip(p,.026 if i%5 else .052,.001,TR)
            for _ in range(2):
                if rr.random()<.62:
                    L=rr.uniform(.2,3.2) if not back else rr.uniform(.6,6); u=rr.uniform(.10,.60); a=loc(x+side*d2,m*(.16+d1+d2+L)); b=loc(x+side*d2,m*(.16+d1+d2+L+u)); tube([(a[0],a[1],.012),(b[0],b[1],.012)],.010,LIT,res=3)
    for x,y,r in((1.75,-1.15,.1),(1.98,-1.25,.1),(-1.75,-1.5,-.5),(2.6,.3,.7),(-2.2,-.4,.3),(.62,-2.25,-.44),(.85,-2.36,-.44),(-.9,-2.7,.2)):
        a=loc(x,y); r+=R(-26); box(a[0],a[1],0,.20,.105,.09,CERAM,.006,rot=r); [box(a[0]+s_*.082*math.cos(r),a[1]+s_*.082*math.sin(r),0,.044,.111,.094,STEEL,.004,rot=r) for s_ in(-1,1)]
    spot((3.4,3.4,7.4),(1.3,6.4,2.7),2700,(1,.60,.17),R(76))
    rim((-6.6,-4.3,1.7),(0,0,1.2),.9,4.6,330,(1,.80,.52)); rim((-5.0,-6.6,4.0),(0,0,1.2),3.4,2.6,150,(1,.88,.70)); rim((-4.4,2.4,3.8),(0,0,1.2),.6,4.4,420,(1,.78,.46)); rim((3.8,2.6,4.4),(0,0,1.2),.6,4,380,(1,.70,.34)); rim((3.6,-4.6,1.0),(0,0,1.3),1.0,2.4,60,(1,.66,.30))
    view((0,0,1.10),-90,11,10.2,60,-.215,.012)

# ---- green: a hand that can hold a flower ----
def genda(seed=3):
    """a marigold: ruffled petals, laid like the seeds of a sunflower"""
    rr=random.Random(seed); tone=[]
    for i,(a,b,c) in enumerate((((.50,.060,.002),(.86,.215,.008),(.96,.36,.018)),((.55,.075,.003),(.92,.285,.010),(1,.46,.030)),((.60,.100,.004),(.95,.35,.014),(1,.56,.050)))):
        m=mat('gd%d'%i,b,0,.60); n,l,bs=nodes(m); tc=n.new('ShaderNodeTexCoord'); sx=n.new('ShaderNodeSeparateXYZ'); cr=n.new('ShaderNodeValToRGB'); e=cr.color_ramp; e.elements[0].color=(*a,1); e.elements[1].color=(*c,1); e.elements[1].position=.97; q=e.elements.new(.52); q.color=(*b,1)
        l.new(tc.outputs['Generated'],sx.inputs[0]); l.new(sx.outputs[0],cr.inputs[0]); l.new(cr.outputs[0],bs.inputs['Base Color']); bs.inputs['Subsurface Weight'].default_value=.18; bs.inputs['Subsurface Radius'].default_value=(.10,.03,.01); tone.append(m)
    N=230; nu,nv=13,9
    for i in range(N):
        t=(i+.5)/N; a=i*2.39996+rr.uniform(-.08,.08); el=R(-26)+R(112)*(t**.82); L=(.45-.23*t)*rr.uniform(.92,1.08); wd=L*rr.uniform(.72,.92); ph=rr.uniform(0,6.28); v=[]; f=[]; curl=rr.uniform(.30,.62)*(1-.75*t); cup=rr.uniform(.10,.26)
        for j in range(nv):
            q=j/(nv-1); wj=wd*(.20+.80*math.sin(min(1,q*1.05)*math.pi*.60)); trim=1-.10*q
            for k_ in range(nu):
                p=(k_/(nu-1)-.5)*2; ruf=L*(.085*q*q*math.sin(p*5.6+ph)+.040*q*q*math.sin(p*11.5+ph*1.7)); v.append((q*L*(1-.16*p*p*q)*trim, p*wj/2, cup*L*p*p*q - curl*L*.42*q*q + ruf))
        for j in range(nv-1):
            for k_ in range(nu-1): z0=j*nu+k_; f.append((z0,z0+1,z0+nu+1,z0+nu))
        o=mesh('petal',v,f,tone[min(2,int(rr.random()*1.4+1.9*t))],True); sb=o.modifiers.new('s','SUBSURF'); sb.levels=sb.render_levels=1; r0=.150*math.cos(el); o.location=(r0*math.cos(a),r0*math.sin(a),.150*math.sin(el)+.02); o.rotation_euler=(0,-el,a)
    lathe([(0,-.50),(.05,-.49),(.13,-.34),(.17,-.18),(.12,-.05),(0,-.03)],0,0,0,LEAF,36)
_hand=hand
def res():
    global marigold
    world((.1,.6,.4),.006); room('r',(.028,.112,.070),0,.22)
    def fl(*a): g=group(new(genda),(0,0,.04)); g.scale=(.70,.70,.70)
    keep,marigold=marigold,fl; b=set(bpy.data.objects); _hand(); marigold=keep
    for x in [x for x in bpy.data.objects if x not in b]:
        if x.type=='LIGHT' or (x.data and getattr(x.data,'materials',None) and x.data.materials and x.data.materials[0]==GRN): bpy.data.objects.remove(x,do_unlink=True)
    o=[x for x in bpy.data.objects if x not in b]; own([x for x in o if x.type in('MESH','CURVE')]); bpy.context.view_layer.update()
    for x in o:
        if x.type=='MESH' and x.data.materials and x.data.materials[0]==GOLD and abs(x.location.z+.06)<.001: x.scale=(.80,.80,.86); x.data.materials[0]=DARKM     # the wrist joint
        if x.type=='MESH' and x.name.startswith('sph') and x.data.materials and x.data.materials[0]==LEAF: x.hide_render=True     # a cut flower has no leaves
    g=group([x for x in o if x.parent is None],(0,0,1.36),(0,0,R(24))); g.scale=(.98,.98,.98)
    spot((2.2,4,7.6),(.7,6.4,3.3),1500,(.14,1,.50),R(62)); rim((-4.4,2.6,4.6),(0,0,2.4),.7,4.6,560,(.42,1,.70)); rim((4.0,2.0,4.8),(0,0,2.4),.7,4.4,520,(1,.82,.56)); rim((-4.6,-6.0,5.4),(-.6,0,2.6),2.6,2.6,520,(1,.93,.84)); rim((-6.4,-3.0,2.2),(0,0,2.0),.7,4.2,190,(.70,1,.86)); rim((3.4,-5.2,1.8),(0,0,1.9),1.4,2.4,90,(.60,1,.80)); point((-1.9,-1.7,4.4),16,(1,.82,.55),.35)
    view((-.10,0,2.24),-90,4,9.9,60,-.205,0,2.6,(-.95,-.75,2.4))

# ---- blue: the same business, open on every phone ----
def rrect(w,h,r,n=12): return [(sx*(w/2-r)+r*math.cos(a0+a*math.pi/2/n),sy*(h/2-r)+r*math.sin(a0+a*math.pi/2/n)) for sx,sy,a0 in((1,1,0),(-1,1,math.pi/2),(-1,-1,math.pi),(1,-1,-math.pi/2)) for a in range(n+1)]
def slab(w,h,r,z0,z1,m,bv=0):
    P=rrect(w,h,r); n=len(P); o=mesh('slab',[(x,y,z0) for x,y in P]+[(x,y,z1) for x,y in P],[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m); return bevel(o,bv,4) if bv else o
def face(w,h,r,z,m):
    P=rrect(w,h,r); me=bpy.data.meshes.new('face'); me.from_pydata([(x,y,z) for x,y in P],[],[tuple(range(len(P)))]); u=me.uv_layers.new()
    for l in me.loops: x,y=P[l.vertex_index]; u.data[l.index].uv=(x/w+.5,y/h+.5)
    me.materials.append(m); return link(bpy.data.objects.new('face',me))
def dig():
    world((.2,.45,1),.004); room('d',(.016,.046,.130),0,.19); TI=mat('ti',(.20,.21,.23),1,.26); BK=mat('bk',(.004,.004,.005),0,.05,coat=1)
    def ph(site,es):
        slab(1.02,2.10,.155,-.060,.060,TI,.022); slab(.996,2.076,.144,.058,.0635,BK); face(.940,2.018,.118,.0640,img('sc-'+site,'site-'+site+'.jpg',es)); slab(.24,.062,.031,.0640,.0660,BK).location=(0,.925,0)
        for y,l in((.42,.16),(.18,.26)): box(.515,y,-.018,.014,l,.036,TI,.004)
    for i,(site,es) in enumerate((('commerce',1.10),('coaching',1.0),('clinic',.82),('restaurant',1.05),('business',.78))):
        o=own(new(lambda:ph(site,es))); group(o,(-.42+i*.98,.0+i*1.22,1.055),(R(90),0,R(-27)))
    spot((3.6,5,8),(1.4,7.2,2.8),3000,(.20,.44,1),R(78)); rim((-4.6,2.2,3.8),(0,0,1.2),.6,4.4,420,(.55,.72,1)); rim((5.4,1.0,4.6),(1.6,2,1.2),.6,5,560,(.62,.78,1)); rim((-3,-7,5.4),(0,0,1.2),3,1,60,(.9,.94,1))
    view((.62,.6,1.10),-90,7,9.9,60,-.232,.004,3.2,(-.42,0,1.05))

# ---- red: an LED board, near enough to count the LEDs ----
def dis():
    world((1,.3,.1),.003); room('b',(.110,.018,.010),0,.16); BLK=mat('blk',(.010,.010,.011),0,.42); FR=mat('frm',(.055,.052,.050),1,.34); ON=mat('on',(1,.10,.03),0,.25,emit=(1,.060,.012),es=8.5); OFF=mat('off',(.11,.045,.035),0,.22,coat=.6); FNTX=dict(FNT,P='11110 10001 10001 11110 10000 10000 10000')
    cols,rows,pit=64,16,.0655; on=set(); x=9
    for ch in 'OPEN':
        for r,row in enumerate(FNTX[ch].split()):
            for c,b in enumerate(row):
                if b=='1': [on.add((x+2*c+i,rows-2-(2*r+j))) for i in(0,1) for j in(0,1)]
        x+=12
    def board():
        w,h=cols*pit,rows*pit; box(0,0,-.16,w+.14,h+.14,.15,FR,.02); box(0,0,-.02,w+.02,h+.02,.02,BLK,.004)
        bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=8,radius=pit*.36); M=[]
        for mm in(ON,OFF):
            me=bpy.data.meshes.new('led'); bm.to_mesh(me); me.materials.append(mm); [setattr(p,'use_smooth',True) for p in me.polygons]; M.append(me)
        for i in range(cols):
            for j in range(rows): o=link(bpy.data.objects.new('l',M[0] if (i,j) in on else M[1])); o.location=((i-(cols-1)/2)*pit,(j-(rows-1)/2)*pit,.004)
    o=own(new(board)); group(o,(1.00,.75,1.06),(R(90),0,R(-34)))
    spot((3.6,4,7.6),(1.3,6.4,2.8),2300,(1,.13,.035),R(76)); rim((-4.4,2.4,3.8),(0,0,1.2),.6,4.4,340,(1,.62,.46)); rim((4.0,1.4,4.8),(1,0,1.2),.6,4,360,(1,.68,.52)); rim((-5.6,-5.4,3.4),(0,0,1.2),2.4,2.4,120,(1,.84,.74))
    view((.90,.45,1.02),-90,6,11.0,60,-.225,.012,2.8,(-.45,-.30,1.0))
# ---- rose: the free place. A chair whose back is our ring ----
def job():
    world((1,.3,.5),.003); room('j',(.085,.020,.040),0,.26); BLK=mat('blkm',(.012,.011,.012),1,.34); LEA=rough_metal('lea',(.030,.012,.014),.42,.60,.10,60,0); GP=mat('gpj',(.95,.62,.22),1,.18); ION=mat('ionj',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=.5)
    def chair():
        lathe([(0,0),(.40,0),(.475,.035),(.50,.085),(.475,.135),(.36,.165),(0,.150)],0,0,.92,LEA,96); arc_band(.465,.500,.030,0,R(359.9),COPD,z=.895,n=140,bv=.006); cyl(0,0,.80,.11,.10,BLK,.01,48)
        for i in range(4):
            a=R(45+90*i); p,q=(.10*math.cos(a),.10*math.sin(a),.85),(.50*math.cos(a),.50*math.sin(a),.05); seg(p,q,.026,.017,BLK,24); seg(lerp(p,q,.90),q,.0185,.0170,GP,24); m=lerp(p,q,.62); seg(m,(.0,.0,m[2]),.008,.008,BLK,16)
        for sx in(-1,1): tube([(sx*.17,.40,.90),(sx*.17,.475,1.02),(sx*.165,.49,1.20),(sx*.16,.485,1.36)],.016,BLK,res=8)
        o=new(lambda:(arc_band(.30,.46,.075,A0,A1,COPD,z=-.0375,n=200,bv=.014),sphere(.38*math.cos(R(45)),.38*math.sin(R(45)),0,.078,ION,48))); group(o,(0,.485,1.66),(R(84),0,0))
    b=set(bpy.data.objects); chair(); o=[x for x in bpy.data.objects if x not in b]; own([x for x in o if x.type in('MESH','CURVE')]); g=group([x for x in o if x.parent is None],(0,0,0),(0,0,R(-27))); g.scale=(1.12,)*3
    spot((2.6,4,7.6),(.9,6.4,2.9),1700,(1,.20,.40),R(66)); spot((.3,-.6,7.4),(0,0,0),560,(1,.80,.72),R(24),.7,.25); rim((-4.4,2.4,3.6),(0,0,1.2),.6,4.4,300,(1,.62,.70)); rim((3.8,2.4,4.2),(0,0,1.2),.6,4,330,(1,.80,.60)); rim((-6.0,-4.6,2.2),(0,0,1.2),1.2,4,210,(1,.88,.82)); rim((3.4,-5.2,1.2),(0,0,1.2),1.2,2.4,60,(1,.60,.66))
    view((0,0,1.18),-90,7,9.0,60,-.215,.004)

# ---- rose: a line, a clay model, the finished ring ----
def des():
    world((1,.3,.5),.004); room('s',(.085,.020,.040),0,.20); L=lit('dl',(1,.26,.44),3.6); CLAYW=rough_metal('clayw',(.62,.54,.50),.62,.80,.12,7,0); ION=mat('iond',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=.45); e=.012
    def wire():                                              # a clean line drawing: outline, centre lines, the ball
        for a in(A0,A1): c,q=math.cos(a),math.sin(a); tube([((R0-e)*c,(R0-e)*q,-DEP/2),((R1+e)*c,(R1+e)*q,-DEP/2),((R1+e)*c,(R1+e)*q,DEP/2),((R0-e)*c,(R0-e)*q,DEP/2)],.0085,L,cyc=True,res=3)
        for z in(-DEP/2,DEP/2):
            for r in(R0-e,R1+e): tube([(r*math.cos(A0+(A1-A0)*i/200),r*math.sin(A0+(A1-A0)*i/200),z) for i in range(201)],.0085 if z>0 else .005,L,res=3)
        tube([(1.0*math.cos(R(45))+.19*math.cos(R(6*i)),1.0*math.sin(R(45))+.19*math.sin(R(6*i)),DEP/2) for i in range(60)],.0085,L,cyc=True,res=3)
        for k in range(-15,16):
            for u,v in((1,0),(0,1)): tube([(k*.1*u,k*.1*v,DEP/2),((k*.1+.058)*u,(k*.1+.058)*v,DEP/2)],.0032,L,res=2)
    def solid(m,ion): ring(m,.022); sphere(gx,gy,0,.190,ion,64)
    for i,f in enumerate((lambda:solid(COPD,ION),lambda:solid(CLAYW,CLAYW),wire)): o=own(new(f)); g=group(o,(-.35+i*1.42,.0+i*1.75,.985),(R(90),0,R(-27))); g.scale=(.80,.80,.80)
    spot((3.6,5,8),(1.2,7.2,2.8),2300,(1,.16,.36),R(76)); rim((-4.6,2.2,3.8),(0,0,1.2),.6,4.4,300,(1,.70,.72)); rim((5.2,1.2,4.6),(1.6,2,1.2),.6,5,360,(1,.80,.70)); rim((-6.0,-4.8,2.6),(.4,.6,1.0),1.2,4.4,330,(1,.88,.80)); rim((2.6,-6.4,4.6),(.8,1,1),3,1.4,110,(1,.90,.86))
    view((.72,.7,1.02),-90,7,9.8,47,-.205,.004,3.2,(-.35,0,.98))

# ---- gold: our own ring with our name in it, for the About page ----
def abt():
    world((1,.7,.3),.004); room('a',(.060,.034,.010),0,.17); ION=mat('iona',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=.45)
    group(own(new(lambda:(ring(COPD,.022),engrave(),sphere(gx,gy,0,.190,ION,64)))),(0,0,1.215),(R(90),0,R(-24)))
    spot((3.2,5,8),(1.0,7.2,2.8),2000,(1,.52,.14),R(76)); rim((-4.6,2.2,3.8),(0,0,1.2),.6,4.4,300,(1,.86,.66)); rim((4.6,1.6,4.2),(0,0,1.2),.6,4.4,340,(1,.80,.55)); rim((-5.6,-5.6,3.2),(0,0,1.2),2.2,4.4,130,(1,.93,.84))
    view((0,0,1.17),-90,6,9.4,60,-.215,.004,4,(0,-.3,1.2))

# ---- copper: parts, lined up like a town at night ----
def coil(turns=40,Rm=.50,r=.205,w=.030):
    n=48; tor=mesh('core',[((Rm+(r-.02)*math.cos(2*math.pi*j/16))*math.cos(2*math.pi*i/n),(Rm+(r-.02)*math.cos(2*math.pi*j/16))*math.sin(2*math.pi*i/n),(r-.02)*.92*math.sin(2*math.pi*j/16)) for i in range(n) for j in range(16)],[(i*16+j,((i+1)%n)*16+j,((i+1)%n)*16+(j+1)%16,i*16+(j+1)%16) for i in range(n) for j in range(16)],DARKM,True)
    P=[]; steps=turns*20; a0,a1=R(112),R(428)
    for i in range(steps+1): a=a0+(a1-a0)*i/steps; b=2*math.pi*i/20; q=r+w*.55; P.append(((Rm+q*math.cos(b))*math.cos(a),(Rm+q*math.cos(b))*math.sin(a),q*.96*math.sin(b)))
    tube(P,w,COPD,res=5)
def capa(x,y,r,h): cyl(x,y,0,r,h,mat('sl',(.012,.012,.014),0,.32,coat=.6),.03,72); cyl(x,y,h-.004,r*.90,.022,STEEL,.012,72); [box(x,y,h+.0165,r*1.3,.018,.006,EPOXY,0,rot=q) for q in(R(20),R(110))]; o=arc_band(r+.001,r+.004,h*.82,R(-118),R(-92),PALE,z=h*.08,n=12); o.location=(x,y,h*.08)
def com():
    world((1,.5,.3),.004); room('c',(.070,.026,.012),0,.16); ids=set(bpy.data.objects)
    g=group(new(coil),(-.55,-.35,.735),(R(90),0,R(-30))); capa(.62,.35,.40,1.62); capa(1.42,-.05,.25,.94); capa(1.95,.45,.25,.94); capa(-1.35,.95,.30,1.22)
    up(esp,2.9,1.1,1.02,88,-24,.62)
    def dipc(): box(0,0,-.09,.62,1.36,.18,EPOXY,.02); [(box(s_*.35,-.56+j*.16,-.05,.10,.055,.03,GOLDP,.004),box(s_*.395,-.56+j*.16,-.20,.022,.055,.17,GOLDP,.004)) for s_ in(-1,1) for j in range(8)]; cyl(-.18,.55,.091,.035,.004,PALE,0,20)
    group(new(dipc),(.10,-1.25,.40),(R(90),R(90),R(-22))); group(new(dipc),(2.55,-.35,.40),(R(90),R(90),R(-40)))
    for x,y,a in((1.10,-1.25,25),(1.42,-1.45,31),(1.74,-1.62,20)):
        c,q=math.cos(R(a)),math.sin(R(a)); f=lambda t:(x+t*c,y+t*q,.085); seg(f(-.44),f(.44),.012,.012,STEEL,12); seg(f(-.19),f(.19),.066,.066,CERAM,28); [seg(f(t-.018),f(t+.018),.069,.069,m,28) for t,m in((-.12,GOLDP),(-.04,DARKM),(.04,COPPER),(.12,GOLDP))]
    own([x for x in bpy.data.objects if x not in ids and x.type in('MESH','CURVE')])
    spot((3.6,4,7.6),(1.4,6.4,2.6),2300,(1,.36,.14),R(76)); rim((-4.6,2.4,3.6),(0,0,1.0),.6,4.4,460,(1,.74,.54)); rim((4.6,2.2,4.4),(1,0,1.0),.6,4.4,480,(1,.70,.46)); rim((-6.0,-4.8,2.6),(.2,0,.8),1.4,4.0,300,(1,.88,.76)); rim((3.0,-6.2,4.4),(.8,0,.8),3,1.4,130,(1,.84,.70))
    view((.75,0,.90),-90,7,9.8,46,-.152,.004,4,(-.4,-.6,.8))
# ---- the research cards: same green room, 3:2, the object in the middle ----
def touch():
    res(); aim((-.86,-.72,2.52),-74,7,5.0,70,(-.02,.03),1.6,(-.83,-.80,2.46)); cam.sensor_fit='HORIZONTAL'
def table(m): box(0,.6,-.12,14,4.6,.12,m,.03)
def green(e=1500): world((.1,.6,.4),.005); room('g',(.028,.112,.070),0,.24); spot((2.0,4,6.6),(.4,6.4,2.0),e,(.14,1,.50),R(66))
def assist():
    green(); b=set(bpy.data.objects); assistant(); [bpy.data.objects.remove(x,do_unlink=True) for x in list(bpy.data.objects) if x not in b and x.type=='LIGHT']; own([x for x in bpy.data.objects if x not in b and x.type in('MESH','CURVE')])
    rim((-4.4,2.4,3.6),(0,0,.8),.7,4.4,300,(.60,1,.78)); rim((4.2,2.2,3.8),(.6,0,.8),.7,4.0,330,(1,.82,.58)); rim((-5.0,-5.2,3.6),(.2,0,.7),2.6,2.4,300,(1,.93,.84)); point((-.3,-.9,1.9),14,(1,.76,.46),.3)
    cam.type='PERSP'; cam.sensor_fit='HORIZONTAL'; aim((.60,.0,.84),-92,9,9.0,60,(0,.0),4,(-.2,-.2,.8))
def medic():
    green(); b=set(bpy.data.objects); medicine(); [bpy.data.objects.remove(x,do_unlink=True) for x in list(bpy.data.objects) if x not in b and x.type=='LIGHT']; own([x for x in bpy.data.objects if x not in b and x.type in('MESH','CURVE')])
    rim((-4.4,2.4,4.2),(0,0,1.2),.7,4.4,330,(.60,1,.78)); rim((4.2,2.2,4.4),(0,0,1.2),.7,4.0,360,(1,.82,.58)); rim((-5.0,-5.2,4.6),(0,0,1.1),2.6,2.6,360,(1,.93,.84)); rim((3.6,-5.0,1.4),(0,0,1.0),1.2,2.2,60,(.62,1,.80)); point((.9,-.8,2.6),10,(1,.80,.50),.3)
    cam.type='PERSP'; cam.sensor_fit='HORIZONTAL'; aim((-.05,0,1.18),-88,10,9.4,62,(0,.0),4.5,(-.2,-.1,1.2))
# ---- Chakra: one round bin, our ring is the opening, four clean containers form a wheel ----
def wedge(r,h,m,w=.028,deep=.12,g=.045):
    """a quarter of the wheel: a container with a real rim, open at the top. It points along +x+y."""
    def poly(q,o,k=20):
        P=[]; rc=.07; c=o
        P+=[(c+rc-rc*math.cos(R(a)),c+rc-rc*math.sin(R(a))) for a in range(0,91,15)][::1]; P=[(c+rc*(1-math.sin(R(a))),c+rc*(1-math.cos(R(a)))) for a in range(90,-1,-15)]
        b=math.asin((c+rc)/(q-rc)); x=(q-rc)*math.cos(b); P+=[(x+rc*math.sin(R(a)),c+rc-rc*math.cos(R(a))) for a in range(0,int(90+math.degrees(b))+1,15)]
        P+=[(q*math.cos(b+(math.pi/2-2*b)*i/k),q*math.sin(b+(math.pi/2-2*b)*i/k)) for i in range(1,k)]; P+=[(c+rc-rc*math.cos(R(a)),x+rc*math.sin(R(a))) for a in range(int(90+math.degrees(b))//15*15,-1,-15)]; return P
    A,B=poly(r,g),poly(r-w,g+w); n=min(len(A),len(B)); A,B=A[:n],B[:n]; V=[(x,y,0) for x,y in A]+[(x,y,h) for x,y in A]+[(x,y,h) for x,y in B]+[(x,y,h-deep) for x,y in B]; F=[tuple(range(n-1,-1,-1))]
    for k in range(3): F+=[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for i in range(n)]
    F.append(tuple(3*n+i for i in range(n))); return bevel(mesh('wedge',V,F,m),.010,3)
def inside(r,n,rr,g=.12):
    out=[]
    while len(out)<n:
        x,y=rr.uniform(g,r),rr.uniform(g,r)
        if math.hypot(x,y)<r-.10: out.append((x,y))
    return out
def fill_food(r,h,rr):
    C=[mat('f%d'%i,c,0,q) for i,(c,q) in enumerate([((.80,.26,.02),.5),((.10,.30,.05),.6),((.22,.42,.08),.55),((.62,.05,.02),.28),((.78,.55,.08),.55),((.36,.20,.09),.7)])]
    for i,(x,y) in enumerate(inside(r,46,rr)):
        k=i%6; o=sphere(0,0,0,rr.uniform(.040,.075),C[k],20); o.scale=[(1.5,1.1,.35),(1.7,.8,.16),(1.5,.9,.20),(1,1,.92),(2.1,.55,.40),(1.2,1,.7)][k]; o.location=(x,y,h-.085+rr.uniform(-.01,.07)); o.rotation_euler=(rr.uniform(-.7,.7),rr.uniform(-.7,.7),rr.uniform(0,6.3))
def fill_plastic(r,h,rr):
    PET=mat('pet',(.62,.80,.90),0,.06,trans=.94,ior=1.30); CP=[mat('cap%d'%i,c,0,.35) for i,c in enumerate([(.04,.16,.50),(.80,.78,.74),(.02,.35,.20)])]
    for i,(x,y) in enumerate(inside(r,7,rr,.15)):
        def b(): lathe([(0,0),(.052,0),(.058,.02),(.058,.075),(.053,.085),(.058,.095),(.058,.165),(.022,.225),(.022,.24),(0,.24)],0,0,0,PET,28); cyl(0,0,.236,.026,.026,CP[i%3],.004,24)
        group(new(b),(x,y,h-.10+rr.uniform(0,.05)),(R(rr.uniform(40,88)),0,rr.uniform(0,6.3))).scale=(1.25,)*3
def fill_paper(r,h,rr):
    K=[mat('kr%d'%i,c,0,.85) for i,c in enumerate([(.46,.29,.15),(.38,.23,.11),(.74,.70,.62)])]
    for i,(x,y) in enumerate(inside(r,13,rr,.14)): o=box(0,0,-.05,rr.uniform(.13,.22),rr.uniform(.10,.16),rr.choice((.012,.05,.08)),K[i%3],.003); o.location=(x,y,h-.085+rr.uniform(0,.08)); o.rotation_euler=(rr.uniform(-.8,.8),rr.uniform(-.8,.8),rr.uniform(0,6.3))
def fill_metal(r,h,rr):
    K=[mat('al%d'%i,c,1,.26) for i,c in enumerate([(.72,.72,.74),(.70,.10,.06),(.08,.20,.52),(.80,.52,.14)])]
    for i,(x,y) in enumerate(inside(r,10,rr,.14)):
        def c_(): lathe([(0,0),(.044,0),(.056,.014),(.056,.156),(.046,.172),(.046,.176),(.040,.170),(0,.168)],0,0,0,K[i%4],32)
        group(new(c_),(x,y,h-.10+rr.uniform(0,.05)),(R(rr.uniform(30,90)),0,rr.uniform(0,6.3)))
def chakra_bin():
    BODY=mat('body',(.60,.565,.50),0,.42,coat=.15); GL=mat('gls',(.006,.006,.007),0,.06,coat=1); LINE_=lit('ln',(.10,1,.46),5); ION=mat('ionb',(.95,.63,.20),1,.12,emit=(1,.55,.12),es=1.3); n=288; r=.60
    def prof(z,q,rib): return [((q+(rib*abs(math.sin(math.pi*36*i/n))**.7))*math.cos(2*math.pi*i/n),(q+(rib*abs(math.sin(math.pi*36*i/n))**.7))*math.sin(2*math.pi*i/n),z) for i in range(n)]
    L=[prof(.10,r-.030,0),prof(.112,r-.012,.012),prof(.14,r-.010,.016),prof(1.245,r-.010,.016),prof(1.262,r-.014,.008),prof(1.268,r-.026,0)]; V=[p for l in L for p in l]; mesh('flutes',V,[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for k in range(len(L)-1) for i in range(n)],BODY,True)
    cyl(0,0,0,r-.055,.10,EPOXY,.01,96); cyl(0,0,1.262,r-.022,.030,LINE_,0,128)
    lathe([(r-.012,1.290),(r+.004,1.300),(r+.006,1.34),(r+.006,1.86),(r-.006,1.90),(r-.040,1.925)],0,0,0,BODY,160); lathe([(r-.040,1.925),(r-.055,1.932),(.40,1.955),(0,1.970)],0,0,0,GL,128); arc_band(r-.050,r-.036,.010,0,R(359.9),COPD,z=1.924,n=160)
    # the opening: our ring, set into the front
    def ring_(): cyl(0,0,-.22,.412,.22,BODY,.018,96); cyl(0,0,.0,.300,.006,GL,0,96); arc_band(.295,.402,.050,A0,A1,COPD,z=0,n=200,bv=.012); arc_band(.272,.286,.012,0,R(359.9),LINE_,z=.002,n=140); sphere(.349*math.cos(R(45)),.349*math.sin(R(45)),.030,.060,ION,48)
    group(new(ring_),(0,-.632,1.585),(R(84),0,0)).scale=(.88,.88,1)
def wheel(open_=.055,h=.56,r=.56):
    CO_=[mat('cg',(.035,.205,.105),0,.45),mat('cb',(.035,.110,.330),0,.45),mat('cy',(.66,.36,.040),0,.45),mat('cc',(.46,.165,.070),.2,.42)]; rr=random.Random(8)
    for i,(m,f) in enumerate(zip(CO_,(fill_food,fill_plastic,fill_paper,fill_metal))):
        a=R(90*i); g=group(new(lambda:(wedge(r,h,m),f(r,h,rr))),(open_*math.cos(a+R(45)),open_*math.sin(a+R(45)),0),(0,0,a))
def _chakra(card):
    green(1700); b=set(bpy.data.objects); group(new(chakra_bin),(-.66,.36,0),(0,0,R(10))).scale=(1.06,)*3; g=group(new(wheel),(.98,-.30,0),(0,0,R(-32))); g.scale=(1.30,)*3; own([x for x in bpy.data.objects if x not in b and x.type in('MESH','CURVE')])
    rim((-4.6,2.4,4.0),(0,0,1.0),.7,4.4,300,(.62,1,.80)); rim((4.4,2.4,4.4),(.4,0,.8),.7,4.2,360,(1,.84,.62)); rim((-4.6,-5.6,5.2),(0,0,.9),2.8,2.4,380,(1,.95,.88)); rim((1.2,-3.2,6.2),(.9,-.3,.6),2.4,1.6,150,(1,.95,.88)); rim((3.8,-5.0,1.2),(.6,0,.7),1.2,2.2,60,(.66,1,.84)); S.cycles.transmission_bounces=6
    if card: cam.type='PERSP'; cam.sensor_fit='HORIZONTAL'; aim((.17,0,.92),-90,19,8.5,70)
    else: view((.17,0,.95),-90,16,9.6,60,-.200,.006)
def chk(): _chakra(False)
def chkcard(): _chakra(True)
CARDS={'touch':'research-hand','assist':'research-assistant','medic':'research-medicine','chkcard':'research-chakra'}
for name in('eng','res','dig','dis','job','des','abt','com','chk','touch','assist','medic','chkcard'):
    if ONLY and name not in ONLY: continue
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    [bpy.data.collections.remove(c) for c in list(bpy.data.collections) if c.name.startswith('ring')]; RING=bpy.data.collections.new('ring'); q=.42 if DRAFT else 1
    if name in CARDS and not ONLY: continue
    w_,h_=(1500,1000) if name in CARDS else (W_,H_); setup(int(w_*q),int(h_*q),24 if DRAFT else 60); S.cycles.max_bounces=6; S.cycles.adaptive_threshold=.05; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=0
    t=time.time(); globals()[name](); shot(OUT+(CARDS[name] if name in CARDS else 'work-'+name)+'.png'); print('WORK',name,round(time.time()-t),'s',flush=True)
