/* ============================================================================
   Ananta Ions: site-level content.

   CONTENT RULE: nothing unverified is presented as fact. No invented
   customers, numbers, awards or installations. Stages are the true stages.
   ========================================================================= */

export const site = {
  name: 'Ananta Ions',
  proposition: 'Engineering beyond the ordinary.',
  discipline: 'Technology, engineering and innovation',
  description:
    'Ananta Ions is an electronics and software company in India. We build LED signboards, write firmware ' +
    'and make websites.',
  origin: 'https://anantaions.com',
};

/* Contact details, all supplied by Ananta Ions. */
export const contact = {
  email:    { value: 'ananta.ions@outlook.com',        verified: true },
  github:   { value: 'https://github.com/AnantaIons',  verified: true },
  instagram: { value: 'https://www.instagram.com/anantaions/', handle: '@anantaions', verified: true },
  phone:    { value: '+91 78911 47275',                verified: true },
  whatsapp: { value: '917891147275',                   verified: true },
  location: { value: 'India',      verified: true },
  formEndpoint: null,
};

/* Header links. The six divisions sit in their own menu (content/divisions.js). */
export const nav = [
  { label: 'Explore', href: '/explore/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Research', href: '/research/' },
  { label: 'Learn',    href: '/learn/' },
  { label: 'About',    href: '/about/' },
];

export const primaryCta = { label: 'Start a project', href: '/start/' };
