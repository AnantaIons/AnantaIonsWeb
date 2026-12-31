/* LED display prices, before GST. Set by the owner on 2026-12-30.

   ONE RULE for every board on the site (boardPrice below):
     a fixed amount for the controller and power supply
     + area of the board x rate per sq ft, and never less than the smallest order.
   The fixed amount is spread over the board, so a bigger board costs less per
   sq ft. Change a number here and the design studio, ready boards, ready
   layouts, display solutions, shop and llms.txt all follow. */
export const PRICES = {
  single: { id: 'single', name: 'Single colour', price: 1500, base: 1800, smallest: 5199,
    body: 'Amber, red, white or green. Clear and bright for notices, offers, timings and token numbers.' },
  rgb: { id: 'rgb', name: 'Full colour', price: 3150, base: 2400, smallest: 7999,
    body: 'Every colour, with logos and pictures. Made for shop fronts and advertising.' },
};
/* Shown above our board prices while the company is launching; set to '' when
   that is over. */
export const PRICE_LABEL = 'Launch price';

/* The price this site really asked from 22 Nov to 30 Dec 2026 (git history,
   88f3bca to 7192fe3): six ready boards had a fixed price, and the size
   calculator quoted every other size by the exact area at `rate`. Shown crossed
   out beside the new price, with that date, and hidden by itself after `show`.
   Never put a price here that was not really asked: that is misleading pricing
   (Consumer Protection Act 2019, 2(47)). Boards with battery show none. */
export const EARLIER = { from: '22 Nov', till: '30 Dec 2026', show: '2027-06-30', rate: { single: 2499, rgb: 4999 },
  single: { '3x1': 7999, '6x2': 14999, '5x5': 29999 }, rgb: { '3x1': 12999, '6x2': 27999, '5x5': 59999 } };
export function earlier([across, down], kind, now) {
  const exact = (across * 320 * down * 160) / (304.8 * 304.8);
  const was = EARLIER[kind][`${across}x${down}`] || Math.round((exact * EARLIER.rate[kind]) / 100) * 100 - 1;
  return now && was > now ? { was, less: Math.round((1 - now / was) * 100) } : null;
}

/* Lithium battery backup adds its own rate per sq ft times a share: 1.8 on small
   boards, easing to 1.4 on large ones. It is a price rule only: no battery size
   and no running time stand behind it yet. Pages always show it as a sum:
   board + battery = total (see withBattery). */
export const BATTERY = { small: 1.8, large: 1.4, from: 4, to: 40, single: 1800, rgb: 3600 };
const batteryShare = (sqft) => BATTERY.small - (BATTERY.small - BATTERY.large) * Math.min(1, Math.max(0, (sqft - BATTERY.from) / (BATTERY.to - BATTERY.from)));

export const INCLUDED = [
  'The complete board, ready to use',
  'P10 panels, controller, cables and power supply',
  'Case and body, finished and ready to mount',
  'Full test in our workshop before delivery',
  'Set-up, and we show you how to change the message',
  'Help on call and WhatsApp after installation',
  'Warranty on every component: panels, controller, power supply and battery',
];

export const FEATURES = [
  ['Auto-brightness', 'Full brightness in sunlight, softer at night. Comfortable to read, and it saves power.'],
  ['Set up your way', 'Wi-Fi, over the internet from anywhere, USB or Bluetooth (BLE).'],
  ['Software included', 'Change messages yourself. We keep the software updated and help when you need it.'],
  ['Warranty', 'Covers the panels, controller, power supply and battery.'],
  ['Battery option', 'Rechargeable lithium battery backup for places with power cuts, covered by warranty.'],
  ['Shipping across India', 'Packed safely and shipped anywhere in India. Ask us about installation in your city.'],
];

export const PRICE_NOTE = 'Starting prices, GST and shipping extra. The final price depends on size, mounting and location, and we confirm it in writing before we build.';

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* SIZES: every board is made of whole panels, and one panel counts as 1 ft wide
   and 0.5 ft high. So a board is always a multiple of 1 × 0.5 ft, written width
   first, and there are no in-between sizes. (The panel itself is 320 × 160 mm.) */
export const PANEL_FT = [1, 0.5];
export const feet = ([across, down]) => [across * PANEL_FT[0], down * PANEL_FT[1]];
export const sizeText = (panels) => `${feet(panels).join(' × ')} ft`;

/* Two series, three sizes each.
   Jyoti (light) = single colour. Rangoli = full colour. */
export const SIZES = {
  mini:  { label: 'Mini',  panels: [3, 1], use: 'Counter, door or reception.' },
  shop:  { label: 'Shop',  panels: [6, 2], use: 'Above the shop front.' },
  max:   { label: 'Max',   panels: [5, 5], use: 'Seen from across the road.' },
};
export const SERIES = [
  { id: 'jyoti', kind: 'single', name: 'Jyoti', tag: 'Single colour series', body: 'Amber, red, white or green. Sharp, bright text for offers, timings and notices.',
    models: [
      { size: 'mini', demo: [{ text: 'OPEN 24X7 · ', size: 2, y: 1, effect: 'scroll', speed: 18 }] },
      { size: 'shop', demo: [{ text: 'GUPTA SWEETS', size: 2, y: 1 }, { text: 'FRESH JALEBI · HOT SAMOSA · ', size: 2, y: 17, effect: 'scroll', speed: 24 }] },
      { size: 'max', demo: [{ text: 'TOKEN', size: 3, y: 12 }, { text: 'NO 27', size: 4, y: 42 }] },
    ] },
  { id: 'rangoli', kind: 'rgb', name: 'Rangoli', tag: 'Full colour series', body: 'Every colour, for your logo, pictures and offers that stand out.',
    /* Moving colour pictures: components/RgbBoard.jsx. `demo` shows until it starts. */
    models: [
      { size: 'mini', demo: [{ text: 'WELCOME', size: 2, y: 1, colour: 'a' }] },
      { size: 'shop', demo: [{ text: 'STYLE HUB', size: 2, y: 1, colour: 'a' }, { text: 'NEW KURTAS', size: 1, y: 21, colour: 'g' }] },
      { size: 'max', demo: [{ text: 'MEGA', size: 4, y: 10, colour: 'r' }, { text: 'SALE', size: 4, y: 44, colour: 'a' }] },
    ] },
];

/* Boards over MAX_PANELS are quoted by hand (price: null). */
export const MAX_PANELS = 400;
export const readyMade = (kind) => {
  const se = SERIES.find((x) => x.kind === kind);
  return se.models.map((m) => ({ panels: SIZES[m.size].panels, name: `${se.name} ${SIZES[m.size].label}` }));
};
export function boardPrice([across, down], kind = 'single', backup = false) {
  const P = PRICES[kind];
  const [w, h] = feet([across, down]); const sqft = w * h;
  const name = readyMade(kind).find((r) => r.panels[0] === across && r.panels[1] === down)?.name || null;
  if (across * down > MAX_PANELS) return { sqft, price: null, name, smallest: false, perSqft: null };
  const board = P.base + sqft * P.price;
  const total = Math.max(board, P.smallest) + (backup ? sqft * BATTERY[kind] * batteryShare(sqft) : 0);
  const price = Math.round(total / 100) * 100 - 1;
  return { sqft, price, name, smallest: board < P.smallest, perSqft: Math.round(price / sqft) };
}

/* The three numbers of a board with battery. They always add up exactly. */
export function withBattery(panels, kind = 'single') {
  const board = boardPrice(panels, kind).price; const total = boardPrice(panels, kind, true).price;
  return total ? { board, battery: total - board, total } : null;
}
export const batterySum = (panels, kind) => {
  const s = withBattery(panels, kind);
  return s && `board ${inr(s.board)} + battery ${inr(s.battery)} = ${inr(s.total)}`;
};
