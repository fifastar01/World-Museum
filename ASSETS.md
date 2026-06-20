# Asset Policy

Large raster images under `assets/` are intentionally excluded from Git by `.gitignore`:

- `assets/halls/*.png`
- `assets/world-museum-hero.png`

These files remain local development assets for now. Before production deployment, upload them to a CDN and update the references in:

- `assets/data/halls.js`
- `assets/data/ui.js`
- `tools/build-bilingual-site.mjs`

Small text assets such as `assets/clues/*.svg`, data files, CSS, and JS stay in Git.
