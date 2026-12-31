/* ============================================================================
   Ananta Ions: site-level content.

   CONTENT RULE: nothing unverified is presented as fact. No invented
   customers, numbers, awards or installations. Stages are the true stages.
   ========================================================================= */

import { main } from './divisions.js';
import { owner } from './owner.js';

export const site = {
  name: 'Ananta Ions',
  /* The one line: the headline on Home, in llms.txt, in the structured data
     and on the picture people see when they share a link. */
  proposition: 'Bring us the problem with no answer.',
  /* The line under it. It says what we do with that problem. Never "a company
     in India": the owner finds that generic (31 Dec 2026). */
  line: 'We research it, design the electronics, write the software, and hand you the answer.',
  kind: 'Research, electronics and software',
  description:
    'Ananta Ions takes on problems that have no ready answer. We do the research, design the electronics and write ' +
    'the software, and hand over the code, the drawings and a note on what it cannot do.',
};

/* Contact details, all supplied by Ananta Ions. */
export const contact = {
  email:    { value: owner.email || 'ananta.ions@outlook.com', verified: true },
  github:   { value: 'https://github.com/AnantaIons',  verified: true },
  instagram: { value: 'https://www.instagram.com/anantaions/', handle: '@anantaions', verified: true },
  phone:    { value: '+91 78911 47275',                verified: true },
  whatsapp: { value: '917891147275',                   verified: true },
  location: { value: 'India',      verified: true },
  formEndpoint: null,
};

/* Header links. `under` holds the pages that belong to one of them. */
export const nav = [
  ...main.map((d) => ({ label: d.short, href: d.route, ...(d.id === 'engineering' ? { under: [{ label: 'Projects', href: '/projects/' }] } : {}) })),
  { label: 'About', href: '/about/' },
];

export const primaryCta = { label: 'Contact', href: '/start/' };
