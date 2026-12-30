"""Night grade for photographs: low key, warm highlights, quiet greens and pinks. python3 grade.py in.webp out.webp"""
import sys, numpy as np
from PIL import Image
def grade(im, vign=.55):
    a=np.asarray(im.convert('RGB')).astype(np.float32)/255; l=(a*[.299,.587,.114]).sum(2,keepdims=True)
    warm=np.clip((a[...,0:1]-a[...,2:3])*2.2,0,1)
    a=l+(a-l)*(.34+.38*warm)                       # keep colour mostly where it is already warm
    a=np.clip(a,0,1)**1.42*.86; l2=(a*[.299,.587,.114]).sum(2,keepdims=True)
    a=a*(np.array([.90,.90,.98])*(1-l2)+np.array([1.10,.965,.76])*l2)   # cool shadows, gold light
    h,w=l.shape[:2]; y,x=np.mgrid[0:h,0:w]; r=np.hypot((x-w/2)/(w/2),(y-h*.52)/(h/2)); a*=(1-vign*np.clip(r-.45,0,1)**1.35)[...,None]
    return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
if __name__=='__main__': grade(Image.open(sys.argv[1])).save(sys.argv[2],quality=84,method=6)
