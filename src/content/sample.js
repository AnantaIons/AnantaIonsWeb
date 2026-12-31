/* Dummy names and a dummy address, given by the owner for the team review
   (31 Dec 2026). They fill the blanks of owner.js only when the site is built
   with SAMPLES=1 (.github/workflows/deploy.yml), and every block that uses them
   says "Sample" on the page. They never reach search engines' structured data,
   the files for AI agents, or a customer's quote.

   To end the review: fill in owner.js, then set SAMPLES to '' in the workflow. */
export default {
  team: [
    { name: 'Narendra Tiwari', role: 'Founder' },
    { name: 'Ms Tara', role: 'Co-founder' },
    { name: 'Abhinav Tiwari', role: 'Chief Executive Officer' },
    { name: 'Kavita Soni', role: 'Head of electronics' },
    { name: 'Sandeep Nagar', role: 'Firmware lead' },
    { name: 'Pooja Rathore', role: 'Website lead' },
    { name: 'Imran Sheikh', role: 'LED board production' },
    { name: 'Deepak Suman', role: 'Testing and quality' },
    { name: 'Neha Jain', role: 'Product and graphic design' },
    { name: 'Mahesh Bairwa', role: 'Installation and service' },
    { name: 'Ritu Verma', role: 'Orders and accounts' },
  ],
  city: 'Jhalawar, Rajasthan',
  address: 'Plot 00, Sample Road, Jhalawar, Rajasthan 326001',
};
