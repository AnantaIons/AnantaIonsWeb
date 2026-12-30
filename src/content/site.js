/* ============================================================================
   ANANTA IONS: site-level content.

   CONTENT RULE: nothing unverified is presented as fact. No invented
   customers, numbers, awards or installations. Stages are the true stages.
   ========================================================================= */

export const site = {
  name: 'ANANTA IONS',
  proposition: 'Engineering beyond the ordinary.',
  discipline: 'Technology, engineering and innovation',
  description:
    'ANANTA IONS is a technology and engineering company from India. We design electronics, ' +
    'firmware, LED displays, software and new products.',
  origin: 'https://anantaions.com',
};

/* Contact details, all supplied by ANANTA IONS. */
export const contact = {
  email:    { value: 'ananta.ions@outlook.com',        verified: true },
  github:   { value: 'https://github.com/AnantaIons',  verified: true },
  phone:    { value: '+91 78911 47275',                verified: true },
  whatsapp: { value: '917891147275',                   verified: true },
  location: { value: 'India',      verified: true },
  formEndpoint: null,
};

/* Header links. The six divisions sit in their own menu (content/divisions.js). */
export const nav = [
  { label: 'Universe', href: '/universe/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Research', href: '/research/' },
  { label: 'About',    href: '/about/' },
];

export const primaryCta = { label: 'Start a project', href: '/start/' };
