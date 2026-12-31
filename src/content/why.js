/* Why a digital board, and the doubts people have before buying one. Only what
   our boards really do (see FEATURES and INCLUDED in pricing.js). No invented
   numbers, studies or customers. */
import { confirmed } from './owner.js';

export const ADVANTAGES = [
  ['It makes its own light.', 'A painted board disappears when the sun does.'],
  ['New words from your phone.', 'No designer, no printer, no ladder.'],
  ['You pay for it once.', 'After that, a new message costs nothing.'],
];

export const QUESTIONS = [
  ['Can I change the message myself?', 'Yes. You type it on a phone or computer, and it reaches the board by Wi-Fi, the internet, Bluetooth or USB. The software is included. We show you how when the board is set up, and we stay available on call and WhatsApp.'],
  ['What happens in a power cut?', 'With the lithium battery option the board keeps running. Without it, the board goes off until the power is back.'],
  ['Can people read it in bright sun?', 'Yes. The board runs at full brightness in sunlight and turns itself down at night, so it stays comfortable to read and uses less power.'],
  ['What if something stops working?', `The warranty covers the panels, controller, power supply and battery${confirmed.warrantyMonths ? ` for ${confirmed.warrantyMonths} months` : ''}. Message us, and we find the fault with you.`],
  ['Do you send boards to other cities?', 'Yes, we pack and ship across India. Ask us about installation in your city.'],
];
