/* ============================================================================
   Careers. Nothing here may be invented: a place is shown as open only when the
   owner has asked for it.
   ========================================================================= */

/* `open` marks what the owner is looking for (30 Dec 2026: interns in software
   and electronics, and two subject matter experts). Pay, length, place and the
   experts' subjects are not given yet, so the page does not state them: the
   form asks. Remove the mark, or the line, when a place is filled. The rest are
   kinds of work anyone can write to us about. `id` picks the picture
   (public/world/p_*.webp). */
export const FIELDS = [
  { id: 'engineering', open: 'Intern', as: 'an intern in electronics', name: 'Electronics', text: 'Circuits, boards and the firmware that runs on them.', show: 'A board you brought to life, or code that runs on a chip.' },
  { id: 'digital', open: 'Intern', as: 'an intern in software', name: 'Software', text: 'Websites, apps and the systems behind them.', show: 'A link we can open and use, or your code.' },
  { id: 'expert', open: 'Two places', as: 'a subject matter expert', expert: true, name: 'Subject matter expert', text: 'You know one subject deeply, and can guide others in it.', show: 'A hard problem in your subject, and how you solved it.' },
  { id: 'displays', name: 'LED displays', text: 'Building boards, wiring them safely and putting them up.', show: 'Photos of something you built, wired or installed.' },
  { id: 'design', name: 'Design', text: 'Product form, brands, 3D pictures, film and print.', show: 'Three pieces you are proud of.' },
  { id: 'components', name: 'Parts and supply', text: 'Finding the right part, checking it, packing it and sending it.', show: 'How you would tell a good part from a bad copy.' },
  { id: 'research', name: 'Research', text: 'Questions that need patience, careful tests and honest notes.', show: 'A question you keep coming back to.' },
  { id: 'next', name: 'Something not on this list', text: 'We add new fields. Most of them begin with one person.', show: 'What you would start, and why.' },
];

export const LOOK_FOR = [
  ['You finish things', 'A small thing that works tells us more than a big idea that does not.'],
  ['You say what is wrong', 'Early and plainly, about your own work too.'],
  ['You think of the person using it', 'A shopkeeper, a student, a parent at the school gate. If they cannot use it, it is not done.'],
];
