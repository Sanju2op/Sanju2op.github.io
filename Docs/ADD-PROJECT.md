# Add a project (resume)

Projects and skills live in one file: `src/data/site.ts`.

1. In `projects`, add one object: `{ title, note, link: { href, text } }`. `note` is one line: what it does, then the stack. Use the live link; use the GitHub link only if there is no live app.
2. Array order is print order. **Once an AI project is live, put it first.** Keep four or five projects so the PDF stays on one A4 page; drop the weakest when adding one.
3. If the project brings a new skill, add it to `skills` in the same file.
4. Facts only: ask the owner for anything missing. Do not list RAG, LangChain, LangGraph, vector databases or evals until a live project of the owner uses them.
5. Check: `npm run build`, `python3 scripts/make_pdf.py` then `python3 scripts/check_pdf.py` (must be one page), `python3 scripts/a11y.py`.
6. Update `STATE.md`.

The portfolio (`Sanju2op/my-portfolio`) gets the same project as one new file; see its `Docs/ADD-PROJECT.md`.
