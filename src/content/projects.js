/* ============================================================================
   PROJECTS: real Ananta Ions work only. `status` is the true stage.
   level: 1 Concept, 2 In development, 3 Prototype, 4 Complete.
   No customer, installation count or outcome is claimed.
   ========================================================================= */

export const LEVELS = ['Concept', 'In development', 'Prototype', 'Complete'];

export const projects = [
  {
    id: 'p10-display-controller', home: 'displays', verified: true, featured: true,
    title: 'Campus Display Network', domain: 'Custom LED display controller',
    status: 'In development', level: 2, demo: 'campus',
    summary: 'Our own controller for LED notice boards. One person updates every board on campus from a browser.',
    problem: 'Most campus boards are updated one at a time with a USB stick or a phone app. Old notices stay up and urgent ones go up late.',
    approach: 'Each board joins the Wi-Fi and gets its content from a server. A notice typed once appears on every board, and an urgent one can take over all of them.',
    tech: ['LED display control', 'Embedded firmware', 'Wi-Fi', 'Web dashboard'],
  },
  {
    id: 'industrial-iot-p10-monitor', verified: true, featured: true,
    title: 'Factory Climate Monitor', domain: 'Smart electronic systems',
    status: 'Prototype', level: 3, demo: 'climate',
    summary: 'Watches heat and humidity on a shop floor, sends readings to a server, and switches fans or heaters by SMS.',
    problem: 'Shop floors need to keep heat and humidity in range, but nobody watches a small thermometer, and many sites have no reliable Wi-Fi.',
    approach: 'A reading goes to the server every minute over the mobile network. Above 40 °C or 80% humidity a buzzer sounds and an SMS alert goes out. Six SMS commands switch the fan and heater or ask for status.',
    tech: ['ATmega2560', 'DHT22 sensor', 'DS3231 clock', 'Cellular modem', 'Relay control'],
  },
  {
    id: 'gsm-sms-notice-board', home: 'displays', verified: true, featured: true,
    title: 'GSM SMS Notice Board', domain: 'LED display technology',
    status: 'Built', level: 4, demo: 'sms',
    summary: 'An LED notice board that you update by sending it an SMS. No Wi-Fi or app needed.',
    problem: 'Places without reliable internet still need notice boards that can be changed quickly, from anywhere.',
    approach: 'The board has its own SIM card. Send it an SMS and the new message appears on the display.',
    tech: ['P10 LED panels', 'GSM modem', 'Embedded C', 'SMS control'],
  },
  {
    id: 'gsm-remote-controller', verified: true, featured: true,
    title: 'GSM Remote Switch', domain: 'Embedded firmware development',
    status: 'Complete', level: 4, demo: 'switch',
    summary: 'Turns a pump, light or machine on or off from any phone, by a call or an SMS. No internet needed.',
    problem: 'Equipment in remote places, like farm pumps, needs to be switched without internet, and only by approved people.',
    approach: 'Calling from an approved number and letting it ring twice switches the output. Sending "SYSTEM ON" or "SYSTEM OFF" also works, and the device replies by SMS to confirm.',
    tech: ['Embedded C', 'GSM modem', 'Caller authentication', 'Relay output'],
  },
];

projects.push(
  {
    id: 'gsm-water-guard', verified: true, title: 'GSM Water Guard', domain: 'Smart electronic systems',
    status: 'Being tested', level: 3, img: '/parts/attiny85.webp', alt: 'The eight-pin chip that runs the Water Guard, on a dark surface',
    summary: 'Switches a pump off when the water runs out, and tells the owner by SMS.',
    problem: 'A pump that keeps running without water can burn out, and nobody is standing beside it.',
    approach: 'If the sensor reports no water for 20 seconds, the pump output goes off and an SMS goes out. A shorter gap is ignored.',
    tech: ['Embedded C', 'GSM modem', 'Water sensor', 'Pump protection'],
  },
  {
    id: 'smart-pump-controller', verified: true, title: 'Smart Water Pump Controller', domain: 'IoT and connected devices',
    status: 'In development', level: 2, img: '/parts/esp32-devkit.webp', alt: 'The ESP32 board that runs the pump controller',
    summary: 'Fills a tank by itself, protects the pump and can be checked from a phone.',
    problem: 'Tanks overflow or run dry because someone has to remember the switch.',
    approach: 'Level sensors start and stop the pump. A dry run or a very long run stops it. The phone app shows the level and can take over by hand.',
    tech: ['ESP32 firmware', 'Phone app', 'MQTT', 'Level sensors'],
  },
);
export const displayProjects = projects.filter((p) => p.home === 'displays');
export const labProjects = projects.filter((p) => p.home !== 'displays');

export const digitalProjects = [
  {
    id: 'the-vilasta', title: 'The Vilasta Realty', domain: 'Website development', status: 'In development', level: 2,
    summary: 'A property website for The Vilasta, for buying, renting and selling homes, land and commercial property in Rajasthan.',
    problem: 'Buyers want to search by city, type and budget. Owners want an easy way to list what they are selling.',
    approach: 'A search on the first screen, a page for owners who want to sell, and a section for large corporate land. The design is chosen and we are building the full website.',
    tech: ['Web development', 'Interface design', 'Property search', 'Phone-first layout'],
    img: '/work/vilasta-devices.webp', alt: 'The Vilasta Realty website design on a laptop and a phone', note: 'Design preview with sample listings.',
  },
  {
    id: 'kota-quantum-valley', title: 'Kota Quantum Valley', domain: 'Digital experience', status: 'Live', level: 4,
    summary: 'A free quantum-computing learning website from Kota, for students from Class 8 upwards. Designed, written and built by us.',
    problem: 'Quantum computing is usually taught in English and at university level. School students in Kota had no simple place to start.',
    approach: 'Four courses in English and Hindi, with a quantum lab that runs in the browser and a home page sky that follows the real sun and moon over Kota.',
    tech: ['Web development', 'Interactive learning', 'English and Hindi', 'Accessibility'],
    href: 'https://kotaquantumvalley.in', img: '/work/kqv-devices.webp', alt: 'Kota Quantum Valley on a laptop and a phone',
  },
];
