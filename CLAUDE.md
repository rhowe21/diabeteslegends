# Diabetes Legends Foundation site

Static marketing site for diabeteslegends.org. Plain HTML/CSS/JS, served by GitHub Pages from `main` (root). No build step, no package manager, no frameworks. Keep it that way.

## Map
- `index.html` / `styles.css` / `script.js`: main page. `script.js` covers the nav, gallery tabs (`galleries` object), lightbox and contact form (posts to web3forms).
- `freethrow/`: November Free Throw Challenge page. Edit the `CONFIG` block at the top of `freethrow.js` for 99Pledges links.
- `supplies/`: insulin-pump supply tracker. Client-only, with state in localStorage (`dlSupplyTracker.v1`).
- `assets/photos/<event>/<event>-N.jpg`: gallery photos, 1600px wide. `assets/board/`: headshots. `assets/ads/`: social ad creatives (not linked from the site). `assets/logo/`.
- `CNAME`, `.nojekyll`: Pages config. Don't touch.
- `DEPLOY.md`: one-time setup guide. Partly stale: the form now uses web3forms, not Formspree, and the board photos already exist.

## Working rules
- Make small, targeted edits. Read only the files the task needs. Don't scan `assets/` or open images unless asked.
- Each page has its own CSS/JS. Don't merge them.
- Preview with `python3 -m http.server 8000`.
- Pushing to `main` deploys live within about 30s. Work on a branch unless told otherwise.
