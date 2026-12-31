/* ============================================================================
   ANANTA LEARNING: every project on our bench, big and small, as something to
   study and build. `stage` is the true stage. Nothing on this page is for
   sale: students build, we mentor. Ideas we have not built are listed apart.
   ========================================================================= */

export const LEVELS = ['First build', 'Next step', 'Advanced'];

export const library = [
  { id: 'wifi-smart-switch', level: 0, stage: 'Built', title: 'Wi-Fi Smart Switch',
    text: 'Switch a lamp or a fan from your phone, through a small web page on the board itself.',
    learn: ['Reading and driving pins', 'Joining Wi-Fi', 'Using a relay safely'], parts: ['esp32-devkit', 'relay-module'] },
  { id: 'wifi-led-board', level: 0, stage: 'Built', title: 'Wi-Fi LED Board',
    text: 'A two-panel LED board that shows whatever you type on your phone.',
    learn: ['Drawing letters with dots', 'Joining 3.3 V and 5 V parts', 'Powering many LEDs'], parts: ['esp32-devkit', 'p10-led-module', 'smps-5v', 'panel-cables'] },
  { id: 'gsm-remote-controller', level: 1, stage: 'Complete', title: 'GSM Remote Switch',
    text: 'Give it a missed call and a pump or a light switches on. All of it runs on an eight-pin chip.',
    learn: ['Talking to a GSM modem', 'Fitting a program into 8 KB', 'Accepting only approved callers'], parts: ['attiny85', 'sim800-gsm', 'relay-module'], href: '/projects/#gsm-remote-controller', cta: 'Try the demo' },
  { id: 'gsm-sms-notice-board', level: 1, stage: 'Built', title: 'GSM SMS Notice Board',
    text: 'Send an SMS and the message scrolls across an LED board. It needs no Wi-Fi.',
    learn: ['Reading an SMS in code', 'Smooth scrolling', 'Remembering the last message'], parts: ['arduino-mega', 'sim800-gsm', 'p10-led-module', 'smps-5v', 'panel-cables'], href: '/displays/#gsm-sms-notice-board', cta: 'Try the demo' },
  { id: 'gsm-water-guard', level: 1, stage: 'Being tested', title: 'GSM Water Guard',
    text: 'Watches a pump. If the water stops for 20 seconds, it switches the pump off and sends an SMS.',
    learn: ['Ignoring false alarms from a sensor', 'Working with very few pins', 'Failing safely'], parts: ['attiny85', 'sim800-gsm'], href: '/projects/#gsm-water-guard', cta: 'See the project' },
  { id: 'gps-bell-timer', level: 1, stage: 'Being built', title: 'GPS Bell Timer',
    text: 'Rings a school bell at 15 set times a day and takes the time from satellites.',
    learn: ['Reading the time from GPS', 'Driving a small display with two wires', 'Switching a bell safely'], parts: ['attiny85', 'relay-module'], href: '/projects/#gps-bell-timer', cta: 'See the project' },
  { id: 'industrial-iot-p10-monitor', level: 2, stage: 'Prototype', title: 'Factory Climate Monitor',
    text: 'Watches heat and humidity, reports to a server and warns by SMS.',
    learn: ['Running several jobs on one chip', 'Sending data over a mobile network', 'Alarms people trust'], parts: ['arduino-mega', 'p10-led-module', 'sim800-gsm', 'relay-module'], href: '/projects/#industrial-iot-p10-monitor', cta: 'Try the demo' },
  { id: 'smart-pump-controller', level: 2, stage: 'In development', title: 'Smart Water Pump Controller',
    text: 'Fills a tank by itself, protects the pump and lets you check on it from a phone app.',
    learn: ['State machines', 'Messages over the internet with MQTT', 'Testing logic on a computer first'], parts: ['esp32-devkit', 'relay-module'], href: '/projects/#smart-pump-controller', cta: 'See the project' },
  { id: 'lora-terminal', level: 2, stage: 'Concept', title: 'LoRa Messaging Terminal',
    text: 'Send a short message from one box to another by radio, with no SIM card and no internet.',
    learn: ['Radio that reaches far on little power', 'Pairing a phone over Bluetooth', 'Knowing that a message has arrived'], parts: ['esp32-devkit'], href: '/projects/#lora-terminal', cta: 'See the project' },
  { id: 'internet-motor-control', level: 2, stage: 'Planned', title: 'Internet Motor Control',
    text: 'Start, stop and set the speed of a DC motor from a web dashboard, with its current on a small screen.',
    learn: ['Speed control with PWM', 'Measuring current and speed', 'Building a live dashboard'], parts: ['esp32-devkit'] },
  { id: 'quantum-lab', level: 2, stage: 'Live', title: 'Quantum Lab',
    text: 'A real qubit simulator in the browser, part of our free learning site, Kota Quantum Valley.',
    learn: ['Qubits and gates', 'Simulating a small quantum computer', 'Explaining hard ideas simply'], href: 'https://kotaquantumvalley.in/lab/', cta: 'Open the lab' },
];

export const ideas = [
  ['Energy monitor', 'Measure what each appliance uses and show it on a phone.'],
  ['Plant watering', 'Read the soil and water only when it is dry.'],
  ['Attendance by card', 'Tap a card at the door and see the list in a sheet.'],
  ['Air quality monitor', 'Measure the air outside your classroom and see it on your phone.'],
];

export const mentor = [
  ['Before you buy anything', 'Show us the plan and the circuit. We will point at what is not going to work.'],
  ['When you are stuck', 'We do not fix it for you. We tell you what to measure, what to print and what to rule out, until you find it.'],
  ['When it works', 'We go through your code and wiring the way we go through our own. Expect remarks.'],
  ['The night before the viva', 'We ask you the questions the examiner will ask.'],
];

export const steps = [
  ['Pick', 'Choose a project here, or bring your own idea.'],
  ['Plan', 'Draw the blocks, list the parts and agree on what "working" means.'],
  ['Build', 'You wire it and write it, with a mentor to ask.'],
  ['Break', 'Pull a wire, cut the power, send wrong input. Then fix it.'],
  ['Explain', 'Tell someone how every part works. That is when it is yours.'],
];

export const more = [
  ['Take a circuit board apart', 'Tap each part and see what it does.', '/engineering/#board'],
  ['Read the workbench notes', 'Choosing a controller, planning a website and more.', '/journal/'],
  ['Free courses', 'Programming, mathematics, Linux and quantum computing, at Kota Quantum Valley.', 'https://kotaquantumvalley.in/courses/'],
  ['Work on open questions', 'Our research is early, and there is room to join.', '/research/'],
];
