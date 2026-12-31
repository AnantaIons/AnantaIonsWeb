"""Matte and gloss, balanced. Surfaces are matte: the board, the chips, the
   brushed copper. Gloss is kept for what should catch the eye: the gold ion,
   a few polished gold parts, glass and lit LEDs. Load after scene.py/light.py."""
def rough(m,v,coat=None,spec=None):
    n=m.node_tree.nodes; b=n['Principled BSDF']; i=b.inputs['Roughness']
    if i.is_linked:
        mr=i.links[0].from_node; mr.inputs['To Min'].default_value,mr.inputs['To Max'].default_value=(v if isinstance(v,tuple) else (v-.06,v+.06))
    else: i.default_value=v if not isinstance(v,tuple) else sum(v)/2
    if coat is not None: b.inputs['Coat Weight'].default_value=coat
    if spec is not None: b.inputs['Specular IOR Level'].default_value=spec
LIGHT='SKY' in globals()
rough(MASK,(.66,.82) if LIGHT else (.58,.74),0,.35 if LIGHT else .45); rough(UNDER,.62 if LIGHT else .50,0)
rough(COPPER,(.40,.54)); rough(WIRE,.34); rough(TRACE,.44); rough(GOLD,.34); rough(STEEL,.46); rough(DARKM,.52); rough(EPOXY,.66); rough(CERAM,.62); rough(LEDOFF,.45,0)
rough(IONM,.06); rough(GOLDP,.10)
if not LIGHT:      # a matte black board swallows light, so it is a touch lighter than the glossy one was
    for m,c in((MASK,(.0085,.0082,.0080)),(UNDER,(.0155,.0145,.0135)),(EPOXY,(.017,.0165,.016))): m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1)
