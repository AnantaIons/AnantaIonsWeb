/* The camera move of the opening, drawn by the graphics card.

   The move is a few dozen rendered pictures. Fading one into the next shows
   everything twice for a moment, which looks like a stutter. The camera of
   every picture is known exactly (path() in scripts/world-3d/scene.py, repeated
   in camera() below) and so is the height of the board at every pixel (the
   move-*h.webp sheets). With both, each pixel of an in-between view is looked up
   where it really was in the two nearest pictures, and the move is continuous.

   Returns null without WebGL2 or on a computer that would draw it in software;
   Opening.jsx then fades between the pictures as before. */

const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/* Must stay equal to path() in scene.py. */
function camera(u, tall) {
  const e = ease(u); const rad = Math.PI / 180;
  const az = lerp(64, -90, ease(Math.min(1, u * 1.04))) * rad;
  const el = lerp(tall ? 24 : 15, 89.99, e ** 1.15) * rad;
  const d = Math.exp(lerp(Math.log(tall ? 7.6 : 4.6), Math.log(tall ? 20.5 : 25), e));
  const back = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
  const right = [-Math.sin(az), Math.cos(az), 0];
  const at = [lerp(0.12, 0, e), lerp(0.12, 0, e), lerp(0.22, 0, e)].map((v, i) => v + back[i] * d);
  return { at, axes: [...right, ...cross(back, right), ...back], shift: tall ? [0, lerp(-0.225, 0, e)] : [lerp(-0.17, 0, e), 0] };
}

const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray pics, tops; uniform sampler2D still;
uniform vec2 view, pic; uniform float mixv, longer; uniform vec2 layer; uniform bool sharp;
uniform vec3 atT, at0, at1; uniform mat3 axT, ax0, ax1; uniform vec2 shT, sh0, sh1;
out vec4 col;
const float F = 50. / 36.;
vec3 ray;
vec2 look(float h, vec3 at, mat3 ax, vec2 sh){
  vec3 q = (atT + ray * min((h - atT.z) / min(ray.z, -1e-4), 60.) - at) * ax;
  vec2 s = longer * (F * q.xy / -q.z - sh);
  return vec2(.5 + s.x / pic.x, .5 - s.y / pic.y);
}
vec3 side(float l, vec3 at, mat3 ax, vec2 sh, bool top, out vec2 w){
  float h = 0.; vec2 uv;
  for (int i = 0; i < 3; i++) { uv = look(h, at, ax, sh); h = textureLod(tops, vec3(uv, l), 0.).r; }
  uv = look(h, at, ax, sh);
  vec2 e = min(uv, 1. - uv) * pic / 24.;
  w = vec2(h, exp(-40. * abs(textureLod(tops, vec3(uv, l), 0.).r - h)) * (clamp(min(e.x, e.y), 0., 1.) + 1e-3) + 1e-5);
  return top ? textureLod(still, uv, 0.).rgb : textureLod(pics, vec3(uv, l), 0.).rgb;
}
void main(){
  float s = max(view.x / pic.x, view.y / pic.y);
  vec2 p = (gl_FragCoord.xy - view * .5) / s / longer;
  ray = axT * vec3((p + shT) / F, -1.);
  vec2 a, b; vec3 c0 = side(layer.x, at0, ax0, sh0, sharp, a), c1 = side(layer.y, at1, ax1, sh1, false, b);
  float m = max(a.x, b.x);
  float w0 = (1. - mixv) * a.y * exp(-12. * (m - a.x)), w1 = mixv * b.y * exp(-12. * (m - b.x));
  col = vec4((c0 * w0 + c1 * w1) / max(w0 + w1, 1e-7), 1.);
}`;

const DOTV = `#version 300 es
layout(location=0) in vec4 d; uniform vec2 view; uniform float size; out float f;
void main(){ f = d.z; gl_PointSize = size; gl_Position = vec4(d.x / view.x * 2. - 1., 1. - d.y / view.y * 2., 0., 1.); }`;
const DOTF = `#version 300 es
precision mediump float; in float f; out vec4 col;
void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;
  float a = r < .25 ? mix(.95, .6, r * 4.) : mix(.6, 0., (r - .25) / .75);
  vec3 c = mix(vec3(1., .925, .7), vec3(.812, .635, .314), min(r * 4., 1.)); col = vec4(c, 1.) * a * f; }`;

export function createFlight(canvas, set) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  if (!gl || gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS) < set.n) return null;
  const card = gl.getExtension('WEBGL_debug_renderer_info');
  if (card && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(card.UNMASKED_RENDERER_WEBGL))) return null;
  const make = (v, f) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, src]) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); });
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const main = make(VERT, FRAG); const dots = make(DOTV, DOTF);
  if (!main || !dots) return null;
  const U = Object.fromEntries(['pics', 'tops', 'still', 'view', 'pic', 'mixv', 'longer', 'layer', 'sharp', 'atT', 'at0', 'at1', 'axT', 'ax0', 'ax1', 'shT', 'sh0', 'sh1'].map((n) => [n, gl.getUniformLocation(main, n)]));
  const D = { view: gl.getUniformLocation(dots, 'view'), size: gl.getUniformLocation(dots, 'size') };
  const tall = set.axis === 'h'; const [hw, hh] = set.height;
  const texture = (unit, target) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, gl.createTexture());
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(target, k, v));
  };
  texture(0, gl.TEXTURE_2D_ARRAY); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, set.w, set.h, set.n);
  texture(1, gl.TEXTURE_2D_ARRAY); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.R8, hw, hh, set.n);
  texture(2, gl.TEXTURE_2D);
  const vao = gl.createVertexArray(); const none = gl.createVertexArray(); const buf = gl.createBuffer();
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DITHER);
  const cams = Array.from({ length: set.n }, (_, i) => camera(i / (set.n - 1), tall));
  const cam = (c, at, ax, sh) => { gl.uniform3fv(at, c.at); gl.uniformMatrix3fv(ax, false, c.axes); gl.uniform2fv(sh, c.shift); };
  let sharp = false;
  return {
    still(im) { gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); sharp = true; },
    pic(i, im) { gl.activeTexture(gl.TEXTURE0); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, set.w, set.h, 1, gl.RGBA, gl.UNSIGNED_BYTE, im); },
    top(i, im) { gl.activeTexture(gl.TEXTURE1); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, hw, hh, 1, gl.RED, gl.UNSIGNED_BYTE, im); },
    /* u: place in the move (0 to 1); lo, hi: the pictures on both sides of it. */
    draw(u, lo, hi) {
      const f = u * (set.n - 1);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.BLEND); gl.useProgram(main); gl.bindVertexArray(none);
      gl.uniform1i(U.pics, 0); gl.uniform1i(U.tops, 1); gl.uniform1i(U.still, 2);
      gl.uniform2f(U.view, canvas.width, canvas.height); gl.uniform2f(U.pic, set.w, set.h); gl.uniform1f(U.longer, Math.max(set.w, set.h));
      gl.uniform1f(U.mixv, hi === lo ? 0 : (f - lo) / (hi - lo)); gl.uniform2f(U.layer, lo, hi); gl.uniform1i(U.sharp, sharp && lo === 0 ? 1 : 0);
      cam(camera(u, tall), U.atT, U.axT, U.shT); cam(cams[lo], U.at0, U.ax0, U.sh0); cam(cams[hi], U.at1, U.ax1, U.sh1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /* list: x, y, strength, 0 for every ion, in canvas pixels. */
    ions(list, size) {
      gl.useProgram(dots); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, list, gl.DYNAMIC_DRAW);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform2f(D.view, canvas.width, canvas.height); gl.uniform1f(D.size, size);
      gl.drawArrays(gl.POINTS, 0, list.length / 4);
    },
    lost: () => gl.isContextLost(),
    free() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
