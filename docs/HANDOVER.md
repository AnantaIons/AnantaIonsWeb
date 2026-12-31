# Ananta Ions website: handover

Last updated: 31 Dec 2026, after the clean-up that made Home the brand page and gave every work its own company page. Read this before changing anything.

## 1. Where things are

| What | Where |
|---|---|
| Live site | https://anantaions.github.io/AnantaIonsWeb/ |
| Repository | https://github.com/AnantaIons/AnantaIonsWeb (public, so keep private notes out of it) |
| Live branch | `main`. Every push builds, runs the audit, and publishes only if the audit passes (about 4 minutes) |
| Last version before the rebuild | commit `3206c36` |
| Search engines | Indexing is on (`INDEXABLE: 'true'` in `.github/workflows/deploy.yml`) |
| Review stage | The owner's team reads the live link. Dummy names and a dummy address show with the words "Sample names" and "Sample address" (`SAMPLES: '1'` in the workflow, `src/content/sample.js`). Fill in `src/content/owner.js` and set `SAMPLES` to `''` before customers get the link |

## 2. What the site says

**Ananta Ions. We take on the hardest problems and stay until they are solved.** A technology, research and services company in India: the owner's definition of 31 Dec 2026 ("a technology, research, service company that works for excellence and hardest challenges"). The promise, the kind of company and the description live in `src/content/site.js` and go from there to Home, About, the share picture (`node scripts/og-image.mjs`), the structured data and `llms.txt`. "It has to work when nobody is watching", the promise from his brief, is now what we stand by on Home. **On Home it is never an LED company** (owner, 31 Dec 2026): LED boards are one of its works and come last in the headline, the menu, the planets and the footer. The location is written as **India** until the owner fills in a city in `owner.js`.

**One brand, several companies** (owner, 31 Dec 2026: "like each work as an independent company under the same brand", "like Google"). `/` tells only the brand: one door to each kind of work, what we stand by, what the name means, where we want to go. Few words, no products, no prices, no project list. Every kind of work is like its own company: own name, own menu in a second header row, own colour for everything one can press (`companies` in `src/content/divisions.js`, `.co` and `main[data-co]` in `hand.css`). Header and footer belong to the brand and stay gold.

The header has Engineering (with Projects under it), Research, Websites, LED Boards, About and Contact. The footer lists the same four first, then the company, then Shop, Learn, Journal and Design Studio under "More". The brief had taken Research out of both; it came back on 31 Dec 2026, because a research company has to show its research. Careers and Explore keep their pages but are in neither.

The name is written **Ananta Ions**, never in capitals. Do not use the word "Universe" in the text; the page is called Explore.

Six divisions, one list in `src/content/divisions.js`. They are where we work today, not a limit: the forming world on the last orbit of Explore ("What comes next?") and the "Something new" enquiry keep the door open. Home shows the four we lead with (`main`).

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

Contact details, all real: phone and WhatsApp +91 78911 47275, ananta.ions@outlook.com, Instagram @anantaions (`src/content/site.js`).

## 3. Rules

1. **No fake content.** No invented customers, testimonials, numbers, prices or installations. Demos are labelled as fictional, simulations as simulations, AI images as AI images.
2. **True stages only.** Every project and research programme shows its real stage: concept, in development, prototype or complete. "Advanced materials" is an interest, not a running project, and the site says so.
3. **Plain, human copy.** Short, concrete sentences. The owner found the earlier text too generic (31 Dec 2026): say a fact that could only be about us, and where we would say no. No slogans in place of facts.
4. **Do not describe the internal hardware of our own controller.** Generic teaching material, like the circuit explorer, is fine.
5. **No personal details** of anyone behind the company.
6. **Black, gold and copper** are the identity. Patina green is the third colour, used for Research and success states.
7. **LED prices stay on Displays,** not on the home page. One rule sets every price: `boardPrice()` in `src/content/pricing.js`. A board is always whole panels, and one panel counts as 1 ft wide and 0.5 ft high, so sizes are written width × height in feet and there are no custom sizes (`sizeText()`). The price is a fixed amount for the controller and power supply plus the area times a rate, so a bigger board costs less per sq ft: single colour ₹1,800 + ₹1,500 per sq ft (smallest order ₹5,199), full colour ₹2,400 + ₹3,150 per sq ft (smallest order ₹7,999). Battery backup adds a share that is higher on small boards. Show a price only with `BoardPrice.jsx`: `scripts/check-prices.mjs` recalculates every price on the finished page and stops the build if one differs. The studio gets the same numbers at build time. **The battery part has no capacity and no running time behind it yet**: it is a price rule only (area × rate × share). The owner has to choose the hours first.
8. **One price, stated once.** No discounts, no crossed-out or earlier prices, no "launch price", "you save" or referral offers (owner, 31 Dec 2026). `scripts/check-prices.mjs` stops the build if one comes back, or if one of the six ready boards leaves the price the owner fixed. A board with battery is always shown as board + battery = total.
9. **Learning is mentorship, not sales.** Students build, we guide. Add every new project, small or large, to `src/content/learn.js` with its true stage.
10. Show changes before publishing, and publish only when the owner says so. The audit must pass.
11. **Three pencil notes and no more** (owner, 31 Dec 2026): "yes, we counted" on Displays, the ring note on Engineering, "the real board" on Projects. Drawings in the notebook keep their handwriting.
12. **Every drawn scene with a board in it says "3D picture"** (`Drawn` in `Shot.jsx`). Do not make pictures of people, workshops or installed boards. Real photos and videos go to `public/real/` with `python3 scripts/real.py`; an empty slot shows nothing (`Real.jsx`).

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
public/world/     rendered 3D pictures, dark and light (packed by scripts/world.py)
public/ink/       sketches, block diagrams and paper, written by scripts/ink.py
```

**Add a page:** an entry in `lib/pages.js`, a page component, an entry file, and the component name in `entry-server.jsx`.

**The opening** (`Opening.jsx`): one still picture and a headline that is a slogan crossed out by hand, with the meaning of our name written under it ("without an end."), then the promise. No line about a project stands here: the owner took them out on 31 Dec 2026, together with the power-cut sketch below, because Home must not explain the work. Until 31 Dec 2026 a camera flew over the board while the visitor scrolled; it dropped frames on ordinary office computers, so it was taken out. Do not tie drawing to the scroll again.

**Scrolling comes first** (`src/lib/rest.js`): while the page moves, no loop draws anything (`moving()`), and it goes on once the page rests (`rested(fn)`). Animations that never end may use only `transform` and `opacity`, and run only while they are on screen. No `mix-blend-mode`, `backdrop-filter` or `filter` on anything that moves.

**The planets** (`Universe.jsx`, `planets.js`): live WebGL with no library. `items` says which divisions to show: four on Home, all six on Explore. On Home the orbits are fitted to the room the heading leaves (`few` in the code), so that for a whole turn no name touches the ring, the heading or another planet. Each division has its own orbit. The section has its final size from the first paint (`.js .uni`); the ring shows when it stands in its place (`data-live="sky"`), planets and names when they are ready (`data-live="all"`), so a refresh does not jump. Sectors come from `divisions.js`, and each one is a raised continent: a height map is drawn once per planet (`BAKE`), and every pixel walks down onto that relief, so coasts, cliffs and hills are real. The chosen continent rises. After changing how a planet looks, run `node scripts/planet-stills.mjs`.

Without JavaScript, without WebGL, or with reduced motion, every page still works and reads in full.

**Pictures of parts, night scenes, the open board, the Chakra bin and website mock-ups:** `scripts/world-3d/props.py` renders them, `scripts/props.py <render folder>` puts them on the site. `scripts/grade.py` gives a photo the same night look.

**Demo websites** (`public/demos/`): six made-up businesses, one folder each, with `base.css` and `demo-bar.js` shared. Pictures come from `scripts/world-3d/demos.py`. After any change run `node scripts/demo-shots.mjs`, which takes the screenshots used in the moving tiles on Digital.

**Moving tiles** (`Reel.jsx`): scroll by themselves, can be dragged or swiped, rest under the pointer and have a Pause button. The second copy that closes the loop is added in the browser, hidden from screen readers and the Tab key.

**Share picture:** `node scripts/og-image.mjs`.

## 6. Design

- Colours: black `#080808`, panels `#0E0D0C` and `#171513`, gold `#CFA250`, copper `#B86B43` (small text `#D98F63`), white, warm grey `#B5ADA3`.
- Type: Jost for headings, Manrope for reading, Noto Sans Devanagari for अनन्त. All self-hosted.
- **Two themes.** Black is the default. The switch in the header writes `data-theme="light"` on `<html>` and remembers it (`ThemeToggle.jsx`; an inline script in `scripts/pages.mjs` sets it before the first paint). Colours are tokens at the top of `aurum.css`; write new CSS only with tokens, and put `.night` on a part that must stay dark. 3D pictures exist twice, in `public/world/` and `public/world/light/` (`public/work/` the same way); use `Shot.jsx`. The audit checks contrast in both themes.
- **By hand** (`hand.css`): a gold pencil over the printed page. Notes in the margin, crossed-out words, sketches, paper grain, squared paper, and layouts that are off balance on purpose. The drawings come from `scripts/ink.py` (`ink-drawings.py` for sketches, `ink-blocks.py` for block diagrams), the lettering from `scripts/hand-font.py`. `Hand.jsx` has `Ink`, `Note`, `Story` and `Diagram`.
- **Every project has a block diagram** (owner, 31 Dec 2026), drawn from its real code and wiring notes: one function in `ink-blocks.py`, its description in `src/content/diagrams.js`. Our own display controller is shown from outside only.
- **Colours through the whole site** (owner, 31 Dec 2026). Gold and copper lead. Beside them stand six Indian pigments (`--haldi` turmeric, `--neel` indigo, `--sindoor` vermilion, `--gulal` rose, `--tamba` copper, `--neem` green), each with a paper tint (`--neel-t` ...), for both themes, at the top of `aurum.css`. `data-tone="neel"` on any element gives it that pencil, tint and glow: divisions have theirs in `divisions.js`, other pages in `Layout.jsx`, projects in `projects.js`. The six orbits, the lines, the notes, the stage words and the footer follow. The notebook has blue squares and a red margin line. In drawings red is power, stop and mistakes, blue is water, green is radio and "it works". Buttons stay gold.
- **Matte and gloss** are balanced: board, paper, buttons and copper are matte; gloss is for the gold ball, lit LEDs and a button under the pointer.
- **From the notebook** (`src/content/notebook.js`): true stories of what went wrong and what we did. Add one whenever something goes wrong on the bench; this is what makes strangers trust us.
- Buttons are pills, cut by hand. Panels and pictures have square corners. The stage ring is the brand mark filled as far as a project has got.
- The making-of strip (`Cycle.jsx`, pictures from `scripts/world-3d/cycle.py`) belongs to its own page only: electronics on Engineering, websites and apps on Digital, LED boards on Displays, a question growing into something useful on Research, how parts travel on Components. No other page shows one (owner, 31 Dec 2026).
- **Careers** (`Careers.jsx`, `src/content/careers.js`): the gap in our ring is the open place. It leads with the open places the owner asked for on 30 Dec 2026: interns in software and electronics, and two subject matter experts (`open` on a line). Pay, length, place and the experts' subjects are not given, so the page does not state them. Never invent an open place. The form only writes a WhatsApp message or an email that the visitor sends. Picture: `scripts/world-3d/careers.py`.
- **What only the owner knows** is in one file, `src/content/owner.js`: people, city, address, GST number, domain, business email, warranty, delivery and payment terms, clients who may be named. A blank line means "not confirmed" and hides its block; filling it in shows it: below the prices (`Terms.jsx`), in "What if something stops working?", in the footer and on Contact (`Where.jsx`), on About. Dummy values live only in `sample.js` and never reach structured data or the files for AI agents.
- **Warranty and returns, Privacy** are drafts in `src/content/policies.js`. They are built only when `policiesApproved` is true, and the build stops while a gap is open.
- **Team** (About, `#people`, near the top): appears only when `team` has names. Photos go to `public/real/`; a person without a photo gets initials in our ring, never a drawn face.
- **Tab icon:** `public/favicon.svg` is the real mark drawn heavier for 16 px. After changing it, make `favicon-96.png` and `icon-180.png` again and raise `?v=` in `scripts/pages.mjs`.
- **LED colours:** single-colour boards come in amber, red, white and green, and a visitor can switch the colour of all of them (`LedPicker.jsx`). Rangoli boards are drawn in moving full colour (`RgbBoard.jsx`). Unlit LEDs stay dark; only lit ones glow.
- The footer is a map of the site (`groups` in `SiteFooter.jsx`). Add every new page or main section there.
- The header stays at the top on every width. It hides while the visitor scrolls down and returns when they scroll up, use the keyboard or open the menu (`Masthead.jsx`, `.is-away` in `tune.css`). The basket opens inside the header, so never move the header while `.drawer` exists.
- **Website work** (`Digital.jsx`, `TEMPLATES`) is shown only on Digital, each piece with its true stage: live and our own, on trial, being built. No client is named anywhere, also not in this repository, until `clients` in `src/content/owner.js` holds a written yes. Our own site is called our own.
- Lists that used to be on Home moved to where they belong: projects to Engineering, "What you get from us" and "Do not take our word for it" to About.

## 7. Open items

1. Real photos and videos of the boards, for Projects and Displays. The clock picture on Projects (`public/work/board-clock.webp`) is a small crop from our Instagram page; replace it with the original video.
   The true stage of the LoRa Messaging Terminal: it is listed as a concept until the owner says otherwise.
2. Shop data: exact variants, prices and stock. "Ask price" shows until then.
3. Client names: ask each client for a written yes, then add them to `clients` in `src/content/owner.js`.
4. Confirm which single LED colours are supplied (the site says amber, red, white and green).
5. What the battery option holds and how many hours it runs (rule 7).
6. The blanks in `src/content/owner.js`, and the two policy drafts.

## 8. Moving to your own domain

Rehearsed on 31 Dec 2026 with a made-up name: after steps 3 and 4 no link, tag, sitemap entry or AI file still named the old address.

1. Buy the domain. At its DNS, point it to GitHub Pages as GitHub's guide "Managing a custom domain" says.
2. GitHub, repository Settings, Pages: enter the domain, wait for the check, switch on "Enforce HTTPS".
3. `src/content/owner.js`: fill in `domain` and `email`. The Outlook address then disappears everywhere.
4. `.github/workflows/deploy.yml`: `BASE_PATH: /`, and `SITE_ORIGIN` and `VITE_SITE_ORIGIN` to `https://your-domain`. Canonical links, social tags, the sitemap, internal links and the llms files follow by themselves.
5. Push to `main`, then open five old links, for example `https://anantaions.github.io/AnantaIonsWeb/displays/`. Each must arrive on the new address.
6. Change the link in the Instagram bio, the WhatsApp Business profile, this file, the README and the repository's "About", and give the new sitemap to Google Search Console.
