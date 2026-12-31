import { divisions } from './divisions.js';
/* ============================================================================
   What Ananta Ions offers. The six divisions come from divisions.js; each one
   is also a schema.org Service.
   ========================================================================= */

export const capabilities = divisions.map((d) => ({
  id: d.id, route: d.route, label: d.name, short: d.short,
  what: `${d.line} ${d.items.join(', ')}.`,
}));

/* ---------------------------------------------------------------------------
   LED displays, what we make. Statuses are real; nothing here claims
   installations or customers.
   ------------------------------------------------------------------------- */
export const displayTypes = [
  {
    icon: 'display', title: 'Custom LED notice boards',
    body: 'Single-colour LED boards made to the size you need, from a single panel to a full wall.',
    status: 'Made to order',
  },
  {
    icon: 'broadcast', title: 'SMS-updated boards',
    body: 'Change the message by sending an SMS from an approved number. Works where there is no Wi-Fi.',
    status: 'Built',
  },
  {
    icon: 'network', title: 'Wi-Fi boards',
    body: 'Update the board from your phone or computer over Wi-Fi. No USB stick, no ladder.',
    status: 'In development',
  },
  {
    icon: 'layers', title: 'Campus display network',
    body: 'Every board on a campus run from one dashboard, with schedules and emergency alerts.',
    status: 'In development',
  },
];

export const displayUses = [
  ['Schools & colleges', 'Notices, timetables, exam halls, gates'],
  ['Shops & showrooms', 'Offers, timings, scrolling shop name'],
  ['Offices & hospitals', 'Token numbers, directions, announcements'],
  ['Temples & events', 'Aarti timings, event schedules, welcome messages'],
];

/* ---------------------------------------------------------------------------
   Websites.
   ------------------------------------------------------------------------- */
export const websiteKinds = [
  { icon: 'chip', title: 'Shop & business websites', body: 'Your products, services, timings and location on one clean site, with a WhatsApp button so customers can message you directly.' },
  { icon: 'book', title: 'School & coaching websites', body: 'Courses, faculty, notices, results and admissions enquiries, easy for parents to find on a phone.' },
  { icon: 'signal', title: 'Landing pages', body: 'A single focused page for a launch, an event or an ad campaign.' },
];

export const websiteIncludes = [
  'Made for a phone first, then tried on an ordinary office computer',
  'WhatsApp and call buttons that open with the message already written',
  'Your own domain, in your name and not in ours',
  'Set up so that Google Search and Maps can find you',
  'The code. If you ever leave us, you take the website with you',
  'You change the words and prices yourself, or we do it for you',
];
