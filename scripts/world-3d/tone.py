"""A picture wears the colour of the page it stands on (owner, 31 Dec 2026). Two tools:
   relight()  turns the coloured room of a finished render into another colour and
              leaves the things in it alone (the room is dark and pure, things are not)
   lamp()     puts a neutral black and gold picture under coloured light
   python3 tone.py <folder with the untouched pictures> <folder with the renders of works.py>"""
import sys,os
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
SRC,REN=sys.argv[1],sys.argv[2]; PUB=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public')
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
rgb=lambda p:np.asarray(Image.open(p).convert('RGB'),dtype=np.float32)/255
def save(a,p,q=84,size=None):
    im=Image.fromarray((np.clip(a,0,1)*255).round().astype('uint8')); im=im.resize(size,Image.LANCZOS) if size else im; p=os.path.join(PUB,p); im.save(p,quality=q,method=6); print(p.split('public/')[1],im.size,os.path.getsize(p)//1024,'kB')
def relight(a,chan,to,k=1,keep=None,sat=(.50,.80),val=(.42,.62)):
    """chan: the channel the old room shines in. to: colour of the new room (largest channel 1)."""
    v=a.max(2); s=(v-a.min(2))/(v+1e-6); own=(a.argmax(2)==chan)
    w=own*step(s,*sat)*(1-step(v,*val)); w=np.maximum(w,own*(1-step(v,.05,.10)))
    if keep is not None: w=w*(1-keep)
    w=np.asarray(Image.fromarray((w*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2)),dtype=np.float32)[...,None]/255
    return a*(1-w)+(v[...,None]*np.array(to,dtype=np.float32)*k)*w
def blur(m,r): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),dtype=np.float32)/255
def lamp(a,tone,k=.75,dark=1.25,keep=None,full=False):
    """tone: colour of the light. Grey things take it; what is lit or coloured keeps its own, unless full."""
    y=(a*np.array([.2126,.7152,.0722],dtype=np.float32)).sum(2,keepdims=True); v=a.max(2); s=(v-a.min(2))/(v+1e-6); t=np.array(tone,dtype=np.float32); t=t/(t*np.array([.2126,.7152,.0722])).sum()
    d=y**dark; lit=d*t; hi=step(d,.40,1.0); lit=lit*(1-hi)+d*(1+t*.12)/1.12*hi
    w=np.full(v.shape,k,dtype=np.float32) if full else k*(1-step(blur(s*v*(v>.35),4),.07,.20))
    if keep is not None: w=w*(1-keep)
    w=w[...,None]; return a*(1-w)+lit*w
def poly(shape,pts,blur=1.5):
    im=Image.new('L',(shape[1],shape[0]),0); [ImageDraw.Draw(im).polygon([(x*shape[1],y*shape[0]) for x,y in p],fill=255) for p in pts]; return np.asarray(im.filter(ImageFilter.GaussianBlur(blur)),dtype=np.float32)/255
if __name__=='__main__':
    ROSE,GOLD=(1,.05,.30),(1,.47,.07)
    j=Image.open(os.path.join(PUB,'world','work-job.webp')).convert('RGB'); j.crop((int(.42*j.width),0,j.width,j.height)).save(os.path.join(PUB,'work','studio-chair.webp'),quality=86,method=6)
    h=rgb(os.path.join(PUB,'world','door-res.webp')); save(relight(h,1,ROSE,.95),'work/studio-hand.webp')
    c=rgb(os.path.join(PUB,'work','research-chakra.webp')); boxes=[(.500,.585),(.530,.560),(.553,.555),(.553,.455),(.60,.430),(.70,.445),(.740,.490),(.740,.550),(.80,.520),(.868,.545),(.884,.60),(.874,.875),(.844,.880),(.840,.950),(.74,.962),(.633,.938),(.630,.885),(.57,.928),(.503,.868)]
    save(relight(c,1,ROSE,.95,keep=poly(c.shape,[boxes],3),val=(.30,.45)),'work/studio-chakra.webp')
    e=rgb(f'{SRC}/esp32-devkit.webp'); g=np.mgrid[0:e.shape[0],0:e.shape[1]].astype(np.float32); d=np.hypot(g[1]/e.shape[1]-.52,(g[0]/e.shape[0]-.52)*.8); save(lamp(e,(1,.30,.46),.62,1.35)*(1-.72*step(d,.22,.62))[...,None],'work/studio-part.webp')
    for n in('','-tall'): save(relight(rgb(os.path.join(PUB,'world',f'work-job{n}.webp')),0,GOLD,.92,sat=(.62,.82),val=(.36,.50)),f'world/work-join{n}.webp')
    save(lamp(rgb(f'{SRC}/s_learn.webp'),(.20,1,.52),.86,1.45),'world/s_learn.webp')
    save(lamp(rgb(f'{SRC}/anatomy.webp'),(1,.26,.13),.70,1.15),'work/anatomy.webp')
    for n in('learning','saree','property'):                     # laptop and phone: the screens stay as they are, the room is the blue one of the page
        a=rgb(f'{SRC}/web-{n}.webp'); sh=a.shape; scr=poly(sh,[[(.1417,.1738),(.6167,.1713),(.6217,.6125),(.1442,.6225)],[(.7067,.3063),(.8883,.3188),(.8558,.885),(.6733,.8525)]],1.2)
        dev=poly(sh,[[(.1305,.1575),(.6262,.1555),(.6325,.66),(.12,.66)],[(.7020,.2890),(.8985,.3015),(.8670,.90),(.6660,.865)]],1.0); o=lamp(a,(.16,.42,1),.92,1.34,keep=scr,full=True); o=o*(1-scr[...,None])+np.clip(a*1.24,0,1)*scr[...,None]
        yy,xx=np.mgrid[0:sh[0],0:sh[1]].astype(np.float32); yy/=sh[0]; xx/=sh[1]; r=np.hypot((xx-.60)/.72,(yy-.20)/.62); glow=((1-step(r,0,1))**1.4)[...,None]*np.array([.008,.105,.33],dtype=np.float32)
        wall=(1-step(yy,.47,.535))*(1-dev); save(o*(1-wall[...,None])+glow*wall[...,None],f'work/web-{n}.webp')
