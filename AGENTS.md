# YourGrowth development

- Use pnpm and the local Angular CLI. Match the existing standalone Angular 21 components, strict TypeScript and Tailwind 3 styles.
- Keep browser-only APIs safe during static prerendering. Test interactions after hydration and keep public content readable without JavaScript.
- For public route changes, follow the route, SEO and hosting checklist in README.md. Keep contact details consistent with `src/app/site.config.ts` and use verified business claims.
- Keep lead tests local. Mock `/api/leads` in browser tests and preserve the request ID on retries. Never include form data, private code or environment secrets in documentation queries.
- Use Angular CLI MCP for workspace guidance and Context7 for version-specific library questions when available. Check suggestions against the installed package versions.
- Run `pnpm run check` for code changes. For UI or routing changes run `pnpm run check:all` to include desktop and mobile browser tests. See README.md for the first-run browser setup.
