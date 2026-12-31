"""Turns the renders from world-3d/props.py into the site's pictures. python3 scripts/props.py <render folder>"""
import sys,os,json,shutil
from PIL import Image
R=sys.argv[1]
def put(n,o,w=None,q=82):
    p=f'{R}/{n}.png'
    if not os.path.exists(p): print('missing',n); return
    im=Image.open(p).convert('RGB'); im=im if not w else im.resize((w,im.size[1]*w//im.size[0]),Image.LANCZOS); os.makedirs(os.path.dirname(o),exist_ok=True); im.save(o,quality=q,method=6)
for n in('p10-led-module','smps-5v','panel-cables','led-board-complete','esp32-devkit','arduino-uno','arduino-mega','attiny85','sim800-gsm','relay-module'): put(n,f'public/parts/{n}.webp')
for n in('shoes','medical','hospital','school','restaurant','token','temple','rates','factory','sms'): put('n_'+n,f'public/work/night/{n}.webp')
put('n_campus','public/work/night/college.webp'); put('controller','public/work/controller.webp',q=84); put('learn','public/world/s_learn.webp',q=84); put('chakra','public/work/chakra.webp'); put('devices','public/work/web-learning.webp',q=86); put('saree','public/work/web-saree.webp',q=86); put('property','public/work/web-property.webp',q=86); put('anatomy','public/work/anatomy.webp')
if os.path.exists(f'{R}/anat.json'): json.dump(json.load(open(f'{R}/anat.json')),open('src/content/anatomy.json','w'))
