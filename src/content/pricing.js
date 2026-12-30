/* LED display starting prices — set by the owner on 2026-11-18.
   Per square foot of finished board, before GST. Change them here and every
   page (home, Displays, size calculator, shop) follows. */

/* mrp = regular price (ends in 999), price = the price on the site. The regular
   price is kept here for reference and is not shown.
   Battery = rechargeable lithium battery backup version. All per sq ft, before GST. */
export const PRICES = {
  single: { id: 'single', name: 'Single colour', mrp: 2999, price: 2499, backupMrp: 6999, backupPrice: 5999,
    body: 'Amber, red, white or green. Clear and bright for notices, offers, timings and token numbers.' },
  rgb: { id: 'rgb', name: 'Full colour (RGB)', mrp: 5999, price: 4999, backupMrp: 13999, backupPrice: 11999,
    body: 'Every colour, with logos and pictures. Made for shop fronts and advertising.' },
};
/* Battery-backup estimate in the size calculator. Internal only — never shown
   on the site. Smaller boards cost relatively more to back up, so the factor
   eases from 2.8 (small boards) to 2.4 (large boards); the per-sq-ft estimate
   never drops below the "from" price on the cards (2.4 × standard). */
export const backupFactor = (sqft) => {
  const t = Math.min(1, Math.max(0, (sqft - 4) / 36));
  return 2.8 - 0.4 * t;
};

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

export const PRICE_NOTE = 'Starting prices per square foot of finished board, GST and shipping extra. The final price depends on size, mounting and location, and we confirm it in writing before we build.';

export const PILLARS = [
  ['Quality you can see', 'Bright, even panels, a strong frame and neat wiring. Every board runs a full test before it leaves our workshop.'],
  ['Fast, real service', 'Quick quotes on WhatsApp, clear dates, and a real person to call when you need help.'],
  ['One complete system', 'Board, controller, power, mounting, phone and SMS updates, ready layouts and spare parts, and a website if you need one.'],
  ['Made your way', 'Any size, single colour or full colour, your text and layout, and the way of updating that suits you.'],
];

export const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* The Standard board — one fixed size for small shops, built in batches so it
   costs less to make. 5 × 5 P10 panels = 160 × 80 LEDs, 1.6 m × 0.8 m
   (5.25 × 2.62 ft), sold as "5 × 2.5 ft". Prices before GST. */
export const STANDARD = {
  name: 'Standard board',
  size: '5 × 2.5 ft',
  exact: '1.6 m × 0.8 m display (5.25 × 2.62 ft), 25 P10 panels, 160 × 80 LEDs',
  panels: [5, 5],
  single: { mrp: 34999, price: 29999 },
  rgb: { mrp: 69999, price: 59999 },
};

/* Two series, three sizes each, fixed prices before GST. P10 panels are
   320 × 160 mm. Jyoti (light) = single colour. Rangoli = full colour.
   Small boards carry the same controller, power and frame as big ones,
   so they cost more per sq ft. */
export const SIZES = {
  mini:  { label: 'Mini',  size: '3 × ½ ft',   exact: '0.96 × 0.16 m · 3 panels',  panels: [3, 1], use: 'Counter, door or reception.' },
  shop:  { label: 'Shop',  size: '6 × 1 ft',   exact: '1.92 × 0.32 m · 12 panels', panels: [6, 2], use: 'Above the shop front.' },
  max:   { label: 'Max',   size: '5 × 2.5 ft', exact: '1.6 × 0.8 m · 25 panels',   panels: [5, 5], use: 'Seen from across the road.' },
};
export const SERIES = [
  { id: 'jyoti', name: 'Jyoti', tag: 'Single colour series', body: 'Amber, red, white or green. Sharp, bright text for offers, timings and notices.',
    models: [
      { size: 'mini', mrp: 9999, price: 7999, demo: [{ text: 'OPEN 24X7 · ', size: 2, y: 1, effect: 'scroll', speed: 18 }] },
      { size: 'shop', mrp: 17999, price: 14999, demo: [{ text: 'GUPTA SWEETS', size: 2, y: 1 }, { text: 'FRESH JALEBI · HOT SAMOSA · ', size: 2, y: 17, effect: 'scroll', speed: 24 }] },
      { size: 'max', mrp: 34999, price: 29999, demo: [{ text: 'TOKEN', size: 3, y: 12 }, { text: 'NO 27', size: 4, y: 42 }] },
    ] },
  { id: 'rangoli', name: 'Rangoli', tag: 'Full colour series', body: 'Every colour, for your logo, pictures and offers that stand out.',
    models: [
      { size: 'mini', mrp: 15999, price: 12999, demo: [{ text: 'WELCOME · ', size: 2, y: 1, effect: 'scroll', speed: 18 }] },
      { size: 'shop', mrp: 32999, price: 27999, demo: [{ text: 'STYLE HUB', size: 2, y: 1 }, { text: 'NEW ARRIVALS · FESTIVE COLLECTION · ', size: 2, y: 17, effect: 'scroll', speed: 24 }] },
      { size: 'max', mrp: 69999, price: 59999, demo: [{ text: 'MEGA', size: 4, y: 10 }, { text: 'SALE', size: 4, y: 44 }] },
    ] },
];
export const FROM_PRICE = 7999;

/* The one price rule for a P10 board of any size (before GST), used by the size
   calculator, the ready layouts and the board designer.
   - A size that matches a ready-made board costs what that board costs.
   - Any other size is the per-sq-ft rate, but never less than the
     smallest ready-made board: every board needs a controller, supply and frame.
   Boards over 400 panels are quoted by hand (null). */
export const MAX_PANELS = 400;
export const readyMade = (kind) => SERIES[kind === 'rgb' ? 1 : 0].models
  .map((m) => ({ panels: SIZES[m.size].panels, price: m.price, name: `${SERIES[kind === 'rgb' ? 1 : 0].name} ${SIZES[m.size].label}` }));
export function boardPrice([across, down], kind = 'single', backup = false) {
  const sqft = (across * 320 * down * 160) / (304.8 * 304.8);
  if (across * down > MAX_PANELS) return { sqft, price: null, name: null };
  const ready = readyMade(kind);
  const same = ready.find((r) => r.panels[0] === across && r.panels[1] === down);
  const rate = Math.round((sqft * PRICES[kind].price * (backup ? backupFactor(sqft) : 1)) / 100) * 100 - 1;
  if (same && !backup) return { sqft, price: same.price, name: same.name };
  return { sqft, price: Math.max(rate, ready[0].price), name: null };
}
