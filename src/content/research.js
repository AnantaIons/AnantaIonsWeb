/* Research programmes, with their honest stage. All four are ideas on paper:
   nothing is running, sold or given to anyone, and each text says what has to
   be proven first. Chakra has a page of its own at /research/explore/. The
   health ones never promise a cure, a treatment or a date.
   Pictures: scripts/world-3d/research.py. */
export const programmes = [
  {
    id: 'body-parts', title: 'Artificial body parts', field: 'Hands, arms and legs that feel', status: 'Concept', level: 1,
    line: 'A hand that can hold a flower without crushing it.',
    body: 'We would start on the bench with one gripping hand: small motors, signals read from the skin of the arm, and a touch sensor in every fingertip.',
    prove: 'That it is safe, gentle and strong enough for daily life. Nobody wears it before doctors and medical rules say yes.',
    img: '/work/research-hand.webp', alt: 'A black, gold and copper artificial hand with soft green fingertips, holding a marigold between finger and thumb.',
  },
  {
    id: 'assistant', title: 'Personal AI assistant', field: 'Help that knows you', status: 'Concept', level: 1,
    line: 'One that knows your day, speaks your language and keeps your secrets at home.',
    body: 'The first version would run on a small device in your house, so your voice, notes and calendar do not have to leave it.',
    prove: 'How much a small machine can understand, in Hindi and in English, and whether it says so when it is not sure.',
    img: '/work/research-assistant.webp', alt: 'A copper ring standing on a wooden table beside a notebook, spectacles and a clay cup. Its voice is drawn as bars of light.',
  },
  {
    id: 'medicine', title: 'New medicine', field: 'Computers beside the laboratory', status: 'Concept', level: 1,
    line: 'Can a computer point to the right medicine years earlier?',
    body: 'We would begin with public data, asking whether a medicine that is already approved could also help with another illness.',
    prove: 'Every answer, in a real laboratory, with pharmacists and doctors. We do not make, sell or recommend any medicine.',
    img: '/work/research-medicine.webp', alt: 'A model of a molecule in copper, gold and green above a glass vial, capsules and a brass mortar.',
  },
  {
    id: 'chakra', title: 'Ananta Chakra', field: 'Waste to resource', status: 'Concept', level: 1,
    line: 'A doorstep bin that sorts waste at home, with daily pickup and cleaning.',
    body: 'A camera, a scale and a metal sensor check one item at a time, and a gate guides it to the right container.',
    prove: 'Sorting accuracy, cost and how long the bin lasts outdoors.',
    link: ['See the Chakra Home concept', '/research/explore/'], img: '/work/chakra.webp',
    alt: '3D concept of the Chakra Home smart bin in front of a gold lattice screen.',
  },
];
export const interests = ['Advanced materials for electronics', 'Experimental technologies', 'Future Ananta Ions products'];
