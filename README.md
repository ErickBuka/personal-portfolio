# Personal Portfolio Website

A static portfolio for Eric Obuka, a full-stack software engineer with end-to-end product ownership — React/TypeScript/Node platforms, case studies, and engineering notes.

## Overview

The site is built with plain HTML, CSS, and JavaScript. It includes:

- `index.html` — homepage with hero, about, skills, projects, and contact
- `case-studies.html` — in-depth write-ups for Kijani Shades and PropTrack
- `notes.html` — short engineering notes on performance, PHP data design, and C
- `components.js` — shared navbar, contact section, and footer injection
- `scripts.js` — typewriter, theme, navigation, GitHub stats, reveal, and form behavior
- `resume.html` / `Asset/Eric_Obuka_Resume.pdf` — printable résumé source and PDF
- `og-image.svg` / `og-image.png` — social preview image
- `robots.txt` and `sitemap.xml` — basic SEO files

## Run locally

Since it is a static site, open `index.html` directly or serve the folder:

```bash
npx http-server -p 8000 -o
```

Then open `http://localhost:8000`.

## Customize

- Page copy and project cards: `index.html`
- Case studies and notes: `case-studies.html`, `notes.html`
- Shared navbar / contact / footer markup: `components.js`
- Interactions: `scripts.js`
- Base styles: `style.css`
- Portfolio polish and detail-page styles: `enhancements.css`
- Images and résumé: `Asset/`
- Page metadata: the `<head>` of each HTML page and `package.json`

## Deployment

No build step is required. Deploy the repository root to any static host.

For GitHub Pages, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, and choose `main` / `root`.

## License

See repository files for license details.
