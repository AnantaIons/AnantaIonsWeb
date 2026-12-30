"""The careers picture: our ring as one workbench. People work around it, and the gap
   in the ring is an open place with the gold ion waiting in it.
   python3 careers.py <out dir> [draft]   writes careers.png"""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'cycle.py').read().split("KINDS={")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))+'/'",""))
for o in list(bpy.data.objects):
    if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
k=.45 if DRAFT else 1
setup(int(2000*k),int(1000*k),20 if DRAFT else 150); S.cycles.max_bounces=6
Z=.86; RI,RO=1.72,2.52; TOP=Z+.12
floor(mat('fl3',(.0045,.0040,.0036),0,.16))
def P(a,r,z=0): return (r*math.cos(R(a)),r*math.sin(R(a)),z)
arc_band(RI,RO,.12,A0,A1,COPPER,n=220).location=(0,0,Z)
for r0,r1 in((RI+.05,RI+.075),(RO-.075,RO-.05)): arc_band(r0,r1,.012,A0,A1,GOLDP,n=220).location=(0,0,TOP-.004)
arc_band(2.02,2.22,Z,R(80),R(370),DARKM,n=160)
def on(a,r,f,turn=0,s=1.0,z=TOP):               # stand a thing on the bench, facing the person who uses it
    x,y,_=P(a,r); g=group(new(f),(x,y,z),(0,0,R(turn))); g.scale=(s,)*3; return g
# the open place
ix,iy,_=P(45,2.12); cyl(ix,iy,0,.34,.05,GOLD,.01,72); cyl(ix,iy,.05,.29,.012,GLASSB,.004,72); ball(ix,iy,TOP+.16,.27,mat('ion9',(.92,.50,.12),0,.40,emit=(1,.40,.05),es=1.05)); lamp(ix,iy-.05,TOP+.22,60,(1,.60,.24),.25); lamp(ix-.2,iy-.8,.6,10)
# people: angle, distance, height, cloth, facing
W2=mat('c4',(.055,.10,.085),0,.75); W3=mat('c5',(.30,.055,.075),0,.75); W4=mat('c6',(.45,.40,.33),0,.75)
for a,h,m,t in((92,1.60,CLOTH[2],-1),(128,1.72,CLOTH[1],1),(168,1.56,W3,1),(212,1.66,CLOTH[0],1),(332,1.62,W4,-1),(8,1.70,W2,-1)):
    x,y,_=P(a,2.98); person(x,y,h,m,t,True)
# the work on the bench
def laptop(): box(0,0,0,.62,.42,.025,DARKM,.01); g=group(new(lambda:screen(.60,.40,'s_item.png',.62,DARKM,GOLD)),(0,.21,.22),(R(78),0,0))
on(92,2.10,lambda:up(lambda:led_board(30,11,.030,text('OPEN',30,11,LEDON)),0,0,.20,80,0),0,1)
on(126,2.10,laptop,20,1.0)
on(165,2.12,lambda:up(board_,0,0,.36,66,10,.42),0,1)
def tools(): group(new(esp),(0,0,.02),(0,0,R(30))).scale=(.24,)*3; tube([(.18,-.12,.02),(.34,-.02,.10),(.46,.12,.02)],.012,mat('q1',(.55,.05,.03),0,.4),res=8); tube([(.16,-.18,.02),(.36,-.10,.12),(.52,.04,.02)],.012,mat('q2',(.75,.45,.05),0,.4),res=8); box(.42,.16,0,.22,.16,.07,EPOXY,.01)
on(212,2.12,tools,30,1.25)
on(250,2.12,lambda:(box(0,0,0,.62,.44,.012,PAPER,.004),[box(-.02,.14-i*.07,.012,.44-.09*(i%3),.012,.002,INK,0) for i in range(5)],group(new(lambda:cyl(0,0,0,.018,.34,GOLD,.003,6)),(.12,-.12,.03),(0,R(88),R(30)))),-20,1.1)
on(296,2.12,lambda:up(lambda:body(),0,0,.33,72,8,.36),10,1.05)
on(330,2.12,lambda:(cyl(0,0,0,.15,.16,WOOD,.02,40),bush(0,0,.62,5)),0,1,)
on(6,2.12,lambda:carton(0,0,0,.44,.34,.30,24),0,1)
area((0,6.5,11.5),(0,0,.9),14,1.6,2300,(1,.80,.58)); area((-3,-5,8.5),(0,0,.8),7,4,470,(1,.90,.78)); area((-8,-3,5.4),(0,0,.8),1.6,2.4,420,(1,.78,.55)); area((8,-3,5.6),(0,0,.8),1.6,2.4,420,(1,.74,.50))
for o in bpy.data.objects:
    if o.type=='LIGHT' and o.data.type=='AREA': o.visible_glossy=abs(o.location.x)<7
cam.type='PERSP'; cam.lens=42.5; cam.dof.use_dof=False
c=Vector((-1.35,-11.9,7.2)); t=Vector((-2.30,.02,.72)); d=(c-t).normalized(); r=Vector((0,0,1)).cross(d).normalized(); M=Matrix((r,d.cross(r),d)).transposed().to_4x4(); M.translation=c; CO.matrix_world=M
shot(OUT+'careers.png'); print('CAREERS')
