/* Why a digital board, and the doubts people have before buying one. Only what
   our boards really do (see FEATURES and INCLUDED in pricing.js). No invented
   numbers, studies or customers. */
import { confirmed } from './owner.js';

export const ADVANTAGES = [
  { id: 'dark', colour: 'white', items: [{ text: 'OPEN NOW', size: 2, y: 1 }], title: 'Your shop does not vanish at seven',
    text: 'A painted board disappears when the sun does. This one makes its own light.' },
  { id: 'move', colour: 'red', items: [{ text: 'TODAY ONLY · BUY 2 GET 1 · ', size: 2, y: 1, effect: 'scroll', speed: 34 }], title: 'People read what moves',
    text: 'They stopped seeing your old sign years ago. A running line, they read.' },
  { id: 'many', colour: 'amber', items: [{ text: '8 AM POHA · 1 PM THALI · 8 PM DINNER · ', size: 2, y: 1, effect: 'scroll', speed: 30 }], title: 'Poha at 8, thali at 1',
    text: 'Name, timings, offers and today’s special take turns on the same board.' },
  { id: 'now', colour: 'green', items: [{ text: 'NEW RATES', size: 2, y: 1 }], title: 'New rates, no ladder',
    text: 'Type it on your phone and it is up. No designer, no printer.' },
  { id: 'hindi', scene: 'hindi', colour: 'amber', items: [{ text: 'NAMASTE', size: 2, y: 1 }], title: 'In Hindi, in English, in turn',
    text: 'Whoever walks past can read you.' },
  { id: 'save', colour: 'amber', items: [{ text: 'NO REPRINT', size: 2, y: 1 }], title: 'You pay for it once',
    text: 'After that, a new message costs nothing. Not even a trip to the printer.' },
];

export const QUESTIONS = [
  ['Can I change the message myself?', 'Yes. You type it on a phone or computer, and it reaches the board by Wi-Fi, the internet, Bluetooth or USB. The software is included. We show you how when the board is set up, and we stay available on call and WhatsApp.'],
  ['What does the price include?', 'The complete board: panels, controller, cables, power supply, case and body, a full test in our workshop, and set-up. GST and shipping are extra. We confirm the final price in writing before we build.'],
  ['What happens in a power cut?', 'With the lithium battery option the board keeps running. Without it, the board goes off until the power is back.'],
  ['Can people read it in bright sun?', 'Yes. The board runs at full brightness in sunlight and turns itself down at night, so it stays comfortable to read and uses less power.'],
  ['What if something stops working?', `The warranty covers the panels, controller, power supply and battery${confirmed.warrantyMonths ? ` for ${confirmed.warrantyMonths} months` : ''}. Message us, and we find the fault with you.`],
  ['Which size do I need?', 'Think about how far away your reader stands and how much you want to say at once. We suggest a size for free, or you can', ['read the size guide', '/journal/led-board-size-guide/']],
  ['Do you send boards to other cities?', 'Yes, we pack and ship across India. Ask us about installation in your city.'],
];
