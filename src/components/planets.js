/* The planets, drawn live on the graphics chip. Each is a true sphere lit from
   the ring at the centre, so the bright side always faces the sun. No library:
   one small program draws one planet per call.

   type 0 Engineering   black world, gold circuit traces with moving current
        1 Digital       night side of a city: lit windows and streets
        2 Displays      a globe of LEDs with a message running round the equator
        3 Design Studio copper and cream storm bands
        4 Components    bronze world inside a ring of parts
        5 Research      patina green, split by glowing gold cracks
        6 The next one  not a planet yet: dust turning round a young core */

const VS = `#version 300 es
in vec2 a; uniform vec2 uC, uRes; uniform float uR; out vec2 q;
const float E=2.35;
void main(){ q=a*E; vec2 p=(uC+vec2(a.x,-a.y)*uR*E)/uRes*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }`;

const FS = `#version 300 es
precision highp float;
in vec2 q; out vec4 o;
uniform float uT, uSpin, uA, uR, uFocus, uSec, uN; uniform int uK; uniform vec3 uL; uniform sampler2D uTx;
const float PI=3.14159265;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
vec3 h33(vec3 p){ return vec3(h3(p),h3(p+31.7),h3(p+73.1)); }
float vn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+7.1; a*=.5; } return s; }
vec3 vor(vec3 x){ vec3 n=floor(x),f=fract(x); float d1=8.,d2=8.,id=0.;
  for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec3 g=vec3(i,j,k),r=g+h33(n+g)-f; float d=dot(r,r); if(d<d1){d2=d1;d1=d;id=h3(n+g);} else if(d<d2)d2=d; }
  return vec3(sqrt(d1),sqrt(d2),id); }
float seg(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }
mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s,0,1,0,s,0,c); }
mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0,0,c,s,0,-s,c); }
mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0,-s,c,0,0,0,1); }

void main(){
  float r=length(q), px=1.4/uR; vec4 acc=vec4(0.); vec3 L=normalize(uL);
  mat3 tilt=rz(-.32)*rx(.34);
  float disc=1.-smoothstep(1.-px*1.6,1.,r);
  if(uK!=4&&uK<6){ float a=exp(-max(0.,r-1.)*9.)*(.10+.42*max(0.,dot(normalize(vec3(q,0.)),L))); vec3 g=uK==5?vec3(.55,.85,.66):uK==1?vec3(.95,.84,.68):vec3(1.,.62,.26); acc=vec4(g*a,a*.4)*(1.-smoothstep(1.5,2.2,r)); }
  if(disc>0.&&uK<6){
    vec2 e=r>1.?q/r:q; vec3 n=vec3(e,sqrt(max(0.,1.-dot(e,e))));
    vec3 m=ry(uSpin)*(transpose(tilt)*n);
    float lat=asin(clamp(m.y,-1.,1.)), lon=atan(m.x,m.z), fw=px/max(n.z,.16);
    vec3 col=vec3(.02), em=vec3(0.); float gl=40., sp=.35, wrap=.12;
    if(uK==0){
      vec2 g=vec2(lon/PI*13.,lat/PI*13.); vec2 id=floor(g),f=fract(g)-.5; float rnd=h1(mod(id+vec2(26.,40.),vec2(26.,80.)));
      float d=9.; vec2 a1=vec2(0,.5),b1=vec2(.5,0),c1=vec2(0,-.5),d1=vec2(-.5,0);
      if(rnd<.36) d=min(seg(f,a1,b1),seg(f,c1,d1)); else if(rnd<.72) d=min(seg(f,b1,c1),seg(f,d1,a1)); else if(rnd<.86) d=min(seg(f,a1,c1),seg(f,d1,vec2(-.22,0)));
      else d=min(seg(f,d1,b1),seg(f,a1,vec2(0,.22)));
      float w=fw*13./PI, land=smoothstep(.34,.5,fbm(m*2.1+3.)), ln=1.-smoothstep(.045,.045+w*2.4,d);
      float via=rnd>.72?1.-smoothstep(.0,w*1.6,abs(length(f-(rnd<.86?vec2(-.16,0):vec2(0,.16)))-.075)-.03):0.;
      float pul=pow(.5+.5*sin((g.x+g.y)*1.6-uT*2.4+rnd*2.),14.);
      ln=max(ln,via)*land*(1.-smoothstep(1.15,1.35,abs(lat)));
      col=mix(vec3(.028,.026,.024)+.03*fbm(m*9.),vec3(.95,.66,.20),ln); em=ln*vec3(1.,.62,.16)*(.10+1.5*pul); gl=70.; sp=.6;
    } else if(uK==1){
      vec2 g=vec2(lon/PI*30.,lat/PI*30.); vec2 id=floor(g),f=fract(g); float big=step(.5,vn(m*3.+4.)), rnd=h1(mod(id+vec2(60.,90.),vec2(60.,200.)));
      vec2 k=smoothstep(.12,.12+fw*12.,f)*(1.-smoothstep(.8,.8+fw*12.,f)); float win=k.x*k.y*step(.52,rnd)*big;
      float tw=.55+.45*sin(uT*(.6+rnd*2.)+rnd*40.); vec2 G=abs(fract(g/5.)-.5); float st=(1.-smoothstep(.0,.02+fw*2.5,.5-max(G.x,G.y)));
      vec3 lit=mix(vec3(1.,.80,.52),vec3(.86,.93,1.),step(.86,rnd)); lit=mix(lit,vec3(1.,.42,.14),step(.96,rnd));
      col=vec3(.035,.036,.042)+.05*fbm(m*5.); em=lit*win*tw*.95+vec3(.9,.55,.24)*st*.22; gl=90.; sp=.75;
    } else if(uK==2){
      float rows=46.; float y=lat/PI*rows, iy=floor(y), la=(iy+.5)/rows*PI, cnt=abs(iy)<6.?92.:max(6.,floor(cos(la)*rows*2.)); float x=(lon/PI*.5+.5)*cnt, ix=floor(x);
      vec2 f=vec2(fract(x)-.5,fract(y)-.5); float dt=1.-smoothstep(.34,.34+fw*rows/PI*1.2,length(f)); float on=0.; vec3 c=vec3(1.,.44,.03);
      if(abs(iy)<6.){ float tx=mod(ix+floor(uT*7.),184.)+.5; on=iy>3.5?0.:texture(uTx,vec2(tx/184.,(4.-iy+.5)/16.)).r; }
      else { float v=vn(vec3(la*5.,(ix/cnt)*22.,uT*.35)); on=step(.60,v)*step(6.5,abs(iy+.5)); c=mix(c,vec3(1.,.13,.05),step(.74,v)); }
      col=mix(vec3(.018),vec3(.05,.035,.022),dt); em=c*dt*(on*1.9+.035); gl=50.; sp=.4;
    } else if(uK==3){
      float w=fbm(m*vec3(2.2,5.,2.2)+vec3(0,uT*.012,0)); float b=lat*7.+w*3.4+.5*fbm(m*7.+w*3.); float s=.5+.5*sin(b*2.);
      col=mix(vec3(.24,.075,.03),vec3(.80,.36,.17),s); col=mix(col,vec3(.98,.84,.68),smoothstep(.62,.98,.5+.5*sin(b*1.13+1.7))*.85); col=mix(col,vec3(.95,.62,.18),smoothstep(.86,1.05,fbm(m*3.4+9.)*1.35)*.45);
      vec2 sv=vec2(lon-.7,(lat+.32)*1.9); float sd=length(sv); float sw=.5+.5*sin(sd*34.+atan(sv.y,sv.x)*2.-uT*.4); col=mix(col,mix(vec3(.62,.20,.08),vec3(.98,.72,.48),sw),(1.-smoothstep(.18,.36,sd))*.8); gl=18.; sp=.10; wrap=.2;
    } else if(uK==4){
      vec3 v=vor(m*3.1); float pl=smoothstep(.0,.05,v.y-v.x); float f=fbm(m*6.); col=mix(vec3(.17,.115,.07),vec3(.52,.36,.20),v.z*.6+f*.6); col*=mix(.35,1.,pl);
      float bolt=1.-smoothstep(.05,.05+fw*3.,v.x); col=mix(col,vec3(.98,.76,.36),bolt); gl=36.; sp=.55;
    } else {
      float f=fbm(m*2.6+2.); vec3 v=vor(m*2.4+f*.9); float cr=1.-smoothstep(.0,.085,v.y-v.x); col=mix(vec3(.05,.17,.135),vec3(.36,.62,.50),fbm(m*4.2)*1.15); col=mix(col,vec3(.70,.86,.76),smoothstep(.62,.8,f)); col=mix(col,vec3(.42,.20,.11),smoothstep(.55,.72,fbm(m*3.+20.))*.8);
      em=vec3(1.,.60,.16)*pow(cr,2.2)*(.75+.35*sin(uT*1.3+v.z*20.)); gl=26.; sp=.25;
    }
    // Sectors: one slice of the planet per kind of work, the open one lit.
    if(uFocus>0.){
      float s=(lon/PI*.5+.5)*uN, ds=abs(fract(s+.5)-.5)/uN*2.*PI*cos(lat); float line=(1.-smoothstep(.0,.012+fw*1.5,ds))*(1.-smoothstep(1.35,1.5,abs(lat)));
      float mine=1.-step(.5,abs(mod(floor(s)-uSec+uN*.5,uN)-uN*.5));
      float k=mix(1.,mix(.34,1.16,mine),uFocus); col*=k; em*=k; em+=vec3(1.,.78,.34)*line*uFocus*.85;
    }
    float d=dot(n,L), df=max(0.,(d+wrap)/(1.+wrap)); vec3 H=normalize(L+vec3(0,0,1)); float s=pow(max(dot(n,H),0.),gl)*sp*step(0.,d+.1);
    float fr=pow(1.-n.z,3.); vec3 c=col*(df*vec3(1.55,1.36,1.12)+.045)+s*vec3(1.,.86,.62)+em*(1.-.35*clamp(df,0.,1.)); c+=fr*(.10+df*.9)*vec3(1.,.66,.32)*.55;
    c=1.-exp(-c*1.35); acc=vec4(c,1.)*disc+acc*(1.-disc);
  }
  if(uK==4){
    // Ring of parts: a tilted disc cut by the planet.
    mat3 R=rz(-.42)*rx(1.18); vec3 N=R*vec3(0,0,1); float z=-(q.x*N.x+q.y*N.y)/N.z; vec3 P=transpose(R)*vec3(q,z); float rr=length(P.xy), an=atan(P.y,P.x);
    bool front=z>0.||r>1.; if(rr>1.32&&rr<2.2&&(front||r>1.)){
      float w=px*2.2, b=0.; float t=(rr-1.32)/.88; float lane=floor(t*13.), lf=fract(t*13.); float cells=floor(96.+lane*13.); float ca=(an/PI*.5+.5)*cells+uT*(.5-lane*.03); float rn=h1(vec2(mod(floor(ca),cells),lane)); vec2 f=vec2(fract(ca)-.5,lf-.5);
      float sz=.10+.26*rn*rn; float part=(1.-smoothstep(sz,sz+w*9.,max(abs(f.x),abs(f.y)*.95)))*step(.3,rn)*step(.12,h1(vec2(lane,3.))); vec3 pc=rn>.86?vec3(.80,.56,.18):rn>.62?vec3(.56,.27,.14):rn>.46?vec3(.46,.43,.39):vec3(.17,.14,.12);
      float haze=.24*(.55+.45*sin(t*31.))*smoothstep(0.,.1,t)*(1.-smoothstep(.85,1.,t)); vec3 C=vec3(q,z)-L*dot(vec3(q,z),L); float sh=(dot(vec3(q,z),L)<0.&&length(C)<1.)?.12:1.;
      vec3 rc=(pc*part*.95+vec3(.9,.55,.26)*haze)*sh; float ra=max(part,haze)*smoothstep(0.,.05,t)*(1.-smoothstep(.95,1.,t)); acc=vec4(rc*ra+acc.rgb*(1.-ra),ra+acc.a*(1.-ra));
    }
  }
  if(uK==6){
    vec2 e=mat2(.94,.34,-.34,.94)*q; e.y*=2.1; float rr=length(e), sw=atan(e.y,e.x)+2.8*log(rr+.22)-uT*.22; vec3 sp3=vec3(cos(sw)*rr*2.1,sin(sw)*rr*2.1,uT*.04+4.);
    float d=fbm(sp3), arm=smoothstep(.36,.70,d+.13*cos(sw*2.)), fall=(1.-smoothstep(.7,2.15,rr))*smoothstep(.05,.5,rr);
    float gr=step(.965,h1(floor(vec2(sw*9.,rr*16.))))*fall*(.5+.5*sin(uT*2.+rr*30.)); float core=exp(-dot(q,q)*13.), halo=exp(-dot(q,q)*2.6);
    vec3 c=mix(vec3(.62,.25,.11),vec3(1.,.70,.28),d*1.3)*arm*fall*1.15+vec3(1.,.8,.45)*(gr*.9+core*1.5)+vec3(.9,.42,.14)*halo*.30;
    c=1.-exp(-c*1.4); acc=vec4(c,clamp(max(c.r,c.g)*.9,0.,1.));
  }
  o=acc*uA;
}`;

/* The equator message for the Displays planet, from the site's own LED font. */
function messageTexture(font, text) {
  const W = 184; const px = new Uint8Array(W * 16);
  [...text].forEach((ch, i) => (font[ch] || font[' ']).forEach((row, y) => {
    for (let x = 0; x < 5; x += 1) if (row[x] === '1') px[(y + 1) * W + i * 6 + x + 1] = 255;
  }));
  return { W, px };
}

export function createPlanets(canvas, font) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram();
  try { gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); } catch (e) { console.warn('planets', e.message); return null; }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {}; ['uC', 'uRes', 'uR', 'uT', 'uSpin', 'uA', 'uK', 'uL', 'uTx', 'uFocus', 'uSec', 'uN'].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); });
  const { W, px } = messageTexture(font, 'Ananta Ions · MADE IN INDIA · ');
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, W, 16, 0, gl.RED, gl.UNSIGNED_BYTE, px);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(u.uTx, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    begin(w, h) { if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(u.uRes, w, h); },
    draw({ x, y, r, kind, light, t, spin, alpha = 1, focus = 0, sector = 0, sectors = 4 }) {
      if (alpha < 0.01) return;
      gl.uniform2f(u.uC, x, y); gl.uniform1f(u.uR, r); gl.uniform1i(u.uK, kind); gl.uniform3f(u.uL, light[0], light[1], light[2]);
      gl.uniform1f(u.uT, t); gl.uniform1f(u.uSpin, spin); gl.uniform1f(u.uA, alpha); gl.uniform1f(u.uFocus, focus); gl.uniform1f(u.uSec, sector); gl.uniform1f(u.uN, sectors);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
