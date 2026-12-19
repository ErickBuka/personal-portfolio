---
name: anti-slop-web
description: Project-specific full-stack web quality and anti-template review for Eric Obuka portfolio projects.
---

# Anti-slop web quality

Read the repository `AGENTS.md`, `docs/WORKING.md`, and (for architecture or case studies) `docs/CODEBASE.md` first. The installed global web-quality and accessibility skills remain useful; this short project layer adds portfolio-specific checks.

## Review rules

- Trace each behavior from authored HTML through `components.js`, `scripts.js`, and the relevant CSS. Shared markup does not share external stylesheets: every page rendering Phosphor icons must load the pinned regular stylesheet `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css`.
- Do not override `.ph` font-family. Confirm the stylesheet and icon font load and visually inspect a rendered icon. Decorative icons use `aria-hidden="true"`; icon-only links have accessible names.
- Keep core content visible without JavaScript, optional APIs or animation observers. Progressive effects may enhance content but cannot gate it.
- Describe each project through a concrete user workflow, technical decision or constraint. Remove generic filler, repeated template labels, arbitrary badge grids and stack-only prose.
- Use metrics only when supported by project evidence. Omit vanity counts; date and source changing metrics that matter.
- For recognizable stack logos in project cards and case studies, reuse the README Shields.io badge treatment. Keep the selection concise, encode badge URL segments, and give every image descriptive alt text so names remain available if the remote service fails.
- Keep diagrams faithful: numbers imply order, labels imply ownership, and images must represent the actual system.
- Avoid decorative particles and hover motion without a clear usability or information purpose. Respect reduced motion.
- Check keyboard names/focus, one H1, relative GitHub Pages paths, image references and 360–430px layout.

## Handoff

For every review, document concrete anti-patterns found, the evidence for factual claims, the changed files, checks actually run and browser/manual limits. Add prevention rules to `docs/CODEBASE.md` and concise operational traps to `docs/WORKING.md` when a recurring failure mode is discovered.
