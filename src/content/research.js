/* Research programmes, with their honest stage. Text follows the published
   research overview at /research/explore/. */
export const programmes = [
  {
    id: 'chakra', title: 'Ananta Chakra', field: 'Waste to resource', status: 'Concept', level: 1,
    line: 'A smart doorstep bin that sorts waste at home, with daily pickup and cleaning.',
    body: 'A camera, a scale and a metal sensor check one item at a time, and a gate guides it to the right container. Sorting accuracy, cost and durability still have to be measured before any pilot.',
    link: ['See the Chakra Home concept', '/research/explore/'], img: '/research/explore/porch.webp',
    alt: 'Concept image of a smart bin on a covered porch inside a home gate.',
  },
  {
    id: 'quantum', title: 'A language for quantum computing', field: 'Scientific computing', status: 'Concept', level: 1,
    line: 'A small programming language where every operation sent to the quantum processor can be inspected.',
    body: 'The first version declares qubits, applies gates and reads results. Its compiler is planned in C17, with a simulator to check each step.',
    link: ['Try the two-qubit example', '/research/explore/#example'],
  },
  {
    id: 'jeevan', title: 'Ananta Jeevan', field: 'Human longevity', status: 'Concept', level: 1,
    line: 'Why do people of the same age differ so much in how they recover?',
    body: 'The first study would use public, de-identified data to see how walking speed and grip strength relate to independence later in life. We make no claim of reversing ageing.',
    link: ['Read the study plan', '/research/explore/#jeevan'],
  },
  {
    id: 'display', title: 'Advanced display research', field: 'LED displays', status: 'In development', level: 2,
    line: 'One controller for both our single-colour and full-colour boards.',
    body: 'Today the two types usually need different controllers. We are developing one that can run either, updated over Wi-Fi, Bluetooth or USB.',
    link: ['See our displays', '/displays/'],
  },
];
export const interests = ['Advanced materials for electronics', 'Experimental technologies', 'Future ANANTA IONS products'];
