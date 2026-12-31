"""White versions of the pictures made by cycle.py, careers.py and research.py.
   python3 daylight.py cycle|careers|research <out dir> [draft] [names]
   The scene stays the same; floor, sky and lamps change to daylight."""
import os,re,sys
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
WHICH=sys.argv.pop(1); src=open(HERE+WHICH+'.py').read()
FLOOR_='(.78,.775,.76),0,.58'
src=re.sub(r"\(\.00\d+,\.00\d+,\.00\d+\),0,\.1\d",FLOOR_,src)
src=re.sub(r"16 if DRAFT else 110|20 if DRAFT else 150|24 if DRAFT else 150",'10 if DRAFT else 44',src)
SKYDEF='''
def daylight(k=.36,sky=.92,expo=.62):
    w=bpy.data.worlds.new('day'); S.world=w; w.use_nodes=True; nt=w.node_tree; n=nt.nodes; l=nt.links; bg=n['Background']
    tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); rp=n.new('ShaderNodeValToRGB'); l.new(tc.outputs['Generated'],sp.inputs[0]); l.new(sp.outputs['Z'],rp.inputs[0]); l.new(rp.outputs[0],bg.inputs[0])
    e=rp.color_ramp.elements; e[0].position=.0; e[0].color=(.70,.69,.67,1); e[1].position=1; e[1].color=(.8,.79,.77,1)
    for p,c in((.12,(.78,.77,.75,1)),(.40,(.92,.91,.89,1)),(.62,(1.08,1.06,1.03,1))): x=e.new(p); x.color=c
    bg.inputs[1].default_value=sky; S.view_settings.exposure=expo
    for o in bpy.data.objects:
        if o.type=='LIGHT': o.data.energy*=k if o.data.type=='AREA' else .12
'''
src=src.replace('import json','import json'+SKYDEF,1) if 'import json' in src else re.sub(r"(setup\(int\()",SKYDEF+r"\n\1",src,count=1) if WHICH=='careers' else src
if 'def daylight' not in src: i=src.index('for name,f in('); src=src[:i]+SKYDEF+src[i:]
if WHICH=='careers': src=src.replace("shot(OUT+'careers.png')","daylight(); shot(OUT+'careers.png')")
else: src=re.sub(r"shot\(OUT\+'(cycle|research)-'",r"daylight(); shot(OUT+'\1-'",src); src=src.replace("bpy.context.view_layer.update(); json.dump","0 and json.dump")
exec(compile(src,WHICH,'exec'))
