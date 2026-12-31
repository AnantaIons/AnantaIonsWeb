# Ananta Ions website

We make things that have to work when nobody is watching. The website of Ananta Ions, an electronics and software company in India.

**Live:** https://anantaions.github.io/AnantaIonsWeb/

```bash
npm ci
npm run dev                                               # live preview while editing
BASE_PATH=/AnantaIonsWeb/ npm run build                   # production build in dist/
BASE_PATH=/AnantaIonsWeb/ node scripts/serve-dist.mjs &   # serve it on :8125
BASE_PATH=/AnantaIonsWeb/ npm run qa                      # the audit that runs before every publish
```

Static, prerendered pages built with Vite and Preact. The opening is a rendered 3D camera move scrubbed by scroll; the planets are live WebGL without a library. Every page can be read without JavaScript.

Pushing to `main` builds the site, runs the audit and publishes it to GitHub Pages.

Start with [docs/HANDOVER.md](docs/HANDOVER.md) for the structure, the rules and the open items.
