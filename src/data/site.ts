export const site = {
  name: 'Sanjay Lagariya',
  role: 'Full-stack developer',
  title: 'Sanjay Lagariya — Resume | Full-stack developer in Gujarat, India',
  description: 'Resume of Sanjay Lagariya, a full-stack developer who builds web apps with React, Next.js and Node.js and steers AI agents like Claude Code from plan to working product.',
  location: 'Gujarat, India',
  email: 'sanjay.lagariya.dev@gmail.com',
  github: { href: 'https://github.com/sanju2op', text: 'github.com/sanju2op' },
  linkedin: { href: 'https://linkedin.com/in/sanjay-lagariya', text: 'linkedin.com/in/sanjay-lagariya' },
  portfolio: { href: 'https://sanjaylagariya.vercel.app', text: 'sanjaylagariya.vercel.app' },
  summary: 'Full-stack developer who builds web apps with React, Next.js and Node.js using agentic AI workflows. I use Claude Code, markdown plans and skills such as Superpowers to steer agents from requirements to working software, then review and test the result.',
  // changes on every build, so the PDF link is never served from a stale browser or CDN cache
  pdfVersion: new Date().toISOString().replace(/\D/g, '').slice(0, 14),
  // set at build time, so it is correct after every deploy
  lastUpdated: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }),
};

// DUMMY: the Wappzo bullet is still a placeholder (tracked in Docs/NEEDS.md). The DI Solutions bullets come from the owner.
export const experience = [
  { when: 'Jun 2026 to now', title: 'Full-stack developer, DI Solutions', bullets: ['Build and maintain React and Next.js interfaces for client web applications.', 'Develop the Node.js APIs and MySQL queries behind those screens.', 'Use Claude Code with markdown planning and reusable skills to steer AI agents from requirements to working code.', 'Built AI automations for blog publishing and SEO/AEO/GEO.', 'Test and evaluate AI agents.'] },
  { when: 'Dec 2025 to Jun 2026', title: 'Intern, DI Solutions', bullets: [] },
  { when: 'Jun to Jul 2024', title: 'Intern, Wappzo Infotech', bullets: ['Built responsive pages with HTML, CSS, JavaScript and Bootstrap.'] },
];

// Projects print in this order. To add one, see Docs/ADD-PROJECT.md (once an AI project is live, put it first).
export const projects = [
  { title: 'Streak Deck', note: 'Flutter habit tracker with streak counters, charts and reminders. Built with AI agents from markdown plans.', link: { href: 'https://streakdeck.vercel.app', text: 'streakdeck.vercel.app' } },
  { title: 'Ludo 10X', note: 'Flutter Ludo game with a 1 to 10 dice mode, a Roulette mode with items, and bots. Android and web.', link: { href: 'https://ludo-10x.vercel.app', text: 'ludo-10x.vercel.app' } },
  // DUMMY note: only the name and the demo login are known; replace with a real description (Docs/NEEDS.md)
  { title: 'Watchlist Companion', note: 'Watchlist web app with a sign-in. Demo login: demo@example.com / Watchlist-Demo-2026', link: { href: 'https://watchlist-companion.vercel.app', text: 'watchlist-companion.vercel.app' } },
  { title: 'Testimonials Creation & Embedding System', note: 'MERN platform to collect, manage and embed customer testimonials on other sites.', link: { href: 'https://github.com/Sanju2op/major-project-mern', text: 'github.com/Sanju2op/major-project-mern' } },
];

// Do not list RAG, LangChain, LangGraph, vector databases or evals until a live project of the owner uses them.
export const skills: [string, string][] = [
  ['Front end', 'React, Next.js, Flutter, Bootstrap, Tailwind CSS'],
  ['Back end', 'Node.js, Express'],
  ['Databases', 'MongoDB, MySQL'],
  ['Languages', 'JavaScript, TypeScript, Java, Dart, SQL'],
  ['Tools', 'Git, GitHub, Vercel, Linux and hosting (basics)'],
  ['AI agents', 'Claude Code (primary), Codex, Antigravity'],
  ['AI methods', 'Superpowers skills, MCP, spec and plan files in markdown, step-by-step execution, review and testing'],
];

export const education = [
  { when: '2024 to 2026', title: 'MCA, UTU Bardoli' },
  { when: 'Before that', title: 'BCA, V.S. Patel College, Bilimora', note: 'Finished with 89.10%' },
];

export const achievements = [
  { when: '2024', title: 'Top 10, Project Spark Codefest', note: 'Inter-college coding event at UTU' },
];
