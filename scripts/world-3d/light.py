"""The same board in daylight: white solder mask, gold tracks, copper ring.
   Geometry, camera and random order come from scene.py unchanged, so the height
   maps of the dark version fit these pictures too."""
import os
HERE=os.path.dirname(os.path.abspath(__file__))+'/' if '__file__' in globals() else '/home/claude/r3d/'
exec(open(HERE+'scene.py').read())
def tint(m,base,rough=None,metal=None,coat=None,spec=None):
    b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*base,1)
    if rough is not None and not b.inputs['Roughness'].is_linked: b.inputs['Roughness'].default_value=rough
    if metal is not None: b.inputs['Metallic'].default_value=metal
    if coat is not None: b.inputs['Coat Weight'].default_value=coat
    if spec is not None: b.inputs['Specular IOR Level'].default_value=spec
tint(MASK,(.80,.79,.77),coat=.25,spec=.4)
tint(UNDER,(.70,.685,.66),.32,coat=.3)
tint(TRACE,(.83,.52,.15),.26)
tint(DARKM,(.62,.58,.52),.34)
tint(EPOXY,(.030,.028,.027),.42)
tint(CERAM,(.55,.42,.30))
tint(SILK,(.35,.33,.30))
tint(LEDOFF,(.16,.12,.09))
IONM.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.10
# sky: bright overhead, darker towards the horizon, so the metals keep their shape
w=S.world; nt=w.node_tree; n=nt.nodes; l=nt.links; bg=n['Background']
tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); rp=n.new('ShaderNodeValToRGB')
l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs['Z'],rp.inputs[0]); l.new(rp.outputs[0],bg.inputs[0])
e=rp.color_ramp.elements; e[0].position=.0; e[0].color=(.10,.085,.07,1); e[1].position=1; e[1].color=(.34,.32,.30,1)
for p,c in((.18,(.20,.17,.14,1)),(.42,(.66,.63,.59,1)),(.6,(1.08,1.06,1.03,1)),(.86,(1.08,1.06,1.03,1)),(.955,(.48,.46,.43,1))): x=e.new(p); x.color=c
SKY=bg.inputs[1]; SKY.default_value=.95
_path=path; _still=still
def dim(k):
    for L in(LSIDE,LTOP,LBACK,LFR): L.data.energy*=k
    pl.energy=5
def path(u,mob=False): _path(u,mob); dim(.42)
def still(*a,**k): _still(*a,**k); dim(.6)
_setup=setup
def setup(w,h,spp): _setup(w,h,spp); S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=EXPO
EXPO=.58
