"""The line at the foot of every page: a twisted pair, one gold and one copper strand, straight across.
   python3 wire.py <out.png> [draft]"""
import sys,os,time,json,math
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
src=open(HERE+'scene.py').read(); exec(src.split('# ---- board ----')[0])
OUT=sys.argv[1]; DRAFT='draft' in sys.argv
W,H,U=2400,140,150.
r0,pitch=.088,1.52
def strand(s):            # two strands half a turn apart
    return [(x,s*r0*math.sin(2*math.pi*x/pitch),s*r0*math.cos(2*math.pi*x/pitch)) for x in [-8.6+i*.02 for i in range(861)]]
A,B=strand(1),strand(-1)
def wire(P,m,r):
    c=bpy.data.curves.new('w','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=10; sp=c.splines.new('POLY'); sp.points.add(len(P)-1); sp.use_smooth=True
    for q,(x,y,z) in zip(sp.points,P): q.co=(x,-z,y,1)     # upright, facing -y
    c.materials.append(m); o=bpy.data.objects.new('w',c); S.collection.objects.link(o); return o
def metal(n,c,ro):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Metallic'].default_value=1; b.inputs['Roughness'].default_value=ro; return m
S=bpy.context.scene
wire(A,metal('au',(1.0,.68,.27),.20),.086); wire(B,metal('cu',(.90,.42,.23),.22),.086)
def soft(loc,rot,sx,sy,e,c):
    l=bpy.data.lights.new('s','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=c; o=bpy.data.objects.new('s',l); S.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; o.visible_camera=False
R=math.radians
soft((0,-2.2,4.2),(R(28),0,0),15,.7,560,(1,.93,.82)); soft((0,-3.0,-3.4),(R(138),0,0),15,.35,90,(1,.62,.36)); soft((-6.5,-4.5,1.4),(R(78),0,R(-52)),1.1,3.4,150,(1,.95,.88)); soft((0,3,2.6),(R(-52),0,0),15,.6,300,(1,.80,.55))
w=bpy.data.worlds.new('d'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.040,.030,1); w.node_tree.nodes['Background'].inputs[1].default_value=1
cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.ortho_scale=W/U; co=bpy.data.objects.new('c',cd); S.collection.objects.link(co); co.location=(0,-10,0); co.rotation_euler=(R(90),0,0); S.camera=co
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=24 if DRAFT else 160; S.cycles.use_denoising=True; S.render.film_transparent=True
S.render.resolution_x,S.render.resolution_y=(W//2,H//2) if DRAFT else (W,H); S.render.resolution_percentage=100; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.filepath=os.path.abspath(OUT)
S.view_settings.view_transform='AgX'; 
try: S.view_settings.look='AgX - Base Contrast'
except Exception as e: print(e)
bpy.ops.render.render(write_still=True)
print('WIRE')
