/* Display solutions: complete products built around a board. `stage` is the
   true stage. `size` is an example in panels [across, down], priced by the one
   rule in pricing.js. Pictures are 3D artwork from scripts/world-3d/props.py. */
export const solutions = [
  { id: 'billboard', big: true, img: '/work/night/billboard.webp', title: 'Highway billboard', stage: 'Made to order',
    text: 'A large full-colour screen beside the road. Change the advertisement from your phone, or run several in turn through the day.',
    fit: 'Advertisers, builders, malls, petrol pumps', size: [12, 12], kind: 'rgb' },
  { id: 'campus', big: true, img: '/work/night/campus.webp', title: 'College and campus network', stage: 'In development',
    text: 'One person types a notice and every board on the campus shows it. An urgent message can take over all of them at once.',
    fit: 'Colleges, universities, schools, large offices', demo: '#p10-display-controller' },
  { id: 'shop', img: '/work/night/shoes.webp', title: 'Shop-front sign', stage: 'Made to order',
    text: 'Your name, offers and new stock, still visible after the shutter is half down.', fit: 'Shops and showrooms', size: [6, 2], kind: 'rgb' },
  { id: 'token', img: '/work/night/token.webp', title: 'Token and queue display', stage: 'Made to order',
    text: 'The next number and counter in letters people can read from the last row.', fit: 'Clinics, banks, service centres', size: [4, 2], kind: 'single' },
  { id: 'hospital', img: '/work/night/hospital.webp', title: 'Emergency and pharmacy sign', stage: 'Made to order',
    text: 'Open, closed or 24 hours, clear from the road. Battery backup keeps it lit in a power cut.', fit: 'Hospitals and medical stores', size: [6, 3], kind: 'rgb', battery: true },
  { id: 'temple', img: '/work/night/temple.webp', title: 'Temple and event board', stage: 'Made to order',
    text: 'Aarti timings, festival notices and directions, in Hindi and English.', fit: 'Temples, trusts, event halls', size: [8, 2], kind: 'single' },
  { id: 'menu', img: '/work/night/restaurant.webp', title: 'Restaurant and menu board', stage: 'Made to order',
    text: 'Today’s special and the home delivery number, changed in seconds.', fit: 'Restaurants, cafes, hotels', size: [6, 3], kind: 'rgb' },
  { id: 'rates', img: '/work/night/rates.webp', title: 'Daily rate board', stage: 'Made to order',
    text: 'Gold, silver, fuel or vegetable prices, updated every morning without a ladder.', fit: 'Jewellers, petrol pumps, mandis', size: [6, 2], kind: 'single' },
  { id: 'school', img: '/work/night/school.webp', title: 'School gate board', stage: 'Made to order',
    text: 'Admissions, exams, holidays and events, read by parents on the way past.', fit: 'Schools and coaching centres', size: [6, 3], kind: 'single' },
  { id: 'sms', img: '/work/night/sms.webp', title: 'SMS notice board', stage: 'Built',
    text: 'Send a text message and the board shows it. No Wi-Fi and no app.', fit: 'Villages, libraries, remote sites', demo: '#gsm-sms-notice-board' },
  { id: 'factory', img: '/work/night/factory.webp', title: 'Factory floor display', stage: 'Prototype',
    text: 'Time, temperature and humidity in view of the whole floor, with an SMS alert when it gets too hot.', fit: 'Factories and warehouses', demo: '/projects/#industrial-iot-p10-monitor' },
];
