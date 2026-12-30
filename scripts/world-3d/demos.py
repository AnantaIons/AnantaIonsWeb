"""Pictures for the six website templates. Each template has its own set and light.
   python3 demos.py <out dir> [draft] [name ...]"""
import sys,os,time
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(HERE+'scene.py').read(); exec(src.split('# ---- board ----')[0]); L0=src.split('# ---- light ----')[1]; exec(L0.split('LBACK=')[0]); exec("w=bpy"+L0.split('w=bpy',1)[1].split('def ease')[0])
OUT=os.path.abspath(sys.argv[1])+'/'; os.makedirs(OUT,exist_ok=True); A=sys.argv[2:]; DRAFT='draft' in A; ONLY=[a for a in A if a!='draft']; KEEP=set(bpy.data.objects)
def lin(h): h=h.lstrip('#'); h=h if len(h)==6 else ''.join(c*2 for c in h); return tuple((int(h[i:i+2],16)/255)**2.2 for i in(0,2,4))
M={}
def C(h,r=.6,metal=0,coat=0,**k):
    q=(h,r,metal,coat,str(k)); 
    if q not in M: M[q]=mat('c'+h,lin(h),metal,r,coat=coat,**k)
    return M[q]
def bumpy(m,scale=80,st=.15,dist=.02,tint=None,mix=.5):
    n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=6; tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],t.inputs['Vector'])
    u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=st; u.inputs['Distance'].default_value=dist; l.new(t.outputs[0],u.inputs['Height']); l.new(u.outputs[0],b.inputs['Normal'])
    if tint:
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.5-mix*.3; r.color_ramp.elements[1].position=.5+mix*.3; r.color_ramp.elements[0].color=(*lin(tint),1); r.color_ramp.elements[1].color=b.inputs['Base Color'].default_value; l.new(t.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Base Color'])
    return m
def fresh(h,r=.6,**k): return mat('f'+h,lin(h),k.pop('metal',0),r,**k)
def lathe(x,y,z,prof,m,n=96,flute=0,depth=.03,fz=None):
    v=[];f=[]
    for r,h in prof:
        for i in range(n):
            a=2*math.pi*i/n; q=r*(1-(depth*abs(math.cos(a*flute/2)) if flute and (fz is None or fz[0]<=h<=fz[1]) else 0)); v.append((q*math.cos(a),q*math.sin(a),h))
    for j in range(len(prof)-1):
        for i in range(n): k=j*n; f.append((k+i,k+(i+1)%n,k+n+(i+1)%n,k+n+i))
    o=mesh('lathe',v,f,m,True); o.location=(x,y,z); return o
def sun(az,el,e=4,ang=1.0,c=(1,.90,.76)):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.angle=math.radians(ang); l.color=c; o=link(bpy.data.objects.new('s',l)); a,b=math.radians(az),math.radians(el); d=Vector((math.cos(b)*math.cos(a),math.cos(b)*math.sin(a),math.sin(b))); o.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); return d
def sky(c,s=.6): bg.inputs[0].default_value=(*lin(c),1); bg.inputs[1].default_value=s
def cyc(m,y=2.4,r=.9,w=40,h=16):     # floor that curves up into a wall
    p=[(-14,0)]+[(y-r+r*math.sin(a),r-r*math.cos(a)) for a in[i/16*math.pi/2 for i in range(17)]]+[(y,h)]
    v=[(s*w/2,a,b) for a,b in p for s in(-1,1)]; mesh('cyc',v,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(p)-1)],m,True)
def plate(out,holes,t,m,bev=0):      # flat shape with holes, standing up, facing -y
    cu=bpy.data.curves.new('pl','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=t/2; cu.bevel_depth=bev
    for c in[out]+holes: sp=cu.splines.new('POLY'); sp.points.add(len(c)-1); sp.use_cyclic_u=True; [setattr(q,'co',(*p,0,1)) for q,p in zip(sp.points,c)]
    cu.materials.append(m); o=link(bpy.data.objects.new('pl',cu)); o.rotation_euler=(math.pi/2,0,0); return o
def arch(cx,w,h,n=40): r=w/2; return [(cx-r,0.001),(cx-r,h-r)]+[(cx-r*math.cos(math.pi*i/n),h-r+r*math.sin(math.pi*i/n)) for i in range(1,n)]+[(cx+r,h-r),(cx+r,0.001)]
def rect(a,b,c,d): return [(a,b),(c,b),(c,d),(a,d)]
def gobo(d,at,cols=2,rows=3,w=1.0,h=1.1,g=.16,dist=9):    # window between the sun and the set
    W=cols*w+(cols+1)*g; H=rows*h+(rows+1)*g; holes=[rect(-W/2+g+i*(w+g),-H/2+g+j*(h+g),-W/2+g+i*(w+g)+w,-H/2+g+j*(h+g)+h) for i in range(cols) for j in range(rows)]
    o=plate(rect(-14,-14,14,14),holes,.05,C('#222222')); o.location=Vector(at)+d*dist; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.visible_camera=False; o.visible_diffuse=False; o.visible_glossy=False; return o
def flame(x,y,z,s=.13):
    F=mat('fl',(1,.6,.2),0,.5,emit=(1,.42,.08),es=9); lathe(x,y,z,[(.001,0),(s*.32,s*.35),(s*.42,s*.8),(s*.30,s*1.5),(s*.12,s*2.2),(.001,s*2.7)],F,24)
    p=bpy.data.lights.new('fp','POINT'); p.energy=5; p.color=(1,.55,.2); p.shadow_soft_size=.05; q=link(bpy.data.objects.new('fp',p)); q.location=(x,y,z+s*3.4)
def candle(x,y,z,k,col,lit=True,s=1):
    wax=fresh('#F6E9CF',.45); wax.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.35; g=C(col,.42,coat=.25)
    if k=='flute': r,h=.42*s,.92*s; lathe(x,y,z,[(0.001,0),(r*.93,0),(r,.05),(r,h),(r*.93,h),(r*.93,h-.13*s),(.001,h-.13*s)],g,192,24,.07,(.05,h)); t=h-.13*s; rw=r*.92
    if k=='bowl': r,h=.62*s,.62*s; lathe(x,y,z,[(0.001,0),(r*.45,0)]+[(r*(.45+.55*math.sin(a)),h*(1-math.cos(a))) for a in[i/14*math.pi/2 for i in range(1,15)]]+[(r*.92,h),(r*.90,h-.12*s),(.001,h-.12*s)],g); t=h-.12*s; rw=r*.88
    if k=='tall': r,h=.33*s,1.45*s; lathe(x,y,z,[(0.001,0),(r,0)]+[(r*(1+.07*math.sin(i/40*math.pi*18)),h*i/40) for i in range(1,41)]+[(r*.90,h),(r*.90,h-.14*s),(.001,h-.14*s)],g); t=h-.14*s; rw=r*.88
    if k=='pillar': r,h=.30*s,1.15*s; lathe(x,y,z,[(0.001,0),(r,0),(r,h-.05),(r*.9,h),(r*.5,h-.03),(.001,h-.05)],wax); t=h-.05; rw=0
    if rw: cyl(x,y,z+t-.02,rw,.035,wax,.01)
    cyl(x,y,z+t,.012,.11,C('#1d1510'),0,12)
    if lit: flame(x,y,z+t+.08,.12*s if s>.8 else .1)
def diffuser(x,y,z,col):
    lathe(x,y,z,[(0.001,0),(.34,0),(.40,.06),(.40,.62),(.30,.78),(.13,.84),(.13,1.05),(.10,1.05),(.10,.8)],C(col,.38,coat=.3))
    rr=random.Random(3)
    for i in range(7): a=i/7*6.28+rr.random(); t=.16+.10*rr.random(); tube([(x+.05*math.cos(a),y+.05*math.sin(a),z+.75),(x+(.05+t*1.6)*math.cos(a),y+(.05+t*1.6)*math.sin(a),z+2.05+.12*rr.random())],.013,C('#C89B66',.7),res=2)
# ------------------------------------------------------------------ candle shop
def c_hero():
    m=bumpy(fresh('#E08A1E',.85),9,.12,.05); cyc(m,2.3); p=bumpy(fresh('#D97B14',.85),12,.12,.04)
    cyl(1.05,.35,0,.95,.55,p,.03,128); box(2.75,.75,0,1.25,1.15,1.25,p,.03); o=arc_band(0.001,1.0,.34,0,math.pi,p,n=80,bv=.02); o.rotation_euler=(math.pi/2,0,0); o.location=(.05,1.0,0)
    candle(1.05,.25,.55,'flute','#F4EBDD'); candle(2.75,.65,1.25,'tall','#7A1F1B'); candle(.12,-.95,0,'bowl','#B4482A',s=.80); diffuser(4.05,.1,0,'#F4EBDD'); candle(1.95,-.55,0,'pillar','#fff',s=.8)
    d=sun(-128,33,5.2,.6); gobo(d,(.9,.6,1.5),3,3,1.15,1.25,.17); sky('#FFD9A0',1.25); aim((.42,.4,1.2),-92,9,12.6,58,(0,0),7,(1,0,1))
def prod(f,bgc,z=1.0,dist=5.7):
    def g(): cyc(bumpy(fresh(bgc,.85),10,.1,.04),1.7); f(); d=sun(-140,36,4.4,1.2); area((3.5,-3,3),(0,0,.8),3,3,60,(1,.9,.8)); sky('#FFF1DC',.55); aim((0,0,z*.52),-90,12,dist,62,(0,.02),6)
    return g
# ------------------------------------------------------------------ solar
def tree(x,y,s,col='#3E7A3A'):
    cyl(x,y,0,.05*s,.7*s,C('#6B4A32',.8),0,16); g=bumpy(fresh(col,.85),7,.9,.12)
    for a,b,c,r in((0,0,1.0,.42),(.2,.1,.82,.3),(-.22,-.05,.86,.32),(.03,-.2,.8,.28)): sphere(x+a*s,y+b*s,c*s,r*s,g,32)
def panel(o,u,v,w,h,nrm,m,fr):  # panel at o on a slope
    pass
def house():
    W=C('#F5F3EE',.7); R=C('#3A4048',.6); G=C('#9CC6DE',.08,coat=.6); base=C('#DDE6E9',.8); lawn=bumpy(fresh('#6FA84A',.95),60,.5,.03,'#5B933C',.8)
    cyl(0,0,-.32,4.7,.26,base,.05,160); cyl(0,0,-.08,4.55,.08,lawn,.03,160)
    box(0,0,0,4.2,2.8,1.75,W,.02); box(-2.55,-.55,0,1.5,1.9,1.35,C('#E9E4DA',.7),.02); box(-2.55,-.55,1.35,1.7,2.1,.1,R,.02)
    a=math.radians(27); L=2.05  # south roof slope towards the camera
    def slope(y0,z0,s,mm,th=.10,wd=4.6,ln=L): o=box(0,0,0,wd,ln,th,mm,.015); o.rotation_euler=(s*a,0,0); o.location=(0,y0,z0); return o
    slope(-.80,2.09,1,R); slope(.80,2.09,-1,R)
    mesh('gab',[(-2.1,-1.4,1.75),(-2.1,1.4,1.75),(-2.1,0,2.44),(2.1,-1.4,1.75),(2.1,1.4,1.75),(2.1,0,2.44)],[(0,1,2),(3,5,4),(0,2,5,3),(1,4,5,2)],W)
    P=mat('pv',lin('#0C1F45'),.55,.12,coat=1); LN=C('#8FA6C4',.35,.8); FR=C('#C9D0D6',.3,.9)
    e=link(bpy.data.objects.new('e',None)); e.location=(0,-.80,2.09); e.rotation_euler=(a,0,0); before=set(bpy.data.objects)
    for i in range(6):
        for j in range(2):
            x=(i-2.5)*.70; y=(j-.5)*.90
            box(x,y,.105,.66,.86,.035,FR,.006); box(x,y,.112,.63,.83,.032,P,0)
            for q in range(1,4): box(x-.315+q*.1575,y,.1435,.006,.83,.002,LN,0)
            for q in range(1,6): box(x,y-.415+q*.1383,.1435,.63,.005,.002,LN,0)
    for o in set(bpy.data.objects)-before: o.parent=e
    for x in(-1.35,1.35): box(x,-1.41,.62,.8,.05,.75,G,0); box(x,-1.43,.58,.92,.05,.05,W,.005); box(x,-1.43,1.36,.92,.05,.05,W,.005); box(x,-1.43,.62,.035,.06,.75,W,0)
    box(0,-1.42,0,.66,.06,1.28,C('#E3A21B',.45),.01); cyl(.2,-1.46,.6,.025,.05,C('#ddd',.2,1),0,16); box(0,-1.75,0,1.1,.6,.07,base,.01)
    for i in range(5): box(.0+i*.0,-2.25-i*.42,0,.8,.3,.03,base,.01)
    box(-2.55,-1.52,0,1.0,.05,1.0,C('#CFD6D8',.5),.01); [box(-2.55,-1.55,.14+i*.2,1.0,.02,.012,C('#AEB8BC'),0) for i in range(5)]
    for x,y,s,c in((3.3,.6,1.35,'#3E7A3A'),(3.0,-1.6,.8,'#5C9A45'),(-3.6,1.4,1.5,'#356E37'),(-1.2,2.7,1.3,'#4B8A40'),(1.7,-2.6,.55,'#6BAA4C')): tree(x,y,s,c)
    [sphere(x,-1.62,.09,.16,bumpy(fresh('#4F8C3E',.9),12,.8,.08),24) for x in(-1.95,-1.6,-.95,.95,1.95)]
def s_hero(): cyc(fresh('#8CC9F2',.9),9,4,90,40); house(); bpy.data.objects['cyc'].location=(0,0,-.32); sun(-55,42,5,.8,(1,.95,.86)); sky('#BFE3FF',.75); aim((-2.5,-.1,.95),-66,20,19.5,62,(0,0),None)
def s_panel(): cyc(fresh('#8CC9F2',.9),9,4,90,40); house(); bpy.data.objects['cyc'].location=(0,0,-.32); sun(-78,46,5.2,.6,(1,.90,.74)); sky('#BFE3FF',.9); aim((.5,-.9,2.1),-38,17,6.4,58,(0,0),5)
# ------------------------------------------------------------------ studio
def pl(h='#EDE6DC'): return bumpy(fresh(h,.9),14,.10,.03)
def i_arches():
    m=pl('#E7DCCB'); box(0,0,-.2,40,60,.2,bumpy(fresh('#D9CDBB',.45),3,.06,.03),0)
    for k in range(7): o=plate(rect(-9,0,9,7),[arch(0,3.0,4.6)],.55,m,.012); o.location=(0,k*2.6,0)
    box(-1.9,9,0,.3,26,7,m,0); box(0,24,0,18,.3,9,C('#2E6FB0',.9),0)
    for k in range(7): box(-4.6,k*2.6+1.3,5.6,9,.5,.3,m,.01)
    sun(-20,44,7.5,.4,(1,.86,.68)); sky('#BBD3EE',.75); aim((-.1,6,1.95),-90,1.5,13.6,34,(0,0),None)
def i_stairs():
    m=pl('#C8492B'); 
    for i in range(16): box(-3.4+i*.46,0,0,.46,2.6,.30*(i+1),m,.004)
    box(0,2.2,0,22,1.8,3.2,m,.01); o=plate(rect(-11,0,11,7.6),[arch(2.2,1.5,2.4)],.4,m,.01); o.location=(0,3.3,3.2); box(-9,-8,-.2,60,30,.2,m,0)
    sun(-150,40,5.5,.3,(1,.90,.78)); sky('#8FC0EE',1.2); aim((.3,.6,3.5),-90,2,15.5,46,(0,0),None)
def i_court():
    m=pl('#EFE9E0'); W=mat('wat',lin('#0E5A6B'),0,.03,coat=1); bumpy(W,2.2,.10,.03); box(0,0,-.3,8,7,.3,W,0); 
    for x,y,a,b in((-6.5,0,5,30),(6.5,0,5,30)): box(x,y,-.3,a,b,.45,m,.02)
    box(0,-8,-.3,8.2,9,.45,m,.02); n=80; o=plate(rect(-10,0,10,7),[[(2.1*math.cos(2*math.pi*i/n),3.1+2.1*math.sin(2*math.pi*i/n)) for i in range(n)]],.5,m,.012); o.location=(0,3.6,0)
    box(0,9,0,40,.2,14,C('#F1B27A',.9),0); box(-4.4,0,.1,.5,9,5.6,m,.01); sphere(1.1,1.4,.62,.62,C('#C8492B',.5),64); sun(-38,36,5.5,.4,(1,.85,.68)); sky('#F2C79C',.5); aim((0,2,2.35),-90,4,14.5,40,(0,0),None)
def i_columns():
    m=pl('#D8D3CB'); box(0,0,-.2,60,60,.2,m,0)
    for i in range(9): lathe((i-4)*1.5,i*.0,0,[(.5,0),(.5,7)],m,192,20,.10)
    box(0,2.2,0,40,.3,9,pl('#C9C2B8'),0); sun(-32,28,6,.3,(1,.93,.84)); sky('#C9D6E6',.35); aim((-.4,0,2.9),-104,2,8.2,50,(0,0),None)
def i_room():
    m=pl('#3F7482'); cyc(m,3,.02); d=sun(-140,30,13,.3,(1,.82,.60)); gobo(d,(-.2,2.6,2.1),1,2,1.7,1.5,.14); sky('#8FBAC6',1.7)
    w=bumpy(fresh('#A5643A',.5),5,.1,.02,'#7C4524',.9); box(.6,1.6,.42,3.2,.62,.12,w,.02); [box(.6+s*1.3,1.6,0,.12,.55,.42,w,.01) for s in(-1,1)]
    lathe(1.6,1.55,.54,[(.001,0),(.2,0),(.34,.25),(.30,.55),(.12,.72),(.15,.85),(.11,.85)],C('#EDE3D2',.6)); tube([(1.6+.5*t*t,1.55,1.3+1.5*t) for t in[i/20 for i in range(21)]],.012,C('#C9A46B',.7)); tube([(1.6-.35*t*t,1.5,1.3+1.15*t) for t in[i/20 for i in range(21)]],.012,C('#C9A46B',.7)); sphere(2.1,1.55,2.85,.09,C('#E9C58B',.8),20); sphere(1.25,1.5,2.48,.08,C('#E9C58B',.8),20)
    sphere(-.35,1.55,.84,.30,C('#C8492B',.45),48); aim((-.1,1.6,1.7),-90,4,11.5,50,(0,0),None)
# ------------------------------------------------------------------ coaching
def l_hero():
    cyc(fresh('#1F49E0',.8),3.2,1.2); WH=C('#FFFFFF',.5); RD=C('#FF5A36',.5); YL=C('#FFC928',.5)
    def book(x,y,z,w,d,h,c,r=0): box(x,y,z,w,d,h,C(c,.55),.02,rot=r); box(x+.03*math.cos(r)-.0,y-.03,z+.035,w-.02,d-.0,h-.07,C('#FBF6EA',.8),.004,rot=r)
    z=0
    for w,h,c,r in((2.7,.34,'#FFC928',.04),(2.5,.28,'#FF5A36',-.06),(2.55,.40,'#FFFFFF',.05),(2.3,.26,'#12B5A5',-.03)): book(1.75,.4,z,w,1.75,h,c,r); z+=h
    z2=0
    for w,h,c,r in((2.0,.34,'#12B5A5',-.05),(1.9,.30,'#FFC928',.08)): book(-.75,-.1,z2,w,1.5,h,c,r); z2+=h
    # the target
    T=link(bpy.data.objects.new('T',None)); b=set(bpy.data.objects)
    for i,(r,m) in enumerate(((1.15,WH),(.92,RD),(.69,WH),(.46,RD),(.22,YL))): q=cyl(0,0,.1+i*.012,r,.05 if i else .16,m,.012,128); q.location.z=(0 if i==0 else .15+i*.012)
    shaft=cyl(0,0,.2,.028,1.7,C('#F6E3B8',.5),0,24); [box(0,0,1.62,.012,.30,.42,RD if k else YL,0,rot=k*math.pi/3) for k in range(3)]
    for o in set(bpy.data.objects)-b: o.parent=T
    T.location=(1.75,.55,z+1.18); T.rotation_euler=(math.radians(68),0,math.radians(-24)); box(1.75,.85,z,.9,.10,.62,C('#F6E3B8',.6),.01); 
    lathe(-.95,-.1,z2,[(.001,0),(.34,0),(.37,.75),(.33,.75),(.33,.1)],WH)
    for i,(c,a,t) in enumerate((('#FF5A36',.5,.20),('#FFC928',2.2,.16),('#12B5A5',3.9,.22),('#FFFFFF',5.2,.12))):
        p0=Vector((-.95+.12*math.cos(a),-.1+.12*math.sin(a),z2+.1)); p1=p0+Vector((t*math.cos(a),t*math.sin(a),1.25)); tube([p0,p1],.045,C(c,.4),res=3); q=lathe(p1.x,p1.y,p1.z,[(.045,0),(.016,.14),(.001,.18)],C('#EBCFA0',.7),16)
    sphere(.62,-1.0,.30,.30,YL,64); box(-.15,-1.35,0,1.15,.75,.12,C('#FBF6EA',.7),.02,rot=.25); tube([(-.55,-1.55,.165),(.25,-1.2,.165)],.035,RD,res=3)
    sun(-130,44,3.6,3,(1,.96,.9)); area((5,-4,4),(1,0,1),4,4,160,(1,.95,.9)); sky('#DCE6FF',.8); aim((-.75,.2,1.75),-90,8,14,56,(0,0),None)
# ------------------------------------------------------------------ restaurant
def curry(x,y,z,r,c,tint,sc=9):
    m=bumpy(fresh(c,.22,coat=.5),sc,.5,.05,tint,.9); lathe(x,y,z,[(.001,.05),(r*.5,.045),(r*.9,.02),(r,0)],m)
def thali():
    BR=mat('br',lin('#D9A441'),1,.20); grooves_=bumpy(BR,120,.02,.004); cl=bumpy(fresh('#7A1A2B',.9),70,.35,.02,'#641322',.8); box(0,0,-.1,40,40,.1,cl,0)
    lathe(0,0,0,[(.001,.05),(2.35,.05),(2.5,.10),(2.62,.30),(2.72,.33),(2.74,.29),(2.60,.02),(2.4,0),(.001,0)],BR,160)
    def katori(x,y,c,t,r=.52,sc=9): lathe(x,y,.06,[(.001,.03),(r*.7,.03),(r*.92,.14),(r,.40),(r*1.06,.42),(r*1.05,.38),(r*.95,.10),(r*.72,0),(.001,0)],BR,96); curry(x,y,.36,r*.96,c,t,sc)
    for i,(c,t,sc) in enumerate((('#E0A11C','#F0C24A',7),('#A8320F','#D6581A',10),('#3E5B1E','#76902F',9),('#F6EEDC','#E8DCBE',5),('#C9661A','#7E2A0C',11))): a=math.radians(158-i*34); katori(1.78*math.cos(a),1.78*math.sin(a),c,t,sc=sc)
    rr=random.Random(5); rice=C('#FBF7EA',.5); g=sphere(0,0,-5,.05,rice,10)
    for i in range(1300):
        r=.78*math.sqrt(rr.random()); a=rr.random()*6.28; h=.42*(1-(r/.80)**2); o=link(g.copy()); o.location=(-.95+r*math.cos(a),-.55+r*math.sin(a),.08+h*rr.uniform(.80,1.0)); o.scale=(1.35,.42,.42); o.rotation_euler=(rr.uniform(-.5,.5),rr.uniform(-.5,.5),rr.random()*6.28)
    rt=bumpy(fresh('#E3BE84',.85),4.5,.5,.03,'#8A4D1E',.35)
    for k in range(3):
        o=lathe(1.05,-.95+.05*k,.10+.055*k,[(.001,.04),(.6,.045),(.82,.03),(.86,.0),(.82,-.02),(.001,-.02)],rt,64); o.rotation_euler=(rr.uniform(-.05,.05),rr.uniform(-.05,.05),rr.random()*6)
    bt=bumpy(fresh('#B97A3C',.7),5,.8,.06,'#6E3A14',.5)
    for x,y,z in((.05,.35,.30),(.55,.28,.29),(.30,-.05,.29),(.32,.22,.62)): o=sphere(x,y,z,.27,bt,40); o.scale=(1,1,.86)
    ch=C('#2F7A24',.25,coat=.8); tube([(-.25+.6*t,-1.75+.10*math.sin(t*5),.14) for t in[i/20 for i in range(21)]],.045,ch,res=5); tube([(-.05+.55*t,-1.95+.12*math.sin(t*4+1),.14) for t in[i/20 for i in range(21)]],.042,ch,res=5)
    lm=C('#F2D21B',.35,coat=.4); o=sphere(-1.75,-1.35,.2,.24,lm,40); lathe(-1.35,-1.70,.10,[(.24,0),(.24,.06),(.21,.065),(.001,.06)],lm,48)
    pt=C('#E88A12',.8)
    for i in range(60): a=rr.random()*6.28; r=rr.uniform(3.1,5.2); o=lathe(r*math.cos(a),r*math.sin(a),.0,[(.001,.02),(.09,.03),(.13,.06)],pt,10); o.scale=(1,.6,1); o.rotation_euler=(0,0,a*3)
    for x,y in((3.6,1.7),(-3.7,1.0),(3.3,-2.0)):
        for k in range(26): a=k*2.4; r=.035*math.sqrt(k)*1.7; o=sphere(x+r*math.cos(a),y+r*math.sin(a),.16-r*.25,.075,pt if k%3 else C('#F2B01E',.8),12); o.scale=(1,1,.8)
    lathe(3.35,.0,0,[(.001,.03),(.34,.03),(.36,.2),(.46,1.05),(.48,1.08),(.44,1.05),(.33,.1),(.30,0),(.001,0)],BR,96); curry(3.35,0,.92,.42,'#F7F0DF','#EADFC4',5)
def r_hero(): thali(); sun(125,40,5.4,2.5,(1,.88,.70)); area((-4,-5,5),(0,0,0),4,4,170,(1,.84,.66)); sky('#FFD8AE',.75); aim((-1.75,.0,.1),-82,46,12.8,58,(0,0),None)
def r_top(): thali(); sun(125,46,4.6,2.5,(1,.86,.66)); sky('#FFD8AE',.75); aim((0,0,.1),-90,89,13,60,(0,0),None)
def r_detail(): thali(); sun(125,34,4.6,2,(1,.84,.62)); area((-4,-5,4),(0,0,0),3,3,90,(1,.8,.6)); sky('#FFD8AE',.7); aim((.35,.45,.3),-68,27,5.6,70,(0,0),2.4,(.3,.1,.5))
# ------------------------------------------------------------------ clinic
def tooth(x,y,z,s=1):
    e=mat('en',lin('#FBFAF5'),0,.10,coat=1); e.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=.25; e.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value=(.3,.25,.2)
    mb=bpy.data.metaballs.new('t'); mb.resolution=.05; mb.render_resolution=.035; mb.threshold=.35; o=link(bpy.data.objects.new('t',mb))
    for px,py,pz,r in((-.36,-.28,1.42,.70),(.36,-.28,1.42,.70),(-.36,.28,1.40,.70),(.36,.28,1.40,.70),(0,0,1.30,.95),(0,0,1.0,.98),(-.2,0,.78,.78),(.2,0,.78,.78),(-.36,0,.50,.56),(.36,0,.50,.56),(-.41,0,.24,.46),(.41,0,.24,.46),(-.44,0,.02,.36),(.44,0,.02,.36)): b=mb.elements.new(); b.co=(px,py,pz); b.radius=r
    mb.materials.append(e); o.location=(x,y,z); o.scale=(s,s,s); return o
def k_hero():
    cyc(fresh('#8FD8C6',.8),2.8,1.2); P=C('#7CCBB8',.75); CO=C('#FF7F66',.55); cyl(1.7,.3,0,1.35,.5,P,.03,128); cyl(1.7,.3,.5,1.0,.28,CO,.03,128); o=tooth(1.7,.3,1.0,1.12); o.rotation_euler=(0,0,math.radians(-22))
    lathe(3.75,.1,0,[(.001,0),(.40,0),(.46,.95),(.42,.95),(.38,.08)],C('#FFFFFF',.3,coat=.6)); 
    for c,dx,a in(('#FF7F66',-.10,-.16),('#FFFFFF',.12,.20)): tube([(3.75+dx,.1,.12),(3.75+dx+a*2.1,.1,2.2)],.05,C(c,.35,coat=.5),res=4); q=box(3.75+dx+a*1.95,-.02,1.86,.10,.18,.40,C('#FFFFFF',.8),.02); q.rotation_euler=(0,math.atan(a),0)
    sphere(-.15,-.5,.26,.26,CO,64); sphere(.35,-.95,.15,.15,C('#FFFFFF',.4),48); sphere(4.6,-.6,.2,.2,C('#FFE08A',.5),48)
    sun(-135,42,3.4,4,(1,.97,.92)); area((6,-4,4),(1.5,0,1.4),3,5,220,(1,1,1)); area((-4,-5,5),(1.5,0,1.4),3,3,120,(1,1,1)); sky('#E6FFF8',.85); aim((.55,.2,1.42),-90,7,13,58,(0,0),None)
def k_brush():
    cyc(fresh('#FF8F78',.8),2.8,1.2); 
    for i,(c,b) in enumerate((('#FFFFFF','#8FD8C6'),('#1E6F62','#FFFFFF'),('#FFE08A','#FFFFFF'))):
        x=-1.1+i*1.1; tube([(x,0,0),(x,0,.9),(x,.02,2.0),(x,.0,3.2)],.09,C(c,.35,coat=.5),res=6)
        for r in range(9):
            for q in range(3): cyl(x-.06+q*.06,-.09,2.62+r*.065,.024,.20,C(b,.7),0,10).rotation_euler=(math.pi/2,0,0)
    sun(-140,38,3.6,1.5,(1,.96,.9)); area((5,-4,3),(0,0,1.6),3,4,120); sky('#FFEDE6',.8); aim((0,0,1.75),-86,5,11,58,(0,0),None)
SC={'commerce/hero':(c_hero,1800,1100),'commerce/p1':(prod(lambda:candle(0,0,0,'flute','#F4EBDD'),'#E08A1E',1.2),720,900),'commerce/p2':(prod(lambda:candle(0,0,0,'bowl','#B4482A'),'#E9C9B2',1.0),720,900),'commerce/p3':(prod(lambda:candle(0,0,0,'tall','#7A1F1B'),'#D98C86',1.75,6.4),720,900),
 'commerce/p4':(prod(lambda:diffuser(0,0,0,'#F4EBDD'),'#8A2A22',2.2,7.4),720,900),'commerce/p5':(prod(lambda:[candle(-.5,.2,0,'pillar','#fff',s=1.15),candle(.12,-.1,0,'pillar','#fff',s=.85),candle(.62,.2,0,'pillar','#fff',s=.6)],'#C96A1C',1.4,6.0),720,900),'commerce/p6':(prod(lambda:[diffuser(-.55,.25,0,'#7A1F1B'),candle(.5,-.1,0,'flute','#E9A23A',s=.9)],'#F0D9B8',2.1,7.4),720,900),
 'business/hero':(s_hero,1800,1100),'business/panel':(s_panel,1400,900),'portfolio/arches':(i_arches,1500,1000),'portfolio/stairs':(i_stairs,1000,1250),'portfolio/court':(i_court,1500,1000),'portfolio/columns':(i_columns,1000,1250),'portfolio/room':(i_room,1500,1000),
 'coaching/hero':(l_hero,1800,1100),'restaurant/hero':(r_hero,1800,1100),'restaurant/top':(r_top,1200,1200),'restaurant/detail':(r_detail,1400,900),'clinic/hero':(k_hero,1800,1100),'clinic/brush':(k_brush,1000,1000)}
for name,(f,w_,h_) in sorted(SC.items(),key=lambda q:'hero' not in q[0]):
    if ONLY and name not in ONLY and name.split('/')[0] not in ONLY: continue
    fn=OUT+name.replace('/','_')+'.png'
    if os.path.exists(fn) and not DRAFT: continue
    k=.3 if DRAFT else 1; k=k if DRAFT else (.8 if w_>1100 else .9); setup(int(w_*k),int(h_*k),10 if DRAFT else 18); S.cycles.max_bounces=5; S.cycles.diffuse_bounces=3; S.cycles.adaptive_threshold=.12; S.view_settings.exposure=.25
    try: S.view_settings.look='AgX - Punchy'
    except Exception as e: print(e)
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    t=time.time(); f(); shot(fn); print('T',name,round(time.time()-t,1),flush=True)
print('DONE',flush=True)
