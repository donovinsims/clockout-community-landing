# Clockout Community — SEO Implementation Changelog, AI Agent Handoff & Open Loops

> **Audience**: Future AI coding agents, technical SEO reviewers, and website owner (Donovin Sims).  
> **Last Updated**: December 13, 2026  
> **Current Status**: **Phase 1–9 Comprehensive SEO Optimization COMPLETE (Preview-Safe Mode).** Production indexing is intentionally **OFF** until the permanent URL is approved and deployed.

---

## Read This First (For Future AI Agents)

Before making **any** SEO, metadata, copy, schema, header, or performance edits to this repository:

1. **Do not redo completed SEO work.** The full technical, on-page, local, E-E-A-T, structured-data, AI-search (GEO), image, and header optimization pass is already implemented and regression-tested (see **Section 1**).
2. **Do not re-import `AgriciDaniel/claude-seo`.** The canonical `v2.7.1` skills (commit `ab9fe9f15fc835683e1b22cb78ffa6547cfe6bf6`, MIT license) are already saved under `.agents/skills/claude-seo/` and cataloged in `.agents/skill-manifest.md` (entries 25–33).
3. **Do not enable search indexing in preview.** `NEXT_PUBLIC_ENABLE_INDEXING` must remain `"false"` (or unset) and `NEXT_PUBLIC_CANONICAL_URL` must remain empty until the owner explicitly approves production launch.
4. **Do not revert intentional SEO exclusions.** Specifically, do **not** add `/llms.txt`, `FAQPage` schema, `HowTo` schema, fabricated `LocalBusiness` street addresses/reviews/hours, `X-Frame-Options: DENY`, or city doorway pages (see **Section 2**).
5. **Respect single sources of truth:**
   - All landing & SEO copy: `lib/landing-copy.ts`
   - All canonical URL, Whop URL, UTM, and indexing flags: `lib/community-config.ts`
   - All Next.js `Metadata`, `/robots.txt`, `/sitemap.xml`, and JSON-LD builders: `lib/seo.ts`
   - Canonical SEO rules & standards: `.agents/SEO.md`
   - Operational deployment & rollback procedures: `.agents/DEPLOYMENT.md`
   - Baseline audit & before/after metrics: `docs/seo-audit.md`

---

## 1. Everything Created, Updated, or Improved (and Why)

### 1.1 New Files Created

| File | What Was Created | Why It Was Created | Guarded By |
| :--- | :--- | :--- | :--- |
| `lib/seo.ts` | Centralized pure SEO builder module exporting `STATELINE_AREA_SERVED`, `resolveMetadataBase()`, `buildSiteMetadata()`, `buildRobotsConfig()`, `buildSitemapEntries()`, and `buildStructuredData()`. | Previously metadata, robots, and JSON-LD logic were scattered across `app/layout.tsx`, `app/robots.ts`, and `app/page.tsx` with no unit tests, no `og:url`, no `WebSite` schema node, and no sitemap generator. Centralizing pure functions makes preview vs. production SEO behavior deterministic and testable. | `lib/seo.test.ts` |
| `app/sitemap.ts` | Environment-aware Next.js MetadataRoute sitemap delegating to `buildSitemapEntries()`. | Baseline `/sitemap.xml` returned `HTTP 404`. Now returns `HTTP 200` with an empty `<urlset>` in preview (`NEXT_PUBLIC_ENABLE_INDEXING !== "true"`) and automatically emits the single approved canonical URL entry when production indexing is enabled. | `lib/seo.test.ts` + live `curl` check |
| `lib/seo.test.ts` | 4 automated `node:test` suites covering SERP length/non-templated gates, preview noindex/disallow/empty-sitemap safety, production canonical/`og:url`/robots/sitemap output, and JSON-LD truthfulness (explicitly banning deprecated/fabricated types). | Prevents future copy or config edits from silently truncating the title tag, leaking preview indexing, breaking canonical URLs, or re-introducing deprecated schema (`FAQPage`, `HowTo`, `LocalBusiness` with fake NAP). | `npx --yes tsx --test` |
| `.agents/SEO.md` | Permanent project SEO & AI search constitution (keyword strategy, cannibalization boundary with `clockout.us`, local SEO guardrails, entity graph, metadata/schema/GEO/CWV standards, and local skill routing). | Gives future AI agents a concise, authoritative policy document aligned with December 2026 Google Search Central guidance. | Referenced in `AGENTS.md` & `README.md` |
| `docs/seo-audit.md` | Baseline-to-post-optimization audit report, 5-query WebSearch entity grounding snapshot, P0–P3 issue resolution table, measured before/after metrics, and manual 7-step production launch checklist. | Preserves audit evidence and separates verified measurements from unavailable field metrics (CrUX/GSC) so no agent fabricates stats. | Manual & post-launch 30-day review |
| `.agents/skills/claude-seo/**` | Canonical `AgriciDaniel/claude-seo` (`v2.7.1`, commit `ab9fe9f`) reference files (`LICENSE`, `seo`, `seo-page`, `seo-technical`, `seo-content`, `seo-local`, `seo-schema`, `seo-geo`, `seo-performance/agent.md`, `seo-images` + supporting references). | Development-only reference playbooks adapted for Google AI Studio Build mode. Never imported into runtime code or bundled into production. | `.agents/skill-manifest.md` (entries 25–33) |

### 1.2 Existing Files Updated

| File | Exact Changes Made | Why It Was Changed |
| :--- | :--- | :--- |
| `lib/community-config.ts` | Added `FOUNDER_THREADS_URL` (`https://www.threads.com/@bydonovin`, verified live on `clockout.us`), exported `parseCanonicalUrl()` (normalizing root vs. subpath URLs cleanly), and added `buildSitemapUrl()` (handling both subpath canonicals like `https://clockout.us/community` -> `.../community/sitemap.xml` and root origins like `https://community.clockout.us/` -> `.../sitemap.xml`). | Ensures canonical and sitemap URLs never emit broken trailing slashes or mismatched origins when migrating from preview to a permanent domain or subpath. |
| `lib/landing-copy.ts` | 1. Shortened `SEO_COPY.pageTitle` from **72 chars** to **54 chars** (`AI for Rockford & Stateline Business Owners \| Clockout`).<br>2. Tuned `SEO_COPY.metaDescription` to **160 chars** explicitly naming free online AI community, Rockford/Roscoe/Beloit/Stateline, local & service business owners, and Clockout.<br>3. Updated `HERO_COPY.headline` and `subheadline` to explicitly state `Practical AI for local business owners` and define `Clockout Community` + `service business owners` + `Beloit` in the opening 50 words.<br>4. Updated section H2s (`TOPICS_COPY.heading`, `AUDIENCE_COPY.heading`, `FAQ_COPY.heading`) for clearer topical/local relevance.<br>5. Reframed quantified claims for E-E-A-T accuracy: weekly pain math framed explicitly as illustrative (`~2 hrs`, `~3 hrs`, `~4 hrs`, `9+ hours of typical weekly admin drag`); replaced unverified percentages/stopwatch claims (`half`, `90%`, `60-second`, `20 seconds`, `one click`, `40 hours`, `15 spare hours`, `win back 5 hours`, `recover thousands`) with honest approximate/illustrative phrasing. | 1. Prevents SERP title truncation before the brand name.<br>2. Aligns H1, opening entity definition, and H2s with primary local/educational search intent and Google AI Overview / AI Mode extractability without cannibalizing `clockout.us` consulting terms.<br>3. Satisfies Google's E-E-A-T claim-substantiation standards while preserving authentic founder voice, zero AI-tell buzzwords, and zero em-dashes (`lib/landing-copy.test.ts` passes). |
| `app/layout.tsx` | Replaced inline metadata assembly with `export const metadata: Metadata = buildSiteMetadata();`. | Keeps root metadata, `metadataBase`, `alternates.canonical`, `openGraph.url`, and production `googleBot` snippet/preview directives (`max-image-preview: large`, `max-snippet: -1`, `max-video-preview: -1`) synchronized with preview/production env vars. |
| `app/page.tsx` | Replaced inline JSON-LD object with `const jsonLd = buildStructuredData();`. | Upgraded JSON-LD from 3 basic nodes to 4 interconnected nodes (`Organization`, `Person`, `WebSite`, `WebPage`) with `Beloit, Wisconsin`, typed `City`/`AdministrativeArea`/`Place` `areaServed`, `slogan`, `knowsAbout`, verified `sameAs`, `isAccessibleForFree: true`, `BusinessAudience`, and `significantLink` to Whop. |
| `app/robots.ts` | Wired directly to `buildRobotsConfig()`. | Preserves preview `Disallow: /` while automatically emitting `Allow: /` plus the `Sitemap:` URL once `NEXT_PUBLIC_ENABLE_INDEXING="true"` and `NEXT_PUBLIC_CANONICAL_URL` are set. |
| `app/opengraph-image.tsx` | Updated footer region string to `"Roscoe, Rockford, Beloit & the greater Stateline area"`. | Closes geographic consistency gap so the 1200x630 social share card matches the approved Wisconsin + Illinois Stateline geography. |
| `next.config.ts` | Added `poweredByHeader: false`; enabled `images: { formats: ['image/avif', 'image/webp'] }`; removed unused `picsum.photos` remote pattern; added iframe-safe response headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`). | Verified `donovin-sims.jpg` delivery dropped from `5,298 B` WebP to **`3,387 B` AVIF (36.1% smaller)**, removed framework fingerprinting (`X-Powered-By: Next.js`), removed dead remote image config, and added security headers without breaking AI Studio iframe embedding. |
| `components/FounderCredibility.tsx` | Removed duplicate responsive `tabletSummary` paragraph (`hidden sm:block lg:hidden` vs. `sm:hidden lg:block`); rendered `FOUNDER_COPY.story` uniformly across all viewports; promoted founder greeting from `<p>` to `<h2>` inside `<aside>`; added `fetchPriority="high"` and more descriptive `alt` text on `donovin-sims.jpg`. | Fixes mobile-first content parity defect (Googlebot Smartphone indexes mobile DOM first; hiding duplicate copy per viewport degrades parity and bloats DOM from 638 to 623 nodes), strengthens semantic landmark heading structure, and prioritizes above-the-fold hero portrait fetch. |
| `components/ClockoutWordmark.tsx` & `components/Header.tsx` | Added optional `priority` prop to `ClockoutWordmark` and passed `priority` in `Header.tsx` (while keeping footer lazy). | Eliminates the `first-image-lazy-loaded` defect where the above-the-fold header logo previously rendered with `loading="lazy"`. |
| `components/Footer.tsx` | Updated footer copy to name `Rockford, Beloit, and the greater Stateline region` and `local and service business owners`; upgraded bare anchor labels (`clockout.us`, `Privacy`) to `Clockout (clockout.us)` and `Privacy Policy`. | Improves entity clarity, geographic consistency, and descriptive link anchor text. |
| `AGENTS.md`, `README.md`, `.agents/DEPLOYMENT.md`, `.agents/skill-manifest.md` | Reconciled with Codex's merged governance/deployment commit (`040b4084`) so all root guides route cleanly to `docs/seo-agent-handoff.md`, `.agents/SEO.md`, `docs/seo-audit.md`, `lib/seo.ts`, `app/sitemap.ts`, all 3 test files (`lib/seo.test.ts`), and all 33 vendored skills (including `claude-seo` entries 25–33), while preserving Codex's rollback and approval rules. | Eliminates documentation drift between the parallel governance and SEO workstreams so future agents never redo completed work or miss SEO guardrails. |

### 1.3 Verified Post-Optimization Baseline (December 13, 2026)

- **Tests**: 15/15 passing (`lib/community-config.test.ts`, `lib/landing-copy.test.ts`, `lib/seo.test.ts`).
- **Build & Static Checks**: `npm run build` clean, `npx tsc --noEmit` 0 errors, `npm run lint` 0 errors / 0 warnings.
- **Live HTTP & DOM Checks (`http://localhost:3000`)**:
  - `<title>`: 54 chars; `<meta name="description">`: 160 chars.
  - Preview safety: `<meta name="robots">` = `noindex, nofollow, nocache`; `/robots.txt` = `Disallow: /`; `/sitemap.xml` = `HTTP 200` empty `<urlset>`.
  - Headers: `X-Powered-By` absent; `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` present.
  - Images: Founder portrait served as `image/avif` (`3,387 B`), `fetchpriority="high"`; header mark preloaded eagerly.
  - Playwright visual & functional check (`1440x900` desktop & `390x844` mobile): 0 console errors/warnings, 0 horizontal overflow, FAQ accordion working, 5/5 Whop CTAs forwarding only approved UTMs while stripping `fbclid`.

---

## 2. Intentional Non-Changes (Do Not "Fix" These Without Explicit Owner Approval)

Future AI agents often run generic SEO checklists and try to add the items below. **Every item here was deliberately excluded based on December 2026 Google Search Central guidance and project constraints:**

| Item | Why It Was Intentionally Excluded |
| :--- | :--- |
| **`/llms.txt` or `llms-full.txt`** | Google's official AI Optimization Guide states Google Search ignores `llms.txt` and requires no AI-specific files. Do not create it unless the owner explicitly requests it for non-Google platforms. |
| **`FAQPage` JSON-LD schema** | Google completely retired `FAQPage` rich results for all sites on May 7, 2026. Native semantic `<details>`/`<summary>` FAQ markup on the page is sufficient for both search engines and AI extraction. Enforced as forbidden in `lib/seo.test.ts`. |
| **`HowTo` or `SpecialAnnouncement` schema** | Deprecated/retired by Google (`HowTo` Sept 2023, `SpecialAnnouncement` July 2025). Enforced as forbidden in `lib/seo.test.ts`. |
| **`LocalBusiness` schema with street address / hours / phone / reviews / `Event` schema** | Clockout Community is a **free online educational community**, not a brick-and-mortar store or in-person event venue. Never fabricate a street address, hours, phone, reviews, or events. Enforced in `lib/seo.test.ts`. |
| **City-swapped doorway pages** (`/ai-rockford`, `/ai-beloit`, etc.) | Violates Google's doorway-abuse spam policy and the single-page project scope. |
| **Consulting/agency target keywords** (`AI consultant Rockford IL`, `AI automation agency`) | Cannibalizes parent site `https://clockout.us/`, which owns commercial done-for-you automation consulting intent. This page strictly owns free educational/DIY/community intent. |
| **`X-Frame-Options: DENY` or `CSP frame-ancestors 'none'`** | Breaks rendering inside Google AI Studio preview iframes. Only add frame restrictions in production edge config *after* migrating off AI Studio preview if desired. |
| **Setting `NEXT_PUBLIC_ENABLE_INDEXING="true"`** | Must stay `"false"` in preview/draft environments to prevent `clockout-community.ai.studio` or temporary dev URLs from being indexed and creating duplicate content against `clockout.us/community`. |
| **Activating `lib/analytics.ts` or adding GA4/Plausible scripts** | Intentionally inactive (`activeProvider = null`) until the owner selects an approved analytics provider and privacy compliance is confirmed. |
| **Removing unused template packages (`@google/genai`, `motion`, etc.)** | Not imported in `app/` or `components/` (excluded from client bundles via tree-shaking); left untouched in `package.json` while inside AI Studio template environment. |
| **Fabricating testimonials, member counts, Lighthouse/CrUX scores, or search volumes** | Strict truthfulness rule across `.agents/PRODUCT.md`, `.agents/SEO.md`, and `docs/seo-audit.md`. |

---

## 3. What We Have Left To Do (Sequenced SEO Backlog)

### Phase A — Pre-Launch Technical Decisions & Readiness (Before Go-Live)

1. **Resolve Hosting & Subpath Routing (`basePath`) Architecture** *(Blocked on Owner Question #1)*
   - **Critical catch**: If this Next.js app is deployed standalone and reverse-proxied behind `https://clockout.us/community`, Next.js asset URLs (`/_next/static/*`, `/_next/image`, `/opengraph-image`, `/sitemap.xml`) will 404 or collide with `clockout.us` root unless `basePath: '/community'` is configured (or the community landing page is merged directly into the `clockout-website` repository as `app/community/page.tsx`).
   - Also coordinate `robots.txt` and `sitemap.xml`: under a subpath proxy, `https://clockout.us/robots.txt` is owned by the parent domain (`clockout-website`), so the parent `sitemap.xml` should list `https://clockout.us/community` (or reference `https://clockout.us/community/sitemap.xml` in a sitemap index).
2. **Verify `https://clockout.us/privacy` Exists and Covers This Page** *(Blocked on Owner Question #5)*
   - `Footer.tsx` links to `CLOCKOUT_PRIVACY_URL` (`https://clockout.us/privacy`). Confirm it returns `HTTP 200` (not `404`) before launch so there is no broken outbound legal link.
3. **Wire Approved Analytics Provider** *(Blocked on Owner Question #6)*
   - Register the owner's chosen analytics tool via `registerAnalyticsProvider()` in `components/PageViewTracker.tsx` so organic search visits (`page_view`) and Whop clicks (`community_join_click` by `cta_location` and UTM) are measurable from Day 1.
4. **Add Verified `sameAs` Social & Business Profile URLs** *(Blocked on Owner Question #4)*
   - Expand `Organization.sameAs` and `Person.sameAs` in `lib/seo.ts` once Donovin provides all official public profile URLs.
5. **Run Instant-Scroll Browser Verification on `StickyMobileCta`** *(Minor QA cleanup)*
   - In the prior Playwright session, `window.scrollTo(0, 1400)` with a 150ms wait ran against CSS `scroll-behavior: smooth` before scroll finished. Logic is unit-tested in `lib/community-config.test.ts`, and a quick `window.scrollTo({ top: 1400, behavior: 'instant' })` check in Playwright can confirm mobile mid-page visibility live.

### Phase B — Launch-Day Execution (Only After Explicit Owner Approval)

1. **Deploy to Permanent Production URL** with clean HTTPS (`HTTP 200`) and single-hop `301` redirects from any non-canonical host/protocol/trailing-slash variant (e.g., `http://`, `www.clockout.us`).
2. **Set Production Environment Variables** (production host only — never preview/staging):
   - `NEXT_PUBLIC_CANONICAL_URL="https://clockout.us/community"` (or final approved URL)
   - `NEXT_PUBLIC_ENABLE_INDEXING="true"`
3. **Confirm Preview Stays Non-Indexable**: Double-check `clockout-community.ai.studio` and any Vercel preview deployments still emit `noindex, nofollow, nocache` and `Disallow: /`.
4. **Live Production HTML & Crawler Audit**:
   - Confirm `<meta name="robots" content="index, follow">`, `<link rel="canonical">`, `<meta property="og:url">`, `og:image` absolute URL (resolves `200 OK`), `/robots.txt`, and `/sitemap.xml`.
   - Validate rendered JSON-LD at `https://validator.schema.org/` and test share previews in LinkedIn Post Inspector / Facebook Sharing Debugger / X Card Validator.

### Phase C — Parent Site (`clockout.us`) & External Search Platform Setup

1. **Add Internal Link from Parent Site (`https://clockout.us/`)**:
   - Place a crawlable nav or footer link on `clockout.us` pointing to `https://clockout.us/community` with descriptive anchor text (e.g., `"Free Stateline Business AI Community"`). This passes internal authority and immediately tells search engines the community is an official Clockout property.
2. **Align Structured Data on Parent Site (`clockout-website` repo)**:
   - Live `https://clockout.us/` currently has zero JSON-LD. Adding matching `Organization` (`@id: "https://clockout.us/#organization"`), `Person` (`@id: "https://clockout.us/#founder-donovin-sims"`), and `WebSite` (`@id: "https://clockout.us/#website"`) nodes on `clockout.us` creates a unified Knowledge Graph entity across both properties.
3. **Align Whop Community Listing Copy (`whop.com/clockout-59ae/clockout-local-business-owners-10`)**:
   - Ensure the Whop listing links back to `https://clockout.us/community` and `https://clockout.us/` and uses consistent terminology (Clockout, Donovin Sims, Roscoe/Rockford/Beloit/Stateline) to reinforce off-site entity corroboration.
4. **Google Search Console (`search.google.com/search-console`)**:
   - Verify `clockout.us` via DNS TXT (Domain property), submit sitemap, run **URL Inspection -> Request Indexing** for `https://clockout.us/community`, and verify Search Generative AI setting remains set to *Include*.
5. **Bing Webmaster Tools (`bing.com/webmasters`)**:
   - Import property from GSC and submit sitemap (critical for Bing Search, Microsoft Copilot, and ChatGPT Search index discovery).
6. **PageSpeed Insights (`pagespeed.web.dev`)**:
   - Run mobile and desktop audits on the live production URL to record first verified Lighthouse lab scores and track real-user CrUX (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).

### Phase D — Post-Launch 14–30 Day Review

1. Check GSC **Pages / Indexing** report to confirm canonical selection matches `https://clockout.us/community` (no duplicate preview URLs indexed).
2. Review GSC **Performance** queries (branded vs. non-branded local queries like `"AI for Rockford business owners"`, `"AI for local business owners"`).
3. Re-run the 5-query Search & Entity Grounding Check from `docs/seo-audit.md` §2 to measure branded/local pickup and AI summary accuracy.
4. Check real-user CrUX metrics once sufficient traffic accumulates.

---

## 4. Recommended Additional SEO Improvements for the Landing Page

These are **not yet implemented** (deferred intentionally to respect scope, require production URLs, or need owner sign-off). Listed in recommended priority order:

### P1 — High-Value, Low-Risk Improvements (Recommended Next)

1. **Add Absolute Image URLs (`Organization.logo` & `Person.image`) to JSON-LD Once Permanent Origin Is Live**
   - *What*: Include `logo` (pointing to a raster PNG/WebP mark or official Clockout logo URL) on `Organization` and `image` (pointing to Donovin's portrait URL) on `Person` in `lib/seo.ts`.
   - *Why*: Strengthens entity disambiguation in Google Knowledge Graph and AI search cards. Deferred because preview builds should not hardcode ephemeral preview hosts into schema image URLs.
2. **Keep `sitemap.ts` `lastModified` Accurate on Meaningful Content Updates**
   - *What*: Currently `buildSitemapEntries()` defaults to `new Date('2026-12-13T00:00:00.000Z')`. Either define an explicit `LAST_MEANINGFUL_CONTENT_UPDATE` constant in `lib/landing-copy.ts` (updated only when visible copy meaningfully changes) or wire it to build-time git commit date for `lib/landing-copy.ts`.
   - *Why*: Google uses `<lastmod>` only when it accurately reflects real content changes (never use runtime `new Date()`).
3. **Add `WebApplication` / `BreadcrumbList` Only When Subpath Multi-Page Structure Exists**
   - *What*: Once hosted at `https://clockout.us/community` alongside `https://clockout.us/`, add a lightweight 2-step `BreadcrumbList` JSON-LD (`Clockout` -> `Community`) and a subtle header/footer backlink to `Clockout`.
   - *Why*: Reinforces site hierarchy between `clockout.us` and `/community` for both crawlers and visitors.
4. **Real, Attributed Stateline Member Proof & Real Worked Examples (Post-Launch)**
   - *What*: Once real local owners join and explicitly grant permission, add 2–3 concise, attributed quotes (first name + trade/business type + city, e.g., *"HVAC owner, Rockford, IL"*) and replace or supplement the illustrative walkthrough with a real anonymized before/after workflow breakdown.
   - *Why*: Strongest possible E-E-A-T "Experience" signal and conversion lift — strictly gated on authentic member consent (never fabricated).

### P2 — Medium-Value Polish & Discoverability Enhancements

5. **Embed Custom `Fraunces` & `Inter Tight` Fonts in `app/opengraph-image.tsx`**
   - *What*: Load local/bundled font files in `ImageResponse` instead of falling back to `system-ui`.
   - *Why*: Improves visual brand consistency and click-through rate when the link is shared on LinkedIn, Facebook local business groups, Threads, or iMessage/SMS.
6. **Add Anchorable IDs & Concise Summary Answers on Key Operational Topics & FAQ Items**
   - *What*: Add clean slug `id` attributes to FAQ `<details>` items (e.g., `#faq-free-catch`, `#faq-nontechnical`, `#faq-software-cost`) and topic items (`#topic-missed-calls`, `#topic-estimate-followup`, `#topic-voice-notes`).
   - *Why*: Allows direct deep-linking from social posts, Whop threads, and Google/AI search sitelinks (`#:~:text=` / fragment links) straight to a specific objection or use case.
7. **Add `IndexNow` Support After Production Launch**
   - *What*: Host a static IndexNow verification key file in `public/` and ping Bing/Yandex on content releases after moving to the permanent domain.
   - *Why*: Accelerates crawl freshness in Bing Search and ChatGPT Search (which relies on Bing indexing). Zero value in preview mode.
8. **Optional Production Security Headers Tightening (Outside AI Studio Preview)**
   - *What*: When deployed to Vercel/Cloud Run for production, add `Strict-Transport-Security` (HSTS) and an appropriate `Content-Security-Policy` at the hosting/edge layer (keeping preview iframe-safe).
9. **Prune Unused Template Dependencies After Leaving AI Studio**
   - *What*: Remove unused `@google/genai`, `@hookform/resolvers`, `class-variance-authority`, and `motion` from `package.json` (plus `transpilePackages: ['motion']` in `next.config.ts`) once the repo is deployed independently.
   - *Why*: Smaller `node_modules`, faster CI/Vercel builds, and cleaner security/CVE audit surface.

### P3 — Strategic Post-Launch Content Expansion (Requires Scope Expansion Approval)

10. **Targeted Stateline Service-Business AI Playbooks (Hub-and-Spoke Architecture)**
    - *What*: After `/community` is indexed and generating baseline impressions, publish 3–5 genuinely original, founder-written operational guides (not thin city pages) targeting high-intent long-tail problems:
      - *Missed-Call Text-Back Workflows for Service Businesses (Without Expensive Software)*
      - *Estimate & Quote Follow-Up Playbook Using Plain-English AI Prompts*
      - *Turning Truck Voice Notes into Clean Job Summaries & Scopes of Work*
      - *Free AI Tools vs. Paid Small-Business AI Subscriptions: What's Actually Worth Paying For*
    - *Why*: A single landing page has a natural keyword ceiling. High-utility, experience-backed guides attract qualified local service owners searching specific operational pains and funnel them cleanly into the free Whop community and/or `clockout.us`.
11. **Local Digital PR & Stateline Citation Building (Off-Page SEO)**
    - *What*: Earn genuine local mentions/links from Stateline chambers of commerce (Rockford Chamber, Stateline Chamber in Roscoe/Rockton, Greater Beloit Chamber), local business podcasts, and community columns where Donovin shares practical AI education — linking naturally to `https://clockout.us/community`.
    - *Why*: Real local authority links are the #1 differentiator for local/regional non-branded search rankings and AI search entity trust.

---

## 5. Open Loops & Questions for the Website Owner (Donovin)

Future AI agents should **not guess** on any item below. Please clarify/confirm with Donovin before implementing dependent changes:

| # | Open Loop / Uncertainty | Why It Matters for SEO & Engineering | Current Default in Code | Decision Needed From Owner |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Final Permanent URL & Hosting Strategy** (`clockout.us/community` subpath vs. `community.clockout.us` subdomain vs. merging into `clockout-website` repo) | Determines whether `next.config.ts` needs `basePath: '/community'`, how `/_next/static` and `/opengraph-image` resolve, and whether `robots.txt`/`sitemap.xml` live in this app or in the parent `clockout-website` repo. | `NEXT_PUBLIC_CANONICAL_URL=""` (unset); app currently assumes root `/` mounting. | Confirm exact final URL and whether this repo will be reverse-proxied, deployed on a subdomain, or merged into `clockout-website`. |
| **2** | **Geographic Scope: Janesville / Rock County, WI & Boone County, IL** | All docs and code now consistently cover `Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, Winnebago County, Greater Stateline Region` (`README.md`'s older Janesville mention was removed in commit `040b4084`), excluding Janesville, Rock County, and Belvidere/Boone County. | Excludes Janesville, Rock County, and Boone County from landing copy and JSON-LD `areaServed`. | Confirm whether to keep the current 7-city + Winnebago County + Greater Stateline list, or intentionally expand to include Janesville/Rock County (WI) or Belvidere/Boone County (IL). |
| **3** | **Primary Brand Name & Whop URL Permanence** | Three names currently coexist: `Clockout Community`, `AI for Stateline Business Owners`, and `Clockout Local Business Owners` (with Whop slug `clockout-local-business-owners-10`). Consistent naming accelerates brand entity recognition in Google & AI search. | Title uses `AI for Rockford & Stateline Business Owners \| Clockout`; body uses `Clockout Community`; Whop URL hardcoded with `-10` suffix. | Confirm whether this naming hierarchy is final and whether the Whop slug `-10` is permanent (so links never break). |
| **4** | **Official Public Profiles for JSON-LD `sameAs`** | Linking verified company & founder profiles (`Organization.sameAs`, `Person.sameAs`) strengthens entity disambiguation across Google Knowledge Graph, Gemini, ChatGPT, and Perplexity. | Only `WHOP_COMMUNITY_URL` (on `Organization`) and `https://www.threads.com/@bydonovin` (on `Person`, verified on `clockout.us`). | Share any other official public URLs to include (LinkedIn company/personal, Facebook, Instagram, YouTube, X, Clockout Google Business Profile). |
| **5** | **`clockout.us` Privacy Policy & Parent-Site Entity Sync** | `Footer.tsx` links to `https://clockout.us/privacy`. Meanwhile, live `clockout.us/` currently has no JSON-LD and no link to `/community`. | Links to `https://clockout.us/` and `https://clockout.us/privacy`. | Confirm `https://clockout.us/privacy` is live (200 OK) and covers the community landing page, and confirm plan to add JSON-LD + a `/community` link on `clockout-website`. |
| **6** | **Analytics & Conversion Attribution Provider** | Without an active provider, organic search traffic and SEO-to-Whop CTA conversion rates cannot be measured post-launch. | `lib/analytics.ts` is inactive (`activeProvider = null`). | Which provider do you want wired (e.g., Plausible, PostHog, GA4, Vercel Analytics), and does it require a cookie notice or privacy policy update? |
| **7** | **Whop Page Indexability vs. Landing Page Cannibalization** | If Google indexes the Whop page (`whop.com/clockout-59ae/...`) for branded queries ahead of `clockout.us/community`, organic visitors may bypass the landing page and its UTM tracking. | Landing page links out to Whop via `significantLink` and CTAs. | Do you want the Whop page discoverable in search too (reinforcing brand presence), or should `clockout.us/community` be positioned as the primary search entry point with Whop linking back to it? |
| **8** | **Future Content Expansion vs. Strict Single-Page Scope** | Determines whether P3 Stateline operational playbooks (missed calls, estimate follow-up, voice-note paperwork) belong under `/community/*`, on `clockout.us/blog` (or `/guides`), or should stay exclusively inside Whop. | Strictly single-page landing page (`app/page.tsx` only). | After launch, do you want public SEO guides on the web, or should all guides stay gated/inside Whop? |
| **9** | **In-Person Stateline Events / Workshops (Ever Planned?)** | Determines whether `Event` schema, local event copy, or a physical venue reference will ever apply. | Strictly online educational community; zero in-person claims or `Event` schema. | Will the community stay 100% online, or might you host occasional Rockford/Roscoe in-person meetups later? |
| **10** | **Authentic Member Proof & Future Pro Tier Details** | Adding real local-owner testimonials/case studies later is high-impact for E-E-A-T and CRO, and FAQ #10 mentions a possible future optional Pro tier. | Zero testimonials/member counts; FAQ #10 mentions optional future Pro tier generically. | Do you have any approved, real Stateline owner quotes or real anonymized operational examples ready to add, or should we keep it purely founder-led until post-launch? |
| **11** | **Sitemap `lastModified` Maintenance Strategy** | Search engines ignore fake build-timestamp `<lastmod>` values; it should reflect real content updates. | Static `new Date('2026-12-13T00:00:00.000Z')` in `lib/seo.ts`. | Prefer manual date bumps in `lib/landing-copy.ts` on copy edits, or automated git-commit date lookup at build time? |
| **12** | **Post-AI-Studio Dependency Cleanup** | Removing unused AI Studio template packages improves build speed and dependency hygiene once deployed independently. | Unused `@google/genai`, `@hookform/resolvers`, `class-variance-authority`, `motion` retained in `package.json`. | Confirm when this repo is exclusively deployed outside AI Studio so unused packages can be safely removed. |

---

## 6. Mandatory Verification Commands After Any Future SEO or Copy Edit

Run all of the following before shipping any SEO, metadata, schema, or copy update:

```bash
# 1. Deterministic unit, copy-hygiene, and SEO safety tests (must stay 100% passing)
npx --yes tsx --test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts

# 2. TypeScript strict check & ESLint
npx tsc --noEmit && npm run lint

# 3. Full Next.js production build
npm run build
```

When verifying a running instance (`http://localhost:3000` or staging/production), also confirm:
- Rendered `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, `<meta property="og:url">`, and `<script type="application/ld+json">`.
- `GET /robots.txt` and `GET /sitemap.xml` match the intended environment (Preview = `Disallow: /` + empty `<urlset>`; Production = `Allow: /` + `Sitemap:` + canonical entry).
- `GET /_next/image?...` with `Accept: image/avif,image/webp,*/*` serves `image/avif`.
- All 5 Whop CTA links (`header`, `hero`, `onboarding`, `final_cta`, `sticky_mobile`) forward only the 5 approved UTM keys (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) and strip tracking noise like `fbclid`.
