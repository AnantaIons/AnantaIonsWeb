/* The planets, drawn live on the graphics chip. Each is a true sphere lit from
   the ring at the centre, so the bright side always faces the sun. No library:
   one small program draws one planet per call.

   Every kind of work in a division is a continent on its planet. The height
   map of the land is drawn once per planet into a small texture (BAKE); each
   pixel then walks down onto that relief, so coasts have real cliffs, hills
   catch the light and the chosen continent stands up from the sea.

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

const NOISE = `const float PI=3.14159265;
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
// Where continent k of n sits: spread round the equator, some north, some south.
vec3 mid(float k,float n,float kd){ float lo=(k+.5)/n*2.*PI-PI, la=.30*sin(k*2.7+kd*1.9+.6); return vec3(cos(la)*sin(lo),sin(la),cos(la)*cos(lo)); }`;

/* Height map of one planet, laid out as longitude by latitude.
   r height, g distance from the coast, b which continent it belongs to. */
const BAKE = `#version 300 es
precision highp float;
in vec2 q; out vec4 o; uniform float uN, uKd;
${NOISE}
vec3 land(vec3 m){
  vec3 sd=vec3(uKd*7.3+1.7), w=vec3(fbm(m*1.9+sd),fbm(m*1.9+sd+19.),fbm(m*1.9+sd+41.))-.47; vec3 p=normalize(m+w*1.05);
  float d1=9.,d2=9.,id=0.; for(float k=0.;k<uN;k+=1.){ float d=acos(clamp(dot(p,mid(k,uN,uKd)),-1.,1.)); if(d<d1){d2=d1;d1=d;id=k;} else if(d<d2) d2=d; }
  float h=min(.80,2.7/uN)-d1+(fbm(m*4.6+sd*2.)-.47)*.66; h=min(h,(d2-d1)*.8-.05); h-=smoothstep(1.1,1.36,abs(asin(clamp(m.y,-1.,1.))))*.8;
  float e=h<=0.?0.:.34*smoothstep(0.,.022,h)+.66*smoothstep(.02,.42,h)*clamp(.25+1.5*(fbm(m*5.2+sd)-.22),0.,1.); return vec3(e,h,id); }
vec3 at(vec2 l){ return vec3(cos(l.y)*sin(l.x),sin(l.y),cos(l.y)*cos(l.x)); }
void main(){ vec3 a=land(at(vec2(q.x,q.y)/2.35*PI)); o=vec4(a.x,clamp(a.y+.5,0.,1.),(a.z+.5)/8.,1.); }`;

const FS = `#version 300 es
precision highp float;
in vec2 q; out vec4 o;
uniform float uT, uSpin, uA, uR, uFocus, uSec; uniform int uK; uniform vec3 uL; uniform sampler2D uTx, uH;
${NOISE}
vec2 ll(vec3 m){ return vec2(atan(m.x,m.z)/PI*.5+.5,asin(clamp(m.y,-1.,1.))/PI+.5); }
vec4 hm(vec3 m){ return textureLod(uH,ll(m),0.); }
float own(vec4 t){ return 1.-step(.5,abs(t.b*8.-.5-uSec)); }
mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s,0,1,0,s,0,c); }
mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0,0,c,s,0,-s,c); }
mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0,-s,c,0,0,0,1); }

void main(){
  float r=length(q), px=1.4/uR; vec4 acc=vec4(0.); vec3 L=normalize(uL);
  mat3 tilt=rz(-.32)*rx(.34), M=ry(uSpin)*transpose(tilt);
  if(uK!=4&&uK<6){ float a=exp(-max(0.,r-1.)*9.)*(.10+.42*max(0.,dot(normalize(vec3(q,0.)),L))); vec3 g=uK==5?vec3(.55,.85,.66):uK==1?vec3(.95,.84,.68):vec3(1.,.62,.26); acc=vec4(g*a,a*.4)*(1.-smoothstep(1.5,2.2,r)); }
  const float HT=.058; float lift=.75*uFocus, Ro=1.+HT*(1.+lift);
  float disc=0.; vec3 P=vec3(0.); vec4 rel=vec4(0.,0.,.5,.5); float wall=0.;
  if(uK<6&&r<Ro){
    // From the top of the highest land down to the sea.
    float z0=sqrt(Ro*Ro-r*r), z1=r<1.?sqrt(1.-r*r):0., zp=z0, gp=-1.; bool hit=false;
    for(int i=0;i<=13;i++){ float z=mix(z0,z1,float(i)/13.); vec3 p=vec3(q,z); float R=length(p); vec3 m=M*(p/R); vec4 t=hm(m);
      float up=mix(1.,mix(.75,1.75,own(t)),uFocus); float gap=t.r*HT*up-(R-1.);
      if(gap>0.&&t.r>.02){ float k=clamp(gap/(gap-gp+1e-5),0.,1.); z=mix(z,zp,k); p=vec3(q,z); hit=true; P=p; rel=hm(M*normalize(p)); wall=smoothstep(.18,.02,rel.r); break; } zp=z; gp=gap; }
    if(!hit&&r<1.){ P=vec3(q,z1); rel=hm(M*P); rel.r=0.; hit=true; }
    disc=hit?1.-smoothstep(Ro-px*1.6,Ro,r):0.; if(hit&&rel.r<.01) disc*=1.-smoothstep(1.-px*1.6,1.,r);
  }
  if(disc>0.&&uK<6){
    vec3 n0=normalize(P); vec3 m=M*n0; float ld=max(step(.02,rel.r),wall), coast=rel.g-.5;
    // Slope of the land turns the surface normal.
    vec3 E=normalize(vec3(m.z,0.,-m.x)+1e-5), Nn=cross(m,E); vec3 n=n0; if(ld>.5){ vec2 g=ll(m), e=vec2(.0016,.0032); float cl=max(sqrt(1.-m.y*m.y),.12);
      vec2 sl=vec2((textureLod(uH,g+vec2(e.x,0.),0.).r-textureLod(uH,g-vec2(e.x,0.),0.).r)/(4.*PI*e.x*cl),(textureLod(uH,g+vec2(0.,e.y),0.).r-textureLod(uH,g-vec2(0.,e.y),0.).r)/(2.*PI*e.y)); sl=clamp(sl,-9.,9.)*HT*1.9; n=normalize(n0-transpose(M)*(E*sl.x+Nn*sl.y)); }
    float lat=asin(clamp(m.y,-1.,1.)), lon=atan(m.x,m.z), fw=px/max(n0.z,.16);
    vec3 col=vec3(.02), em=vec3(0.); float gl=40., sp=.35, wrap=.12;
    if(uK==0){
      vec2 g=vec2(lon/PI*13.,lat/PI*13.); vec2 id=floor(g),f=fract(g)-.5; float rnd=h1(mod(id+vec2(26.,40.),vec2(26.,80.)));
      float d=9.; vec2 a1=vec2(0,.5),b1=vec2(.5,0),c1=vec2(0,-.5),d1=vec2(-.5,0);
      if(rnd<.36) d=min(seg(f,a1,b1),seg(f,c1,d1)); else if(rnd<.72) d=min(seg(f,b1,c1),seg(f,d1,a1)); else if(rnd<.86) d=min(seg(f,a1,c1),seg(f,d1,vec2(-.22,0)));
      else d=min(seg(f,d1,b1),seg(f,a1,vec2(0,.22)));
      float w=fw*13./PI, land=ld, ln=1.-smoothstep(.045,.045+w*2.4,d);
      float via=rnd>.72?1.-smoothstep(.0,w*1.6,abs(length(f-(rnd<.86?vec2(-.16,0):vec2(0,.16)))-.075)-.03):0.;
      float pul=pow(.5+.5*sin((g.x+g.y)*1.6-uT*2.4+rnd*2.),14.);
      ln=max(ln,via)*land*(1.-smoothstep(1.15,1.35,abs(lat)));
      col=mix(vec3(.010,.011,.013),vec3(.105,.092,.078)+.05*fbm(m*9.),ld); col=mix(col,vec3(.95,.64,.24),ln*(1.-wall)); em=ln*(1.-wall)*vec3(1.,.62,.20)*(.08+1.3*pul); gl=mix(120.,34.,ld); sp=mix(.9,.42,ld);
    } else if(uK==1){
      vec2 g=vec2(lon/PI*30.,lat/PI*30.); vec2 id=floor(g),f=fract(g); float big=step(.5,vn(m*3.+4.)), rnd=h1(mod(id+vec2(60.,90.),vec2(60.,200.)));
      vec2 k=smoothstep(.12,.12+fw*12.,f)*(1.-smoothstep(.8,.8+fw*12.,f)); float win=k.x*k.y*step(.52,rnd)*big;
      float tw=.55+.45*sin(uT*(.6+rnd*2.)+rnd*40.); vec2 G=abs(fract(g/5.)-.5); float st=(1.-smoothstep(.0,.02+fw*2.5,.5-max(G.x,G.y)));
      vec3 lit=mix(vec3(1.,.80,.52),vec3(.86,.93,1.),step(.86,rnd)); lit=mix(lit,vec3(1.,.42,.14),step(.96,rnd));
      float ship=step(.985,rnd)*k.x*k.y*(1.-ld); col=mix(vec3(.012,.016,.024),vec3(.115,.112,.118)+.06*fbm(m*5.),ld); em=(lit*win*tw*.95+vec3(.9,.55,.24)*st*.30)*ld*(1.-wall)+vec3(1.,.72,.4)*ship*.5; gl=mix(130.,40.,ld); sp=mix(1.,.35,ld);
    } else if(uK==2){
      float rows=46.; float y=lat/PI*rows, iy=floor(y), la=(iy+.5)/rows*PI, cnt=abs(iy)<6.?92.:max(6.,floor(cos(la)*rows*2.)); float x=(lon/PI*.5+.5)*cnt, ix=floor(x);
      vec2 f=vec2(fract(x)-.5,fract(y)-.5); float dt=1.-smoothstep(.34,.34+fw*rows/PI*1.2,length(f)); float on=0.; vec3 c=vec3(1.,.44,.03);
      if(abs(iy)<6.){ float tx=mod(ix+floor(uT*7.),184.)+.5; on=iy>3.5?0.:texture(uTx,vec2(tx/184.,(4.-iy+.5)/16.)).r; }
      else { float v=vn(vec3(la*5.,(ix/cnt)*22.,uT*.35)); on=step(.60,v)*step(6.5,abs(iy+.5)); c=mix(c,vec3(1.,.13,.05),step(.74,v)); }
      col=mix(mix(vec3(.010),vec3(.07,.058,.046),ld),mix(vec3(.026,.020,.015),vec3(.17,.10,.05),ld),dt); em=c*dt*(on*mix(abs(iy)<6.?1.5:.10,1.9,ld)+mix(.012,.10,ld))*(1.-wall); gl=mix(90.,40.,ld); sp=mix(.6,.35,ld);
    } else if(uK==3){
      float w=fbm(m*vec3(2.2,5.,2.2)+vec3(0,uT*.012,0)); float b=lat*7.+w*3.4+.5*fbm(m*7.+w*3.); float s=.5+.5*sin(b*2.);
      col=mix(vec3(.24,.075,.03),vec3(.80,.36,.17),s); col=mix(col,vec3(.98,.84,.68),smoothstep(.62,.98,.5+.5*sin(b*1.13+1.7))*.85); col=mix(col,vec3(.95,.62,.18),smoothstep(.86,1.05,fbm(m*3.4+9.)*1.35)*.45);
      vec2 sv=vec2(lon-.7,(lat+.32)*1.9); float sd=length(sv); float sw=.5+.5*sin(sd*34.+atan(sv.y,sv.x)*2.-uT*.4); col=mix(col,mix(vec3(.62,.20,.08),vec3(.98,.72,.48),sw),(1.-smoothstep(.18,.36,sd))*.8); vec3 cream=mix(vec3(.86,.72,.56),vec3(.97,.88,.76),fbm(m*8.)); col=mix(col*.72,mix(cream,vec3(.80,.50,.20),smoothstep(.55,.95,rel.r)),ld); gl=18.; sp=.10; wrap=.2;
    } else if(uK==4){
      vec3 v=vor(m*3.1); float pl=smoothstep(.0,.05,v.y-v.x); float f=fbm(m*6.); col=mix(vec3(.17,.115,.07),vec3(.52,.36,.20),v.z*.6+f*.6); col*=mix(.35,1.,pl); col=mix(vec3(.055,.034,.022)+.05*fbm(m*vec3(3.,9.,3.)),col*1.25,ld); pl=mix(1.,pl,ld);
      float bolt=(1.-smoothstep(.05,.05+fw*3.,v.x))*ld; col=mix(col,vec3(.98,.76,.36),bolt); gl=36.; sp=.55;
    } else {
      float f=fbm(m*2.6+2.); vec3 v=vor(m*2.4+f*.9); float cr=1.-smoothstep(.0,.085,v.y-v.x); col=mix(vec3(.05,.17,.135),vec3(.36,.62,.50),fbm(m*4.2)*1.15); col=mix(col,vec3(.70,.86,.76),smoothstep(.62,.8,f)); col=mix(col,vec3(.42,.20,.11),smoothstep(.55,.72,fbm(m*3.+20.))*.8);
      col=mix(vec3(.012,.060,.052)+.03*fbm(m*7.),col*1.1,ld); em=vec3(1.,.62,.22)*pow(cr,2.2)*(.75+.35*sin(uT*1.3+v.z*20.))*mix(.16,1.,ld); gl=mix(110.,24.,ld); sp=mix(.85,.22,ld);
    }
    // The sea: a slow swell that breaks the light, and shallows around the land.
    if(ld<.5){ float sw=vn(m*22.+vec3(uT*.07,0.,uT*.04)), s2=vn(m*41.+vec3(3.,uT*.06,.09)); n=normalize(n+transpose(M)*vec3(sw-s2,s2-.5,sw-.5)*.09); gl*=.42; sp*=.8;
      float sh=smoothstep(-.20,0.,coast); vec3 tint=uK==5?vec3(.10,.34,.28):uK==1?vec3(.10,.13,.18):uK==3?vec3(.30,.12,.05):vec3(.24,.13,.05); col+=tint*sh*sh*.55; }
    // Cliffs show layers of gold; a thin bright line follows every coast.
    vec3 rock=mix(vec3(.16,.085,.045),vec3(.62,.38,.15),step(.5,fract(length(P)*210.))); col=mix(col,rock,wall*.9);
    float surf=exp(-abs(coast)*mix(70.,46.,uFocus)); em+=vec3(1.,.72,.34)*surf*(.16+.10*uFocus);
    float shade=1.; vec3 lm=M*normalize(n0+L*.075), l2=M*normalize(n0+L*.035); float hh=ld>.5?rel.r:0.; shade-=.62*smoothstep(.05,.40,max(hm(lm).r-.25,hm(l2).r)-hh);
    if(uFocus>0.){ float mine=own(rel); col*=mix(1.,mix(.55,1.18,mine),uFocus*ld); em*=mix(1.,mix(.40,1.15,mine),uFocus*max(ld,.4)); em+=vec3(1.,.74,.32)*surf*mine*uFocus*1.15; }
    float d=dot(n,L), df=max(0.,(d+wrap)/(1.+wrap))*shade; vec3 H=normalize(L+vec3(0,0,1)); float s=pow(max(dot(n,H),0.),gl)*sp*step(0.,d+.1)*shade;
    float fr=pow(1.-clamp(n0.z,0.,1.),3.); vec3 c=col*(df*vec3(1.55,1.36,1.12)+.045)+s*vec3(1.,.86,.62)+em*(1.-.35*clamp(df,0.,1.)); c+=fr*(.10+df*.9)*vec3(1.,.66,.32)*.55;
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

/* `sectors[kind]`: how many continents each planet has. */
/* Building the shaders can take a second on some computers. They are built in the
   background and `done` gets the finished painter (or null without WebGL2). With
   `eager` everything happens at once, for a still picture. */
export function createPlanets(canvas, font, sectors, eager, done) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { done(null); return; }
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const program = (fs) => {
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); return p;
  };
  const pr = program(FS); const bake = program(BAKE); const side = gl.getExtension('KHR_parallel_shader_compile');
  const check = () => {
    if (!eager && side && !(gl.getProgramParameter(pr, side.COMPLETION_STATUS_KHR) && gl.getProgramParameter(bake, side.COMPLETION_STATUS_KHR))) { setTimeout(check, 60); return; }
    const bad = [pr, bake].find((p) => !gl.getProgramParameter(p, gl.LINK_STATUS));
    if (bad) { if (!gl.isContextLost()) console.warn('planets', gl.getProgramInfoLog(bad)); done(null); } else done(painter(gl, canvas, pr, bake, font, sectors, eager));
  };
  check();
}

function painter(gl, canvas, pr, bake, font, sectors, eager) {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  /* Each height map is drawn once, one per frame, the first time it is needed. */
  const MW = 1024; const MH = 512; const maps = {}; const bu = {}; let baked = 0;
  for (const n of ['uC', 'uRes', 'uR', 'uN', 'uKd']) bu[n] = gl.getUniformLocation(bake, n);
  const makeMap = (k) => {
    const [w, h] = [canvas.width, canvas.height]; const fb = gl.createFramebuffer(); maps[k] = gl.createTexture();
    gl.useProgram(bake); gl.viewport(0, 0, MW, MH); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, maps[k]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, MW, MH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, maps[k], 0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.uniform2f(bu.uC, MW / 2, MH / 2); gl.uniform2f(bu.uRes, MW, MH); gl.uniform1f(bu.uR, MW / 2 / 2.35); gl.uniform1f(bu.uN, sectors[k] || 4); gl.uniform1f(bu.uKd, k);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.viewport(0, 0, w, h); gl.enable(gl.BLEND); gl.useProgram(pr);
  };
  gl.useProgram(pr);
  const u = {}; ['uC', 'uRes', 'uR', 'uT', 'uSpin', 'uA', 'uK', 'uL', 'uTx', 'uH', 'uFocus', 'uSec'].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); });
  const { W, px } = messageTexture(font, 'Ananta Ions · MADE IN INDIA · ');
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, W, 16, 0, gl.RED, gl.UNSIGNED_BYTE, px);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(u.uTx, 0); gl.uniform1i(u.uH, 1); gl.activeTexture(gl.TEXTURE1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return {
    /* One step of getting ready ahead of time; false when nothing is left. */
    warm() {
      const k = [0, 1, 2, 3, 4, 5].find((n) => !maps[n]);
      if (k !== undefined) makeMap(k);
      this.draw({ x: 8, y: 8, r: 6, kind: k ?? 6, light: [0, 0, 1], t: 0, spin: 0 }); gl.flush();
      return k !== undefined;
    },
    begin(w, h) { baked = 0; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(u.uRes, w, h); },
    draw({ x, y, r, kind, light, t, spin, alpha = 1, focus = 0, sector = 0 }) {
      if (alpha < 0.01) return;
      if (kind < 6) {
        if (!maps[kind]) { if (baked && !eager) return; makeMap(kind); baked = 1; }
        gl.bindTexture(gl.TEXTURE_2D, maps[kind]);
      }
      gl.uniform2f(u.uC, x, y); gl.uniform1f(u.uR, r); gl.uniform1i(u.uK, kind); gl.uniform3f(u.uL, light[0], light[1], light[2]);
      gl.uniform1f(u.uT, t); gl.uniform1f(u.uSpin, spin); gl.uniform1f(u.uA, alpha); gl.uniform1f(u.uFocus, focus); gl.uniform1f(u.uSec, sector);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
