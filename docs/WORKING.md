# WORKING.md - compact operating card

For the four-project workspace map and developer onboarding, see
[DEVELOPER_HANDOFF.md](DEVELOPER_HANDOFF.md).

Read this file and the specific file(s) you are changing. Open `docs/CODEBASE.md`
only when you need the full map or a change recipe.

Update this card in the same change when a fact below becomes false.

For word-by-word candidate-facing prose, use [`.agents/skills/portfolio-voice/SKILL.md`](../.agents/skills/portfolio-voice/SKILL.md).
For the final portfolio anti-slop / hiring-readiness pass, use [`.agents/skills/anti-slop-web/SKILL.md`](../.agents/skills/anti-slop-web/SKILL.md).

## 1. Commands (copy/paste)

Run from repo root: `D:\WEB_App\Personal-portfolio-website-main`

```powershell
# Syntax checks (no build step exists)
node --check scripts.js
node --check components.js
node --check form-validation.js

# Local preview (static server)
npx http-server -p 8000 -o

# Regenerate résumé PDF after editing resume.html (Chrome headless)
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
& $chrome --headless=new --disable-gpu --no-pdf-header-footer `
  --user-data-dir="$env:TEMP\opencode\chrome-pdf" `
  --print-to-pdf='D:\WEB_App\Personal-portfolio-website-main\Asset\Eric_Obuka_Resume.pdf' `
  'file:///D:/WEB_App/Personal-portfolio-website-main/resume.html'

# Regenerate OG PNG after editing og-image.svg
& $chrome --headless=new --disable-gpu --hide-scrollbars --no-first-run `
  --user-data-dir="$env:TEMP\opencode\chrome-og" `
  --screenshot='D:\WEB_App\Personal-portfolio-website-main\og-image.png' `
  --window-size=1200,630 `
  'file:///D:/WEB_App/Personal-portfolio-website-main/og-image.svg'
```

Notes:
- No `npm install` is required to view or edit the site. `package.json` lists dev deps
  (Jest/http-server) but `node_modules/` is not part of the workflow and tests are not
  present.
- There is no lint/format/build CI. Validation is manual + the checks above.

## 2. Live facts

| Fact | Value |
|---|---|
| Owner | Eric Obuka (`Erickobuka@gmail.com`, Nairobi, Kenya) |
| Positioning | Full-Stack Software Engineer, end-to-end product ownership |
| Target roles | Full-Stack Engineer, Product Engineer (remote) |
| Live site | https://erickbuka.github.io/personal-portfolio/ |
| Repo | https://github.com/ErickBuka/personal-portfolio (`main`) |
| Deploy | GitHub Pages, branch `main`, folder `/` (no workflow) |
| Stack (this repo) | Static HTML, CSS, vanilla JS |
| Shared runtime JS | `components.js` (injects navbar/contact/footer), `scripts.js` (behavior) |
| Résumé | Source `resume.html` -> PDF `Asset/Eric_Obuka_Resume.pdf` |
| Social image | Source `og-image.svg` -> `og-image.png` (referenced by pages) |

## 3. Selected projects (the only homepage projects)

1. **Kijani Shades** - main case study. Production commerce platform.
   - Live: https://kijanishades.co.ke
   - Repo: https://github.com/ErickBuka/kijaniShadesWeb
   - Stack facts (owner-provided, safe to claim): React 19, TypeScript, Node.js,
     Express 5, Tailwind CSS, Firebase, Firestore, GitHub Actions, cPanel, Cloudflare,
     GA4, Google Search Console, 245 passing automated tests, 66 audited URLs.
   - Role: Sole Developer & Technical Owner.
2. **Kijani Shades Shop** - WordPress/WooCommerce storefront subdomain.
   - Live: https://shop.kijanishades.co.ke (may show "Coming Soon")
   - Repo: https://github.com/ErickBuka/Kijani_Shades_Shop
   - Stack: WordPress, WooCommerce, PHP, custom child theme, site-owned catalog/pricing plugin.
3. **Architectural Portfolio** - personal architectural portfolio website.
   - Live: https://architectural-portfolio-erick-obuka.vercel.app/
   - Repo: https://github.com/ErickBuka/architectural-portfolio
   - Stack: React, TypeScript, Firebase, Vercel Functions, Resend, responsive UI.
4. **Developer Portfolio** - this static portfolio and its case studies.
   - Live: https://erickbuka.github.io/personal-portfolio/
   - Repo: https://github.com/ErickBuka/personal-portfolio
   - Stack: static HTML, CSS, vanilla JavaScript, GitHub Pages; local fonts and icons.

Do not add other projects to the homepage grid unless requested.

## 4. Page/component map

| Page/file | Role |
|---|---|
| `index.html` | Homepage: hero, about, skills, selected projects, contact placeholder |
| `case-studies.html` | Case-study landing page (cards linking to each project case study) |
| `case-study-kijani-shades.html` | Main Kijani Shades case study (before/after + architecture + decisions) |
| `case-study-kijani-shades-shop.html` | Kijani Shades Shop storefront case study |
| `case-study-architectural-portfolio.html` | Architectural Portfolio case study |
| `case-study-portfolio.html` | Developer Portfolio case study (static architecture and maintenance) |
| `notes.html` | Engineering notes (React performance, pricing engine, C `printf`) |
| `404.html` | Styled not-found page |
| `components.js` | Injects navbar, contact section, footer; owns nav/footer/contact links |
| `scripts.js` | Nav, mobile-menu focus handling, form mailto handler, back-to-top |
| `style.css` | Base/global styles |
| `enhancements.css` | Detail-page and component-polish styles (case studies, notes, project visuals) |
| `resume.html` | Printable résumé source |
| `Asset/Eric_Obuka_Resume.pdf` | Distributed résumé PDF |

## 5. Validation checklist (changed surface only)

1. `node --check` passes for changed JS files.
2. Open the changed page locally; confirm no console errors.
3. Navbar/footer/contact render (components injected) and active nav state is correct.
4. Links/buttons work; external links that open new tabs use `rel="noopener"`.
5. Images load; new images have sensible size/alt text.
6. Mobile layout holds at 360-430px; no horizontal overflow.
7. Copy is consistent: positioning, selected projects, contact details, résumé.
8. No stale claims (old PHP/MySQL Kijani stack, PropTrack, "5 Featured Projects", etc.).

## 6. Known traps

- **Commit, don't push.** The user deploys/reviews pushes deliberately.
- `components.js` and `scripts.js` contain some mojibake characters (`�?`, `�?"`) from
  past encoding issues; avoid spreading them. Fix only when touching the affected line,
  and verify rendering.
- `form-validation.js` is **not loaded by any page**; `scripts.js` owns the contact form
  mailto behavior. Do not wire both handlers to the same form.
- Jest config (`jest.config.js`) references `tests/setup.js` and `tests/` that do not
  exist. Treat as dormant unless a real test task is requested.
- Only the four variable TTFs in `style.css` are loaded; font `static/` directories
  and unused image sources are removed. `gaming-desktop-setup.jpg` is still used by
  `.hero-bg--software` via `--hero-img`. Don't delete assets blindly; confirm unused
  before removing.
- GitHub Pages serves from repo root on `main`. Root-absolute links like `/foo` break on
  project pages; use relative links.
- Phosphor icons are a vendored local font: every page using them must load
  `Asset/phosphor/style.css` (pinned to `@phosphor-icons/web@2.1.2`). Do not override
  `.ph` font-family; verify local CSS and font requests in browser Network.
- Project stack badges are vendored under `Asset/badges/`. Do not point page markup at
  `img.shields.io`; keep descriptive `alt` text and add new badges locally when a stack changes.
- Do not hide page content behind reveal-on-scroll JavaScript. A failed script or optional API
  must not hide the portfolio. Omit vanity metrics and decorative repeated labels/numbering.
- Kijani Shop live URL may be "Coming Soon" - that's expected; keep the repo link.
