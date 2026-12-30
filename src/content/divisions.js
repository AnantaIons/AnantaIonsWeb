/* The six divisions. One list drives the opening scene, the Ananta Universe,
   the capability plates, the menu, the footer and the structured data.
   deg     where the division sits around the ring on the 3D board
   planet  which surface the planet has (see components/planets.js)
   sectors the kinds of work it does; each is a sector on the planet */
const R = 3.05;
const at = (deg) => [R * Math.cos((deg * Math.PI) / 180), R * Math.sin((deg * Math.PI) / 180)];

const list = [
  {
    id: 'engineering', img: 'eng', route: '/engineering/', deg: 90, planet: 0,
    name: 'Ananta Engineering', short: 'Engineering',
    line: 'Electronics and firmware, from first sketch to a working product.',
    sectors: [
      ['Embedded systems', 'The complete small computer inside a product: processor, sensors, power and the code that ties them together.'],
      ['Firmware development', 'Bare-metal C, C++ and RTOS firmware. Drivers, communication, bootloaders and updates over the air.'],
      ['Electronics design', 'Circuit design, part selection, power supplies and board layout review, for boards that can be built and repaired.'],
      ['IoT and connected devices', 'Wi-Fi, Bluetooth, GSM, LoRa and wired links, with firmware that recovers by itself when the connection drops.'],
    ],
    alt: 'A processor on a black circuit board, with the ANANTA IONS ring inlaid in gold.',
  },
  {
    id: 'digital', img: 'dig', route: '/digital/', deg: 30, planet: 1,
    name: 'Ananta Digital', short: 'Digital',
    line: 'Websites, web apps and automation that carry the daily work of a business.',
    sectors: [
      ['Website development', 'Sites for companies, shops, schools and clinics. Fast on slow mobile data, readable by everyone, and set up so Google can find them.'],
      ['Web applications', 'Tools your team or customers log in to: listings, bookings, orders, records and dashboards.'],
      ['Digital experiences', 'Interactive pages people remember, like the board designer, the quantum lab and the universe on this site.'],
      ['Business automation', 'Enquiries, reminders, reports and data entry that run without someone doing them by hand.'],
    ],
    alt: 'A web page pulled apart into floating glass layers above a circuit board.',
  },
  {
    id: 'displays', img: 'dis', route: '/displays/', deg: -30, planet: 2,
    name: 'Ananta Displays', short: 'Displays',
    line: 'LED boards and the controllers that run them, made in India.',
    sectors: [
      ['LED display technology', 'Single-colour and full-colour boards, built and tested in India as one complete unit.'],
      ['Display controllers', 'We are developing our own controller, so a board can be updated from a phone or a browser.'],
      ['Digital signage', 'Shop fronts, token counters, notice boards and timings that change through the day.'],
      ['Custom display solutions', 'Unusual sizes, special messages and boards connected to sensors or your own software.'],
    ],
    alt: 'An LED matrix lit in amber, showing the ANANTA IONS ring.',
  },
  {
    id: 'design', img: 'des', route: '/design-studio/', deg: -90, planet: 3,
    name: 'Ananta Design Studio', short: 'Design Studio',
    line: 'How a product looks, how it feels in the hand, and how its screens behave.',
    sectors: [
      ['Product design', 'Enclosures, controls and materials for electronic products, designed around the board inside.'],
      ['UI and UX', 'Screens for websites, apps and devices. We draw them, build a working version and watch people use it.'],
      ['Branding', 'A name, a mark, colours and type that hold together on a sign, a phone and a product.'],
      ['Creative solutions', 'LED board layouts, posters, 3D visuals and motion. The 3D world on this site was made here.'],
    ],
    alt: 'A copper ribbon curling upward in a spiral on a white plinth.',
  },
  {
    id: 'components', img: 'com', route: '/shop/', deg: -150, planet: 4,
    name: 'Ananta Components', short: 'Components',
    line: 'Parts we use ourselves, for workshops, labs and classrooms.',
    sectors: [
      ['Electronic components', 'P10 LED modules, power supplies, cables, relays and GSM modules.'],
      ['Development boards', 'ESP32 and Arduino boards, and the ATtiny85 for small projects.'],
      ['Engineering resources', 'Complete parts lists for real builds, with guides on choosing the right part.'],
    ],
    alt: 'A copper-wound inductor, capacitors, resistors and a chip on a circuit board.',
  },
  {
    id: 'research', img: 'res', route: '/research/', deg: 150, planet: 5,
    name: 'Ananta Research', short: 'Research',
    line: 'Ideas we test before anyone asks for them.',
    sectors: [
      ['Advanced materials', 'What the next boards, displays and enclosures could be made of. An interest, not yet a running project.'],
      ['Experimental technologies', 'A language for quantum computing, and doorstep waste sorting. Both are at concept stage.'],
      ['Future product development', 'One controller for single-colour and full-colour displays. In development now.'],
    ],
    alt: 'A crystal lattice of gold and copper spheres above a circuit board.',
  },
];

export const divisions = list.map((d) => ({ ...d, pos: at(d.deg), items: d.sectors.map(([n]) => n) }));
export const divisionById = Object.fromEntries(divisions.map((d) => [d.id, d]));
