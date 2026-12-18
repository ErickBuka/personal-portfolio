# Personal Portfolio Website

A static, single-page web development portfolio built with HTML, CSS, and JavaScript.

## Overview

This repo is a developer-focused portfolio: hero, about, skills, projects, and contact sections,
plus a shared component injector for the navbar, contact section, and footer.

## Run locally

Since it is a static site, open `index.html` directly or serve the folder:

```bash
npx http-server -p 8000 -o
```

Then open `http://localhost:8000`.

## Customize

- Copy and content: `index.html`
- Shared navbar / contact / footer markup: `components.js`
- Interactions (typewriter, theme, reveal, forms): `scripts.js`
- Styles: `style.css`
- Images and CV: `Asset/`
- Page metadata: `<head>` of `index.html` and `package.json`

## Deployment

No build step is required. Deploy the repository root to any static host (Netlify, Vercel, or
GitHub Pages). For GitHub Pages, go to **Settings → Pages**, set **Source** to **Deploy from a
branch**, and choose `main` / `root`.

## License

See repository files for license details.
