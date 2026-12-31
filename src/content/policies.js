import { confirmed as o } from './owner.js';
import { contact } from './site.js';

/* DRAFTS. Two pages for the owner to read, change and approve: warranty and
   returns, and privacy. They are not built until `policiesApproved` is true in
   owner.js, and the build stops if a gap is still open then.

   What the privacy page says about this website is checked by scripts/qa.mjs
   (no cookies, nothing loaded from other companies). If you add a counter, a
   map or an embedded video, change the page first. Lines marked `suggest` are
   proposals, not facts: the owner decides them. */
export const gaps = [];
const gap = (v, what) => { if (v) return v; gaps.push(what); return `[${what}]`; };
const wa = `WhatsApp ${contact.phone.value}`;
const who = gap(o.grievance, 'name, phone and email of the person who answers complaints');

export const policies = [
  {
    key: 'warranty', route: '/warranty/', name: 'Warranty and returns', title: 'If something goes wrong.',
    lede: 'Warranty, returns and refunds for LED boards and parts from Ananta Ions.',
    description: 'What the Ananta Ions warranty covers, what to do when a board stops working, and how returns, cancellations and refunds work.',
    sections: [
      ['What is covered', [`Every LED board we build has a warranty of ${gap(o.warrantyMonths && `${o.warrantyMonths} months`, 'warranty period in months')} from the day you receive it. It covers the panels, the controller, the power supply and, if you chose one, the battery.`,
        { suggest: 'If one of them fails in normal use, we repair or replace it free of charge.' }]],
      ['What is not covered', [{ suggest: 'Damage from a fall, from water that came in after the case was opened or drilled, from wrong wiring or an unsafe mains supply, from lightning, or from changes made by somebody else. We look at the board first and tell you what we found.' }]],
      ['If something stops working', [`Send us a photo or a short video on ${wa}. We find the fault with you.`,
        `If the board or a part has to come back to us during the warranty, ${gap(o.returnShipping, 'who pays for the transport')}.`]],
      ['If it arrives damaged', [{ suggest: 'Take photos of the box and of the board before you use it, and send them to us within 48 hours. We repair or replace it.' }]],
      ['Advance, cancellation and refund', ['We confirm the price in writing, and we build your board only after that. It is made for you, in your size.',
        gap(o.advance, 'advance terms'), gap(o.cancellation, 'cancellation terms'), gap(o.refund, 'refund terms')]],
      ['Delivery', [`${gap(o.deliveryDays && `${o.deliveryDays} days`, 'delivery time in days')} after you confirm the order. We tell you if it will take longer.`]],
      ['Parts from the shop', [{ suggest: 'An unused part in its closed packing can come back within 7 days. You pay for sending it back, we return its price.' }]],
      ['If you are not happy with us', [`Write to ${who}.`]],
    ],
  },
  {
    key: 'privacy', route: '/privacy/', name: 'Privacy', title: 'What this website knows about you.',
    lede: 'Almost nothing. This is the whole list.',
    description: 'What this website stores, what happens when you send an enquiry on WhatsApp or by email, and how to have your details deleted.',
    sections: [
      ['What it does not do', ['It has no accounts, no visitor counter and no advertising. It sets no cookies and loads nothing from other companies.']],
      ['What stays on your own phone or computer', ['Your choice of light or dark, your quote list, and the words and sizes you tried in the board designer. Your browser keeps them. They are not sent to us. Clear this site’s data in your browser and they are gone.']],
      ['What you send us', ['The enquiry form, the careers form and the order buttons only write a message for you. It opens in WhatsApp or in your email app, and nothing reaches us until you press send there.',
        'After that we have what you wrote: usually your name, your phone number or email, your town, and what you need.']],
      ['What we do with it', ['We use it to answer you, to give you a price, and to build, deliver and look after what you ordered.',
        { suggest: 'We do not sell it, and we do not give it to anyone for advertising. The courier who brings your board gets your name, address and phone number.' }]],
      ['How long we keep it', [{ suggest: 'If you did not order, we delete it after 12 months. If you did, we keep bills and order papers as long as tax law asks.' }]],
      ['Other companies', ['The website is stored with GitHub, which records the IP address of every visitor for security. WhatsApp, Instagram and your email service have their own rules.']],
      ['Your rights', [`Ask us what we have about you, or ask us to correct or delete it. Write to ${who}.`]],
      ['If you are under 18', [{ suggest: 'Please let a parent or guardian write to us.' }]],
    ],
  },
];
export const policyById = Object.fromEntries(policies.map((p) => [p.key, p]));
if (o.policiesApproved && gaps.length) throw new Error(`policies.js: approved, but still open: ${[...new Set(gaps)].join('; ')}`);
