import asyncio,base64
from playwright.async_api import async_playwright
F='public/fonts/'
b=lambda f:base64.b64encode(open(F+f,'rb').read()).decode()
# name: (cols, rows, [(text, size, y, colour, hindi)])  drawn at LED resolution, then as dots
A='#FFA000';W='#F2F4FF';G='#2BE07F';R='#FF3B2F'
T={'campus':(192,96,[('EXAM HALL 3',27,24,A,0),('OPENS 10 AM',27,54,W,0),('ALL FIRST YEAR',17,81,A,0)]),
 'token':(224,64,[('TOKEN  27',38,23,W,0),('COUNTER 2',22,51,A,0)]),
 'temple':(192,96,[('आरती समय',34,24,A,1),('MORNING 5:30',21,56,W,0),('EVENING 7:00',21,80,W,0)]),
 'rates':(192,96,[("TODAY'S RATE",20,16,A,0),('22K  8888',34,46,W,0),('SILVER 99',22,79,A,0)]),
 'factory':(224,96,[('10:45',44,29,A,0),('31°C   58%',34,71,W,0)]),
 'sms':(192,64,[('WATER SUPPLY',25,20,A,0),('6 TO 8 PM TODAY',21,46,A,0)])}
import json
H='''<style>@font-face{font-family:A;src:url(data:font/woff2;base64,%s)}@font-face{font-family:D;src:url(data:font/woff2;base64,%s)}</style><p style="font-family:A">a</p><p style="font-family:D">अ</p>'''%(b('archivo-black-latin.woff2'),b('noto-sans-devanagari-700.woff2'))
JS='''async ([w,h,L])=>{await document.fonts.load('20px A');await document.fonts.load('20px D','आ');const s=document.createElement('canvas');s.width=w;s.height=h;const g=s.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';
for(const [t,z,y,c,hi] of L){g.font=(hi?'700 ':'')+z+'px '+(hi?'D':'A');g.fillStyle=c;const m=g.measureText(t).width,k=Math.min(1,(w-10)/m);g.save();g.translate(w/2,y);g.scale(k,1);g.fillText(t,0,0);g.restore()}
const P=8,o=document.createElement('canvas');o.width=w*P;o.height=h*P;const q=o.getContext('2d');q.fillStyle='#060505';q.fillRect(0,0,o.width,o.height);const d=g.getImageData(0,0,w,h).data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,v=Math.max(d[i],d[i+1],d[i+2]);q.fillStyle=v>95?`rgb(${d[i]},${d[i+1]},${d[i+2]})`:'#1c1108';q.beginPath();q.arc(x*P+P/2,y*P+P/2,v>95?3.7:2.6,0,7);q.fill()}return o.toDataURL()}'''
PH='''<body style="margin:0;width:390px;height:800px;background:#12100e;font:500 25px/1.35 Segoe UI,Arial,sans-serif;color:#fff"><div style="padding:46px 26px 18px;border-bottom:1px solid #3a342d;font-weight:700;font-size:28px">Library board</div><div style="padding:28px 22px;color:#9b9186;font-size:19px;text-align:center">Today, 5:42 pm</div><div style="margin:0 22px 0 70px;background:#CFA250;color:#14110A;border-radius:26px 26px 6px 26px;padding:20px 24px;font-size:29px">Water supply 6 to 8 pm today</div><div style="text-align:right;margin:12px 26px;color:#9b9186;font-size:19px">Delivered</div></body>'''
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(); pg=await br.new_page(); await pg.set_content(H)
        for n,(w,h,L) in T.items(): open(f'scripts/world-3d/tex/b_{n}.png','wb').write(base64.b64decode((await pg.evaluate(JS,[w,h,L])).split(',')[1]))
        pg=await br.new_page(viewport={'width':390,'height':800},device_scale_factor=2); await pg.set_content(PH); await pg.screenshot(path='scripts/world-3d/tex/sms_phone.png'); await br.close()
asyncio.run(main())
