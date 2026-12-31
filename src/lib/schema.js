/* JSON-LD. Machine readers get the same facts as human readers, and no facts
   the human page does not also state. Nothing unverified is emitted here —
   placeholder projects are deliberately NOT published as structured data,
   because schema.org output is exactly where an unverified claim would travel
   furthest. */

import { ORIGIN } from './pages.js';
import { path } from './paths.js';
import { contact, site } from '../content/site.js';
import { confirmed } from '../content/owner.js';

/* Absolute URL for an internal route, carrying the deploy prefix. Structured
   data is where a wrong URL travels furthest — it is what search engines and
   other machines resolve — so these go through the same path() every visible
   link uses, rather than being pasted onto ORIGIN directly. */
const at = (route) => `${ORIGIN}${path(route)}`;

const ORG_ID = `${at('/')}#organization`;

export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Ananta Ions',
    url: at('/'),
    logo: at('/logo.png'),
    description: site.description,
    slogan: site.proposition,
    email: contact.email.value,
    telephone: contact.phone.value,
    address: { '@type': 'PostalAddress', ...(confirmed.address ? { streetAddress: confirmed.address } : {}), ...(confirmed.city ? { addressLocality: confirmed.city } : {}), addressCountry: 'IN' },
    ...(confirmed.gst ? { taxID: confirmed.gst } : {}),
    sameAs: [contact.github.value, contact.instagram.value],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: contact.email.value,
      availableLanguage: 'en',
      url: at('/start/'),
    },
    knowsAbout: [
      'Embedded systems engineering', 'Firmware development', 'Electronics design',
      'Printed circuit board bring-up', 'Real-time operating systems',
      'Bluetooth Low Energy', 'LoRa', 'CAN bus', 'RS-485',
      'Industrial IoT', 'LED displays', 'Display controllers', 'Web development',
      'Product design', 'Interface design',
    ],
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${at('/')}#website`,
    url: at('/'),
    name: 'Ananta Ions',
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function webPageSchema(page) {
  return {
    '@type': 'WebPage',
    '@id': `${at(page.route)}#webpage`,
    url: at(page.route),
    name: page.title,
    description: page.description,
    isPartOf: { '@id': `${at('/')}#website` },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function servicesSchema(capabilities) {
  return capabilities.map((c) => ({
    '@type': 'Service',
    '@id': `${at(c.route)}#service`,
    url: at(c.route),
    name: c.label,
    serviceType: c.label,
    description: c.what,
    provider: { '@id': ORG_ID },
    areaServed: 'India',
  }));
}

export function breadcrumbSchema(page) {
  if (page.route === '/') return null;
  const name = page.title.split('—')[0].split('|')[0].trim();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: at('/') },
      { '@type': 'ListItem', position: 2, name, item: at(page.route) },
    ],
  };
}

/** The full graph for one page. */
export function graphFor(page, { capabilities } = {}) {
  const graph = [organizationSchema(), websiteSchema(), webPageSchema(page)];
  const crumbs = breadcrumbSchema(page);
  if (crumbs) graph.push(crumbs);
  if (page.key === 'home' && capabilities) graph.push(...servicesSchema(capabilities));
  return { '@context': 'https://schema.org', '@graph': graph };
}
