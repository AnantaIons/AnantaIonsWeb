/* The six divisions. One list drives the planets, the page openings, the
   About page and the structured data. The header, the home page and the footer
   lead with four of them: see `main` at the end.
   deg     where the division sits around the ring on the 3D board
   planet  which surface the planet has (see components/planets.js)
   sectors the kinds of work it does; each is a sector on the planet
   tone    its pigment: turmeric, indigo, vermilion, rose, copper or neem green
   links   its own menu, shown under the header on every page that belongs to it
   also    other pages that belong to it */
const R = 3.05;
const at = (deg) => [R * Math.cos((deg * Math.PI) / 180), R * Math.sin((deg * Math.PI) / 180)];

const list = [
  {
    id: 'engineering', img: 'eng', route: '/engineering/', tone: 'haldi', deg: 90, planet: 0,
    also: ['/projects/'], links: [['What we do', '/engineering/#what'], ['Projects', '/projects/'], ['Inside a controller', '/engineering/#board'], ['Notebook', '/engineering/#notebook'], ['How it goes', '/engineering/#how']],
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
    links: [['What we make', '/digital/#what'], ['Our work', '/digital/#work'], ['Try a demo', '/digital/#experience'], ['What you get', '/digital/#get'], ['How it goes', '/digital/#how']],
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
    links: [['See it at work', '/displays/#uses'], ['Boards and prices', '/displays/#boards'], ['Solutions', '/displays/#solutions'], ['What you get', '/displays/#inside'], ['Try a demo', '/displays/#projects'], ['How to order', '/displays/#order'], ['Design your board', '/displays/#studio']],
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
    links: [['What we do', '/design-studio/#what'], ['Our logo', '/design-studio/#mark'], ['Our work', '/design-studio/#work'], ['How it goes', '/design-studio/#how']],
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
    links: [['All parts', '/shop/#catalogue'], ['Kits', '/shop/#kits'], ['How to order', '/shop/#how'], ['LED parts', '/displays/#parts']],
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
    links: [['The four questions', '/research/#programmes'], ['What next', '/research/#next']],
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

/* One brand, several companies (owner, 31 Dec 2026). Every kind of work stands
   like a company of its own under the Ananta Ions name: its own name, colour
   and menu (Masthead, Layout). Learning is one of them without being a
   division. The home page tells only the brand. */
export const companies = [...divisions,
  { id: 'next', route: '/learn/', tone: 'neem', name: 'Ananta Learning', links: [['Mentorship', '/learn/#mentorship'], ['Projects to build', '/learn/#projects'], ['How it works', '/learn/#how']] }];
export const companyOf = (route = '') => companies.find((c) => [c.route, ...(c.also || [])].some((r) => route.startsWith(r)));

/* What the company leads with (owner, 31 Dec 2026): "a technology, research,
   service company that works for excellence and hardest challenges". The same
   four, in the same order, in the header, on the home page and in the footer:
   engineering, research, websites, and LED boards last, because the brand is
   not an LED company. The other pages stay where they are and are reached from
   the footer, About and Explore.
   `deg` is where each planet starts when there are only four. */
export const main = [['engineering', 'Engineering', 14], ['research', 'Research', 108], ['digital', 'Websites', 196], ['displays', 'LED Boards', -74]]
  .map(([id, label, deg]) => ({ ...divisionById[id], short: label, deg }));
