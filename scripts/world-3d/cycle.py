"""The strip at the foot of every page: one product from the first idea to people using it.
   Five kinds, seven stages each, all standing at the same places:
     circuit   our own ring, from a spark to a finished device
     software  an online shop, from a plan on paper to people buying on their phones
     display   an LED board, from a drawing of the shop front to people reading it in the street
     research  a question that turns into something useful
     parts     electronic parts, from the shelf to the buyer's bench
   python3 cycle.py <out dir> [draft] [circuit|software|display|research|parts]
   writes cycle-<kind>.png and cycle.json (where each stage stands, in %)."""
import sys,os
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'props.py').read().split("PARTS={")[0].replace("HERE=os.path.dirname(os.path.abspath(__file__))+'/'",""))
import json
from bpy_extras.object_utils import world_to_camera_view as wv
R=math.radians; GAP=3.05; X=[(i-3)*GAP for i in range(7)]; A0,A1=R(65),R(385)
PAPER=mat('paper',(.80,.72,.60),0,.8); INK=mat('ink',(.10,.045,.025),0,.7); WOOD=mat('wood',(.23,.105,.045),0,.42,coat=.3); CLOTH=[mat('c%d'%i,c,0,.75) for i,c in enumerate([(.42,.13,.06),(.10,.14,.17),(.62,.42,.14)])]; SKIN=mat('skin',(.36,.19,.11),0,.6)
SPARK=mat('spark',(.92,.55,.14),1,.10,emit=(1,.40,.05),es=.85); GRN=mat('grn',(.2,.9,.5),0,.4,emit=(.22,.95,.5),es=3.0); GLASSB=mat('glassb',(.010,.009,.009),0,.06,coat=1); SOFTW=mat('softw',(1,.8,.55),0,.5,emit=(1,.66,.34),es=1.1)
def up(f,x,y=0,z=0,tilt=72,turn=0,s=1.0):       # draw flat, then stand it up
    g=group(new(f),(x,y,z),(R(tilt),0,R(turn))); g.scale=(s,s,s); return g
def lamp(x,y,z,e,c=(1,.62,.28),r=.12): l=bpy.data.lights.new('p','POINT'); l.energy=e; l.color=c; l.shadow_soft_size=r; o=link(bpy.data.objects.new('p',l)); o.location=(x,y,z)
def ball(x,y,z,r,m): sphere(x,y,z,r,m,40)
def body(ring=True,ion=True,face=True,rm=COPPER):
    if face: cyl(0,0,.02,.60,.14,DARKM,.03,96); cyl(0,0,.16,.56,.012,GLASSB,.004,96)
    if ring: arc_band(.62,.90,.24,A0,A1,rm,n=140); arc_band(.655,.665,.246,A0,A1,GOLDP,n=140); arc_band(.855,.865,.246,A0,A1,GOLDP,n=140)
    if ion: ball(.76*math.cos(R(45)),.76*math.sin(R(45)),.14,.135,SPARK)
def board_():
    cyl(0,0,0,.86,.05,MASK,.01,96); arc_band(.80,.835,.054,0,R(359.9),GOLD,n=120)
    for i in range(22):
        a=R(i*360/22+4); r0,r1=.34+.05*(i%3),.74; strip([(r0*math.cos(a),r0*math.sin(a)),((r0+.16)*math.cos(a),(r0+.16)*math.sin(a)),(r1*math.cos(a+.10),r1*math.sin(a+.10))],.016,.049,TRACE); cyl(r1*math.cos(a+.10),r1*math.sin(a+.10),.05,.030,.006,GOLD,0,16)
    box(0,0,.05,.42,.42,.07,EPOXY,.01); [box(s*.235,-.17+j*.068,.05,.05,.03,.03,STEEL,0) for s in(-1,1) for j in range(6)]; [box(-.17+j*.068,s*.235,.05,.03,.05,.03,STEEL,0) for s in(-1,1) for j in range(6)]; ringmark(0,0,.121,.09)
    bits(.05,[(.50,.18,.4),(-.52,.12,-.3),(.36,-.46,1.0),(-.30,-.52,2.0),(.06,.56,0),(-.40,.44,.8)])
def stage1():
    x=X[0]; ball(x,0,1.12,.27,SPARK); lamp(x,-.1,1.12,34); cyl(x,0,0,.52,.05,COPPER,.015,80); cyl(x,0,.05,.44,.012,GLASSB,.004,80)
    for a,b,r in((74,18,.62),(68,-36,.78)):
        o=arc_band(r-.013,r+.013,.02,0,R(359.9),GOLDP,n=140); o.location=(x,0,1.12); o.rotation_euler=(R(a),R(b),0)
def stage2():
    def f():
        box(0,0,0,1.62,1.98,.022,PAPER,.004); z=.0225
        for r0,r1 in((.50,.512),(.70,.712)): o=arc_band(r0,r1,.003,A0,A1,INK,n=100); o.location=(0,.10,z)
        for a in(A0,A1): strip([(.5*math.cos(a),.10+.5*math.sin(a)),(.71*math.cos(a),.10+.71*math.sin(a))],.011,z,INK)
        o=arc_band(.085,.097,.003,0,R(359.9),INK,n=40); o.location=(.605*math.cos(R(45)),.10+.605*math.sin(R(45)),z)
        for p in([(-.78,.10),(.78,.10)],[(0,-.70),(0,.90)],[(-.71,-.76),(.71,-.76)],[(-.71,-.82),(-.71,-.70)],[(.71,-.82),(.71,-.70)],[(0,.10),(.42,.52)]): strip(p,.006,z,INK)
        [box(.40,-.86-i*.045,z,.5-.12*i,.012,.002,INK,0) for i in range(2)]
    up(f,X[1],.1,.96,74,-7); 
    def pen(): cyl(0,0,0,.045,1.15,GOLD,.004,6); cyl(0,0,1.15,.045,.10,COPPER,.004,24); v=mesh('tip',[(.045*math.cos(i*math.pi/6),.045*math.sin(i*math.pi/6),0) for i in range(12)]+[(0,0,-.16)],[(i,(i+1)%12,12) for i in range(12)],WOOD)
    group(new(pen),(X[1]+.52,-.62,.05),(0,R(82),R(24)))
def stage3(): up(board_,X[2],0,.95,72,-5,1.0); box(X[2],.30,0,.5,.3,.34,DARKM,.02)
def stage4():
    x=X[3]; box(x,0,0,2.0,1.25,.07,WOOD,.02); up(board_,x-.12,.18,.98,76,-8,.86); up(lambda:arc_band(.62,.90,.22,R(150),R(385),COPPER,n=90),x-.12,.02,1.02,76,-8,.98)
    for i,(m,dx) in enumerate(((mat('wr',(.55,.05,.03),0,.4),.0),(mat('wk',(.02,.02,.02),0,.4),.07),(mat('wy',(.75,.45,.05),0,.4),.14))): tube([(x+.45+dx,-.10,.62),(x+.80+dx*.6,-.40,.80-dx),(x+.86,-.45,.34),(x+.62+dx,-.42,.10)],.017,m,res=8)
    box(x+.66,-.40,.07,.44,.26,.10,EPOXY,.01); box(x+.80,-.46,.17,.05,.05,.012,GRN,0); [cyl(x+s*.9,-.5,.07,.03,.05,GOLD,.005,16) for s in(-1,1)]
def stage5():
    x=X[4]; up(lambda:body(),x-.52,.05,.86,80,6,.84); box(x-.52,.16,0,.52,.34,.16,DARKM,.02)
    box(x+.66,.15,0,.98,.62,1.12,SHELL,.04); box(x+.66,-.165,.40,.80,.02,.60,GLASSB,.01); tube([(x+.30+i*.018,-.185,.70+.16*math.sin(i*.52)*(1 if 8<i<34 else .25)) for i in range(41)],.011,GRN,res=4); [cyl(x+.40+i*.17,-.17,.17,.045,.05,GOLD if i<2 else COPPER,.008,24) for i in range(4)]
    for m,a in((mat('pr',(.55,.05,.03),0,.4),.0),(mat('pk',(.02,.02,.02),0,.4),.12)): tube([(x+.42+a,-.20,.22),(x+.22,-.62,.10),(x-.15+a,-.62,.16),(x-.24+a,-.24,.62-a)],.017,m,res=8)
def stage6():
    x=X[5]; up(lambda:body(),x,0,1.02,82,-10,1.06); cyl(x,.05,0,.50,.10,DARKM,.02,80); cyl(x,.05,.10,.47,.012,GOLD,.004,80); lamp(x+.55,-.45,1.55,9)
def person(x,y,h,m,turn=0,arm=False):
    k=h/1.45; v=[]; prof=[(0,.0),(.20,.0),(.215,.10),(.17,.48),(.205,.80),(.215,.96),(.15,1.08),(.06,1.12),(0,1.12)]; n=36
    for r,z in prof: v+=[(x+r*k*math.cos(2*math.pi*i/n),y+r*k*.78*math.sin(2*math.pi*i/n),z*k) for i in range(n)]
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]; mesh('body',v,f,m,True); ball(x,y,1.29*k,.145*k,SKIN)
    s=1 if turn>0 else -1; tube([(x+s*.17*k,y-.02,.98*k),(x+s*.30*k,y-.16,.76*k),(x+s*(.52 if arm else .26)*k,y-.20,(.90 if arm else .52)*k)],.045*k,m,res=8); ball(x+s*(.54 if arm else .26)*k,y-.21,(.92 if arm else .50)*k,.05*k,SKIN)
def stage7():
    x=X[6]; cyl(x,.35,0,.10,.86,DARKM,.02,32); cyl(x,.35,0,.34,.05,GOLD,.01,60); up(lambda:body(),x,.22,1.42,84,0,.80); lamp(x+.2,-.9,2.0,16); person(x-.86,-.05,1.50,CLOTH[0],1,True); person(x+.92,.0,1.62,CLOTH[1],-1,False); person(x+.40,-.52,.98,CLOTH[2],-1,True)
# ---- software ----
SCR=mat('scr',(.93,.90,.85),0,.5,emit=(.95,.90,.82),es=.12); WINE=mat('wine',(.17,.035,.065),0,.5,emit=(.34,.07,.13),es=.30); TILE_=mat('tl',(.86,.62,.55),0,.5,emit=(.86,.55,.45),es=.30); GREY=mat('gy',(.42,.36,.31),0,.6,emit=(.42,.36,.31),es=.18); GOLDB=mat('gb',(.86,.55,.16),0,.4,emit=(.9,.52,.12),es=.42)
def lit(n,c,e=1.0): return mat(n,c,0,.4,emit=c,es=e)
CODE=[lit('k0',(1,.60,.18)),lit('k1',(.95,.88,.76),.8),lit('k2',(.25,.85,.50)),lit('k3',(.95,.36,.20)),lit('k4',(.35,.62,.80),.9)]
def rect(x,y,w,h,z,t=.011,m=INK): strip([(x,y),(x+w,y)],t,z,m); strip([(x,y+h),(x+w,y+h)],t,z,m); strip([(x,y),(x,y+h)],t,z,m); strip([(x+w,y),(x+w,y+h)],t,z,m)
def screen(w,h,tex,es=.46,fr=DARKM,edge=None):     # a lit screen in a thin frame, flat, facing up
    box(0,0,0,w+.09,h+.09,.05,fr,.02); 
    if edge: box(0,0,-.004,w+.12,h+.12,.04,edge,.02)
    pic(img('sc'+tex,tex,es),w,h,(0,0,.053))
def sw2():
    def f():
        box(0,0,0,1.62,1.98,.022,PAPER,.004); z=.0225
        rect(-.34,.56,.68,.30,z); strip([(-.20,.71),(.20,.71)],.014,z,INK)
        for x in(-.50,0,.50): strip([(0,.56),(0,.40)],.009,z,INK); strip([(x,.40),(x,.26)],.009,z,INK); rect(x-.20,-.16,.40,.42,z); box(x,.12,z,.28,.10,.002,INK,0); [strip([(x-.14,-.01-.055*j),(x+.14-.07*j,-.01-.055*j)],.009,z,INK) for j in(0,1)]
        strip([(-.50,.40),(.50,.40)],.009,z,INK); strip([(0,-.16),(0,-.36)],.009,z,INK); rect(-.30,-.66,.60,.30,z,.011,INK); strip([(-.13,-.51),(-.04,-.60),(.15,-.42)],.020,z,INK)
    up(f,X[1],.1,.96,74,-7)
    def pen(): cyl(0,0,0,.045,1.15,GOLD,.004,6); cyl(0,0,1.15,.045,.10,COPPER,.004,24)
    group(new(pen),(X[1]+.52,-.62,.05),(0,R(82),R(24)))
def sw3():          # the page in layers: background, picture, words, button
    x=X[2]
    def f():
        box(0,0,0,1.86,1.30,.03,SCR,.01); box(0,.575,.03,1.86,.15,.012,WINE,0); [box(.34+i*.17,.575,.043,.10,.028,.004,SCR,0) for i in range(3)]; box(-.72,.575,.043,.26,.04,.004,SCR,0)
        box(.46,-.06,.22,.72,.92,.022,TILE_,.012); box(.46,.08,.243,.30,.30,.012,WINE,.10); box(.46,-.24,.243,.42,.34,.012,WINE,.05)
        box(-.46,.26,.16,.72,.10,.016,WINE,.01); box(-.56,.10,.16,.52,.10,.016,WINE,.01); [box(-.50-.03*j,-.10-j*.08,.12,.64-.10*j,.030,.010,GREY,0) for j in range(2)]; box(-.62,-.38,.26,.40,.16,.030,GOLDB,.03)
    up(f,x,.05,.86,74,-14)
def sw4():
    x=X[3]; rr=random.Random(8)
    def f():
        box(0,0,0,1.92,1.24,.06,DARKM,.03); box(0,0,.055,1.84,1.16,.012,GLASSB,.004); y=.46
        for i,(ind,seg) in enumerate(((0,(.22,.34)),(1,(.30,.18,.26)),(2,(.16,.44)),(2,(.36,.20,.14)),(1,(.12,)),(1,(.24,.30)),(2,(.42,.16)),(0,(.10,)))):
            box(-.84,y,.068,.028,.020,.004,GREY,0); u=-.74+ind*.13
            for j,w in enumerate(seg): box(u+w/2,y,.068,w,.048,.006,CODE[(i*2+j*3)%5],0); u+=w+.055
            y-=.128
    up(f,x,.12,.90,78,5); box(x,.18,0,.16,.10,.30,DARKM,.01); box(x,.14,0,.72,.40,.035,DARKM,.01); box(x,-.52,0,1.30,.42,.04,SHELL,.02); [box(x-.56+i*.102,-.41-j*.10,.04,.080,.076,.020,EPOXY,.006) for i in range(12) for j in range(3)]
def tick(x,y,z,s,m=GRN): o=arc_band(.86*s,s,.03,0,R(359.9),m,n=60); o.location=(x,y,z); o.rotation_euler=(R(84),0,0); g=group(new(lambda:strip([(-.42*s,0),(-.10*s,-.34*s),(.46*s,.34*s)],.16*s,.012,m)),(x,y,z),(R(84),0,0))
def sw5():
    x=X[4]; up(lambda:screen(1.50,.94,'s_home.png'),x-.28,.30,.78,80,8); box(x-.28,.40,0,.60,.36,.03,DARKM,.01); box(x-.28,.42,0,.10,.08,.34,DARKM,.01)
    up(lambda:screen(.44,.90,'s_item.png'),x+.66,-.20,.50,80,-10); up(lambda:screen(.62,.40,'s_home.png'),x-.62,-.62,.25,76,14); tick(x+.98,-.42,1.26,.20); lamp(x+.98,-.8,1.3,2.2,(.3,1,.55))
def sw6():
    x=X[5]; up(lambda:screen(2.02,1.265,'s_home.png',.54,DARKM,COPPER),x,.05,1.06,84,-7); cyl(x,.12,0,.06,.44,COPPER,.01,32); cyl(x,.10,0,.52,.07,DARKM,.02,80); cyl(x,.10,.07,.49,.012,GOLD,.004,80); ball(x+1.06,-.12,1.80,.10,SPARK)
def phone(x,y,z,turn=0,s=1.0): up(lambda:screen(.30,.615,'s_item.png',.62,DARKM,GOLD),x,y,z,80,turn,s)
def sw7():
    x=X[6]; person(x-.80,.10,1.62,CLOTH[1],1,True); person(x+.86,.06,1.50,CLOTH[0],-1,True); person(x+.04,-.50,1.10,CLOTH[2],1,True)
    phone(x-.18,-.20,1.12,-8,.92); phone(x+.30,-.24,1.03,8,.88); phone(x+.47,-.76,.70,10,.74); [lamp(x+q,-.55,h,3.0,(1,.80,.62),.05) for q,h in((-.3,1.2),(.4,1.1),(.42,.8))]
# ---- display ----
LR,LG,LB,LW=[lit('t%d'%i,c,1.15) for i,c in enumerate(((1,.05,.02),(.04,.85,.18),(.05,.20,1),(1,.92,.80)))]; FNT['P']='11110 10001 10001 11110 10000 10000 10000'
def grid(cols,rows,pit,z,mf,ox=0,oy=0):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=8,v_segments=5,radius=pit*.36); me={}
    for i in range(cols):
        for j in range(rows):
            m=mf(i,j)
            if m.name not in me: q=bpy.data.meshes.new('g'); bm.to_mesh(q); q.materials.append(m); me[m.name]=q
            o=link(bpy.data.objects.new('g',me[m.name])); o.location=(ox+(i-(cols-1)/2)*pit,oy+(j-(rows-1)/2)*pit,z)
def text(word,cols,rows,on,sy=1):
    lit_=set(); g=[FNT[c].split() for c in word]; wd=sum(len(q[0])+1 for q in g)-1; x=(cols-wd)//2; y0=(rows-7*sy)//2
    for q in g:
        for r_,row in enumerate(q):
            for c,b in enumerate(row):
                if b=='1': [lit_.add((x+c,rows-1-(y0+r_*sy+k_))) for k_ in range(sy)]
        x+=len(q[0])+1
    return lambda i,j: on if (i,j) in lit_ else LEDOFF
def ds2():
    def f():
        box(0,0,0,1.62,1.98,.022,PAPER,.004); z=.0225
        rect(-.62,-.70,1.24,1.36,z); rect(-.50,.18,1.0,.34,z,.016); [strip([(-.50+i*.125,.18),(-.50+i*.125,.52)],.004,z,INK) for i in range(1,8)]; strip([(-.50,.35),(.50,.35)],.004,z,INK)
        strip([(-.62,.08),(.62,.08)],.012,z,INK); rect(-.16,-.70,.32,.62,z); rect(-.52,-.44,.28,.36,z,.008); rect(.24,-.44,.28,.36,z,.008)
        for a,b in(((-.50,.76),(.50,.76)),((-.50,.71),(-.50,.81)),((.50,.71),(.50,.81)),((.72,.18),(.72,.52)),((.68,.18),(.76,.18)),((.68,.52),(.76,.52))): strip([a,b],.008,z,INK)
        box(0,.86,z,.22,.030,.002,INK,0)
    up(f,X[1],.1,.96,74,-7)
    def tape(): cyl(0,0,0,.20,.16,GOLD,.03,48); cyl(0,0,.16,.13,.012,DARKM,.004,48)
    group(new(tape),(X[1]+.92,-.52,.20),(R(90),0,R(-18))); box(X[1]+.50,-.60,.012,.62,.10,.008,GOLDB,0,rot=R(-8))
BULB=mat('bulb',(.42,.27,.13),0,.22,coat=.6)
def module(ox=0,oy=0,z=0,mf=lambda i,j:BULB): box(ox,oy,z-.02,1.0,.51,.07,STEEL,.012); box(ox,oy,z,.98,.49,.09,EPOXY,.01); grid(18,9,.0535,z+.096,mf,ox,oy)
def ds3():
    x=X[2]
    def f():
        for i,(a,b,c) in enumerate(((-.52,.27,.0),(.52,.27,.0),(-.52,-.27,.0),(.60,-.33,.34))): module(a,b,c,(lambda i,j:LEDON if (i+j)%3==0 else BULB) if i==3 else (lambda i,j:BULB))
    up(f,x,.10,.74,78,-10)
def ds4():
    x=X[3]
    def f():
        for a,b,w,h in((0,.62,2.0,.07),(0,-.62,2.0,.07),(-.985,0,.07,1.3),(.985,0,.07,1.3)): box(a,b,0,w,h,.22,COPPER,.012)
        box(0,0,0,1.92,1.18,.03,SHELL,0); [box(a,0,.03,.05,1.18,.04,STEEL,0) for a in(-.32,.32)]
        box(-.62,-.24,.07,.44,.52,.13,STEEL,.012); [cyl(-.76+i*.07,-.24+j*.09,.20,.018,.003,EPOXY,0,8) for i in range(5) for j in(-1,0,1)]; [box(-.78+i*.065,-.485,.20,.045,.03,.02,GOLD,0) for i in range(6)]
        box(.60,-.20,.07,.52,.40,.05,MASK,.01); box(.60,-.20,.12,.16,.16,.03,EPOXY,.004); [box(.42+i*.12,.02,.12,.09,.05,.05,EPOXY,0) for i in range(4)]; strip([(.38,-.34),(.82,-.34)],.012,.121,TRACE); box(.80,-.30,.12,.03,.03,.012,GRN,0)
        red,blk=mat('wr2',(.55,.05,.03),0,.4),mat('wy2',(.75,.45,.05),0,.4)
        for q,m,o in((0,red,.0),(1,blk,.05)): tube([(-.60+o,-.50,.20),(-.30+o,-.40,.26),(.10+o,-.42,.22),(.40,-.30-o,.16)],.018,m,res=8); tube([(-.70+o,.02,.18),(-.72+o,.24,.24),(-.40+o,.38,.12)],.018,m,res=8)
        for i,(a,b) in enumerate(((.42,-.60),(.54,.05),(.66,.62))): tube([(a,.03,.17),(a-.02,.20,.26),(b,.26,.24),(b,.40,.09)],.022,mat('rb%d'%i,(.40,.36,.32),0,.6),res=8)
    up(f,x,.12,.86,74,6); box(x,.26,0,1.4,.36,.12,WOOD,.02)
def led_board(cols,rows,pit,mf,edge=COPPER):
    w,h=cols*pit+.10,rows*pit+.10; box(0,0,-.03,w+.10,h+.10,.12,DARKM,.02); box(0,0,-.035,w+.14,h+.14,.10,edge,.02); box(0,0,.09,w,h,.012,EPOXY,0); grid(cols,rows,pit,.104,mf)
def ds5():
    x=X[4]; up(lambda:led_board(36,18,.046,lambda i,j:(LR,LG,LB,LW)[min(3,i//9)]),x-.18,.12,.92,80,8); box(x-.18,.26,0,1.2,.36,.40,DARKM,.02); lamp(x-.4,-.7,1.0,5,(1,.7,.6),.2)
    box(x+.92,-.30,0,.44,.24,.66,SHELL,.03); box(x+.92,-.425,.36,.34,.012,.20,GLASSB,.004); [box(x+.82+i*.10,-.434,.41,.055,.006,.10,GRN,0) for i in range(3)]; cyl(x+.92,-.43,.0,.07,.0,GOLD,0,8)
    for m,a in((mat('pr3',(.55,.05,.03),0,.4),.0),(mat('pk3',(.02,.02,.02),0,.4),.10)): tube([(x+.86+a,-.44,.12),(x+.72+a,-.74,.07),(x+.30+a,-.66,.12),(x+.34+a,-.10,.50)],.016,m,res=8)
def ds6(): x=X[5]; up(lambda:led_board(44,18,.046,text('WELCOME',44,18,LEDON)),x,.06,1.00,82,-6); [cyl(x+q,.14,0,.045,.56,COPPER,.01,24) for q in(-.55,.55)]; box(x,.14,0,1.7,.50,.06,DARKM,.02); box(x,.14,.06,1.64,.44,.012,GOLD,0); lamp(x,-.8,1.1,6,(1,.55,.20),.3)
def ds7():
    x=X[6]; W=lit('door',(1,.66,.36),1.5); box(x,.75,0,2.5,.9,2.02,PLASTER,.02); box(x,.72,2.02,2.64,1.04,.08,STONE_,.01); box(x,.28,.0,.46,.04,.94,W,0); [box(x+s_*.78,.28,.28,.72,.04,.62,W,0) for s_ in(-1,1)]; [box(x+s_*.78+d,.255,.28,.018,.02,.62,WOOD,0) for s_ in(-1,1) for d in(-.36,0,.36)]; box(x,.06,1.03,2.5,.52,.05,COPPER,.01)
    up(lambda:led_board(32,11,.052,text('OPEN',32,11,LEDON)),x,.24,1.55,90,0); lamp(x,-.5,1.5,9,(1,.55,.20),.3); lamp(x,-.2,.5,5,(1,.66,.36),.2)
    person(x-.86,-.55,1.02,CLOTH[0],1,False); person(x-.44,-.62,.70,CLOTH[2],1,True); person(x+.70,-.55,1.10,CLOTH[1],-1,False)
PLASTER=mat('plaster',(.34,.24,.17),0,.8); STONE_=mat('stone_',(.50,.42,.33),0,.75)
# ---- research ----
PAT=mat('pat',(.10,.34,.26),.55,.38); LEAF=mat('leaf',(.045,.12,.045),0,.6); SOIL=mat('soil',(.07,.04,.025),0,.85); LIQ=mat('liq',(.10,.55,.36),0,.2,emit=(.10,.62,.38),es=.55); LIQ2=mat('liq2',(.8,.42,.08),0,.2,emit=(1,.45,.08),es=.6); CLEAR=mat('clear',(.92,.95,.94),0,.05,trans=.92,ior=1.35)
BK=[mat('bk%d'%i,c,0,.6) for i,c in enumerate([(.07,.20,.16),(.30,.09,.05),(.42,.27,.09)])]
def lathe(prof,x,y,z,m,n=48): v=[(x+r_*math.cos(2*math.pi*i/n),y+r_*math.sin(2*math.pi*i/n),z+h) for r_,h in prof for i in range(n)]; f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]; return mesh('lathe',v,f,m,True)
def glyph(ch,x,y,z,size,m,ex=.07):
    c=bpy.data.curves.new('t','FONT'); c.body=ch; c.size=size; c.extrude=ex; c.bevel_depth=.012; c.align_x='CENTER'; c.align_y='CENTER'; c.materials.append(m); o=link(bpy.data.objects.new('t',c)); o.location=(x,y,z); o.rotation_euler=(R(90),0,0); return o
def rs1():
    x=X[0]; glyph('?',x,0,1.10,1.15,SPARK); lamp(x,-.5,1.12,16); cyl(x,0,0,.52,.05,PAT,.015,80); cyl(x,0,.05,.44,.012,GLASSB,.004,80)
    for a,b,r_ in((74,18,.74),(68,-36,.88)): o=arc_band(r_-.012,r_+.012,.02,0,R(359.9),GOLDP,n=140); o.location=(x,0,1.12); o.rotation_euler=(R(a),R(b),0)
def rs2():
    x=X[1]; z=0
    for i,(w,h,t,m) in enumerate(((1.36,.92,.17,0),(1.22,.86,.14,1),(1.28,.80,.15,2))): box(x+.02*(i%2),.25,z,w,h,t,BK[m],.015,rot=R((-4,5,-2)[i])); box(x+.02*(i%2),.25-h/2+.02,z+.025,w-.06,.05,t-.05,PAPER,0,rot=R((-4,5,-2)[i])); z+=t
    def page(s_): box(s_*.40,0,0,.80,1.02,.035,PAPER,.01); [box(s_*.40-.03,.34-j*.105,.036,.56-.12*(j%3),.016,.002,INK,0) for j in range(7)]
    a=group(new(lambda:page(-1)),(x,.05,z+.42),(R(52),R(9),0)); b=group(new(lambda:page(1)),(x,.05,z+.42),(R(52),R(-9),0))
    def lens(): arc_band(.20,.25,.05,0,R(359.9),GOLD,n=80); cyl(0,0,.018,.20,.012,GLASS,.002,64); box(.40,0,.0,.34,.055,.05,WOOD,.02)
    g=group(new(lens),(x+.46,-.36,z+.44),(R(66),0,R(12))); 
def rs3():
    x=X[2]; prof=[(0,.0),(.44,.0),(.47,.04),(.13,.74),(.13,.98),(.165,1.0)]; lathe(prof,x-.30,0,.10,CLEAR); lathe([(0,.012),(.42,.012),(.44,.05),(.27,.40),(0,.40)],x-.30,0,.10,LIQ); [ball(x-.30+.12*math.cos(i*2.2),-.02+.1*math.sin(i*2.2),.56+i*.15,.030+.008*(i%2),LIQ) for i in range(5)]; lamp(x-.30,-.5,.4,4,(.35,1,.62),.2)
    box(x-.30,0,0,1.0,.70,.10,DARKM,.02); box(x+.60,.05,0,.86,.40,.05,WOOD,.01); box(x+.60,.05,.42,.86,.34,.035,WOOD,.01); [box(x+.60+q*.40,.05,0,.04,.34,.44,WOOD,0) for q in(-1,1)]
    for i,(m,h) in enumerate(((LIQ2,.34),(LIQ,.22),(LIQ2,.16),(LIQ,.40))): q=x+.34+i*.175; lathe([(0,.0),(.05,.015),(.06,.05),(.06,.86),(.075,.87)],q,.05,.06,CLEAR,24); lathe([(0,.012),(.046,.02),(.052,.06),(.052,h),(0,h)],q,.05,.06,m,24)
def rs4():
    x=X[3]
    def f():
        box(0,0,0,1.90,1.26,.06,DARKM,.03); box(0,0,.055,1.82,1.18,.012,GLASSB,.004); z=.069
        [box(-.82+.0*i,-.46+i*.19,z,1.60 if 0 else .02,.008,.002,GREY,0) for i in range(6)]; box(0,-.50,z,1.66,.010,.003,GREY,0)
        for i,h in enumerate((.18,.26,.22,.40,.52,.66,.84)): box(-.66+i*.225,-.495+h/2,z,.13,h,.010,LIQ if i<5 else GOLDB,0)
        pts=[(-.66+i*.225,-.495+h+.10) for i,h in enumerate((.18,.26,.22,.40,.52,.66,.84))]; tube([(a,b*.92+.02,z+.03) for a,b in pts],.014,CODE[0],res=6); [ball(a,b*.92+.02,z+.03,.030,CODE[1]) for a,b in pts]
    up(f,x,.12,.90,78,5); box(x,.18,0,.16,.10,.30,DARKM,.01); box(x,.14,0,.72,.40,.035,DARKM,.01)
def patbody(): body(rm=PAT)
def rs5():
    x=X[4]; box(x,0,0,2.0,1.15,.07,WOOD,.02); up(board_,x-.12,.18,.98,76,-8,.86); up(lambda:arc_band(.62,.90,.22,R(120),R(385),PAT,n=100),x-.12,.02,1.02,76,-8,.98)
    for m,dx in((mat('w5r',(.55,.05,.03),0,.4),.0),(mat('w5y',(.75,.45,.05),0,.4),.12)): tube([(x+.45+dx,-.10,.62),(x+.80+dx*.6,-.40,.80-dx),(x+.86,-.45,.34),(x+.62+dx,-.42,.10)],.017,m,res=8)
    box(x+.66,-.40,.07,.44,.26,.10,EPOXY,.01); box(x+.80,-.46,.17,.05,.05,.012,GRN,0)
def bush(x,y,k,seed): rr=random.Random(seed); [sphere(x+rr.uniform(-.24,.24)*k,y+rr.uniform(-.2,.2)*k,rr.uniform(.12,.42)*k,rr.uniform(.16,.25)*k,LEAF,14) for i in range(12)]
def rs6():
    x=X[5]; cyl(x,.1,0,1.12,.06,SOIL,.03,80); bush(x-.80,.25,1.0,3); bush(x+.82,.20,.86,7); bush(x+.42,-.52,.5,9); up(patbody,x,.05,1.30,82,-8,.78)
    for a in(90,210,330): tube([(x,.10,.66),(x+.42*math.cos(R(a)),.10+.42*math.sin(R(a)),.06)],.026,GOLD,res=4)
    lamp(x+.4,-.8,1.7,7)
def rs7():
    x=X[6]; cyl(x,.35,0,.10,.86,DARKM,.02,32); cyl(x,.35,0,.34,.05,GOLD,.01,60); up(patbody,x,.22,1.42,84,0,.80); lamp(x+.2,-.9,2.0,16)
    person(x-.88,-.05,1.44,CLOTH[2],1,True); person(x+.92,0,1.62,CLOTH[1],-1,False); person(x+.42,-.52,.98,CLOTH[0],-1,True); tube([(x-1.22,-.24,.72),(x-1.24,-.26,.0)],.022,WOOD,res=4); tube([(x-1.10,-.24,.74),(x-1.17,-.24,.78),(x-1.22,-.24,.72)],.022,WOOD,res=6)
# ---- parts and shipping ----
CARD=mat('card',(.42,.255,.13),0,.85); CARD2=mat('card2',(.33,.195,.10),0,.85); TAPE=mat('tape',(.86,.55,.16),.3,.35); BODY=mat('bodyw',(.62,.52,.40),0,.35,coat=.6); TYRE=mat('tyre',(.012,.012,.012),0,.7); HEAD=mat('headl',(1,.8,.5),0,.3,emit=(1,.72,.36),es=2.2)
def carton(x,y,z,w=.9,d=.7,h=.66,rot=0,mark=True):
    def f():
        box(0,0,0,w,d,h,CARD,.012); box(0,0,h-.002,.13,d+.006,.006,TAPE,0); box(0,-d/2-.002,h*.62,.13,.006,h*.38,TAPE,0)
        if mark: o=arc_band(.10,.145,.006,A0,A1,INK,n=60); o.location=(-w*.27,-d/2-.001,h*.36); o.rotation_euler=(R(90),0,0); [box(w*.24,-d/2-.003,h*.24+i*.07,.24-.06*i,.004,.022,INK,0) for i in range(3)]
    return group(new(f),(x,y,z),(0,0,R(rot)))
def sh1():
    x=X[0]; box(x,.10,0,2.0,.80,.06,WOOD,.02); g=group(new(esp),(x-.42,.10,.92),(R(74),0,R(8))); g.scale=(.56,)*3; g=group(new(relay),(x+.48,.02,.10),(R(28),0,R(-14))); g.scale=(.42,)*3
    g=group(new(uno),(x+.42,.30,.98),(R(74),0,R(-10))); g.scale=(.34,)*3
def sh2():
    x=X[1]
    def f():
        box(0,0,0,.98,1.92,.09,DARKM,.09); box(0,0,.088,.90,1.80,.006,GLASSB,.06); z=.096
        def bub(cx,cy,w,h,m): box(cx,cy,z,w,h,.012,m,.03)
        bub(-.10,.56,.56,.34,SCR); [box(-.12,.65-i*.09,z+.013,.40-.08*i,.026,.002,INK,0) for i in range(3)]; bub(.12,.14,.52,.26,LIQ); [box(.10,.19-i*.09,z+.013,.36-.10*i,.026,.002,PAPER,0) for i in range(2)]
        bub(-.08,-.26,.60,.30,SCR); box(-.14,-.20,z+.013,.34,.050,.002,WINE,0); box(-.18,-.32,z+.013,.26,.026,.002,INK,0); box(0,-.70,z,.66,.16,.014,GOLDB,.05)
    up(f,x,.05,.98,80,-8); tick(x+.62,-.25,1.72,.20); box(x,.15,0,.60,.30,.06,DARKM,.02)
def sh3():          # an open box with parts going in
    x=X[2]; w,d,h=1.16,.86,.62; box(x,.05,0,w,d,.03,CARD2,0); box(x,.05-d/2,0,w,.03,h,CARD,0); box(x,.05+d/2,0,w,.03,h,CARD2,0); [box(x+s_*w/2,.05,0,.03,d,h,CARD,0) for s_ in(-1,1)]
    for s_,a in((-1,38),(1,-38)): g=group(new(lambda:box(s_*.20,0,0,.42,d,.02,CARD,0)),(x+s_*w/2,.05,h),(0,R(a),0))
    g=group(new(lambda:box(0,-.17,0,w,.36,.02,CARD,0)),(x,.05-d/2,h),(R(52),0,0)); o=arc_band(.12,.17,.006,A0,A1,INK,n=60); o.location=(x-.30,.05-d/2-.016,.30); o.rotation_euler=(R(90),0,0); [box(x+.28,.05-d/2-.018,.18+i*.08,.30-.07*i,.004,.024,INK,0) for i in range(3)]
    rr=random.Random(2); [sphere(x+rr.uniform(-.48,.48),.05+rr.uniform(-.3,.3),h-.08+rr.uniform(-.04,.05),.085,PAPER,12) for i in range(34)]; g=group(new(esp),(x-.06,.05,1.22),(R(76),R(10),R(-8))); g.scale=(.44,)*3
def sh4(): x=X[3]; carton(x-.30,.12,0,1.12,.80,.74,6); carton(x-.36,.14,.745,.80,.62,.50,-7); carton(x+.70,-.26,0,.62,.52,.46,-12)
def sh5():
    x=X[4]
    def f():
        box(-.36,0,.30,1.50,.86,1.12,BODY,.04); box(-.36,-.433,.46,1.30,.008,.06,COPPER,0); box(-.36,-.433,.58,1.30,.008,.02,GOLD,0)
        box(.76,0,.30,.66,.82,.52,COPPER,.05); v=[(.43,-.40,.80),(.96,-.40,.80),(.80,-.38,1.22),(.45,-.38,1.22),(.43,.40,.80),(.96,.40,.80),(.80,.38,1.22),(.45,.38,1.22)]; mesh('cab',v,[(0,1,2,3),(5,4,7,6),(1,5,6,2),(4,0,3,7),(3,2,6,7)],COPPER); mesh('win',[(.50,-.408,.84),(.86,-.408,.84),(.76,-.392,1.15),(.50,-.392,1.15)],[(0,1,2,3)],GLASSB)
        box(-.02,0,.20,2.10,.70,.12,DARKM,.02); box(1.085,-.26,.46,.02,.16,.10,HEAD,0)
        for a in(-.72,.70):
            for s_ in(-1,1): o=cyl(0,0,-.07,.215,.14,TYRE,.02,48); o.location=(a,s_*.38,.215); o.rotation_euler=(R(90),0,0); o=cyl(0,0,-.075,.11,.15,STEEL,.01,32); o.location=(a,s_*.38,.215); o.rotation_euler=(R(90),0,0)
    group(new(f),(x-.10,.05,0),(0,0,R(8))); lamp(x+1.35,-.45,.5,5,(1,.75,.42),.1); [box(x-1.42-i*.16,-.10,.46+i*.24,.30-.06*i,.02,.018,TRACE,0) for i in range(3)]
def sh6():
    x=X[5]; box(x+.34,.70,0,1.62,.60,1.98,PLASTER,.02); box(x+.34,.66,1.98,1.80,.80,.08,STONE_,.01); box(x+.34,.385,0,.62,.04,1.30,lit('door6',(1,.66,.36),1.0),0); [box(x+.34+q*.34,.37,0,.05,.06,1.34,WOOD,0) for q in(-1,1)]; box(x+.34,.37,1.32,.74,.06,.05,WOOD,0); box(x+.34,.10,0,.9,.5,.06,STONE_,.01); lamp(x+.34,-.1,1.6,5)
    person(x+.36,.02,1.24,CLOTH[2],-1,True); person(x-.78,-.10,1.38,CLOTH[0],1,True); carton(x-.16,-.30,.78,.50,.38,.34,0)
def sh7():
    x=X[6]; box(x+.10,.10,.62,1.96,.84,.06,WOOD,.02); [box(x+.10+a,.10+b,0,.07,.07,.62,WOOD,0) for a in(-.90,.90) for b in(-.34,.34)]; g=group(new(esp),(x-.06,.12,1.10),(R(74),0,R(-6))); g.scale=(.38,)*3; g=group(new(lambda:led_board(26,9,.040,text('ION',26,9,LEDON))),(x+.78,.10,.96),(R(80),0,R(-10)))
    tube([(x+.10,-.02,.86),(x+.28,-.24,.71),(x+.52,-.05,.80)],.014,mat('w7r',(.55,.05,.03),0,.4),res=8); tube([(x+.04,-.02,.84),(x+.24,-.30,.71),(x+.60,-.05,.78)],.014,mat('w7y',(.75,.45,.05),0,.4),res=8); person(x-.74,-.36,1.52,CLOTH[1],1,True); lamp(x+.3,-.6,1.8,7)
KINDS={'circuit':(stage1,stage2,stage3,stage4,stage5,stage6,stage7),'software':(stage1,sw2,sw3,sw4,sw5,sw6,sw7),'display':(stage1,ds2,ds3,ds4,ds5,ds6,ds7),'research':(rs1,rs2,rs3,rs4,rs5,rs6,rs7),'parts':(sh1,sh2,sh3,sh4,sh5,sh6,sh7)}
W,H=2400,420; k=.42 if DRAFT else 1
def base():
    floor(mat('fl2',(.0030,.0028,.0026),0,.13))
    for k in range(3): strip([(-13,-1.02-.07*k),(13,-1.02-.07*k)],.018 if k else .03,.004,GOLD if not k else TRACE)
    for x in X: o=arc_band(.075,.105,.012,0,R(359.9),GOLDP,n=48); o.location=(x,-1.02,0); cyl(x,-1.02,0,.045,.02,SPARK,.004,24)
    area((0,5.5,6.4),(0,0,.6),22,1.2,1250,(1,.86,.70)); area((0,-6,8.0),(0,0,.8),20,2.6,760,(1,.94,.86)); area((-13,-3,3.4),(0,0,.8),2,4,420,(1,.80,.58)); area((13,-3,3.4),(0,0,.8),2,4,420,(1,.74,.50))
    d=Vector((0,-math.cos(R(9)),math.sin(R(9)))); t=Vector((0,0,.80)); r=Vector((1,0,0)); M=Matrix((r,d.cross(r),d)).transposed().to_4x4(); M.translation=t+d*30; CO.matrix_world=M; cam.type='ORTHO'; cam.ortho_scale=23.0; cam.dof.use_dof=False
for name,st in KINDS.items():
    if ONLY and name not in ONLY: continue
    for o in list(bpy.data.objects):
        if o not in KEEP: bpy.data.objects.remove(o,do_unlink=True)
    setup(int(W*k),int(H*k),16 if DRAFT else 110); S.cycles.max_bounces=5; base(); [f() for f in st]
    bpy.context.view_layer.update(); json.dump({'x':[round(wv(S,CO,Vector((x,-1.02,0))).x*100,2) for x in X],'line':round((1-wv(S,CO,Vector((0,-1.02,0))).y)*100,2)},open(OUT+'cycle.json','w')); shot(OUT+'cycle-'+name+'.png'); print('CYCLE',name,flush=True)
print('CYCLEDONE')
