# CLAUDE.md

Guide for AI agents working in this repo. **Read `STATE.md` first**, then this file.

## Session budget
The owner is on a limited plan. The repo is the memory; the chat is disposable. Work in small steps, commit after each step, and update `STATE.md` (done / next) at the end of every task. If an earlier run was cut off, check `git status` and clean stale state before doing anything else.

## What this repo is
Sanjay Lagariya's **resume site**, https://sanju2op.github.io/ (GitHub Pages, built by GitHub Actions). One A4-printable page plus a PDF generated on every deploy. The portfolio is a separate repo, `Sanju2op/my-portfolio` (https://sanjaylagariya.vercel.app). Older static sub-projects (`MusicApp/`, `project_1..4/`, `keyboardShopApp/`, `Gym Web/`, `Clothng web/`, `images/`) live here and must keep working.

## Working agreement
The owner wants continuous progress without approval for each step, dummy content where real content is missing, and a running list of what is needed. The owner says "continue" when a session limit resets.

## Docs (read only what the task needs)
`STATE.md` resume point · `Docs/Tasks.md` backlog · `Docs/NEEDS.md` what the owner must supply · `Docs/RESUME.md` plan · `Docs/ARCHITECTURE.md` pipeline · `Docs/CONVENTIONS.md` · `Docs/Design.md`.

## Commands
`npm install`, `npm run dev`, `npm run build` (Node 22.23.4+, Astro 7, versions pinned). The PDF is made in the deploy workflow by `scripts/make_pdf.py` and checked by `scripts/check_pdf.py`; `scripts/a11y.py` (axe) gates every deploy.

## Hard rules
1. All content lives in `src/data/site.ts`. Dummy content is allowed but tracked (`// DUMMY`, listed in `Docs/NEEDS.md`); nothing may look like a placeholder on the page.
2. Never invent facts the owner has not stated (jobs, dates, awards, metrics).
3. The resume must print on **one A4 page** with spare room. After any change to content or print styles, render the PDF and check the page count.
4. No phone number or private details. No terminal styling, no colour picker, no animation.
5. Look: ivory paper (`#FAF9F5`), dark ink (`#3A1A10`), book cloth clay (`#A94E32`) as accent; 4.5:1 contrast.
6. Check layout at 390, 820 and 1366 px with no horizontal scroll.
7. Fonts are self-hosted (`@fontsource-variable/*`); no third-party font links.
8. Do not edit or delete the legacy sub-project folders. Do not commit large binaries.

## Skills
`.agents/skills/frontend-design` for UI work.
