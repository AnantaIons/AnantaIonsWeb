# Ananta Ions website: handover

Last updated: 30 Dec 2026, after the full rebuild. Read this before changing anything.

## 1. Where things are

| What | Where |
|---|---|
| Live site | https://anantaions.github.io/AnantaIonsWeb/ |
| Repository | https://github.com/AnantaIons/AnantaIonsWeb (public, so keep private notes out of it) |
| Live branch | `main`. Every push builds, runs the audit, and publishes only if the audit passes (about 4 minutes) |
| Last version before the rebuild | commit `3206c36` |
| Search engines | Indexing is on (`INDEXABLE: 'true'` in `.github/workflows/deploy.yml`) |

## 2. What the site says

**Ananta Ions. Engineering beyond the ordinary.** A technology and engineering company from India. The location is written as **India** only, never a city.

The name is written **Ananta Ions**, never in capitals. Do not use the word "Universe" in the text; the page is called Explore.

Six divisions, one list in `src/content/divisions.js`. They are where we work today, not a limit: the forming world on the last orbit ("What comes next?"), the note after the six on the home page and the "Something new" enquiry keep the door open.

| Division | Page | Planet |
|---|---|---|
| Ananta Engineering | `/engineering/` | black world with gold circuit traces |
| Ananta Digital | `/digital/` | city lights |
| Ananta Displays | `/displays/` | globe of LEDs with a running message |
| Ananta Design Studio | `/design-studio/` | copper and cream storm bands |
| Ananta Components | `/shop/` | bronze world in a ring of parts |
| Ananta Research | `/research/` | patina green with gold cracks |

**Digital and Design Studio never share work.** Digital: everything that runs on a screen (websites, apps, UI and UX, automation), with our own website designs shown as templates. Design Studio: everything you hold and recognise (product form, brands, 3D and motion, print). LED board layouts belong to Displays.

Research has four programmes, all at concept stage: artificial body parts, a personal AI assistant, new medicine and Chakra (`src/content/research.js`). They replaced Ananta Jeevan (longevity) on 30 Dec 2026 at the owner's request. The health ones never promise a cure, a treatment or a date, and say what has to be proven. The quantum computing language was removed on purpose, and display work lives only in Displays.

Other pages: Home, Explore (`/explore/`), Projects, Learning (`/learn/`), About, Careers (`/careers/`), Journal, Contact (`/start/`), research detail (`/research/explore/`). `/websites/` forwards to `/digital/`, `/universe/` to `/explore/`, `/college-projects/` to `/learn/`, and `/displays/templates/` to the design studio on `/displays/#studio`.

**Everything about LED boards is on `/displays/`,** and each fact is said once (the page was cut to half its length on 30 Dec 2026 because it repeated itself; keep it short). Order: why go digital (six short reasons), one board through a day with shops, school and college in the same place (`#campus` opens the school), the picture beside its controls so the whole thing fits a laptop screen, boards and prices with the payback calculator, display solutions as one moving row, what comes in the box, two running demos (one line each, a plus sign opens them), how to order beside the common questions, parts and kits (folded), and last the design studio with the ready layouts (folded). A link to `#parts`, `#layouts` or a project unfolds it. Sample messages live in `src/content/uses.js`; the build stops if a line does not fit its board. The scenes come from `scripts/world-3d/days.py` with empty boards, and `src/content/scenes.json` says where the live boards sit.

Contact details, all real: phone and WhatsApp +91 78911 47275, ananta.ions@outlook.com.

## 3. Rules

1. **No fake content.** No invented customers, testimonials, numbers, prices or installations. Demos are labelled as fictional, simulations as simulations, AI images as AI images.
2. **True stages only.** Every project and research programme shows its real stage: concept, in development, prototype or complete. "Advanced materials" is an interest, not a running project, and the site says so.
3. **Plain, human copy.** Short, concrete sentences.
4. **Do not describe the internal hardware of our own controller.** Generic teaching material, like the circuit explorer, is fine.
5. **No personal details** of anyone behind the company.
6. **Black, gold and copper** are the identity. Patina green is the third colour, used for Research and success states.
7. **LED prices stay on Displays,** not on the home page. One rule sets every price: `boardPrice()` in `src/content/pricing.js`. A board is always whole panels, and one panel counts as 1 ft wide and 0.5 ft high, so sizes are written width × height in feet and there are no custom sizes (`sizeText()`). The price is a fixed amount for the controller and power supply plus the area times a rate, so a bigger board costs less per sq ft: single colour ₹1,800 + ₹1,500 per sq ft (smallest order ₹5,199), full colour ₹2,400 + ₹3,150 per sq ft (smallest order ₹7,999). Battery backup adds a share that is higher on small boards. Show a price only with `BoardPrice.jsx`: `scripts/check-prices.mjs` recalculates every price on the finished page and stops the build if one differs. The studio gets the same numbers at build time.
8. **No sale talk.** No discounts, crossed-out prices, "you save" or referral offers. Prices are stated once, plainly. On 30 Dec 2026 the owner asked for a launch discount: the boards carry the label "Launch price" (`PRICE_LABEL` in `src/content/pricing.js`). Every board also shows, crossed out, the price this site really asked from 22 Nov to 30 Dec 2026 (`EARLIER`: fixed prices for the ready boards, the old calculator rate for other sizes), with that date; it hides itself after 30 Jun 2027. Never show a higher price that was not really asked. The owner's costs and profit stay out of this repository.
9. **Learning is mentorship, not sales.** Students build, we guide. Add every new project, small or large, to `src/content/learn.js` with its true stage.
10. Show changes before publishing, and publish only when the owner says so. The audit must pass.

## 4. Commands

```bash
npm ci
npx playwright install chromium
BASE_PATH=/AnantaIonsWeb/ npm run build
BASE_PATH=/AnantaIonsWeb/ node scripts/serve-dist.mjs &   # http://localhost:8125/AnantaIonsWeb/
BASE_PATH=/AnantaIonsWeb/ npm run qa                      # must end "All technical checks passed."
```

Always build links with `path('/route/')`, never a hard-coded `/`.

## 5. How it is built

Vite and Preact. Every page is prerendered to plain HTML, then made interactive.

```
src/content/      all text and data: divisions, projects, research, approach, pricing, catalogue, journal
src/lib/pages.js  every route, title and description
src/pages/        one file per page        src/entries/  one client entry per page
src/components/   Opening, Universe, planets, StageRing, ProjectDemo, MarkConstruction, Cycle, Masthead, Ui ...
src/styles/       aurum.css (identity and layout), parts.css (shop, LED and form tools), tune.css (last adjustments)
public/world/     rendered 3D pictures and the camera move
```

**Add a page:** an entry in `lib/pages.js`, a page component, an entry file, and the component name in `entry-server.jsx`.

**The opening** (`Opening.jsx`): one 3D camera move, scrubbed by scroll, that ends above the board and dissolves into the planets. Frames are packed in `public/world/move-*.webp`, with their layout in `src/content/world.json`. `scripts/world.py <render folder>` rebuilds both. The Blender scripts are in `scripts/world-3d/`.

Only 44 pictures (36 on phones) are stored. `flight.js` draws the views in between with WebGL2: it knows how high every point of the board is (`public/world/move-dh.webp` and `move-mh.webp`), so it moves the two nearest pictures to where the camera really is instead of fading one into the other. Fading looked jittery. Things to keep in mind:

- `camera()` in `flight.js` must stay the same as `path()` in `scripts/world-3d/scene.py`. After a new render, run `height.py` in Blender and then `scripts/world.py --heights <folder>`.
- While the visitor scrolls, nothing may unpack a picture, compile a shader or read the layout. Pictures are unpacked with `createImageBitmap` and sent to the graphics card one per frame; the planets compile in the background and draw their maps while the page is at rest.
- The easing uses real time, so it feels the same at 60 and 144 Hz.
- On a slow computer the picture gets smaller first, then falls back to the old fade. Computers without a graphics card use the fade from the start.

**The planets** (`Universe.jsx`, `planets.js`): live WebGL with no library. Each division has its own orbit. Sectors come from `divisions.js`, and each one is a raised continent: a height map is drawn once per planet (`BAKE`), and every pixel walks down onto that relief, so coasts, cliffs and hills are real. The chosen continent rises. After changing how a planet looks, run `node scripts/planet-stills.mjs`.

Without JavaScript, without WebGL, or with reduced motion, every page still works and reads in full.

**Pictures of parts, night scenes, the open board, the Chakra bin and website mock-ups:** `scripts/world-3d/props.py` renders them, `scripts/props.py <render folder>` puts them on the site. `scripts/grade.py` gives a photo the same night look.

**Demo websites** (`public/demos/`): six made-up businesses, one folder each, with `base.css` and `demo-bar.js` shared. Pictures come from `scripts/world-3d/demos.py`. After any change run `node scripts/demo-shots.mjs`, which takes the screenshots used in the moving tiles on Digital.

**Moving tiles** (`Reel.jsx`): scroll by themselves, can be dragged or swiped, rest under the pointer and have a Pause button.

**Share picture:** `node scripts/og-image.mjs`.

## 6. Design

- Colours: black `#080808`, panels `#0E0D0C` and `#171513`, gold `#CFA250`, copper `#B86B43` (small text `#D98F63`), white, warm grey `#B5ADA3`.
- Type: Jost for headings, Manrope for reading, Noto Sans Devanagari for अनन्त. All self-hosted.
- Buttons are pills. Panels and pictures have square corners. The stage ring is the brand mark filled as far as a project has got.
- The strip above the footer (`Cycle.jsx`, pictures from `scripts/world-3d/cycle.py`) follows the page: electronics on Engineering, how parts are packed and shipped on the shop, websites and apps on Digital, LED boards on Displays, and a question growing into something useful on Research. General pages show electronics, websites and displays in turn. The owner turned down an infinity symbol there.
- **Careers** (`Careers.jsx`, `src/content/careers.js`): the gap in our ring is the open place. It leads with the open places the owner asked for on 30 Dec 2026: interns in software and electronics, and two subject matter experts (`open` on a line). Pay, length, place and the experts' subjects are not given, so the page does not state them. Never invent an open place. The form only writes a WhatsApp message or an email that the visitor sends. Picture: `scripts/world-3d/careers.py`.
- **Who leads** (About, `#people`): Founder and Chief Technical Consultant, by title only. Never add names.
- **Tab icon:** `public/favicon.svg` is the real mark drawn heavier for 16 px. After changing it, make `favicon-96.png` and `icon-180.png` again and raise `?v=` in `scripts/pages.mjs`.
- **LED colours:** single-colour boards come in amber, red, white and green, and a visitor can switch the colour of all of them (`LedPicker.jsx`). Rangoli boards are drawn in moving full colour (`RgbBoard.jsx`). Unlit LEDs stay dark; only lit ones glow.
- The footer is a map of the whole site (`groups` in `SiteFooter.jsx`): divisions, LED displays, our work, company. Add every new page or main section there.
- The header stays at the top on every width. It hides while the visitor scrolls down and returns when they scroll up, use the keyboard or open the menu (`Masthead.jsx`, `.is-away` in `tune.css`). The basket opens inside the header, so never move the header while `.drawer` exists.
- **Website work is shown without client names** (`Digital.jsx`, `TEMPLATES`), and only on Digital, not on Projects. Who we built for is listed at the end of that page (`BUILT_FOR`). A site still being built says so and gets its link when it is live. Our own site is called our own, not a client.
- The home page has no live demo and no Chakra section; those are on Projects and Research.

## 7. Open items

1. Real photos and videos of the boards, for Projects and Displays.
2. Shop data: exact variants, prices and stock. "Ask price" shows until then.
3. The Vilasta: add the link in `BUILT_FOR` (`src/pages/Digital.jsx`) when the site launches on its own address.
4. Confirm which single LED colours are supplied (the site says amber, red, white and green).
5. A custom domain.
