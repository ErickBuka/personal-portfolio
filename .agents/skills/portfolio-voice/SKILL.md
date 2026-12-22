---
name: portfolio-voice
description: Draft and refine Eric Obuka's candidate-facing portfolio prose word by word in a direct, first-person, evidence-backed human voice. Use when writing or editing hero, About, case studies, project cards, README, résumé summaries, bios or hiring messages; stop and ask Eric for missing motivation, future goals or personal intent instead of inventing it.
---

# Portfolio voice

This skill owns the words a hiring manager reads. `portfolio-content` checks facts;
`anti-slop-web` is the final gate. This skill writes the sentences so they sound like
Eric Obuka, not a template and not a chatbot.

Read `AGENTS.md`, `docs/WORKING.md`, `docs/DEVELOPER_HANDOFF.md` and the target file
before drafting. Check `git status` and preserve unrelated work.

## Voice

- First person, singular, for Eric's own work. Never use "we" for solo ownership.
- Plain, concrete, calm. Short sentences. Name the system, file, constraint, decision
  or check instead of praising it.
- Role is fixed: Full-Stack Software Engineer with end-to-end product ownership,
  based in Nairobi, Kenya, targeting remote Full-Stack Engineer and Product Engineer
  roles.
- Architecture and technical operations are background that explains engineering
  judgment: briefs, constraints, quality review, validation, reliable workflows.
  They are not a second portfolio.
- Past, present and future belong in the copy only when backed by evidence:
  - **Past:** architecture and technical operations, then self-taught web development.
  - **Present:** production ownership of Kijani Shades, the WooCommerce shop,
    Architectural Portfolio and this static portfolio; the four selected projects
    only.
  - **Future:** only what Eric has said. Never guess where he wants to go.
- "What makes him tick" comes from owner words or visible working habits in the
  evidence (production ownership, correct pricing rules, validated workflows,
  maintainable systems, proof over polish). If it is not documented, ask.

## Evidence rule

Before writing, list every claim and its source in `AGENTS.md`, `docs/WORKING.md`,
`docs/DEVELOPER_HANDOFF.md`, the relevant case study, `Asset/Software_Engineer_CV.md`
or an owner quote. If a claim has no source, cut it or stop and ask Eric with the
exact question. Do not invent metrics, employers, clients, testimonials, awards,
business outcomes, stack items, ambitions or personal motivation.

**Approval gate:** any new statement about Eric's past, present, future, values,
motivation, or why he chose a role requires owner confirmation before it goes into
a file. Report the question and wait for the answer; do not fill the gap with a
plausible guess.

## Word-by-word pass

Read each sentence after drafting and check:

1. Can a hiring manager ask "prove it" and get a file, workflow, decision or live
   link in reply?
2. Is every noun real? Replace adjectives like "robust", "seamless" and "modern"
   with what the code or process actually does.
3. Does the sentence repeat the role, location, stack or claim made elsewhere on
   the page or in another section? Cut the repetition.
4. Is the tense right: past for prior roles, present for current ownership, no
   invented future?
5. Is the subject Eric, not a vague "we", "the team" or "passionate developer"?
6. Does it avoid theatre: no fake crisis, fake testimonial, fake counter, decorative
   numbering, reading-time counter or motivational arc?

Use `references/voice-checklist.md` for the banned-phrase sweep and owner question
prompts.

## Workflow

1. Freeze scope and read the fact sources plus the files to change.
2. Build the claim ledger. If intent, motivation or future goals are missing, ask
   Eric and stop until he answers.
3. Draft word by word, then edit the existing files with the `edit` tool. Preserve
   the static HTML/CSS/vanilla JS stack, relative GitHub Pages paths, one H1 per
   page, contact/identity consistency and dark-only theme.
4. Run the checks from `docs/WORKING.md`: `node --check` on changed JS, local
   reference checks, one H1 per page, slop/stale-name greps, `git diff --check`,
   browser render and 360-430px layout. If `resume.html` or
   `Asset/Software_Engineer_CV.md` changes, regenerate
   `Asset/Eric_Obuka_Resume.pdf` with the documented print command.
5. Run `anti-slop-web` as the final gate.
6. Commit locally with a clear message. Never push without explicit permission.

## Handoff

Report the verdict (ship / needs owner input / blocked), files changed, exact checks
run, and every claim or question that needs Eric's confirmation.
