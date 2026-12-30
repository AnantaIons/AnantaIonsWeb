/* Single source of truth for the site's pages: routing, <head> metadata and
   structured data all derive from this list, so a page cannot drift out of
   the sitemap, the nav or its own canonical URL. */

/* The production domain. SITE_ORIGIN overrides it so a preview deployment
   (GitHub Pages) emits canonicals, Open Graph URLs and a sitemap that point at
   where it is actually served, rather than at a domain that is not live yet.

   The host is lowercased. Hostnames are case-insensitive and every URL parser
   normalises them, so "https://AnantaIons.github.io" and the lowercase form are
   the same address — but they are not the same *string*, and a canonical is
   compared as a string. The GitHub Actions context hands back the account's
   display casing, so without this a canonical would be emitted mixed-case and
   read back lowercase from the DOM, which is both sloppy output and a false
   mismatch. Normalising once here fixes the emitted URL and the comparison. */
const RAW_ORIGIN =
  (typeof process !== 'undefined' && process.env && process.env.SITE_ORIGIN) ||
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_ORIGIN) ||
  'https://anantaions.com';

export const ORIGIN = RAW_ORIGIN.replace(
  /^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)([^/?#]+)/,
  (_, scheme, host) => scheme.toLowerCase() + host.toLowerCase(),
).replace(/\/$/, '');

import { products } from '../content/catalogue.js';
import { articles } from '../content/journal.js';

export const pages = [
  {
    key: 'home', route: '/', file: 'index.html', component: 'Home',
    title: 'ANANTA IONS | Engineering beyond the ordinary',
    description:
      'A technology and engineering company from India. Electronics, firmware, LED displays, ' +
      'software, design and research under one roof.',
    priority: '1.0',
  },
  {
    key: 'universe', route: '/universe/', file: 'universe/index.html', component: 'UniversePage',
    title: 'Ananta Universe: six divisions, one company | ANANTA IONS',
    description:
      'Explore ANANTA IONS as a universe. Six planets for engineering, digital, displays, design, ' +
      'components and research, each with its own sectors of work.',
    priority: '0.9',
  },
  {
    key: 'about', route: '/about/', file: 'about/index.html', component: 'About',
    title: 'About ANANTA IONS | Vision, mission and philosophy',
    description:
      'ANANTA IONS is a technology and engineering company from India, building products, ' +
      'systems and experiences for tomorrow. Our vision, mission and beliefs.',
    priority: '0.8',
  },
  {
    key: 'design-studio', route: '/design-studio/', file: 'design-studio/index.html', component: 'DesignStudio',
    title: 'Ananta Design Studio: product, interface and brand design',
    description:
      'Product design, UI and UX, branding and creative work from ANANTA IONS, by ' +
      'people who also build the products.',
    priority: '0.8',
  },
  {
    key: 'research', route: '/research/', file: 'research/index.html', component: 'Research',
    title: 'Ananta Research: displays, recycling, quantum | ANANTA IONS',
    description:
      'Early research programmes at ANANTA IONS: doorstep waste sorting, a language for quantum ' +
      'computing, human longevity and display technology.',
    priority: '0.8',
  },
  {
    key: 'projects', route: '/projects/', file: 'projects/index.html', component: 'Projects',
    title: 'Projects: inside Ananta Labs | ANANTA IONS',
    description:
      'Real ANANTA IONS projects with working demonstrations: LED display networks, SMS notice ' +
      'boards, a factory climate monitor and a GSM remote switch.',
    priority: '0.9',
  },
  {
    key: 'displays', route: '/displays/', file: 'displays/index.html', component: 'Displays',
    title: 'LED display boards, made in India | ANANTA IONS',
    description:
      'Custom LED notice boards and scrolling displays for schools, colleges, shops and ' +
      'offices, updated by SMS or Wi-Fi. Try the live demo.',
    priority: '1.0',
  },
  {
    key: 'led-templates', route: '/displays/templates/', file: 'displays/templates/index.html', component: 'BoardGallery',
    title: 'LED design studio — designer and board layouts | ANANTA IONS',
    description:
      'Design your LED board: a full-colour designer for any board size, single-colour layouts ' +
      'for notices, offers and tokens, and a quick notice preview.',
    priority: '0.9',
  },
  {
    key: 'engineering', route: '/engineering/', file: 'engineering/index.html', component: 'Engineering',
    title: 'Embedded engineering — firmware, IoT, electronics | ANANTA IONS',
    description:
      'Embedded firmware, IoT connectivity, electronics and product development, made in India. ' +
      'Explore an interactive circuit board and the systems we have built.',
    priority: '0.9',
  },
  {
    key: 'journal', route: '/journal/', file: 'journal/index.html', component: 'Journal',
    title: 'Ananta Journal — LED displays, electronics and websites | ANANTA IONS',
    description:
      'Practical guides on LED board sizes, choosing between ESP32 and Arduino, and what a ' +
      'small-business website really needs.',
    priority: '0.7',
  },
  {
    key: 'digital', route: '/digital/', file: 'digital/index.html', component: 'Digital',
    title: 'Ananta Digital: websites, web apps and automation | ANANTA IONS',
    description:
      'Fast, mobile-friendly websites with WhatsApp and call buttons, set up on your own ' +
      'domain. Built by ANANTA IONS.',
    priority: '0.9',
  },
  {
    key: 'college-projects', route: '/college-projects/', file: 'college-projects/index.html', component: 'CollegeProjects',
    title: 'College projects — electronics, IoT, LED displays | ANANTA IONS',
    description:
      'Final-year and mini projects that work: hardware, source code and viva support. ' +
      '10% student discount. ANANTA IONS.',
    priority: '0.9',
  },
  {
    key: 'shop', route: '/shop/', file: 'shop/index.html', component: 'Shop',
    title: 'Components — P10 LED modules, ESP32, Arduino | ANANTA IONS',
    description:
      'P10 LED modules, LED power supplies, ESP32 and Arduino boards and GSM modules. ' +
      'Order on WhatsApp, pickup or delivery.',
    priority: '0.9',
  },
  {
    key: 'start', route: '/start/', file: 'start/index.html', component: 'Start',
    title: 'Contact | ANANTA IONS',
    description:
      'Contact ANANTA IONS by WhatsApp, phone or email about LED displays, ' +
      'websites, college projects or components.',
    priority: '0.8',
  },
  {
    key: 'notfound', route: '/404.html', file: '404.html', component: 'NotFound',
    title: 'Page not found | ANANTA IONS',
    description:
      'That page is not here. Routes back to the ANANTA IONS LED displays, websites, ' +
      'college projects, shop and contact page.',
    priority: '0.0',
    // Not a destination: kept out of the sitemap and marked noindex.
    indexable: false,
  },
  ...products.map((p) => ({
    key: `product-${p.id}`, entry: 'product', route: `/shop/${p.id}/`, file: `shop/${p.id}/index.html`,
    component: 'Product', props: { id: p.id },
    title: `${p.name} | Ananta Components`.slice(0, 70),
    description: `${p.short} Specifications, documents and quote on WhatsApp from ANANTA IONS.`.slice(0, 160),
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
