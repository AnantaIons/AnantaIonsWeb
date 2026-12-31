/* ============================================================================
   PROJECTS: real Ananta Ions work only. `status` is the true stage.
   level: 1 Concept, 2 In development, 3 Prototype, 4 Complete.
   No customer, installation count or outcome is claimed.
   ========================================================================= */

export const LEVELS = ['Concept', 'In development', 'Prototype', 'Complete'];

/* The colour of a stage word: green works, blue is being tested, gold is being made, grey is only planned. */
export const stageOf = (s) => ({ Complete: 'done', Built: 'done', Live: 'done', 'Live, our own': 'done', 'On trial': 'test', Prototype: 'test', 'Being tested': 'test', 'Being built': 'make', 'In development': 'make' }[s] || 'plan');

export const projects = [
  {
    id: 'p10-display-controller', tone: 'sindoor', home: 'displays', verified: true, featured: true,
    title: 'Campus Display Network', domain: 'Custom LED display controller',
    status: 'In development', level: 2, demo: 'campus',
    summary: 'One person types a notice, and every board on the campus shows it.',
    problem: 'Most campus boards are updated one at a time with a USB stick or a phone app. Old notices stay up and urgent ones go up late.',
    approach: 'Each board joins the Wi-Fi and gets its content from a server. A notice typed once appears on every board, and an urgent one can take over all of them.',
    tech: ['LED display control', 'Embedded firmware', 'Wi-Fi', 'Web dashboard'],
  },
  {
    id: 'industrial-iot-p10-monitor', tone: 'sindoor', verified: true, featured: true,
    title: 'Factory Climate Monitor', domain: 'Smart electronic systems',
    status: 'Prototype', level: 3, demo: 'climate',
    photo: ['/work/board-clock.webp', 'Our red LED board showing the time, 04:35:55, and the date', 'the real board. more on Instagram'],
    facts: [['60 s', 'between readings'], ['40 °C', 'and it sends an SMS'], ['6', 'SMS commands']],
    summary: 'Reads the heat and humidity of a shop floor, and sends an SMS when it gets too hot.',
    problem: 'Shop floors need to keep heat and humidity in range, but nobody watches a small thermometer, and many sites have no reliable Wi-Fi.',
    approach: 'A reading goes to the server every minute over the mobile network. Above 40 °C or 80% humidity a buzzer sounds and an SMS alert goes out. Six SMS commands switch the fan and heater or ask for status.',
    tech: ['ATmega2560', 'DHT22 sensor', 'DS3231 clock', 'Cellular modem', 'Relay control'],
  },
  {
    id: 'gsm-sms-notice-board', tone: 'haldi', home: 'displays', verified: true, featured: true,
    title: 'GSM SMS Notice Board', domain: 'LED display technology',
    status: 'Built', level: 4, demo: 'sms',
    facts: [['98', 'tests on the code'], ['299', 'letters in one message'], ['2', 'saved copies, in case the power goes']],
    summary: 'Send an SMS from an approved number, and it scrolls across the board.',
    problem: 'Places without reliable internet still need notice boards that can be changed quickly, from anywhere.',
    approach: 'The board has its own SIM card. Send it an SMS and the new message appears on the display.',
    tech: ['P10 LED panels', 'GSM modem', 'Embedded C', 'SMS control'],
  },
  {
    id: 'gsm-remote-controller', tone: 'neem', verified: true, featured: true,
    title: 'GSM Remote Switch', domain: 'Embedded firmware development',
    status: 'Complete', level: 4, demo: 'switch',
    facts: [['2', 'rings, then it hangs up'], ['53', 'tests on the code'], ['8', 'pins on the chip']],
    summary: 'Give it a missed call and the pump starts. Give it another and it stops. The call costs nothing.',
    problem: 'Equipment in remote places, like farm pumps, needs to be switched without internet, and only by approved people.',
    approach: 'It hangs up on the second ring, before the call is charged, and switches the output. A call from any other number is cut off at once. Sending "SYSTEM ON" or "SYSTEM OFF" also works, and the device replies by SMS to confirm.',
    tech: ['Embedded C', 'GSM modem', 'Caller authentication', 'Relay output'],
  },
];

projects.push(
  {
    id: 'gsm-water-guard', tone: 'neel', verified: true, title: 'GSM Water Guard', domain: 'Smart electronic systems',
    status: 'Being tested', level: 3,
    facts: [['20 s', 'without water, and the pump is off'], ['1', 'SMS to tell you'], ['0', 'pins left on the chip']],
    summary: 'No water for 20 seconds, and the pump is off and you have an SMS.',
    problem: 'A pump that keeps running without water can burn out, and nobody is standing beside it.',
    approach: 'If the sensor reports no water for 20 seconds, the pump output goes off and an SMS goes out. A shorter gap is ignored.',
    tech: ['Embedded C', 'GSM modem', 'Water sensor', 'Pump protection'],
  },
  {
    id: 'smart-pump-controller', tone: 'tamba', verified: true, title: 'Smart Water Pump Controller', domain: 'IoT and connected devices',
    status: 'In development', level: 2,
    facts: [['25 s', 'without water, and it stops'], ['60 min', 'is the longest it may run'], ['3', 'relays on the starter panel']],
    summary: 'Starts the pump when the tank is low, stops it when the tank is full.',
    problem: 'Tanks overflow or run dry because someone has to remember the switch.',
    approach: 'Level sensors start and stop the pump. A dry run or a very long run stops it. The phone app shows the level and can take over by hand.',
    tech: ['ESP32 firmware', 'Phone app', 'MQTT', 'Level sensors'],
  },
);
projects.push({
  id: 'gps-bell-timer', tone: 'haldi', verified: true, title: 'GPS Bell Timer', domain: 'Smart electronic systems',
  status: 'Being built', level: 2,
  facts: [['15', 'bells a day'], ['2', 'bells, each on its own'], ['0', 'times you set its clock']],
  summary: 'Rings the school bell on time, every time. It takes the time from GPS satellites, so nobody sets its clock.',
  problem: 'A school bell depends on a clock that drifts, or on a person who has to remember.',
  approach: 'A GPS receiver gives the time and date, a small screen shows them, and two outputs ring two bells.',
  tech: ['ATtiny85', 'GPS receiver', '16 × 2 display', 'Two bell relays'],
});
projects.push({
  id: 'lora-terminal', tone: 'gulal', verified: true, title: 'LoRa Messaging Terminal', domain: 'IoT and connected devices',
  status: 'Concept', level: 1,
  facts: [['0', 'SIM cards'], ['16', 'keys'], ['1', 'phone each, over Bluetooth']],
  summary: 'Type a message, and it reaches the other box by radio. No SIM card and no internet.',
  problem: 'In a basement, on a farm or when the network is down, a phone cannot send a word.',
  approach: 'Each box has a small screen and a keypad, and pairs with a phone over Bluetooth. The message goes from box to box over LoRa radio, and the other box answers that it has arrived.',
  tech: ['ESP32', 'LoRa radio', 'Bluetooth', 'Keypad and screen'],
});
export const displayProjects = projects.filter((p) => p.home === 'displays');
const ORDER = ['gsm-remote-controller', 'gps-bell-timer', 'gsm-water-guard', 'industrial-iot-p10-monitor', 'smart-pump-controller', 'lora-terminal'];
export const labProjects = ORDER.map((id) => projects.find((p) => p.id === id));
