# STATE

The repo is the memory; the chat is disposable. Read this file first in any new session.

## Resume point
The resume is live on `main` (one A4 page, self-hosted fonts, generated PDF, axe audit gate). **First action next session: confirm the Pages deploy is green and that the live PDF shows the newest content (open it in a private tab).** The branch `ai-positioning` is redundant; delete it on GitHub.

### Done (Dec 2026)
- PDF link versioned per build (`/resume.pdf?v=<build time>`, download name `Sanjay-Lagariya-Resume.pdf`) so browsers and the CDN never serve a stale PDF.
- AI-positioning content: new summary, five DI Solutions bullets (owner-supplied), AI workflow skills (rows "AI agents" and "AI methods", which includes MCP), TypeScript, Dart, SQL, Flutter, Vercel, Linux and hosting (basics) added, meta description.
- Projects, best first and least recently updated last: Watchlist Companion, Ludo 10X, Streak Deck, Testimonials Creation & Embedding System (description unchanged; no AI features built yet). Portfolio, Upwork Clone and Keyboard Shop are not on the resume.
- Watchlist Companion line has a real description and the owner's demo login (visible in the page and the PDF; the repo is public, which the owner accepted).
- Print stylesheet tightened to keep one page (9.5pt, line height 1.3, project title and link on one line). Last check: 1 page, axe passed.
- `Docs/ADD-PROJECT.md`: how to add a project (one entry in `src/data/site.ts`).

### Rules from the owner (14 Dec 2026)
- No RAG, LangChain, LangGraph, vector databases or evals until a live project of the owner uses them.
- Once an AI project is live, show it first on both sites.

### Placeholders (tracked in `Docs/NEEDS.md`)
- Wappzo bullet (earlier placeholder); the DI Solutions internship has no bullets.
- Job title, MCA/BCA dates, Testimonials stack.

### Next, in order
1. Confirm the deploy and the live PDF.
2. Replace the placeholders when the owner supplies them.
3. Keyword pass for recruiters (React, Next.js, Node.js, TypeScript, REST APIs, MySQL, Git, Flutter), only where true.
4. Portfolio: see `Sanju2op/my-portfolio` (`STATE.md`).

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
- The repo is large: use `git clone --depth 1 --filter=blob:none --sparse`, then `git sparse-checkout set src scripts Docs .github public`; never run `git grep` on it.
- The connector's pull request form does not show in the chat; push files to `main` directly.
