---
name: anti-slop-web
description: Final portfolio-grade anti-slop review for this static developer CV and portfolio. Use before shipping UI, copy, case studies or README changes, or when asked for anti-template, AI-slop, job-market or hiring-readiness checks.
---

# Anti-slop web review

Read `AGENTS.md`, `docs/WORKING.md` and `docs/CODEBASE.md` first. Use `web-quality`
for implementation quality, `accessibility-audit` for access, `simplify-codebase` for
duplication and `portfolio-content` for factual copy. This skill is the final gate:
does the site read like a specific developer's CV, not a generated template?

This repository is static HTML, CSS and vanilla JavaScript on GitHub Pages. Do not
add a framework, package install, bundler, build step or GitHub Actions workflow to
satisfy a review.

## When to use

- Before calling any UI, copy, case-study, README or navigation change done.
- When the user asks for anti-slop, anti-template, job-market or hiring-readiness checks.
- When a page feels generic, over-decorated, repetitive or unsupported by evidence.

## Hiring-readiness bar

In one screen, a hiring manager should be able to answer:

1. Who is this person and which roles do they target?
2. What have they built and shipped, and what did they personally own?
3. What proof is one click away: live site, repository, case study, résumé, contact?
4. Which stack and engineering judgment do they bring?

If those answers are buried, fix hierarchy, copy and proof links before polishing
visuals.

## Review order

1. **Freeze scope.** Check git status, name the pages and components in scope and
   preserve unrelated work. Treat `AGENTS.md` and `docs/WORKING.md` as fact sources.
2. **Check the first screen.** Confirm one H1, a clear role statement, location or
   remote availability, defining stack, proof links and a direct contact path.
   Remove repeated positioning labels and competing calls to action.
3. **Do a slop sweep.** Search for `passionate`, `results-driven`, `cutting-edge`,
   `seamless`, `robust`, `world-class`, `expert`, `leverage`, `delve` and similar
   filler. Replace empty claims with a file, workflow, constraint, decision or
   verified result. Delete fake testimonials, awards, logos, counters and badges.
4. **Prove each project.** Every card and case study should show the problem, the
   constraints, the owner's contribution, the implementation decision, validation or
   observed outcome, and working links. Keep the selected projects consistent across
   homepage, case-study pages, README and résumé. Architecture and operations
   experience is evidence for software decisions, not a second portfolio.
5. **Trace the rendered page.** Follow markup through `components.js`, `scripts.js`
   and the relevant CSS. Shared navbar, contact and footer must be injected once.
   Check active navigation, buttons, mailto flow and back-to-top behavior.
6. **Check access and resilience.** Keyboard names and visible focus, `alt` text,
   decorative `aria-hidden`, contrast, reduced motion, no horizontal overflow at
   360–430px, and core content visible when JavaScript or optional services fail.
7. **Apply repo-specific gates.** Use relative GitHub Pages paths. Keep the local
   Phosphor stylesheet and font in `Asset/phosphor/`; no remote icon CSS or font.
   Shields.io badges may identify stack logos, but the stack name must remain in
   `alt` text and badges must not replace real evidence. Keep `form-validation.js`
   dormant. Do not push without explicit permission.
8. **Verify before reporting.** Run `node --check` on changed JS, `git diff --check`,
   local reference checks and a browser render. Confirm one H1, links, images and
   mobile layout. Record what was actually checked.

## Hard fails

- Invented metrics, employers, clients, endorsements or business outcomes.
- Unsupported superlatives or technology claims that source evidence cannot back.
- Broken relative links, stale project names or conflicting role/contact details.
- Content hidden behind reveal-on-scroll JavaScript or optional APIs.
- Decorative icons used as the only accessible name for a control.
- Duplicate shared navbar, contact or footer markup in page HTML.
- Remote icon stylesheet/font, new dependencies, build pipeline or CI workflow.
- Visual polish added before the evidence and hierarchy are clear.

## Handoff

For every review, report:

- Verdict: ship, needs owner input, or blocked.
- Concrete findings with file locations and the evidence behind each one.
- Changes made and why.
- Checks actually run, plus browser or manual limits.
- Any claim that needs owner confirmation.

When a failure mode repeats, add a prevention rule to `docs/CODEBASE.md` and a short
operational trap to `docs/WORKING.md` in the same change. Commit locally with a clear
message; leave pushing to the user.
