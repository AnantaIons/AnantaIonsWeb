/* ============================================================================
   Careers. Nothing here may be invented: an open post is listed only when the
   owner has given it. To publish one, add it to OPENINGS, for example
     { title: 'Firmware engineer', place: 'Remote', type: 'Full time',
       text: 'What the person will do.', needs: ['One need', 'Another need'] }
   ========================================================================= */
export const OPENINGS = [];

/* The kinds of work we do, one per division, and what to show us. `id`
   also picks the picture (public/world/p_*.webp). `intern` marks the fields the
   owner is looking for interns in (30 Dec 2026: software and electronics). Pay,
   length and place are not given yet, so the page does not mention them. Remove
   the mark when a place is filled. */
export const FIELDS = [
  { id: 'engineering', intern: true, name: 'Electronics', text: 'Circuits, boards and the firmware that runs on them.', show: 'A board you brought to life, or code that runs on a chip.' },
  { id: 'digital', intern: true, name: 'Software', text: 'Websites, apps and the systems behind them.', show: 'A link we can open and use, or your code.' },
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
