# andersonyangdesign.github.io

Source for **https://www.andersonyang.com** — Anderson Yang's portfolio.

Plain static site (no build step, no framework) served by GitHub Pages from the `main` branch root.

- `index.html` — the pixel-art overworld + floating panel + case-file modals (the whole portfolio).
- `ideas/modals-data.js` — all case-file stories (sections, figures, decks), building sheets and the archive list.
- `ideas/modals.js`, `ideas/modal.css` — modal / archive / building-sheet renderer and styles.
- `ideas/world.js`, `ideas/ideas.css` — the overworld canvas, movement, buildings, race track and base panel CSS.
- `assets/` — self-hosted fonts (Inter, Pixelify Sans) and site-ready images.
- `work/...`, `more-projects-anderson-yang-design/`, `about/` — tiny redirect pages for the old Webflow URLs.

Deep links: `/?modal=flir`, `/?modal=porsche`, `/?modal=porsche-exp`, `/?modal=av`, `/?modal=hmi`, `/?modal=mbux`,
`/?modal=govase`, `/?modal=about`, `/?modal=archive` (add `&item=<id>` to jump to an archive card), and the building
sheets `/?modal=b-tractian`, `/?modal=b-porsche`, `/?modal=b-gatech`.

Hosting: GitHub Pages (Settings → Pages → Deploy from branch `main` / root). The custom domain
`www.andersonyang.com` is bound by the `CNAME` file in this repo (Settings → Pages → Custom domain, Enforce HTTPS on).

Rebuild from the source folder: `python3 tools/build_site.py` (staging, no CNAME) or
`python3 tools/build_site.py --with-cname` (production domain binding).
