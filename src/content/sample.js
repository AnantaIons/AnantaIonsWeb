/* Dummy names and a dummy address, given by the owner for the team review
   (31 Dec 2026). They fill the blanks of owner.js only when the site is built
   with SAMPLES=1 (.github/workflows/deploy.yml), and every block that uses them
   says "Sample" on the page. They never reach search engines' structured data,
   the files for AI agents, or a customer's quote.

   To end the review: fill in owner.js, then set SAMPLES to '' in the workflow. */
export default {
  team: [
    { name: 'Abhinav Tiwari', role: 'Founder and CEO', study: 'B.Tech in Electronics and Communication', line: 'Decides which problems we take on, and answers for the result.' },
    { name: 'Agent Black Wolf', role: 'Chief Advisor, an AI', line: 'Asks the uncomfortable question before a customer does. Never sleeps, and never signs a cheque.' },
    { name: 'Aditya Gotecha', role: 'Head of electronics', study: 'M.Tech in Power Electronics', line: 'Draws the circuits and chooses parts that can still be bought next year.' },
    { name: 'Abhijeet Singh Chouhan', role: 'Firmware lead', study: 'B.Tech in Computer Science', line: 'Writes the code inside the machine, and the notes that explain it.' },
    { name: 'Karan Yadav', role: 'Projects and clients', line: 'Talks to the customer first and brings the real problem back to the bench.' },
    { name: 'Praval Gaur', role: 'Connected devices research', study: 'B.Tech in Electronics, M.Tech in Embedded Systems, PhD in Connected Devices', line: 'Finds out how machines can keep talking when the network is weak.' },
    { name: 'Aviral Raj', role: 'Display electronics lead', study: 'B.Tech in Electronics, M.Tech in VLSI Design, PhD in Display Electronics', line: 'Works on how a board is driven, so the text stays bright and steady.' },
    { name: 'Meera Kulkarni', role: 'Product and graphic design', study: 'B.Des in Product Design', line: 'Gives a circuit board a case that people want to touch.' },
    { name: 'Ananya Iyer', role: 'Orders and accounts', study: 'B.Com and M.Com', line: 'Keeps every quote, bill and date in order.' },
    { name: 'Sam Oberoi', role: 'Installation and service', study: 'ITI in Electronics', line: 'Goes to the site, and goes back when something is wrong.' },
  ],
  city: 'Jhalawar, Rajasthan',
  address: 'Plot 00, Sample Road, Jhalawar, Rajasthan 326001',
};
