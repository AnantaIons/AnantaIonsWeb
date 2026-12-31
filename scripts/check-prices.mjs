/* Reads the finished pages and works every board price out again. Any price
   that is not what boardPrice() gives, or any rupee amount on the Displays page
   that does not come from the price rule, stops the build. */
import { readFile, readdir } from 'node:fs/promises';
import { boardPrice, inr, withBattery, PRICES, SERIES, SIZES } from '../src/content/pricing.js';
import { templates } from '../src/content/templates.js';
import { solutions } from '../src/content/solutions.js';
const html = await readFile('dist/displays/index.html', 'utf8');
const bad = []; const seen = new Set(); let n = 0;
const rule = (key) => { const [size, kind, b] = key.split('|'); return inr(boardPrice(size.split('x').map(Number), kind, b === '1').price); };
for (const [, key, shown] of html.matchAll(/data-board="([^"]+)"[^>]*>([^<]+)</g)) { n += 1; seen.add(key); if (shown !== rule(key)) bad.push(`${key} shows ${shown}, the rule says ${rule(key)}`); }
const want = [...SERIES.flatMap((s) => s.models.map((m) => [SIZES[m.size].panels, s.kind, 0])), ...templates.map((t) => [t.panels, 'single', 0]), ...solutions.filter((s) => s.size).map((s) => [s.size, s.kind, s.battery ? 1 : 0])].map(([p, k, b]) => `${p.join('x')}|${k}|${b}`);
want.filter((k) => !seen.has(k)).forEach((k) => bad.push(`${k} has no price on the page`));
const fair = new Set([...want.map(rule), ...[...seen].map(rule), ...[...seen].map((k) => { const [z, kind, b] = k.split('|'); return inr(boardPrice(z.split('x').map(Number), kind, b === '1').perSqft); }), ...Object.values(PRICES).flatMap((p) => [inr(p.price), inr(p.base), inr(p.smallest)])]);
for (const [, k, shown] of html.matchAll(/data-battery="([^"]+)"[^>]*>([^<]+)</g)) { const [z, kind] = k.split('|'); const s = withBattery(z.split('x').map(Number), kind); if (shown !== inr(s.battery) || s.board + s.battery !== s.total) bad.push(`battery price of ${k} shows ${shown}, the rule says ${inr(s.battery)}`); fair.add(inr(s.battery)); }
const text = decodeURIComponent(html.replace(/<[^>]*data-own[^>]*>[^<]*</g, '<').replace(/%(?![0-9A-Fa-f]{2})/g, '%25')); for (const [a] of text.matchAll(/₹[\d,]+\d/g)) if (!fair.has(a)) bad.push(`${a} on the page is not from the price rule`);
const studio = await readFile('dist/display-designer.html', 'utf8'); const R = JSON.parse(studio.match(/const RATES = (?:\/\*RATES\*\/)?(\{.*?\})(?:\/\*END\*\/)?;/)[1]);
for (const k of ['single', 'rgb']) if (R[k].rate !== PRICES[k].price || R[k].base !== PRICES[k].base || R[k].smallest !== PRICES[k].smallest) bad.push(`the studio uses other ${k} rates`);
/* The six ready boards, as the owner fixed them. A change here needs his yes. */
const FIXED = { jyoti: { mini: 5199, shop: 10799, max: 20599 }, rangoli: { mini: 7999, shop: 21299, max: 41799 } };
for (const se of SERIES) for (const m of se.models) { const now = boardPrice(SIZES[m.size].panels, se.kind).price; if (now !== FIXED[se.id][m.size]) bad.push(`${se.name} ${SIZES[m.size].label} is ${inr(now)}, the owner fixed it at ${inr(FIXED[se.id][m.size])}`); }
/* One price only: nothing crossed out, no old price, no "less than". */
const files = (await readdir('dist', { recursive: true })).filter((f) => /\.(html|md|txt)$/.test(f) && !f.startsWith('demos'));
for (const f of files) { const s = await readFile(`dist/${f}`, 'utf8'); for (const w of [/<s[ >]/, /data-was/, /Launch price/i, /Earlier price/i, /less than till/i, /crossed-out price/i, /regular price/i]) if (w.test(s)) bad.push(`${f} still has ${w}`); }
if (bad.length) { console.error('prices: ' + [...new Set(bad)].join('\nprices: ')); process.exit(1); }
console.log(`prices: ${n} board prices on the Displays page match the rule`);
