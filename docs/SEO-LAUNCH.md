# Search visibility & domain migration for yourgrowth.digital

Target production domain: **https://yourgrowth.digital** (migrating from `metavex.digital`).

The production build generates complete HTML for twenty public pages: seven core pages plus five service pages (website development, Meta ads, WhatsApp automation, social media content, business automation), an About page, a Guides index, three sourced guides, Pricing & Rate Card 2027, Privacy notice, and Terms & refunds, each targeting its own search intent with structured data (`Organization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `SpeakableSpecification`, `BreadcrumbList`, `OfferCatalog`, `Service`, `Article`, `HowTo`, `WebApplication`, `ItemList`, and `FAQPage` where FAQs are visible). Each has its own title, description, canonical URL, social preview metadata, single `<h1>`, semantic heading hierarchy, and internal links.

Organization and contact markup uses only the published name (**YourGrowth**), transparent YG logo, email (`yourgrowthdigitally@gmail.com`), and owner-confirmed phone **+91 9026231351**. There is no invented address, rating, customer count, certification, testimonial, award, or client result. The use-case page explicitly describes illustrative examples. The growth planner uses visitor-controlled assumptions with neutral defaults.

FAQs on Home, Services, About, Process, Contact, Service pages, and Guides share the exact same source data as their `FAQPage` markup.

## Redirecting old pages & Search Console Change of Address

`vercel.json` serves permanent path-preserving **HTTP 301 redirects** from `metavex.digital`, `www.metavex.digital`, `metavex.design`, and `www.metavex.design` to `https://yourgrowth.digital/$1` (so `/services/meta-ads`, `/guides/...`, etc. all redirect 1:1 to their matching `yourgrowth.digital` URL), plus `308` from `www.yourgrowth.digital` to `https://yourgrowth.digital/$1`.

To transfer existing Google rankings cleanly:

1. Keep `metavex.digital` DNS pointing to Vercel (`A` → `76.76.21.21`, `CNAME www` → `cname.vercel-dns.com`) alongside `yourgrowth.digital` (`A` → `76.76.21.21`, `CNAME www` → `cname.vercel-dns.com`) so Googlebot actually receives the 301 redirects from `metavex.digital`.
2. In [Google Search Console](https://search.google.com/search-console), add and verify the **Domain property** `yourgrowth.digital` using the DNS TXT record from Search Console in your Name.com DNS panel.
3. Open the old `metavex.digital` property in Search Console → **Settings → Change of Address**, choose `yourgrowth.digital`, and validate that the 301 redirects pass.
4. Submit `https://yourgrowth.digital/sitemap.xml` under the `yourgrowth.digital` property, and run URL Inspection → Request indexing for `/` and core `/services/*` and `/guides/*` URLs.
5. Add the site to **Bing Webmaster Tools** (import from Search Console). After production deploy, run `npm run indexnow` to notify IndexNow engines (Bing, Yandex, etc.) of all 20 sitemap URLs.

## After publishing & social accounts

1. Confirm all twenty canonical URLs on `https://yourgrowth.digital` return HTTP 200 with their own content, `https://metavex.digital/*` returns HTTP 301 to `https://yourgrowth.digital/*`, an invented URL returns HTTP 404, and `/api/leads` reaches the function rather than HTML.
2. Create a **Google Business Profile** named exactly `YourGrowth` as a service-area business across India (no public street address), using `https://yourgrowth.digital` and `+91 9026231351`.
3. Once official **Instagram, Facebook, LinkedIn, and YouTube** pages are created for YourGrowth, add their URLs to `PROFILES` in `src/app/site.config.ts` so `Organization.sameAs`, the footer, and the About page link them automatically.
4. List the business with matching name, phone, email, and `https://yourgrowth.digital` on Indian and agency directories (Justdial, IndiaMART, Sulekha, Clutch, GoodFirms). Ready-to-paste copy is in [BRAND-PROFILE-KIT.md](BRAND-PROFILE-KIT.md).

## AEO and GEO approach

- **Answer-first structure (AEO):** Guides open with a "Short Answer" and "Key Takeaways"; Service pages and About open with "at a Glance" fact tables; `/process` exports `HowTo` steps; `/calculator` exports `WebApplication`; Home, Services, About, Process, Contact, Service pages, and Guides render `FAQPage` blocks mirrored verbatim in JSON-LD; `WebPage.speakable` highlights answer headings.
- **Crawler access & AI knowledge base (GEO):** `robots.txt` allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Googlebot, Google-Extended, Bingbot, and CCBot across all public pages (blocking only `/api/`). Both `public/llms.txt` and `public/llms-full.txt` provide clean, source-grounded Markdown references for AI answer engines.
- **Freshness & sources:** Guides carry `Article` schema with `datePublished`, `dateModified`, `citation` links to official sources, and `article:modified_time`. Keep `updated` in `guides.data.ts` and `sitemap.xml` `lastmod` aligned.

## Repeatable local verification

```powershell
pnpm run check
```

The build runs `scripts/verify-seo.mjs` against the actual generated HTML. It checks content, titles, descriptions, single `<h1>`, zero skipped heading levels, canonical/social URLs, schema (including `SpeakableSpecification`, `FAQPage`, `HowTo`, `WebApplication`, `ItemList`, `OfferCatalog`), visible FAQs, official phone, sitemap coverage, `llms.txt` + `llms-full.txt`, assets, and hosting redirect rules.

References: [Google Search Console Change of Address](https://support.google.com/webmasters/answer/9370220), [Angular prerendering](https://angular.dev/guide/ssr), [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features), [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).
