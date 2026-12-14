# STATE

The repo is the memory; the chat is disposable. Read this file first in any new session.

## Resume point
The resume is live on `main` (one A4 page, self-hosted fonts, generated PDF, axe audit gate). The AI-positioning update was applied to `main` on 14 Dec 2026 (the same files were first built and checked on the branch `ai-positioning`; the branch is now redundant and can be deleted on GitHub). **First action next session: confirm the Pages deploy is green and that the live PDF shows the new content (open it in a private tab).**

### Done (Dec 2026)
- Four live-app projects added; print stylesheet tightened; contact block grid (owner commit `39da9d2`); PDF link versioned per build (`/resume.pdf?v=<build time>`, download name `Sanjay-Lagariya-Resume.pdf`) so browsers and the CDN never serve a stale PDF (`02a9759`).
- AI-positioning content (checked: build ok, axe passed, PDF is 1 page with about 7% spare):
  - New summary (agentic AI workflows), five DI Solutions bullets (owner-supplied), meta description.
  - Projects, in order: Streak Deck, Ludo 10X, Watchlist Companion, Testimonials Creation & Embedding System (its description is unchanged; no AI features are built yet). Portfolio, Upwork Clone and Keyboard Shop removed.
  - Skills: Flutter, TypeScript, Dart and SQL added; Tools now reads Git, GitHub, Vercel, Linux and hosting (basics); two rows, "AI agents" and "AI methods" (which includes MCP), hold the AI workflow block.
  - Print spacing tightened again (line height 1.3, smaller section gaps) to keep one page.
  - Watchlist Companion line carries the owner's demo login (visible in the page and the PDF; the repo is public, which the owner accepted).
  - `Docs/ADD-PROJECT.md`: how to add a new project (one entry in `src/data/site.ts`) and the rule that a live AI project goes first.

### Rules from the owner (14 Dec 2026)
- Do not list RAG, LangChain, LangGraph, vector databases or evals anywhere until a live project of the owner uses them.
- Once an AI project is live, show it first on both sites.

### Placeholders (tracked in `Docs/NEEDS.md`)
- Watchlist Companion description is DUMMY: only the name and the demo login are known. Needs: what it tracks, its stack.
- Wappzo bullet is still the earlier placeholder; the DI Solutions internship has no bullets.
- Job title, MCA/BCA dates, project stacks for Testimonials.

### Next, in order
1. Confirm the deploy and the live PDF (above).
2. Replace the placeholders above when the owner supplies them.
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
- The connector's pull request form does not show in the chat; to merge a branch, push the files to `main` directly or merge on github.com.
