---
name: simplify-codebase
description: Find and remove proven duplication, dead code and unnecessary abstractions in this static portfolio. Use for simplification, cleanup and maintainability requests.
---

# Simplify codebase

Read AGENTS.md and docs/CODEBASE.md. Check git status before edits.

1. Define the requested scope. For an audit, report candidates without changing files.
2. Trace consumers through HTML attributes, script initialization, CSS selectors, dynamic markup and documented external links. Search results alone cannot prove code is unused.
3. Identify the cost of each candidate, the evidence that it can be removed, and any compatibility or accessibility effects.
4. Consolidate only when it reduces maintenance. Preserve public URLs, shared component behavior, keyboard access and stored preferences.
5. Treat generated assets and dormant scripts carefully. Check references and documentation before removal. Never delete legacy assets solely because a text search finds no match.
6. Run node --check on changed scripts, verify local links and preview affected pages when possible. Update docs when ownership or behavior changes.
7. Report what changed and why, or explain why a candidate was retained. Keep unrelated work intact.
