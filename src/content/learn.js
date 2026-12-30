/* ============================================================================
   ANANTA LEARNING: every project on our bench, big and small, as something to
   study and build. `stage` is the true stage. Nothing on this page is for
   sale: students build, we mentor. Ideas we have not built are listed apart.
   ========================================================================= */

export const LEVELS = ['First build', 'Next step', 'Advanced'];

export const library = [
  { id: 'wifi-smart-switch', level: 0, stage: 'Built', img: '/parts/relay-module.webp', title: 'Wi-Fi Smart Switch',
    text: 'Switch a lamp or a fan from your phone, through a small web page on the board itself.',
    learn: ['Reading and driving pins', 'Joining Wi-Fi', 'Using a relay safely'], parts: ['esp32-devkit', 'relay-module'] },
  { id: 'wifi-led-board', level: 0, stage: 'Built', img: '/parts/p10-led-module.webp', title: 'Wi-Fi LED Board',
    text: 'A two-panel LED board that shows whatever you type on your phone.',
    learn: ['Drawing letters with dots', 'Joining 3.3 V and 5 V parts', 'Powering many LEDs'], parts: ['esp32-devkit', 'p10-led-module', 'smps-5v', 'panel-cables'] },
  { id: 'led-board-designer', level: 0, stage: 'Live', img: '/work/night/billboard.webp', title: 'LED Board Designer',
    text: 'The tool on this website that draws an LED board of any size, dot by dot, in the browser.',
    learn: ['JavaScript drawing', 'Fonts made of dots', 'Designing for few pixels'], href: '/displays/templates/', cta: 'Open the designer' },
  { id: 'gsm-remote-controller', level: 1, stage: 'Complete', img: '/parts/sim800-gsm.webp', title: 'GSM Remote Switch',
    text: 'Turns a pump or a light on and off with a phone call or an SMS. All of it runs on an eight-pin chip.',
    learn: ['Talking to a GSM modem', 'Fitting a program into 8 KB', 'Accepting only approved callers'], parts: ['attiny85', 'sim800-gsm', 'relay-module'], href: '/projects/#gsm-remote-controller', cta: 'Try the demo' },
  { id: 'gsm-sms-notice-board', level: 1, stage: 'Built', img: '/parts/led-board-complete.webp', title: 'GSM SMS Notice Board',
    text: 'Send an SMS and the message scrolls across an LED board. It needs no Wi-Fi.',
    learn: ['Reading an SMS in code', 'Smooth scrolling', 'Remembering the last message'], parts: ['arduino-mega', 'sim800-gsm', 'p10-led-module', 'smps-5v', 'panel-cables'], href: '/projects/#gsm-sms-notice-board', cta: 'Try the demo' },
  { id: 'gsm-water-guard', level: 1, stage: 'Being tested', img: '/parts/attiny85.webp', title: 'GSM Water Guard',
    text: 'Watches a pump. If the water stops for 20 seconds, it switches the pump off and sends an SMS.',
    learn: ['Ignoring false alarms from a sensor', 'Working with very few pins', 'Failing safely'], parts: ['attiny85', 'sim800-gsm'] },
  { id: 'industrial-iot-p10-monitor', level: 2, stage: 'Prototype', img: '/parts/arduino-mega.webp', title: 'Factory Climate Monitor',
    text: 'Shows temperature and humidity on a large board, reports to a server and warns by SMS.',
    learn: ['Running several jobs on one chip', 'Sending data over a mobile network', 'Alarms people trust'], parts: ['arduino-mega', 'p10-led-module', 'sim800-gsm', 'relay-module'], href: '/projects/#industrial-iot-p10-monitor', cta: 'Try the demo' },
  { id: 'smart-pump-controller', level: 2, stage: 'In development', img: '/parts/esp32-devkit.webp', title: 'Smart Water Pump Controller',
    text: 'Fills a tank by itself, protects the pump and lets you check on it from a phone app.',
    learn: ['State machines', 'Messages over the internet with MQTT', 'Testing logic on a computer first'], parts: ['esp32-devkit', 'relay-module'] },
  { id: 'internet-motor-control', level: 2, stage: 'Planned', img: '/parts/panel-cables.webp', title: 'Internet Motor Control',
    text: 'Start, stop and set the speed of a DC motor from a web dashboard, with its current on a small screen.',
    learn: ['Speed control with PWM', 'Measuring current and speed', 'Building a live dashboard'], parts: ['esp32-devkit'] },
  { id: 'p10-display-controller', level: 2, stage: 'In development', img: '/work/night/school.webp', title: 'Campus Display Network',
    text: 'One person types a notice and every LED board on the campus shows it.',
    learn: ['Many devices, one server', 'Fast display refresh', 'Urgent messages first'], href: '/projects/#p10-display-controller', cta: 'Try the demo' },
  { id: 'quantum-lab', level: 2, stage: 'Live', img: '/work/kqv-devices.webp', title: 'Quantum Lab',
    text: 'A real qubit simulator in the browser, part of our free learning site, Kota Quantum Valley.',
    learn: ['Qubits and gates', 'Simulating a small quantum computer', 'Explaining hard ideas simply'], href: 'https://kotaquantumvalley.in/lab/', cta: 'Open the lab' },
];

export const ideas = [
  ['Energy monitor', 'Measure what each appliance uses and show it on a phone.'],
  ['Plant watering', 'Read the soil and water only when it is dry.'],
  ['Attendance by card', 'Tap a card at the door and see the list in a sheet.'],
  ['Air quality board', 'Put the air outside your classroom on an LED display.'],
];

export const mentor = [
  ['Before you buy', 'We look at your plan and circuit, and point out what will not work.'],
  ['When you are stuck', 'We help you find the fault yourself: what to measure, what to print, what to rule out.'],
  ['When it works', 'We review your code and wiring the way we review our own.'],
  ['When you present', 'We help you write the report or paper, and practise the questions you will be asked.'],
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
  ['Read the workbench notes', 'Choosing a board, sizing a display and more.', '/journal/'],
  ['Free courses', 'Programming, mathematics, Linux and quantum computing, at Kota Quantum Valley.', 'https://kotaquantumvalley.in/courses/'],
  ['Work on open questions', 'Our research is early, and there is room to join.', '/research/'],
];
