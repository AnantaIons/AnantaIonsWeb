/* Single source of truth for the site's pages: routing, <head> metadata and
   structured data all derive from this list, so a page cannot drift out of
   the sitemap, the nav or its own canonical URL. */

/* Where the site is served. Your own domain, once it is in owner.js; until then
   GitHub's address. SITE_ORIGIN (set in the workflow) overrides both, so
   canonicals, social tags and the sitemap always name the real place.

   The host is lowercased. Hostnames are case-insensitive and every URL parser
   normalises them, so "https://AnantaIons.github.io" and the lowercase form are
   the same address: but they are not the same *string*, and a canonical is
   compared as a string. The GitHub Actions context hands back the account's
   display casing, so without this a canonical would be emitted mixed-case and
   read back lowercase from the DOM, which is both sloppy output and a false
   mismatch. Normalising once here fixes the emitted URL and the comparison. */
import { confirmed } from '../content/owner.js';

const RAW_ORIGIN =
  (typeof process !== 'undefined' && process.env && process.env.SITE_ORIGIN) ||
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_ORIGIN) ||
  (confirmed.domain ? `https://${confirmed.domain}` : 'https://anantaions.github.io');

export const ORIGIN = RAW_ORIGIN.replace(
  /^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^/?#]+)/,
  (_, scheme, host) => scheme.toLowerCase() + host.toLowerCase(),
).replace(/\/$/, '');

import { products } from '../content/catalogue.js';
import { articles } from '../content/journal.js';
import { policies } from '../content/policies.js';

export const pages = [
  {
    key: 'home', route: '/', file: 'index.html', component: 'Home',
    title: 'Ananta Ions | Research, electronics and software',
    description:
      'Bring us the problem with no answer. We research it, design the electronics, write the software, ' +
      'and hand you the answer.',
    priority: '1.0',
  },
  {
    key: 'explore', route: '/explore/', file: 'explore/index.html', component: 'UniversePage',
    title: 'Everything we do | Ananta Ions',
    description:
      'All our work on one map: engineering, research, websites, LED displays, design and ' +
      'components, and what is in each.',
    priority: '0.9',
  },
  {
    key: 'about', route: '/about/', file: 'about/index.html', component: 'About',
    title: 'About Ananta Ions | Who we are and what you get from us',
    description:
      'Hard problems are our work. Who does it, what you get from us, how to check us, ' +
      'and what the name Ananta means.',
    priority: '0.8',
  },
  {
    key: 'careers', route: '/careers/', file: 'careers/index.html', component: 'Careers',
    title: 'Internships and careers | Ananta Ions',
    description:
      'Open now: interns in software and in electronics, and subject matter experts. ' +
      'Show us something you made or solved.',
    priority: '0.7',
  },
  {
    key: 'design-studio', route: '/design-studio/', file: 'design-studio/index.html', component: 'DesignStudio',
    title: 'Ananta Design Studio: products, brands, 3D and print',
    description:
      'Products, logos, 3D pictures and print. Every picture on this site ' +
      'was made here.',
    priority: '0.8',
  },
  {
    key: 'research', route: '/research/', file: 'research/index.html', component: 'Research',
    title: 'Ananta Research: the possibilities of the future | Ananta Ions',
    description:
      'Unsolved problems of the body, the mind, medicine, language, energy, water and the earth, ' +
      'and where we have started.',
    priority: '0.8',
  },
  {
    key: 'chakra', route: '/research/chakra/', file: 'research/chakra/index.html', component: 'Chakra',
    title: 'Ananta Chakra: a bin that sorts as you throw | Ananta Ions',
    description:
      'An idea from Ananta Research: a doorstep bin that looks, weighs and sorts, a daily clean container, ' +
      'and what we still have to prove.',
    priority: '0.6',
  },
  {
    key: 'projects', route: '/projects/', file: 'projects/index.html', component: 'Projects',
    title: 'Projects on our bench | Ananta Ions',
    description:
      'A missed-call switch, a GPS school bell, a water guard, a factory monitor, a pump controller and a radio messenger, ' +
      'each with its block diagram and its true stage.',
    priority: '0.9',
  },
  {
    key: 'displays', route: '/displays/', file: 'displays/index.html', component: 'Displays',
    title: 'LED display boards, made in India | Ananta Ions',
    description:
      'LED notice boards and signs for shops, schools and colleges, with the price of every size ' +
      'on the page. Type the words on your phone and the board shows them.',
    priority: '1.0',
  },
  {
    key: 'engineering', route: '/engineering/', file: 'engineering/index.html', component: 'Engineering',
    title: 'Embedded engineering: firmware, IoT, electronics | Ananta Ions',
    description:
      'Firmware and circuits for machines that work alone. Take a controller apart, and read ' +
      'what went wrong on our own bench and how we fixed it.',
    priority: '0.9',
  },
  {
    key: 'journal', route: '/journal/', file: 'journal/index.html', component: 'Journal',
    title: 'Ananta Journal: electronics, firmware and websites | Ananta Ions',
    description:
      'Practical guides on LED board sizes, choosing between ESP32 and Arduino, and what a ' +
      'small-business website really needs.',
    priority: '0.7',
  },
  {
    key: 'digital', route: '/digital/', file: 'digital/index.html', component: 'Digital',
    title: 'Ananta Digital: websites, web apps and automation | Ananta Ions',
    description:
      'Websites, online shops and web applications, made for a phone first. Open one and use it. ' +
      'You keep the code and the domain.',
    priority: '0.9',
  },
  {
    key: 'learn', route: '/learn/', file: 'learn/index.html', component: 'Learn',
    title: 'Ananta Learning | Build real projects with a mentor',
    description:
      'Electronics, IoT and software projects to build yourself, with an engineer beside you. ' +
      'For college students and curious makers.',
    priority: '0.9',
  },
  {
    key: 'shop', route: '/shop/', file: 'shop/index.html', component: 'Shop',
    title: 'Components: ESP32, Arduino, GSM modules | Ananta Ions',
    description:
      'ESP32 and Arduino boards, microcontrollers, GSM and relay modules, the ones we build with. ' +
      'Order on WhatsApp, pickup or delivery.',
    priority: '0.9',
  },
  {
    key: 'start', route: '/start/', file: 'start/index.html', component: 'Start',
    title: 'Contact | Ananta Ions',
    description:
      'Contact Ananta Ions by WhatsApp, phone or email about LED displays, ' +
      'websites, components or a mentor for your project.',
    priority: '0.8',
  },
  {
    key: 'notfound', route: '/404.html', file: '404.html', component: 'NotFound',
    title: 'Page not found | Ananta Ions',
    description:
      'That page is not here. Routes back to the Ananta Ions LED displays, websites, ' +
      'learning, shop and contact pages.',
    priority: '0.0',
    // Not a destination: kept out of the sitemap and marked noindex.
    indexable: false,
  },
  ...(confirmed.policiesApproved ? policies : []).map((p) => ({
    key: p.key, entry: 'policy', route: p.route, file: `${p.key}/index.html`, component: 'Policy', props: { id: p.key },
    title: `${p.name} | Ananta Ions`, description: p.description, priority: '0.4',
  })),
  ...products.map((p) => ({
    key: `product-${p.id}`, entry: 'product', route: `/shop/${p.id}/`, file: `shop/${p.id}/index.html`,
    component: 'Product', props: { id: p.id },
    title: `${p.name} | Ananta Components`.slice(0, 70),
    description: `${p.short} Specifications, documents and quote on WhatsApp from Ananta Ions.`.slice(0, 160),
    priority: '0.6',
  })),
  ...articles.map((a) => ({
    key: `article-${a.slug}`, entry: 'article', route: `/journal/${a.slug}/`, file: `journal/${a.slug}/index.html`,
    component: 'Article', props: { slug: a.slug },
    title: `${a.title} | Ananta Journal`.slice(0, 70),
    description: a.dek.slice(0, 160),
    priority: '0.6',
  })),
];

export const pageByKey = (key) => pages.find((p) => p.key === key);
