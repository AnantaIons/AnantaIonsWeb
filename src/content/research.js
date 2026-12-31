/* Where we have started, with the honest stage of each. All of them are ideas
   on paper: nothing is running, sold or given to anyone, and each text says
   what has to be proven first. Chakra has a page of its own at /research/chakra/. The
   health ones never promise a cure, a treatment or a date.
   Pictures: scripts/world-3d/research.py. */
export const programmes = [
  {
    id: 'body-parts', title: 'Artificial body parts', field: 'Hands, arms and legs that feel', status: 'Concept', level: 1,
    line: 'A hand that can hold a flower without crushing it.',
    body: 'We would start on the bench with one gripping hand: small motors, signals read from the skin of the arm, and a touch sensor in every fingertip.',
    prove: 'That it is safe, gentle and strong enough for daily life. Nobody wears it before doctors and medical rules say yes.',
    shot: 'research-hand', alt: 'A black, gold and copper artificial hand with soft green fingertips, holding a marigold between finger and thumb.',
  },
  {
    id: 'assistant', title: 'Personal AI assistant', field: 'Help that knows you', status: 'Concept', level: 1,
    line: 'One that knows your day, speaks your language and keeps your secrets at home.',
    body: 'The first version would run on a small device in your house, so your voice, notes and calendar do not have to leave it.',
    prove: 'How much a small machine can understand, in Hindi and in English, and whether it says so when it is not sure.',
    shot: 'research-assistant', alt: 'A copper ring standing on a wooden table beside a notebook, spectacles and a clay cup. Its voice is drawn as bars of light.',
  },
  {
    id: 'medicine', title: 'New medicine', field: 'Computers beside the laboratory', status: 'Concept', level: 1,
    line: 'Can a computer point to the right medicine years earlier?',
    body: 'We would begin with public data, asking whether a medicine that is already approved could also help with another illness.',
    prove: 'Every answer, in a real laboratory, with pharmacists and doctors. We do not make, sell or recommend any medicine.',
    shot: 'research-medicine', alt: 'A model of a molecule in copper, gold and green above a glass vial, capsules and a brass mortar.',
  },
  {
    id: 'chakra', title: 'Ananta Chakra', field: 'Waste to resource', status: 'Concept', level: 1,
    line: 'A doorstep bin that sorts waste at home, with daily pickup and cleaning.',
    body: 'A camera, a scale and a metal sensor check one item at a time, and a gate guides it to the right container.',
    prove: 'Sorting accuracy, cost and how long the bin lasts outdoors.',
    link: ['Try the sorter', '/research/chakra/'], shot: 'research-chakra',
    alt: 'A round, fluted ivory bin with a copper ring as its opening. Beside it stand its containers for bottles, paper, cans and vegetables.',
  },
];

/* Unsolved problems (owner, 31 Dec 2026: "exploring the possibilities of the
   future, and add unsolved problems here"). Each one is open for the whole
   world, not only for us. `now` says where it stands today and must be true:
   every number has its source beside it, checked on 31 December 2026. Look
   again once a year. `ours` links to the programme where we have started. */
export const problems = [
  { id: 'touch', field: 'The body', ask: 'How can an artificial hand feel what it holds?', ours: 'body-parts',
    now: 'In one Austrian study, 44% of people had given up their artificial arm. A hand without touch is one of the reasons.',
    from: [['Disability and Rehabilitation, 2022', 'https://pubmed.ncbi.nlm.nih.gov/33377803/'], ['Frontiers in Rehabilitation Sciences, 2026', 'https://www.frontiersin.org/journals/rehabilitation-sciences/articles/10.3389/fresc.2026.1845424/full']] },
  { id: 'certain', field: 'Intelligence', ask: 'How can a machine know that it is wrong?', ours: 'assistant',
    now: 'Today’s AI can invent an answer and sound certain. It is trained in a way that rewards a guess more than “I do not know”.',
    from: [['Why Language Models Hallucinate, 2025', 'https://arxiv.org/abs/2509.04664']] },
  { id: 'watts', field: 'Energy', ask: 'How does a brain think on 20 watts?',
    now: 'That is one light bulb. A computer needs far more to do a small part of the same work.',
    from: [['University College London, 2026', 'https://www.ucl.ac.uk/news/2026/sep/analysis-your-brain-runs-20-watts-could-brain-inspired-computing-do-same'], ['Scientific American', 'https://www.scientificamerican.com/article/could-brain-inspired-computers-run-on-the-same-amount-of-power-as-a-human-brain/']] },
  { id: 'infection', field: 'Medicine', ask: 'What do we do when bacteria defeat our medicines?', ours: 'medicine',
    now: 'About one in six confirmed bacterial infections resisted antibiotics in 2023, and few new medicines are on the way.',
    from: [['World Health Organization', 'https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance']] },
  { id: 'language', field: 'Language', ask: 'How can a computer understand everyone in India?',
    now: 'The census counts 121 languages. Voice technology still serves only the biggest of them.',
    from: [['Language Atlas of India, 2011', 'https://ruralindiaonline.org/en/library/resource/language-atlas-of-india-2011/'], ['VAANI, 2026', 'https://arxiv.org/html/2603.28714v2']] },
  { id: 'lossless', field: 'Materials', ask: 'Can electricity travel without any loss in an ordinary wire?',
    now: 'The best material we have at normal pressure must be colder than −122 °C. That record was set in March 2026.',
    from: [['University of Houston, 2026', 'https://www.uh.edu/nsm/news-events/stories/2026/0310-superconductivity-record.php']] },
  { id: 'water', field: 'Water', ask: 'How do you make safe water where there is none?',
    now: 'One in four people still has no safe drinking water at home when they need it.',
    from: [['WHO and UNICEF, 2025', 'https://www.who.int/news/item/26-08-2025-1-in-4-people-globally-still-lack-access-to-safe-drinking-water---who--unicef']] },
  { id: 'plastic', field: 'Waste', ask: 'Can plastic be used again and again?', ours: 'chakra',
    now: 'Only 9% of the plastic waste of 2019 was recycled in the end. Almost half went to landfill.',
    from: [['OECD, Global Plastics Outlook', 'https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en/full-report/component-5.html']] },
  { id: 'earthquake', field: 'The earth', ask: 'Can we know about an earthquake before it comes?',
    now: 'No scientist has ever predicted a major one. Today’s warnings begin only after the ground has started to move.',
    from: [['US Geological Survey', 'https://www.usgs.gov/faqs/can-you-predict-earthquakes']] },
];

/* How a question moves here. */
export const method = [
  ['The question', 'We write down what nobody knows, in one sentence.'],
  ['The evidence', 'What others have tried, and where it stopped working.'],
  ['The smallest test', 'One experiment on the bench that could prove us wrong.'],
  ['The result', 'Written down and kept, also when the answer is no.'],
  ['The first machine', 'Built only when the numbers say it is worth building.'],
];
