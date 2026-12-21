---
name: web-quality
description: Review or improve web implementation quality and remove generic AI-generated patterns. Use for UI changes, feature implementation, pre-ship reviews, or requests to remove vibe-code slop in this portfolio.
---

# Web quality

## Context

Read AGENTS.md and docs/WORKING.md. Use docs/CODEBASE.md for ownership and change recipes. This site is static HTML, CSS and vanilla JavaScript. Preserve GitHub Pages relative paths and the existing visual system.

## Workflow

1. Identify the user task and the files that own the affected behavior. Check git status and preserve unrelated work.
2. Trace the path from page markup through components.js and scripts.js to styles. Check shared navigation, contact and footer injection.
3. Review hierarchy, copy and interactions. Remove generic filler, decorative repetition, invented claims and controls that do nothing. Keep deliberate visual choices.
4. Reuse CSS variables and existing components. Prefer a small readable function over a new framework or abstraction. Keep shared facts in their existing owners.
5. Check keyboard access, focus, mobile layouts, reduced motion and relevant empty or error states. Use accessibility-audit for a deeper review.
6. Validate changed JavaScript with node --check. Check local references and one H1 per page. Preview desktop and 360–430px layouts when browser access is available.
7. Report findings with file locations, changes made, checks actually run and remaining limitations.
8. For the final portfolio-grade gate, use the project `anti-slop-web` skill before calling the work done.

## When working on a full-stack application

Apply these additional checks only when a server exists in the target project.

- Trace requests from client to server to persistence. Validate and authorize on the server, keep secrets server-side, and handle failures without exposing private data.
- Verify authentication, CSRF protection where applicable, rate limiting and safe output encoding at trust boundaries.
- Test success, invalid input, unauthorized access and dependency failure using the project's own commands.
- Check migrations and rollback before changing stored data. Follow the target repository's deployment instructions.

Do not add a server, dependencies, build pipeline or CI workflow to this static portfolio to satisfy this checklist.
