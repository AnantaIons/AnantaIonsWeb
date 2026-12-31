/* What only the owner can confirm, in one place.

   Blank means "not confirmed", and every block that needs it stays off the
   site. Fill a line in, and its block appears by itself. Never guess here and
   never put a sample here: this file is what the live site is made from.

   A private preview may fill the blanks with samples (PREVIEW=1 and a file
   src/content/sample.local.js, which Git ignores). Each sample is marked
   "Sample" on the page. The live build knows nothing about them. */
const real = {
  /* People. [{ name, role, line, photo: 'narrow.webp' }], photo in public/real/.
     Only people who really do this work and have said yes to being shown. */
  team: [],

  /* Where the company is, for the footer, Contact and search engines. */
  city: '',
  address: '',
  gst: '',

  /* Your own domain and the business email on it. Until then the Outlook
     address in site.js is shown. */
  domain: '',
  email: '',

  /* Terms, shown below the prices on Displays and on the policy pages. */
  warrantyMonths: 0,
  deliveryDays: '',        // for example '10 to 15'
  advance: '',             // for example '50% when you order, the rest before it leaves us'
  refund: '',
  cancellation: '',

  /* Clients who have said in writing that we may name them.
     [{ name, what: 'Property website, being built', href }] */
  clients: [],
};

const sample = typeof __SAMPLE__ === 'undefined' ? null : __SAMPLE__;
const empty = (v) => !v || (Array.isArray(v) && !v.length);
/* `isSample('team')` is true only in a private preview. */
export const owner = sample ? Object.fromEntries(Object.entries(real).map(([k, v]) => [k, empty(v) && !empty(sample[k]) ? sample[k] : v])) : real;
export const isSample = (k) => !!sample && empty(real[k]) && !empty(sample[k]);
export const isPreview = !!sample;
