/* Display solutions: complete products built around a board. Each stands in the
   collection it belongs to (`use`, an id in uses.js). `stage` is the
   true stage. `size` is an example in panels [across, down], priced by the one
   rule in pricing.js. Only what no ready board can do: a network, a battery, SMS,
   a sensor. A shop sign, a menu, a rate or a token board is a ready board with
   other words, so it is not listed again. Pictures are 3D artwork from scripts/world-3d/props.py. */
export const solutions = [
  { id: 'campus', use: 'education', img: '/work/night/college.webp', title: 'Campus network', stage: 'In development',
    text: 'One person types a notice. Every board on the campus shows it.',
    fit: 'Colleges, universities, schools, large offices', demo: '#p10-display-controller' },
  { id: 'hospital', use: 'health', img: '/work/night/hospital.webp', title: 'Pharmacy sign with battery', stage: 'Made to order',
    text: 'Stays lit in a power cut.', fit: 'Hospitals and medical stores', size: [6, 3], kind: 'rgb', battery: true },
  { id: 'sms', use: 'public', img: '/work/night/sms.webp', title: 'SMS notice board', stage: 'Built',
    text: 'Send an SMS, and the board shows it. No Wi-Fi, no app.', fit: 'Villages, libraries, remote sites', demo: '#gsm-sms-notice-board' },
  { id: 'factory', use: 'factory', img: '/work/night/factory.webp', title: 'Factory floor display', stage: 'Prototype',
    text: 'Heat and humidity for the whole floor, and an SMS when it gets too hot.', fit: 'Factories and warehouses', demo: '/projects/#industrial-iot-p10-monitor' },
];
