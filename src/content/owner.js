/* What only the owner can confirm, in one place.

   Blank means "not confirmed", and every block that needs it stays off the
   site. Fill a line in, and its block appears by itself: on Displays below the
   prices, in "What if something stops working?", in the footer, on Contact and
   on About. Never guess here. Dummy names for the team review are in sample.js,
   and are always marked "Sample" on the page. */
const real = {
  /* People. [{ name, role, study, line, photo: 'team-name.webp' }], photo in
     public/real/ (scripts/real.py team-name photo.jpg). Only people who really
     do this work and have said yes to being shown. */
  team: [],

  /* Where the company is: footer, Contact and search engines. */
  city: '',
  address: '',
  gst: '',

  /* Your own domain, for example 'anantaions.in', and the business email on
     it. Until then the site lives on GitHub's address and shows the Outlook
     address. The switch-over steps are in docs/HANDOVER.md. */
  domain: '',
  email: '',

  /* Terms for LED boards. */
  warrantyMonths: 0,       // for example 12
  deliveryDays: '',        // for example '10 to 15'
  advance: '',             // for example 'Half when you order, the rest before it leaves us.'
  refund: '',              // one sentence
  cancellation: '',        // one sentence
  returnShipping: '',      // 'we pay for the transport both ways', for example
  grievance: '',           // who answers complaints: 'Name, phone, email'

  /* Set to true only after reading both drafts in policies.js. The pages
     /warranty/ and /privacy/ and their footer links then appear. */
  policiesApproved: false,

  /* Clients who have said in writing that we may name them.
     [{ name, what: 'Property website, being built', href }] */
  clients: [],
};

const sample = typeof __SAMPLE__ === 'undefined' ? null : __SAMPLE__;
const empty = (v) => !v || (Array.isArray(v) && !v.length);
export const confirmed = real;                       // for structured data and policies: never a sample
export const owner = sample ? Object.fromEntries(Object.entries(real).map(([k, v]) => [k, empty(v) && !empty(sample[k]) ? sample[k] : v])) : real;
export const isSample = (k) => !!sample && empty(real[k]) && !empty(sample[k]);

/* The terms that are confirmed, in the order a buyer asks for them. */
export const terms = [
  real.warrantyMonths ? ['Warranty', `${real.warrantyMonths} months on every component: panels, controller, power supply and battery.`] : null,
  real.deliveryDays ? ['Delivery', `${real.deliveryDays} days after you confirm the order.`] : null,
  real.advance ? ['Advance', real.advance] : null,
  real.cancellation ? ['If you cancel', real.cancellation] : null,
  real.refund ? ['Refund', real.refund] : null,
].filter(Boolean);
