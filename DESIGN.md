# Ananta Ions: how it looks, moves and speaks

The rules of the design on one page. The values live in the code (`src/styles/aurum.css`, `hand.css`, `motion.css`); use the names, never raw values.

## The idea

One ring, one piece missing, one gold ball that fits. The ring is a problem, the ball is the answer. It is our logo, the story on Home, and it returns in every picture.

## Colour

| Name | Black theme | Light theme | Use |
|---|---|---|---|
| `--k` | `#080808` | `#F6F5F2` | the page |
| `--gold` | `#CFA250` | darker gold | our brand: header, footer, buttons that belong to nobody else |
| `--copper` | `#B86B43` | same | the ring |
| `--haldi` turmeric | | | Engineering |
| `--neem` green | | | Research, and "it works" |
| `--neel` indigo | | | Websites |
| `--sindoor` vermilion | | | LED Boards |
| `--tamba`, `--gulal` | | | Shop, Learn, Design Studio |

`data-tone="neel"` on any element gives it that colour (`--pen`), its tint and its button. One page has one colour, from the button in the header to the footer (`data-own`, owner, 31 Dec 2026). Only Home is gold for all. The colour of a page is also the light in its pictures: `scripts/world-3d/tone.py` gives a picture the light of another page.

## Type

Jost for headings, 400 weight, large and tight. Manrope for reading, 17 px and more. Noto Sans Devanagari for अनन्त. Lines stay under 60 characters. No capitals for labels, no small label above a heading.

## Layout

Left aligned. One thought in each part of a page, and room around it. Lists are hairlines and large words, not boxes. A box (`.card`) is only for something one can use or buy. Tap targets are 44 px, and never under 24 px.

## Pictures

- One object, one light, a dark room in the colour of the page (`scripts/world-3d/works.py`, the story in `story.py`).
- No picture ends at an edge. In the dark its sides fade out (`--soft`), and a dark part of a page goes over into daylight through its own colour (`.melt`, `.dusk`): quiet and short, and never with a visible line or band: two ramps with fine grain, not a CSS gradient (owner, 31 Dec 2026). On Home it has no colour.
- The first picture of a page is loaded with the page (`FIRST` in `scripts/pages.mjs`), the others ahead of the visitor (`picturesAhead()` in `src/mount.jsx`).
- No pictures of people, workshops or installed boards. Real photos go to `public/real/`.
- No label that explains what everybody can see ("3D picture", "sample image").

## Drawings

Block diagrams and sketches are exact technical drawings from `scripts/plans.py`: Jost, 2 px lines, squared paper. Red is power and stop, blue is water, green is radio. With `live`, small lights run along the wires.

## Motion

Small and light. It may use only `transform` and `opacity`, never follows the scroll position, and stands still with "reduce motion". What exists: headlines whose words rise one after the other (`Say.jsx`), large words in lists that step forward under the pointer, openings that lean a little towards it, ions round the opening pictures, rows whose line draws itself, blocks that rise once, the ion of the logo, lights on wires, one page fading into the next, and a picture on Home that grows into its page. No zooming in or out of pictures (owner, 31 Dec 2026). Nothing a visitor already sees may blink out, and without JavaScript everything is there.

## Words

- Say a fact that could only be about us. No slogan another company could paste onto its own page.
- Do not count in headings ("nine problems", "four ideas"). Name the things.
- Do not explain what one can see. Do not joke about ourselves.
- **Ananta means limitless.** Never "without an end".
- India, never a town. "Ananta Ions", never in capitals, and never the word "Universe".
- An idea is called an idea. What does not exist is not offered.

## The name on the ring

The big ring carries "Ananta Ions" in silver, set into the copper (`engrave()` in `scripts/world-3d/story.py`). Only on Home and About; the small logo stays without it, because nobody could read it there.
