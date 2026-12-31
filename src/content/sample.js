/* Dummy names and a dummy address, given by the owner for the team review
   (31 Dec 2026). They fill the blanks of owner.js only when the site is built
   with SAMPLES=1 (.github/workflows/deploy.yml), and every block that uses them
   says "Sample" on the page. They never reach search engines' structured data,
   the files for AI agents, or a customer's quote.

   To end the review: fill in owner.js, then set SAMPLES to '' in the workflow. */
export default {
  team: [
    { name: 'Abhinav Tiwari', role: 'Founder and CEO' },
    { name: 'Aditya Gotecha', role: 'Head of electronics' },
    { name: 'Abhijeet Singh Chouhan', role: 'Firmware lead' },
    { name: 'Praval Gaur', role: 'Website lead' },
    { name: 'Aviral Raj', role: 'LED board production' },
    { name: 'Meera Kulkarni', role: 'Product and graphic design' },
    { name: 'Ananya Iyer', role: 'Orders and accounts' },
    { name: 'Sam Oberoi', role: 'Installation and service' },
  ],
  city: 'Jhalawar, Rajasthan',
  address: 'Plot 00, Sample Road, Jhalawar, Rajasthan 326001',
};
