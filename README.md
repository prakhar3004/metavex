# YourGrowth

Angular 21 website for **https://yourgrowth.digital**. Official phone and WhatsApp: **+91 9026231351**.

## Run locally

Use Node.js 22.12+ and pnpm. Install the locked dependencies, then start the website:

```powershell
pnpm install --frozen-lockfile
pnpm start
```

Open `http://localhost:4200/`. For lead capture, configure `.env.local` using `.env.example` and run `pnpm run api` in a second terminal. Angular proxies the lead API to port 4301.

## Verify and build

```powershell
pnpm run check
```

This runs Angular and Node syntax checks, Node regression tests, the production build, and checks against the generated page HTML. `pnpm test` runs the regression tests alone.

The build prerenders twenty public routes, including five service pages under `/services/`, an About page and three guides under `/guides/`, into `dist/yourgrowth/browser`. Page content is present without JavaScript; forms and interactive tools require it. `vercel.json` serves each page's HTML and keeps `/api/leads` available as a Node function.

### Browser tests

Install the Chromium headless shell once after installing dependencies and again after Playwright upgrades.

```powershell
pnpm exec playwright install --only-shell chromium
pnpm run test:e2e
```

Run `pnpm run check:all` for both the regular checks and the browser suite. Playwright starts and stops its own Angular server on `127.0.0.1:4317`. It checks the sitemap pages at 375 and 1440 px, navigation, dialog dismissal, phone validation and retry after a failed save. The browser blocks external requests and mocks lead submissions. No credentials or running API server are needed. Failure traces are under `test-results/e2e/`.

### Coding assistants

Open the repository root in your editor. Codex, VS Code and Claude Code have project settings for [Context7](https://github.com/upstash/context7). Documentation queries go to a remote service. Use public library names and generic questions, keeping private code, credentials and lead details out of requests. Codex and VS Code also use the Angular CLI installed by pnpm. Codex runs it in read-only mode.

The optional [UI/UX Pro Max skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/c5bf3c9af7498dd38ffc0cf74b3c244208d42ea6/.claude/skills/ui-ux-pro-max) runs locally with Python 3. Its datasets are excluded from Git. On a fresh clone, ask Codex's skill installer to install the linked directory into `.agents/skills`. To search the installed references directly, run the following from the project root.

```powershell
python .agents/skills/ui-ux-pro-max/scripts/search.py "keyboard focus modal" --domain ux
```

Check framework examples against this project's Angular version before applying them.

## Operations

- [Google Sheet deployment and environment setup](integrations/google-sheets/README.md)
- [SEO and Search Console launch steps](docs/SEO-LAUNCH.md)
- [Audit findings, verification and remaining work](docs/AUDIT.md)

Business details used in metadata live in `src/app/site.config.ts`. Service page content, names and FAQs live in `src/app/pages/service-detail/service-pages.data.ts`; guides live in `src/app/pages/guides/guides.data.ts`. When adding or changing a page, also update `public/sitemap.xml` (with `lastmod`) and `public/llms.txt`. Route titles/descriptions live in `src/app/app.routes.ts`; public FAQs and their matching schema share one data source. Keep `sitemap.xml`, server routes and hosting rewrites aligned when adding a page. The build verification catches mismatches for the current public pages.

No client outcomes, ratings, customer counts or sales guarantees should be added without evidence. Use cases are illustrative and growth planner results are visitor-controlled scenarios.
