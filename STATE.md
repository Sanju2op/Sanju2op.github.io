# STATE

The repo is the memory; the chat is disposable. Read this file first in any new session.

## Resume point
The resume is live and deploying (one A4 page, self-hosted fonts, generated PDF, axe audit gate).

### Done (Dec 2026)
- Added four live-app projects to `projects` in `src/data/site.ts`: Ludo 10X (ludo-10x.vercel.app), Streak Tracker (streak-tracker-flutter.vercel.app), Watchlist Companion (watchlist-companion.vercel.app, login needed), Portfolio (sanjaylagariya.vercel.app). Descriptions come from the READMEs; the Watchlist Companion one is DUMMY (only the name and the sign-in are known) and is tracked in `Docs/NEEDS.md`.
- Seven projects overflowed to two pages, so the print stylesheet is tighter: 9.5pt, line height 1.35, project title and link on one line, the "Case studies" line hidden in print. Checked locally: 1 page, about 6.8% spare, `scripts/a11y.py` passed.

### Next, in order
1. **Portfolio** (`Sanju2op/my-portfolio`, Astro, https://sanjaylagariya.vercel.app): add the same four projects with the same descriptions and links. Read its `STATE.md` / `CLAUDE.md` first. Status: see that repo's `STATE.md`.
2. **Fix the contact block in the header.** The owner flagged it as bad: on screen the five items (location, email, portfolio, GitHub, LinkedIn) wrap into two ragged rows with heavy clay underlines.

### Design for the contact block fix
- Screen, 34 rem and wider: a tidy grid of 3 equal columns; each item has a small label in the soft colour ("Location", "Email", "Portfolio", "GitHub", "LinkedIn") above its value. Row 1: Location, Email, Portfolio. Row 2: GitHub, LinkedIn.
- Links in the ink colour (`--fg`) with a thin (1 px) accent underline; accent background on hover. Not clay text.
- Phone: one column.
- Print: hide the labels and keep one flowing line as today, so the resume still fits one A4 page (re-render the PDF and check the page count after the change).
- Files: `src/pages/index.astro` (the `.contact` list markup) and `src/styles/global.css`.
- Then run `scripts/a11y.py` locally (needs `npm install --no-save axe-core` and Playwright) and push.

## Check deploys (small command)
```
python3 - <<'EOF'
import json,urllib.request,time
def get(u,n=120):
    for i in range(n):
        try: return json.load(urllib.request.urlopen(u,timeout=15))
        except Exception: time.sleep(0.8)
r=get('https://api.github.com/repos/Sanju2op/Sanju2op.github.io/actions/runs?per_page=1')['workflow_runs'][0]; print(r['status'],r['conclusion'],r['head_sha'][:7])
EOF
```

## Session rules (free plan, limited budget)
- Work in small steps. Run targeted commands, not full rebuilds, unless the task needs it.
- After each task: commit, then update this file (done / next). The sandbox is wiped between sessions, so never leave work only there.
- Do not re-read the old chat. Read this file, `CLAUDE.md`, then `git log -5`.
- Keep replies short; no recaps.
- If a command was cut off, assume stale state (stopped servers, half-built `dist/`). Start from a fresh clone of `main`.
- Start any test server and run the checks in the same command (servers do not survive between commands).
