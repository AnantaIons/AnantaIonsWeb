"""Turns the renders of works.py into the files the site uses: a little glow round
   whatever shines, then the wide opening, the upright cut for phones and the cut
   for the door on the home page.   python3 finish_works.py <render dir> [eng res dig dis]"""
import sys,os
import numpy as np
from PIL import Image,ImageFilter
SRC=sys.argv[1]; HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','..','public','world')
MID={'eng':.715,'res':.655,'dig':.70,'dis':.715,'job':.715,'des':.70,'abt':.715,'com':.66,'chk':.70}; GLOW={'eng':.55,'res':.30,'dig':.16,'dis':.85,'job':.35,'des':.55,'abt':.35,'com':.30,'chk':.25}
GROUP={'chk':(.435,.995),'des':(.415,.985),'com':(.37,.985)}
CARDS=('research-hand','research-assistant','research-medicine','research-chakra')
def glow(im,k):
    a=np.asarray(im,dtype=np.float32)/255; l=a.max(2,keepdims=True); hot=a*np.clip((l-.62)/.38,0,1)**1.5; w=im.size[0]; add=0
    for r,g in((.004,.55),(.013,.34),(.040,.26)): add=add+g*np.asarray(Image.fromarray((np.clip(hot,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(w*r)),dtype=np.float32)/255
    return Image.fromarray((np.clip(1-(1-a)*(1-np.clip(add*k,0,1)),0,1)*255).round().astype('uint8'))
for n in (sys.argv[2:] or MID):
    f=os.path.join(SRC,f'work-{n}.png')
    if not os.path.exists(f): continue
    im=glow(Image.open(f).convert('RGB'),GLOW[n]); W,H=im.size; c=int(W*MID[n])
    def cut(w,h,out,q=84):
        k=min(W/w,H/h); cw,ch=int(w*k),int(h*k); 
        if c+cw/2>W: 
            k2=(W-c)*2/cw
            if k2>.78: cw,ch=int(cw*k2),int(ch*k2)
        x=min(max(0,c-cw//2),W-cw); y=(H-ch)//2; im.crop((x,y,x+cw,y+ch)).resize((w,h),Image.LANCZOS).save(os.path.join(OUT,out),quality=q,method=6); print(out,(cw,ch),round(os.path.getsize(os.path.join(OUT,out))/1024),'kB')
    im.resize((min(W,1920),round(H*min(W,1920)/W)),Image.LANCZOS).save(os.path.join(OUT,f'work-{n}.webp'),quality=84,method=6); print(f'work-{n}.webp',round(os.path.getsize(os.path.join(OUT,f'work-{n}.webp'))/1024),'kB')
    cut(840,1090,f'work-{n}-tall.webp'); n in('eng','res','dig','dis') and cut(1200,900,f'door-{n}.webp')
    if n in GROUP:                                           # several things have to stand on a phone: a wider cut, and its floor goes on into the dark
        x0,x1=GROUP[n]; t=im.crop((int(x0*W),0,int(x1*W),H)); tw=t.size[0]; th=round(tw*1.13); a=np.asarray(t,dtype=np.float32); more=np.repeat(a[-1:],th-H,0)*np.linspace(1,0,th-H)[:,None,None]
        Image.fromarray(np.concatenate([a,more]).round().clip(0,255).astype('uint8')).save(os.path.join(OUT,f'work-{n}-tall.webp'),quality=84,method=6); print(n,'tall',tw,th)
for n in CARDS:
    f=os.path.join(SRC,n+'.png')
    if os.path.exists(f) and (len(sys.argv)<3 or n in sys.argv): im=glow(Image.open(f).convert('RGB'),.35); o=os.path.join(HERE,'..','..','public','work',n+'.webp'); im.resize((1200,800),Image.LANCZOS).save(o,quality=84,method=6); n=='research-chakra' and im.crop((int(.47*im.width),int(.40*im.height),int(.915*im.width),int(.985*im.height))).save(o.replace('research-chakra','chakra-boxes'),quality=86,method=6); print(n,round(os.path.getsize(o)/1024),'kB')
