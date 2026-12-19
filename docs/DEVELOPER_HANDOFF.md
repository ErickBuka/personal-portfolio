# Web developer handoff

This guide maps the four projects in the maintainer's `D:\WEB_App` workspace. It is a cross-project starting point. Each repository's own instructions and code govern changes inside it. Paths below are relative to `D:\WEB_App` unless stated otherwise. Hosting settings and live deployment state require separate verification.

## Projects at a glance

| Folder | Purpose | Runtime and delivery |
|---|---|---|
| `kijaniShadesWeb` | Kijani Shades marketing, product configuration and quotation platform | React, TypeScript, Vite, Express and Firebase; cPanel Passenger behind Cloudflare |
| `kijaniShop` | Separate Kijani Shades WooCommerce storefront | WordPress block child theme and site-owned PHP plugin; LocalWP locally, cPanel deployment direction |
| `architectural-portfolio` | Erick Obuka's architecture portfolio and commission enquiry system | React, TypeScript, Vite, Vercel Functions, Firebase and Resend |
| `Personal-portfolio-website-main` | Eric Obuka's software engineering portfolio and case studies | Static HTML, CSS and vanilla JavaScript; GitHub Pages from `main` / root |

The two Kijani sites serve different journeys. The marketing site handles configurable solutions and quote enquiries. The shop handles product browsing, cart and checkout in WooCommerce. Do not assume they share a database or deploy together.

## Kijani Shades platform

- Live address https://kijanishades.co.ke
- Start with `kijaniShadesWeb/AGENTS.md`, `WORKING.md`, `README.md`, `DOCUMENTATION.md` and `DEPLOYMENT.md`. Read `ENGINEERING.md` and `BUILDING.md` for runtime and build details, and `DESIGN.md` for UI rules.
- `App.tsx` owns routes. `components/` holds customer-facing views, `constants.ts` contains catalogue and journal data, and `types.ts` defines shared types. `utils/priceFormatter.ts` is the pricing engine.
- `server.ts` wires Express. `src/server/context.ts` holds shared server state and validation, `src/server/middleware/csrf.ts` handles CSRF, and `src/server/routes/` separates auth, Google integrations, leads, AI and SEO routes. `src/services/` and `src/utils/` contain supporting services and SEO utilities.
- `scripts/build-server.mjs` produces `dist/server.cjs` after the Vite build. `server-entry.cjs` is the Passenger entry point. The server generates crawler-visible HTML for known routes; the browser runs the React SPA.

### Local checks

Use Node 22 and the committed npm lockfile. From the project root:

```powershell
$env:PUPPETEER_SKIP_DOWNLOAD = 'true'
npm ci
npm run dev
# In a separate shell, after configuring the local environment:
npm run lint
npm run typecheck
npm test
npm run build
npm run audit:seo
npm run audit:perf
```

The dev server normally listens on port 3000. SEO and performance audits need build output. The repository also provides asset validation and a combined validation command; see `BUILDING.md` for order and side effects. The production build replaces `dist/`.

### Change and release notes

- Keep pricing in the shared engine and validate incoming data on the server. Preserve CSRF, authorization, rate limits and secure cookie handling. Keep server secrets out of `VITE_*` variables.
- Regenerate `public/search-index.json` with `npm run build:index` when catalogue content changes. Review image references and run asset checks.
- Follow `DEPLOYMENT.md` for the GitHub Actions release, health probes and rollback. Verify actual cPanel/Cloudflare settings with the owner. Use the documented release process and keep credentials in the hosting environment.

## Kijani Shop

- Live address https://shop.kijanishades.co.ke and LocalWP address http://kijani-shades-shop.local/
- Read `kijaniShop/AGENTS.md`, `docs/WORKING.md`, `docs/CODEBASE.md`, `docs/DEVELOPMENT.md` and `docs/DEPLOYMENT.md` within that repository.
- Theme code lives in `app/public/wp-content/themes/kijani-shop/`. `theme.json` defines design tokens, `templates/` and `parts/` compose pages, `patterns/` supplies reusable sections, and `style.css` contains styling. Contact helpers live in `inc/contact.php`.
- Site-owned behavior lives in `app/public/wp-content/plugins/kijani-commerce/`. Its `includes/` contains catalog, pricing, admin and CLI classes. Imported prices are converted from stored USD bases into KES; preserve idempotence when changing rates.
- WordPress core, the Purple parent theme, vendor plugins, uploads and the database are managed outside the versioned application code. Use LocalWP's site shell for WP-CLI. Use sanitized local catalog data.

### Validation and release

```powershell
powershell -NoProfile -File scripts/validate.ps1
```

Run from the shop root. Check product/category, search, cart and checkout on desktop and mobile. Verify block validity in the editor. Preserve database-backed cart/checkout content and WooCommerce settings. The shop deployment guide describes theme SFTP automation and its required environment setup. Confirm whether the companion plugin has a separate release path before changing it in production. Never deploy the entire LocalWP tree or overwrite orders, uploads or the live database.

## Architecture portfolio

- Live address https://architectural-portfolio-erick-obuka.vercel.app/
- Read `architectural-portfolio/AGENTS.md`, `README.md`, `docs/operations/backend-environments.md` and `docs/operations/release-process.md`.
- `src/App.tsx` defines routes, `src/pages/` contains views, `src/data/architecturalProjects.ts` owns project records, and `public/Architectural-Projects/` holds project media. Shared UI is under `src/components/`.
- `api/contact.ts`, `api/inquiries.ts` and `api/retention.ts` call shared logic under `server/_lib/`. Contact submissions are validated and persisted before notification. The studio console uses Firebase sign-in and server-side authorization.
- Keep Firestore client access denied. Admin credentials, email keys, HMAC keys and cron secrets remain server-only. Configure separate Firebase projects for preview and production.

### Local checks

Use Node 24 and pnpm 10.26.1. Configure public Firebase settings and server-only environment values as described in the environment guide. Vite dev middleware handles API requests; static preview does not.

```powershell
corepack pnpm install --frozen-lockfile
corepack pnpm dev
# Run checks from another shell:
corepack pnpm test
corepack pnpm lint
corepack pnpm audit --audit-level=high
corepack pnpm build
```

Review Vercel preview and hosted checks before merging. Verify Firebase rules, the Resend sender, environment separation and retention scheduling in the hosting accounts before accepting real enquiries. Follow the release runbook for rollback.

## Software engineering portfolio

- Live address https://erickbuka.github.io/personal-portfolio/
- Read `Personal-portfolio-website-main/AGENTS.md`, `docs/WORKING.md` and `docs/CODEBASE.md`.
- `index.html` is the homepage, `case-studies.html` indexes case studies, and `case-study-*.html` contain the details. `resume.html` is the printable résumé source.
- `components.js` injects shared navigation, contact and footer. `scripts.js` handles navigation, theme and interactions. `style.css` supplies base styles and `enhancements.css` styles detail pages. `form-validation.js` is currently unused by pages.
- There is no build step. Use relative internal links for the GitHub Pages project path. Keep project claims and contact details consistent across pages, README and résumé.

```powershell
node --check scripts.js
node --check components.js
node --check form-validation.js
```

Open pages locally to check shared components, links and 360–430px layouts. Regenerate `Asset/Eric_Obuka_Resume.pdf` after résumé edits and `og-image.png` after editing its SVG source. Commit verified changes locally. Push only when explicitly authorized.

## Before handing over a change

1. Check the repository's instructions and `git status` before editing. Preserve existing work.
2. Make changes in the owning project and update its documentation when behavior changes.
3. Run the relevant checks and review desktop, mobile, keyboard navigation and error states.
4. Record the change, checks run, remaining risks and any required hosting changes in the PR or handoff. Never include credentials or customer data.
5. Verify deployment separately from local checks. Keep rollback instructions and the last known-good release available.
