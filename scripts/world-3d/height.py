"""Height above the board, seen from every camera position of the opening move.
   The site uses it to rebuild the exact view between two rendered frames.
   python3 height.py   writes height/{d,m}NN.png (16 bit, 1.0 = 1 unit)"""
import os
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(HERE+'scene.py').read())
m=bpy.data.materials.new('H'); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); g=n.new('ShaderNodeNewGeometry'); s=n.new('ShaderNodeSeparateXYZ'); e=n.new('ShaderNodeEmission'); o=n.new('ShaderNodeOutputMaterial')
L=m.node_tree.links; L.new(g.outputs['Position'],s.inputs[0]); L.new(s.outputs['Z'],e.inputs['Color']); L.new(e.outputs[0],o.inputs['Surface'])
bpy.context.view_layer.material_override=m; S.world=None
def go(name,w,h,u,mob):
    setup(w,h,1); c=S.cycles; c.use_denoising=False; c.use_adaptive_sampling=False; c.max_bounces=0; c.filter_width=.01; c.pixel_filter_type='BOX'
    S.view_settings.view_transform='Raw'; S.view_settings.look='None'; S.render.image_settings.color_mode='BW'; S.render.image_settings.color_depth='16'
    path(u,mob); cam.dof.use_dof=False; shot(HERE+'height/'+name+'.png')
for i in range(44): go('d%02d'%i,1200,675,i/43,False)
for i in range(36): go('m%02d'%i,600,1116,i/35,True)
print('HEIGHTDONE')
