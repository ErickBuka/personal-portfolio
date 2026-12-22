# CODEBASE.md - Portfolio Codebase Guide

For the workspace-wide developer guide, see [DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md).

Status: living guide for vibe coding in this repo.
Purpose: give an agent the right mental model before editing. This is a small static
site, not an app framework project.

## 1. TL;DR

- Static portfolio: `HTML + CSS + vanilla JS`, deployed on GitHub Pages.
- No build step, no bundler, no server runtime.
- Shared UI (navbar, contact section, footer) is injected at runtime by `components.js`.
- Page behavior (nav, mobile-menu focus handling, mailto form, back-to-top)
  lives in `scripts.js`.
- The homepage project grid is intentionally limited to **4 selected projects**.
- Kijani Shades is the **main case study**; do not overpopulate the site with repeated
  Kijani variants beyond the selected Kijani platform + Kijani Shop storefront.

## 2. Repository map

```text
personal-portfolio/
  index.html                # Homepage (main landing page)
  case-studies.html         # Case-study landing page (one card per project)
  case-study-kijani-shades.html            # Kijani Shades main case study
  case-study-kijani-shades-shop.html       # Kijani Shades Shop case study
  case-study-architectural-portfolio.html   # Architectural Portfolio case study
  case-study-portfolio.html                 # Developer Portfolio case study
  case-study-kijani-crm.html                # In-progress Kijani CRM placeholder
  notes.html                # Engineering notes
  404.html                  # Not-found page
  resume.html               # Printable résumé source (HTML)
  components.js             # Injects navbar/contact/footer into placeholders
  scripts.js                # Client-side behavior
  form-validation.js        # Dormant/unused validator (not referenced by pages)
  style.css                 # Base styles, theme tokens, layout, responsive rules
  enhancements.css          # Case-study/notes/project-card polish styles
  README.md                 # Public GitHub repo landing page
  AGENTS.md                 # Agent entry point
  .agents/skills/           # Versioned review skills (quality, anti-slop, a11y, simplify, content, voice)
  docs/
    WORKING.md              # Fast operating card
    CODEBASE.md             # This file
  Asset/
    Eric_Obuka_Resume.pdf   # Distributed résumé
    Software_Engineer_CV.md # Résumé markdown source/content reference
    Kijani_Shades_React_homepage.png      # Current Kijani screenshot
    Screenshot 2026-03-23 160509 kijani shades.png  # Old WordPress/before screenshot
    Architectural_Portfolio_homepage.png  # Architectural portfolio screenshot
    Screenshot 2026-03-23 164033 printf.png          # C printf screenshot (notes/README)
    logo.png, IMG_0341.JPG, IMG_1568.jpg, IMG_1569.jpg, IMG_1568.png,
    about-1568.webp, fonts/ (variable TTFs + licenses only) ...
    phosphor/               # Local Phosphor regular icon font + CSS (v2.1.2, MIT)
    badges/                 # Locally vendored Shields.io SVGs used on project cards
  og-image.svg              # Social image source
  og-image.png              # Generated social image used by meta tags
  robots.txt                # Crawler rules
  sitemap.xml               # Sitemap
  package.json              # Metadata + optional dev scripts (no build)
  jest.config.js            # Dormant test config (tests/ not present)
  .gitignore
```

## 3. How the pages work

### Page shell

Each page is a plain HTML document that loads:

- `style.css` and `enhancements.css` (or base styles as needed)
- Local Phosphor regular icon stylesheet in `Asset/phosphor/` (on every page using icons)
- Google fonts / local fonts as configured
- `components.js` and `scripts.js` at the end of body

Pages provide placeholders that `components.js` fills:

- `#navbar-placeholder`
- `#contact-placeholder` (homepage/contact-bearing pages)
- `#footer-placeholder`

`components.js` uses `document.body.dataset.page` to set active nav state and to make
home links anchor-based on the homepage.

### Runtime behavior (`scripts.js`)

- `initNavigation()` - scroll state, active section link, hamburger/mobile menu,
  smooth in-page anchor scrolling.
- `initForms()` - mailto-based contact form handler; shows a small status message.
- `initInteractions()` - back-to-top button.

### Styling

- `style.css` contains the design tokens (CSS variables), base layout, sections,
  responsive rules, and most component styles.
- `enhancements.css` contains newer/detail styles: project visuals, case-study layout,
  notes layout, before/after comparison grid, and small UI additions.
- Prefer adding to the existing token/section structure rather than introducing a new
  styling system.

## 4. Design and content checks

- Present information before decoration. Repeated cards, labels, icons and diagrams must help readers compare work or understand a real system. Avoid generic badge grids, templated focus labels, decorative sequence numbers, particles and purposeless hover motion.
- Before shipping, run the final anti-slop hiring-readiness pass from `.agents/skills/anti-slop-web/SKILL.md`; fix hierarchy, template language and unsupported claims before visual polish.
- Explain projects with concrete workflows, constraints and engineering decisions, not stack keywords alone.
- Use evidence-backed metrics only. Omit vanity counts; date and source changing metrics that materially help assess the work.
- Keep headings, project details and contact content visible if JavaScript or optional external services fail. Animation may enhance content but must not gate it.
- Every page using Phosphor icons must load the vendored local stylesheet `Asset/phosphor/style.css` (pinned to `@phosphor-icons/web@2.1.2`). Shared injected markup still needs the page stylesheet. Never override `.ph` font-family; verify local CSS/font requests and at least one visible icon.
- Decorative icons use `aria-hidden="true"`. Icon-only links and controls need accessible names independent of the icon font.
- For project stack logos, follow the README Shields.io badge pattern but vendor the SVGs under `Asset/badges/` for page markup. Keep badges to the project's defining technologies and give each image a descriptive `alt`; stack names must stay visible without an external service.

## 5. Content sources of truth

When content conflicts, use this order:

1. **Owner instruction** (latest user request)
2. **Real repo/live evidence** (GitHub repo metadata, live site, actual files)
3. `AGENTS.md` + `docs/WORKING.md`
4. Page copy / README

### Kijani Shades facts (owner-provided)

Safe to claim:
- Role: Sole Developer & Technical Owner
- Stack: React 19, TypeScript, Node.js, Express 5, Tailwind CSS, Firebase, Firestore
- Delivery/infra: GitHub Actions, cPanel, Cloudflare
- SEO/analytics: GA4, Google Search Console, structured data, sitemaps, canonical
  routing, prerendering, conversion tracking
- Quality/security: 245 passing automated tests, validation, authentication, CSRF,
  secure cookies, rate limiting, security testing, linting, type checking
- Scope: configurator, shared pricing engine, quotation workflows, CMS, lead capture,
  secure APIs, administration, deployment, maintenance, technical docs
- Audit scope: 66 audited URLs

Do **not** claim unverified business lift numbers.

## 6. Change recipes

### Add/update a selected project

1. Confirm the project belongs in the 4-project selection (ask if unclear).
2. Update the homepage project grid in `index.html`.
3. Update `README.md` selected-projects section.
4. Add/update image in `Asset/` (descriptive name, optimized).
5. If it's a case study, update `case-studies.html` and nav labels only if needed.
6. Run link/ref checks and local preview.

### Update a case study

1. Edit the project card in `index.html` and the matching `case-study-*.html` page.
2. Keep `case-studies.html` (landing/index) in sync with title, summary, tags and link.
3. For Kijani Shades, keep claims aligned with owner-provided facts and keep before/after
   images accurate:
   - Before: `Asset/Screenshot 2026-03-23 160509 kijani shades.png` (WordPress)
   - After: `Asset/Kijani_Shades_React_homepage.png` (React/live)
4. Update `README.md` selected-projects block if affected.
5. Update `resume.html`/PDF only when résumé claims need to match.

### Update résumé

1. Edit `Asset/Software_Engineer_CV.md` (content source).
2. Edit `resume.html` (print/PDF source).
3. Regenerate `Asset/Eric_Obuka_Resume.pdf` with headless Chrome.
4. Confirm footer/navbar résumé links still point to `Asset/Eric_Obuka_Resume.pdf`.

### Update social preview

1. Edit `og-image.svg`.
2. Regenerate `og-image.png` (1200x630).
3. Confirm page meta tags still reference `og-image.png`.

### Update contact details

Edit all of these:
- `components.js` (contact section, footer links, mailto)
- `scripts.js` (`CONTACT_EMAIL` constant)
- `index.html` JSON-LD / visible contact links if present
- `resume.html` and `Asset/Software_Engineer_CV.md`
- `README.md`

## 7. Validation

Minimum:

```powershell
node --check scripts.js
node --check components.js
node --check form-validation.js
```

Recommended quick checks:

```powershell
# local refs (README)
node "$env:TEMP\opencode\check-readme.js"   # if present

# serve locally
npx http-server -p 8000 -o
```

Manual:
- Homepage, case study, notes, 404 load.
- Every page that uses icons loads `Asset/phosphor/style.css`; browser Network shows local CSS/font requests succeed and icons render.
- Shared nav/footer/contact injected.
- No broken images.
- No horizontal scroll at 360px.
- Case-study before/after images render.
- External links open correctly.

## 8. Known issues / tech debt

- **Mojibake/encoding noise** exists in some JS/HTML strings (`�?"`, `RAcsumAc`, etc.).
  Fix when touching those lines; don't do broad unsafe rewrites.
- **`form-validation.js` is unused.** It also contains a Netlify-style submit handler
  that conflicts conceptually with the current mailto flow. Leave unused unless replaced
  deliberately.
- **Jest/test setup is dormant.** `jest.config.js` points to missing `tests/`.
- **Legacy assets** remain in `Asset/`. Remove only after confirming no references.
- **GitHub Pages path rule:** use relative URLs, not root-absolute.
- **Shop subdomain may be Coming Soon**; this is not a broken portfolio link by itself.

## 9. Git / deployment

- Branch: `main`.
- Deploy: GitHub Pages from `main` / root.
- **Do not push automatically.** Commit locally after validation.
- Commit messages should be specific (what changed and why).

Suggested commit hygiene:
- Docs-only changes: `docs: ...`
- Content/copy: `content: ...`
- UI/style: `ui: ...`
- Assets: `assets: ...`
- Mixed but small: `chore: ...`
