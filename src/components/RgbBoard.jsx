import { moving } from '../lib/rest.js';
import { useEffect, useRef } from 'react';
import { textPath, textWidth } from './LedMatrix.jsx';

/* A full-colour board. Each picture is drawn on a canvas with one pixel per
   LED, then shown through a grid of round dots, so it looks the way a real
   full-colour P10 board does. Runs only while it is on screen. */

const TAU = Math.PI * 2;
const say = (g, text, x, y, size, fill) => { g.fillStyle = fill; g.fill(new Path2D(textPath(text, Math.round(x), y, size))); };
const mid = (g, text, cx, y, size, fill) => say(g, text, cx - textWidth(text, size) / 2, y, size, fill);
const ramp = (g, x0, y0, x1, y1, ...c) => { const r = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => r.addColorStop(i / (c.length - 1), k)); return r; };
const bloom = (g, x, y, r, n, turn, fill, w = 0.42) => { g.fillStyle = fill; for (let i = 0; i < n; i += 1) { g.save(); g.translate(x, y); g.rotate(turn + (i * TAU) / n); g.beginPath(); g.ellipse(r * 0.6, 0, r * 0.42, r * w * 0.5, 0, 0, TAU); g.fill(); g.restore(); } };
const disc = (g, x, y, r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

function rangoli(g, x, y, R, t) {
  bloom(g, x, y, R, 16, t * 0.25, '#E4007C', 0.34); bloom(g, x, y, R * 0.93, 16, t * 0.25 + TAU / 32, '#FF8A00', 0.34);
  disc(g, x, y, R * 0.62, '#1B0A6B'); bloom(g, x, y, R * 0.68, 12, -t * 0.4, '#00C2A8', 0.5); bloom(g, x, y, R * 0.52, 12, -t * 0.4 + TAU / 24, '#FFD400', 0.5);
  disc(g, x, y, R * 0.3, '#C4002F'); bloom(g, x, y, R * 0.36, 8, t * 0.7, '#FFFFFF', 0.55); disc(g, x, y, R * 0.11, '#FF8A00');
  for (let i = 0; i < 16; i += 1) { const a = t * 0.25 + ((i + 0.5) * TAU) / 16; disc(g, x + Math.cos(a) * R * 1.02, y + Math.sin(a) * R * 1.02, 1.5, i % 2 ? '#39E0FF' : '#FFE04A'); }
}
function diya(g, x, y, t) {
  g.fillStyle = '#B5451B'; g.beginPath(); g.ellipse(x, y, 9, 5, 0, 0, Math.PI); g.fill(); g.fillStyle = '#FFB300'; g.fillRect(x - 9, y - 1, 18, 1.4);
  const f = 1 + 0.16 * Math.sin(t * 11 + x); g.fillStyle = '#FF7A00'; g.beginPath(); g.ellipse(x, y - 6 * f, 2.6, 5.4 * f, 0, 0, TAU); g.fill(); g.fillStyle = '#FFF2A0'; g.beginPath(); g.ellipse(x, y - 4.6 * f, 1.3, 2.9 * f, 0, 0, TAU); g.fill();
}

export const SCENES = {
  hindi(g, W, H, t) {
    const u = t % 6; const set = [['नमस्ते', '#FFD400'], ['WELCOME', '#FFFFFF'], ['खुला है', '#3DF08A']][Math.floor(u / 2)]; const drop = Math.round(Math.max(0, 1 - (u % 2) * 5) * H);
    if (/[A-Z]/.test(set[0])) { mid(g, set[0], W / 2, 1 - drop, 2, set[1]); return; }
    g.font = "700 13px 'Noto Deva', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = set[1]; g.fillText(set[0], W / 2, 12 - drop);
  },
  mini(g, W, H, t) {
    g.fillStyle = ramp(g, 0, 0, W, 0, '#3B0A5E', '#0B1D66', '#3B0A5E'); g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.rect(17, 0, W - 34, H); g.clip();
    const text = 'WELCOME  NAMASTE  '; const w = text.length * 12; const x = 17 - ((t * 22) % w); const c = ramp(g, 17, 0, W - 17, 0, '#FF4FA0', '#FFD400', '#3DF08A', '#39D5FF');
    say(g, text, x, 1, 2, c); say(g, text, x + w, 1, 2, c); g.restore();
    [8, W - 8].forEach((cx, i) => { bloom(g, cx, 8, 9, 8, t * (i ? -0.9 : 0.9), '#FF9A00', 0.8); bloom(g, cx, 8, 6, 8, t * (i ? 0.9 : -0.9), '#FFE04A', 0.8); disc(g, cx, 8, 1.8, '#E4007C'); });
  },
  shop(g, W, H, t) {
    g.fillStyle = ramp(g, 34, 0, W, 0, '#D4006A', '#FF5A1F', '#FFB000'); g.fillRect(0, 0, W, 18); g.fillStyle = '#0A1B6E'; g.fillRect(0, 18, W, 14);
    say(g, 'STYLE HUB', 45, 3, 2, '#5B0030'); say(g, 'STYLE HUB', 44, 2, 2, '#FFFFFF');
    const parts = [['NEW KURTAS   ', '#FFE04A'], ['WEDDING SAREES   ', '#FF7AC0'], ['KIDS WEAR   ', '#3DF08A'], ['SHOES   ', '#39D5FF']]; const w = parts.reduce((n, p) => n + p[0].length * 6, 0); let x = 34 - ((t * 24) % w);
    for (let r = 0; r < 2; r += 1) parts.forEach(([s, c]) => { say(g, s, x, 21, 1, c); x += s.length * 6; });
    g.fillStyle = ramp(g, 0, 0, 0, H, '#5B1BB5', '#12083A'); g.fillRect(0, 0, 32, H);
    const b = Math.sin(t * 2.4) * 0.8; g.strokeStyle = '#FFE04A'; g.lineWidth = 1.6; g.beginPath(); g.arc(16, 12 + b, 5, Math.PI, 0); g.stroke();
    g.fillStyle = ramp(g, 6, 12, 26, 28, '#FF8A00', '#FF2E63'); g.fillRect(7, 12 + b, 18, 15); g.fillStyle = '#FFFFFF'; bloom(g, 16, 20 + b, 6, 6, t * 0.8, '#FFFFFF', 0.7); disc(g, 16, 20 + b, 1.6, '#FFD400');
    for (let i = 0; i < 5; i += 1) { const a = (t * 0.7 + i * 0.2) % 1; g.globalAlpha = Math.sin(a * Math.PI); disc(g, 3 + ((i * 37) % 27), 3 + ((i * 53) % 26), 1, '#FFFFFF'); } g.globalAlpha = 1;
  },
  max(g, W, H, t) {
    const n = Math.floor(t / 5) % 3; const u = t % 5;
    if (n === 0) {
      g.fillStyle = ramp(g, 0, 0, W, H, '#2A0845', '#0B1450'); g.fillRect(0, 0, W, H); rangoli(g, 40, 40, 34, t);
      mid(g, 'HAPPY', 119, 12, 2, ramp(g, 0, 10, 0, 28, '#FFF2A0', '#FFB300')); mid(g, 'DIWALI', 119, 31, 2, ramp(g, 0, 30, 0, 46, '#FF9AD5', '#FF2E8A')); [97, 119, 141].forEach((x) => diya(g, x, 66, t));
    } else if (n === 1) {
      for (let i = 0; i < 24; i += 1) { g.fillStyle = i % 2 ? '#FF2D1A' : '#FFB800'; g.beginPath(); g.moveTo(W / 2, H / 2); const a = t * 0.35 + (i * TAU) / 24; g.arc(W / 2, H / 2, 110, a, a + TAU / 24); g.fill(); }
      disc(g, W / 2, 35, 45 + Math.sin(t * 5) * 1.5, '#C4002F'); mid(g, 'MEGA', W / 2 + 1, 6, 4, '#5A0014'); mid(g, 'MEGA', W / 2, 5, 4, '#FFFFFF'); mid(g, 'SALE', W / 2 + 1, 37, 4, '#5A0014'); mid(g, 'SALE', W / 2, 36, 4, '#FFE04A');
      g.fillStyle = '#0A1B6E'; g.fillRect(0, 68, W, 12); mid(g, 'THIS WEEK ONLY', W / 2, 71, 1, '#FFFFFF');
    } else {
      g.fillStyle = ramp(g, 0, 0, 0, H, '#00B7A8', '#0A5C8A'); g.fillRect(0, 0, W, H); disc(g, 42, 30, 26, '#FFD84A');
      g.save(); g.beginPath(); g.moveTo(24, 16); g.lineTo(62, 16); g.lineTo(56, 74); g.lineTo(30, 74); g.closePath(); g.fillStyle = 'rgba(255,255,255,.38)'; g.fill(); g.clip();
      const top = 74 - Math.min(1, u / 1.6) * 50; g.fillStyle = ramp(g, 0, 24, 0, 74, '#FFC21A', '#FF6A00'); g.fillRect(20, top, 46, 60); for (let i = 0; i < 6; i += 1) disc(g, 30 + ((i * 17) % 28), 72 - ((t * 9 + i * 9) % 46), 1.4, '#FFF2A0'); [[33, 30], [46, 34], [39, 44]].forEach(([x, y]) => { g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x, Math.max(top + 2, y), 8, 7); }); g.restore();
      g.strokeStyle = '#FF2E63'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(50, 40); g.lineTo(60, 4); g.lineTo(70, 2); g.stroke(); disc(g, 24, 18, 10, '#FF8A00'); disc(g, 24, 18, 8, '#FFD27A'); bloom(g, 24, 18, 8, 8, 0, '#FF9A1A', 0.55);
      mid(g, 'FRESH', 117, 16, 2, '#FFFFFF'); mid(g, 'JUICE', 117, 35, 3, '#063B4A'); mid(g, 'JUICE', 116, 34, 3, '#FFE04A'); mid(g, 'MANGO · ORANGE', 114, 64, 1, '#FFFFFF');
    }
  },
};

export default function RgbBoard({ panels, scene }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; const g = cv.getContext('2d'); const W = panels[0] * 32; const H = panels[1] * 16; const P = Math.max(4, Math.min(9, Math.round(900 / W)));
    cv.width = W * P; cv.height = H * P;
    const low = document.createElement('canvas'); low.width = W; low.height = H; const lg = low.getContext('2d');
    const dot = (fill) => { const c = document.createElement('canvas'); c.width = P; c.height = P; const x = c.getContext('2d'); x.fillStyle = fill; x.beginPath(); x.arc(P / 2, P / 2, P * 0.46, 0, TAU); x.fill(); return g.createPattern(c, 'repeat'); };
    const lit = dot('#000'); const off = dot('#1A1A1D');
    const paint = (t) => {
      lg.clearRect(0, 0, W, H); SCENES[scene](lg, W, H, t);
      g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = false; g.drawImage(low, 0, 0, cv.width, cv.height);
      g.globalCompositeOperation = 'destination-in'; g.fillStyle = lit; g.fillRect(0, 0, cv.width, cv.height);
      g.globalCompositeOperation = 'destination-over'; g.fillStyle = off; g.fillRect(0, 0, cv.width, cv.height);
    };
    if (scene === 'hindi' && document.fonts) document.fonts.load("700 13px 'Noto Deva'", 'नमस्ते').catch(() => {});
    paint(2.5); cv.parentElement.classList.add('is-live');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0; let last = 0; const t0 = performance.now() - 2500;
    const loop = (now) => { raf = requestAnimationFrame(loop); if (now - last < 48 || moving()) return; last = now; paint((now - t0) / 1000); };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="rgb" width={panels[0] * 32} height={panels[1] * 16} aria-hidden="true" />;
}
