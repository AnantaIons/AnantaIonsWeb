/* The six divisions. One list drives the planets, the page openings, the
   About page and the structured data. The header, the home page and the footer
   lead with three of them: see `main` at the end.
   deg     where the division sits around the ring on the 3D board
   planet  which surface the planet has (see components/planets.js)
   sectors the kinds of work it does; each is a sector on the planet
   tone    its pigment: turmeric, indigo, vermilion, rose, copper or neem green */
const R = 3.05;
const at = (deg) => [R * Math.cos((deg * Math.PI) / 180), R * Math.sin((deg * Math.PI) / 180)];

const list = [
  {
    id: 'engineering', img: 'eng', route: '/engineering/', tone: 'haldi', deg: 90, planet: 0,
    name: 'Ananta Engineering', short: 'Engineering',
    line: 'Firmware and circuits for small machines that work alone.',
    sectors: [
      ['Embedded systems', 'The small computer inside a product. A pump in a field, a board on a wall, a sensor on a shop floor: machines that nobody is watching.'],
      ['Firmware development', 'C and C++, with or without an operating system. The code is yours when we finish, with notes on how it works and what it cannot do.'],
      ['Electronics design', 'Circuits, parts and power supplies. We check that a part can still be bought before we design it in.'],
      ['IoT and connected devices', 'Wi-Fi, Bluetooth, GSM and LoRa. When the network drops, the machine carries on and joins again by itself.'],
    ],
    alt: 'A processor on a matte circuit board, with the Ananta Ions ring inlaid in gold.',
  },
  {
    id: 'digital', img: 'dig', route: '/digital/', tone: 'neel', deg: 30, planet: 1,
    name: 'Ananta Digital', short: 'Digital',
    line: 'Websites, and the tools behind them that your own people can run.',
    sectors: [
      ['Website development', 'For shops, schools, clinics and property. Made first for a phone on slow data, because that is how most people will open it.'],
      ['Web applications', 'Logins, listings, orders and records. A saree shop we built, now on trial. The owner can add sarees, set prices and upload photos without calling us.'],
      ['UI and UX', 'You see every screen before we write the code behind it, and you can say no.'],
      ['Business automation', 'Enquiries that arrive on WhatsApp already filled in. Reminders and reports that send themselves.'],
    ],
    alt: 'A web page pulled apart into floating glass layers above a circuit board.',
  },
  {
    id: 'displays', img: 'dis', route: '/displays/', tone: 'sindoor', deg: -30, planet: 2,
    name: 'Ananta Displays', short: 'Displays',
    line: 'LED boards for shops and schools, with the price on the page.',
    sectors: [
      ['LED display technology', 'Single colour for clear text, full colour for logos and pictures. Each board leaves us built, tested and ready to hang.'],
      ['Display controllers', 'We are developing our own, so that every board on a campus can be changed from one browser. It is not finished yet.'],
      ['Digital signage', 'Shop fronts, token counters, notice boards, and rates that change every morning.'],
      ['Custom display solutions', 'Boards that listen to a sensor, an SMS or your own software.'],
    ],
    alt: 'An LED matrix lit in amber, showing the Ananta Ions ring.',
  },
  {
    id: 'design', img: 'des', route: '/design-studio/', tone: 'gulal', deg: -90, planet: 3,
    name: 'Ananta Design Studio', short: 'Design Studio',
    line: 'Products, logos, 3D pictures and print.',
    sectors: [
      ['Product design', 'The case, the buttons and the material, drawn around the circuit board that has to fit inside.'],
      ['Branding', 'A name, a mark, colours and lettering that still work painted on a wall or printed 2 cm wide.'],
      ['3D and motion', 'Pictures of a product before it exists. The 3D pictures on this site are all ours.'],
      ['Graphics and print', 'Posters, labels, cards and brochures, as files your printer can use straight away.'],
    ],
    alt: 'A copper ribbon curling upward in a spiral on a white plinth.',
  },
  {
    id: 'components', img: 'com', route: '/shop/', tone: 'tamba', deg: -150, planet: 4,
    name: 'Ananta Components', short: 'Components',
    line: 'The same parts we build with.',
    sectors: [
      ['Electronic components', 'Microcontrollers, GSM modules, relays and what goes around them.'],
      ['Development boards', 'ESP32 and Arduino boards, and the ATtiny85 for very small jobs.'],
      ['Engineering resources', 'Complete parts lists for things we have built, so nothing is missing when you sit down to solder.'],
    ],
    alt: 'A copper-wound inductor, capacitors, resistors and a chip on a circuit board.',
  },
  {
    id: 'research', img: 'res', route: '/research/', tone: 'neem', deg: 150, planet: 5,
    name: 'Ananta Research', short: 'Research',
    line: 'Four questions we cannot answer yet.',
    sectors: [
      ['Artificial body parts', 'A hand that can feel what it holds. An idea so far, nothing built.'],
      ['Personal AI assistant', 'One that lives in your house and keeps what it hears there. An idea so far.'],
      ['New medicine', 'Asking a computer which medicine is worth testing next. Doctors and laboratories decide, not us. An idea so far.'],
      ['Waste to resource', 'A bin at your door that sorts for you. We have drawn it in 3D, not built it.'],
      ['Advanced materials', 'What the next boards and cases could be made of. An interest, not a project.'],
    ],
    alt: 'A crystal lattice of gold and copper spheres above a circuit board.',
  },
];

export const divisions = list.map((d) => ({ ...d, pos: at(d.deg), items: d.sectors.map(([n]) => n) }));
export const divisionById = Object.fromEntries(divisions.map((d) => [d.id, d]));

/* What the company leads with (owner, 31 Dec 2026): these names, in this order,
   in the header, on the home page and in the footer. The other pages stay
   where they are and are reached from the footer, About and Explore. `deg` is
   where each planet starts when there are only three. */
export const main = [['displays', 'LED Boards', 14], ['digital', 'Websites', 134], ['engineering', 'Engineering', -106]]
  .map(([id, label, deg]) => ({ ...divisionById[id], name: label, short: label, deg }));
