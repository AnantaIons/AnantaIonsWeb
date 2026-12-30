exec(open('scene.py').read())
keep={'ring','ion','inlay'}
for o in list(bpy.data.objects):
    if o.type in('MESH','CURVE') and o.name.split('.')[0] not in keep: o.hide_render=True
for o in bpy.data.objects:
    if o.type=='LIGHT': print(o.name)
setup(1000,1000,48); S.render.film_transparent=True; S.render.image_settings.color_mode='RGBA'
for L,p,e in((LSIDE,(6,3,3.2),700),(LTOP,(-2.5,2.5,8),900),(LBACK,(-5,6,4.5),1200),(LFR,(-2,-7,6),500)):
    L.data.energy=e; L.location=p; L.rotation_euler=(-L.location).to_track_quat('-Z','Y').to_euler()
aim((0,0,.2),-90,89.99,21.5,36*21.5/3.2)
shot('final/sun.png')
