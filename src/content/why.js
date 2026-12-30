/* Why a digital board, and the doubts people have before buying one. Only what
   our boards really do (see FEATURES and INCLUDED in pricing.js). No invented
   numbers, studies or customers. */
export const ADVANTAGES = [
  { id: 'dark', colour: 'white', items: [{ text: 'OPEN NOW', size: 2, y: 1 }], title: 'Your shop is seen after sunset',
    text: 'The board makes its own light. When painted signs on the street disappear, yours is the one people read from across the road.' },
  { id: 'move', colour: 'red', items: [{ text: 'TODAY ONLY · BUY 2 GET 1 · ', size: 2, y: 1, effect: 'scroll', speed: 34 }], title: 'Movement makes people look',
    text: 'Eyes go to light that moves. A running line gets read by people who have stopped noticing the sign beside it.' },
  { id: 'many', colour: 'amber', items: [{ text: '8 AM POHA · 1 PM THALI · 8 PM DINNER · ', size: 2, y: 1, effect: 'scroll', speed: 30 }], title: 'One board does the work of ten signs',
    text: 'Name, timings, offers, phone number and today’s special take turns in the same space, all day.' },
  { id: 'now', colour: 'green', items: [{ text: 'NEW RATES', size: 2, y: 1 }], title: 'Change it in a minute, from your phone',
    text: 'New price, sold out, holiday tomorrow: type it and it is up. No designer, no printer and nobody on a ladder.' },
  { id: 'hindi', scene: 'hindi', colour: 'amber', items: [{ text: 'NAMASTE', size: 2, y: 1 }], title: 'Speak the language of the street',
    text: 'Hindi, English or both in turn, so every customer who passes can read you.' },
  { id: 'save', colour: 'amber', items: [{ text: 'NO REPRINT', size: 2, y: 1 }], title: 'Pay once, not every time',
    text: 'Each printed sign is money spent again. After the board is up, a new message costs nothing.' },
];

export const QUESTIONS = [
  ['Can I change the message myself?', 'Yes. You type it on a phone or computer. We show you how when the board is set up, and we stay available on call and WhatsApp.'],
  ['What does the price include?', 'The complete board: panels, controller, cables, power supply, case and body, a full test in our workshop, and set-up. GST and shipping are extra. We confirm the final price in writing before we build.'],
  ['What happens in a power cut?', 'With the lithium battery option the board keeps running. Without it, the board goes off with the rest of the shop.'],
  ['Can people read it in bright sun?', 'Yes. The board runs at full brightness in sunlight and turns itself down at night, so it stays comfortable to read and uses less power.'],
  ['What if something stops working?', 'The warranty covers the panels, controller, power supply and battery. Message us, and we find the fault with you.'],
  ['Which size do I need?', 'Think about how far away your reader stands and how much you want to say at once. We suggest a size for free, or you can', ['read the size guide', '/journal/led-board-size-guide/']],
  ['Do you send boards to other cities?', 'Yes, we pack and ship across India. Ask us about installation in your city.'],
];
