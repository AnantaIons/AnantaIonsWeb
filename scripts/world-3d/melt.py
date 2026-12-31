"""The two ramps that let a dark part of a page go over into daylight without a line:
   melt.webp (how much daylight) and melt-tone.webp (how much of the page's colour).
   A CSS gradient is drawn in straight pieces, and an office monitor shows every joint.
   python3 scripts/world-3d/melt.py"""
import os
import numpy as np
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public','world'); W,H=64,640; rng=np.random.default_rng(4)
t=(np.arange(H)+.5)/H; x=t; step=x**4*(35-84*x+70*x**2-20*x**3)       # starts and ends without a kink
for v,name in((.62*step+.38*(.5-.5*np.cos(np.pi*t)),'melt'),(np.sin(np.pi*t)**2,'melt-tone')):
    grain=rng.random((H,W))+rng.random((H,W))-1; im=np.zeros((H,W,4),'uint8'); im[...,3]=np.clip(v[:,None]*255+grain*1.6*(np.minimum(v,1-v)[:,None]>.002),0,255).round()
    Image.fromarray(im).save(os.path.join(OUT,name+'.webp'),quality=1,alpha_quality=88,method=6)
    if name=='melt': Image.fromarray(im[::-1].copy()).save(os.path.join(OUT,'melt-up.webp'),quality=1,alpha_quality=88,method=6)   # from light to dark; mirroring the element itself would show its edges
