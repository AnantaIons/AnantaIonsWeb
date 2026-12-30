/* LED display prices, before GST. Set by the owner on 2026-12-30.

   ONE RULE for every board on the site (boardPrice below):
     area of the board x rate per sq ft, and never less than the smallest order.
   Change a number here and the design studio, ready boards, ready layouts,
   display solutions, shop and llms.txt all follow. */
export const PRICES = {
  single: { id: 'single', name: 'Single colour', price: 1800, smallest: 7999,
    body: 'Amber, red, white or green. Clear and bright for notices, offers, timings and token numbers.' },
  rgb: { id: 'rgb', name: 'Full colour', price: 3600, smallest: 12999,
    body: 'Every colour, with logos and pictures. Made for shop fronts and advertising.' },
};
/* Lithium battery backup adds a share of the area price: 1.8 times on small
   boards, easing to 1.4 times on large ones. Internal, not shown on the site. */
export const BATTERY = { small: 1.8, large: 1.4, from: 4, to: 40 };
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
  ['Set up your way', 'Wi-Fi, over the internet from anywhere, USB, Bluetooth (BLE) or SMS.'],
  ['Software included', 'Change messages yourself. We keep the software updated and help when you need it.'],
  ['Warranty', 'Covers the panels, controller, power supply and battery.'],
  ['Battery option', 'Rechargeable lithium battery backup for places with power cuts, covered by warranty.'],
  ['Shipping across India', 'Packed safely and shipped anywhere in India. Ask us about installation in your city.'],
];

export const PRICE_NOTE = 'Starting prices, GST and shipping extra. The final price depends on size, mounting and location, and we confirm it in writing before we build.';

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* Two series, three sizes each. P10 panels are 320 × 160 mm.
   Jyoti (light) = single colour. Rangoli = full colour. */
export const SIZES = {
  mini:  { label: 'Mini',  size: '3 × ½ ft',   exact: '0.96 × 0.16 m · 3 panels',  panels: [3, 1], use: 'Counter, door or reception.' },
  shop:  { label: 'Shop',  size: '6 × 1 ft',   exact: '1.92 × 0.32 m · 12 panels', panels: [6, 2], use: 'Above the shop front.' },
  max:   { label: 'Max',   size: '5 × 2.5 ft', exact: '1.6 × 0.8 m · 25 panels',   panels: [5, 5], use: 'Seen from across the road.' },
};
export const SERIES = [
  { id: 'jyoti', kind: 'single', name: 'Jyoti', tag: 'Single colour series', body: 'Amber, red, white or green. Sharp, bright text for offers, timings and notices.',
    models: [
      { size: 'mini', demo: [{ text: 'OPEN 24X7 · ', size: 2, y: 1, effect: 'scroll', speed: 18 }] },
      { size: 'shop', demo: [{ text: 'GUPTA SWEETS', size: 2, y: 1 }, { text: 'FRESH JALEBI · HOT SAMOSA · ', size: 2, y: 17, effect: 'scroll', speed: 24 }] },
      { size: 'max', demo: [{ text: 'TOKEN', size: 3, y: 12 }, { text: 'NO 27', size: 4, y: 42 }] },
    ] },
  { id: 'rangoli', kind: 'rgb', name: 'Rangoli', tag: 'Full colour series', body: 'Every colour, for your logo, pictures and offers that stand out.',
    models: [
      { size: 'mini', demo: [{ text: 'WELCOME · ', size: 2, y: 1, effect: 'scroll', speed: 18 }] },
      { size: 'shop', demo: [{ text: 'STYLE HUB', size: 2, y: 1 }, { text: 'NEW ARRIVALS · FESTIVE COLLECTION · ', size: 2, y: 17, effect: 'scroll', speed: 24 }] },
      { size: 'max', demo: [{ text: 'MEGA', size: 4, y: 10 }, { text: 'SALE', size: 4, y: 44 }] },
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
  const sqft = (across * 320 * down * 160) / (304.8 * 304.8);
  const name = readyMade(kind).find((r) => r.panels[0] === across && r.panels[1] === down)?.name || null;
  if (across * down > MAX_PANELS) return { sqft, price: null, name, smallest: false };
  const area = sqft * P.price;
  const total = Math.max(area, P.smallest) + (backup ? area * batteryShare(sqft) : 0);
  return { sqft, price: Math.round(total / 100) * 100 - 1, name, smallest: area < P.smallest };
}
