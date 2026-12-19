---
name: accessibility-audit
description: Audit or improve accessible HTML, CSS and JavaScript in this portfolio. Use for keyboard, screen reader, contrast, responsive layout or interactive control changes.
---

# Accessibility audit

Read AGENTS.md and inspect the affected page plus components.js, scripts.js and relevant styles.

1. Check semantic landmarks, language, one H1 and logical heading order.
2. Check meaningful image alternatives and accessible names for icon-only links. Hide decorative icons from assistive technology when appropriate.
3. Navigate controls with Tab and Shift+Tab. Verify visible focus, Enter/Space activation where appropriate, and Escape for dismissible overlays. Check focus return and mobile menu state.
4. Check text contrast, zoom and layout at 360–430px. Ensure information is not conveyed by color alone.
5. Check form labels, error associations and status announcements. Preserve native semantics where possible.
6. Respect reduced-motion preferences. Check that content remains available if animation or JavaScript fails.
7. Run available checks and record what was tested. If a browser or assistive technology was unavailable, state the limit and give specific manual checks.

For audit-only requests, report evidence and severity without editing. For fixes, scope changes to the requested surface.
