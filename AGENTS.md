# AGENTS.md - Eric Obuka Portfolio

## Shared project skills

Skills live in the repository root under `.agents/skills/` and are versioned with
the project. Read the relevant `SKILL.md` before working on its matching task.

| Task | Skill |
|---|---|
| UI implementation, full-stack quality review, removing generic AI output | `.agents/skills/web-quality/SKILL.md` |
| Final anti-slop / hiring-readiness review | `.agents/skills/anti-slop-web/SKILL.md` |
| Keyboard access, semantics, focus, contrast, responsive interactions | `.agents/skills/accessibility-audit/SKILL.md` |
| Removing proven duplication or dead code | `.agents/skills/simplify-codebase/SKILL.md` |
| Portfolio copy, case studies, résumé and evidence checks | `.agents/skills/portfolio-content/SKILL.md` |
| Word-by-word candidate-facing prose, human voice and owner intent | `.agents/skills/portfolio-voice/SKILL.md` |

### Skill shorthand and fallback

Use `quality`, `anti-slop`, `a11y`, `simplify`, `content` and `voice` as shorthand
for `web-quality`, `anti-slop-web`, `accessibility-audit`, `simplify-codebase`,
`portfolio-content` and `portfolio-voice` respectively.
Resolve names in `.agents/skills/<name>/SKILL.md` first, then in
`~/.agents/skills/<name>/SKILL.md` if the project has no matching skill.

Read only the selected skill and the references its instructions require for the
task. If the name is unknown, inspect skill names and descriptions first. Avoid
loading every skill body. Adapt global guidance to this repo's stack and rules.
The full-stack checks in `web-quality` apply only when the target has a server.

Authoritative entry point for any agent or developer working in this repository.
Read this file, then `docs/WORKING.md`. Open `docs/CODEBASE.md` when you need the
full file map or a change recipe. If docs and code disagree, fix the wrong one in
the same change.

## What this repository is

- A **static personal portfolio** for Eric Obuka (Full-Stack Software Engineer,
  end-to-end product ownership).
- Plain **HTML + CSS + vanilla JavaScript**. No framework, no bundler, no build step.
- Deployed to **GitHub Pages** from the `main` branch, repository root (`/`).
- Live site: `https://erickbuka.github.io/personal-portfolio/`
- Repo: `https://github.com/ErickBuka/personal-portfolio`

## Read order before editing

1. `docs/WORKING.md` - fast path, commands, live facts, validation checklist.
2. `docs/CODEBASE.md` - architecture, file map, known issues, change recipes.
3. The specific page/component/script you are changing.
4. `README.md` only for the public repo-facing summary; keep it in sync when the
   portfolio selection or positioning changes.

## Scope and guardrails

- **Do not push unless the user explicitly asks.** Commit locally when a change is
  complete and verified; leave pushing to the user.
- Keep the portfolio **web-dev focused**. Do not reintroduce architecture/non-software
  portfolio content or the old dual-portfolio structure.
- **Do not add a GitHub Actions workflow** (no `.github/workflows/`). Pages deploys
  from branch/root.
- No framework, package install, bundler, or build pipeline. Keep it static.
- Preserve the existing visual language (dark theme, teal/cyan accent, Space Grotesk /
  Inter / Fira Code fonts, existing CSS variables) unless the task asks for a redesign.
- Reuse shared structure: navbar/contact/footer come from `components.js`; do not
  duplicate them in page HTML.
- Prefer editing existing files over creating new ones. New files need a clear reason
  (new page, new asset, or docs).

## Hard rules

- **Contact/identity data:** keep email, GitHub, LinkedIn, location, and résumé link
  consistent across `components.js`, `index.html`, `resume.html`,
  `Asset/Software_Engineer_CV.md`, and `README.md`.
- **No invented claims.** Metrics and stack claims must come from real evidence.
  Kijani Shades facts are only the ones the owner provided (see `docs/WORKING.md`).
  Do not fabricate business outcomes (conversion %, revenue, users) without confirmation.
- **Internal links:** use relative paths that work from the repo root on GitHub Pages.
  Do not add root-absolute URLs that assume a custom domain.
- **Accessibility:** keep one H1 per page, visible focus, keyboard-operable controls,
  `alt` text, labels, and `aria` attributes accurate.
- **Images:** optimize/compress large screenshots before adding them; use descriptive
  filenames and `loading="lazy"`/`decoding="async"` where appropriate.
- **Résumé:** `resume.html` is the printable source; `Asset/Eric_Obuka_Resume.pdf` is
  the distributed PDF. If résumé content changes, regenerate the PDF.
- **OG image:** `og-image.svg` is the source; `og-image.png` is the deployed social
  image referenced by page metadata. Regenerate PNG when the SVG changes.

## Selected projects (current)

Only these four projects should appear as portfolio projects unless the user asks:

1. **Kijani Shades** - main case study (production commerce platform; React/TS/Node/
   Express/Firebase). Live: `https://kijanishades.co.ke`. Repo: `ErickBuka/kijaniShadesWeb`.
2. **Kijani Shades Shop** - WordPress/WooCommerce storefront subdomain (custom child
   theme + catalog/pricing plugin). Live: `https://shop.kijanishades.co.ke`. Repo:
   `ErickBuka/Kijani_Shades_Shop`.
3. **Architectural Portfolio** - personal architectural portfolio website (React,
   TypeScript, Firebase, Vercel Functions, Resend). Live:
   `https://architectural-portfolio-erick-obuka.vercel.app/`. Repo:
   `ErickBuka/architectural-portfolio`.
4. **Developer Portfolio** - this static portfolio and its case studies. Live:
   `https://erickbuka.github.io/personal-portfolio/`. Repo: `ErickBuka/personal-portfolio`.

Do not re-add PropTrack/printf/devops-lab cards to the homepage project grid unless
requested. The C `printf` note may remain in `notes.html` as an engineering note.

## Validation before claiming done

Run from the repo root (`D:\WEB_App\Personal-portfolio-website-main`):

```powershell
node --check scripts.js
node --check components.js
node --check form-validation.js
```

Then verify:

1. Local refs resolve (images/links/files mentioned in HTML/README exist).
2. Changed pages render locally (`npx http-server -p 8000 -o` or open the file).
3. Navbar/footer/contact are injected on changed pages (`data-page` is set on `<body>`).
4. No stale/removed project names remain (PropTrack, old PHP/MySQL Kijani claims, etc.)
   unless intentionally historical.
5. Mobile layout is not broken at ~360-430px for touched sections.
6. README, case study, homepage, and résumé stay consistent with the selected projects.

## Git discipline

- Commit locally with a clear message after verification.
- **Do not `git push`** unless the user explicitly asks.
- Do not commit secrets, `.env` files, `node_modules/`, or OS junk (see `.gitignore`).
- Prefer small, reviewable commits.
