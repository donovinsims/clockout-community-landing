# Clockout Community — Comprehensive SEO Audit & Implementation Report

**Audit Date:** December 13, 2026  
**Project:** `clockout-community-landing` (Temporary preview: `clockout-community.ai.studio`; preferred future permanent URL: `https://clockout.us/community`)  
**Parent Entity:** Clockout (`https://clockout.us/`), Roscoe, Illinois — Founder: Donovin Sims  
**Methodology:** Google Search Central guidance (as of December 2026) and adapted `AgriciDaniel/claude-seo` (`v2.7.1`, commit `ab9fe9f15fc835683e1b22cb78ffa6547cfe6bf6`) methodologies (`seo-page`, `seo-technical`, `seo-content`, `seo-local`, `seo-schema`, `seo-geo`, `seo-performance`, `seo-images`).

---

## 1. Baseline Findings (Pre-Implementation)

Baseline inspection combined source-code review with live rendered inspection of `http://localhost:3000`, live HTTP inspection of parent site `https://clockout.us/`, and web-grounded local search research.

### Technical SEO & Indexing Readiness
- **Source & Rendered (`/sitemap.xml`)**: Returned `HTTP 404` — no `app/sitemap.ts` existed, and `app/robots.ts` omitted any `sitemap` directive even when `NEXT_PUBLIC_ENABLE_INDEXING="true"`.
- **Source & Rendered (`og:url` & Production Robots)**: `app/layout.tsx` omitted `openGraph.url` when `APPROVED_CANONICAL_URL` was set and omitted explicit `max-image-preview: large` / `max-snippet: -1` directives for production indexing mode.
- **HTTP Headers**: Response exposed `X-Powered-By: Next.js` and lacked baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Mobile/Tablet Content Parity (`components/FounderCredibility.tsx`)**: Rendered two different paragraphs (`tabletSummary` and `story`) toggled with Tailwind responsive visibility classes (`hidden sm:block lg:hidden` vs. `sm:hidden lg:block`), creating hidden duplicate DOM text and inconsistent viewport content.
- **Preview Safety (Passing)**: Preview `noindex, nofollow, nocache` and `robots.txt` `Disallow: /` were properly gated behind `NEXT_PUBLIC_ENABLE_INDEXING`.

### On-Page SEO & Local SEO
- **Title Tag**: `AI for Rockford & Stateline Business Owners | Free Community by Clockout` (**72 characters** — risked SERP truncation before brand attribution).
- **H1 & Opening 60 Words**: H1 (`Fix missed calls, stalled quotes, and 9 PM paperwork with practical AI.`) had strong conversion copy but omitted `local business owners`, and the opening subheadline did not explicitly define `Clockout Community`, `service business owners`, or `Beloit`.
- **Section H2s**: Several H2s (`Do the math on a busy week in your business.`, `Built for owners with real crews...`, `Straight answers before you join.`) lacked clear topical keywords for skimmers, search engines, and AI extractors.
- **Geographic Consistency**: `Beloit, Wisconsin` was missing from JSON-LD `areaServed` and the OpenGraph social card footer despite being part of the approved Stateline target geography.
- **Footer Anchor Text**: External links used bare labels (`clockout.us`, `Privacy`) rather than descriptive entity-linked text.

### Content Quality & E-E-A-T
- **Substantiation of Quantified Claims**: Several figures in `lib/landing-copy.ts` were stated as flat assertions without illustrative or approximate framing:
  - Pain math (`2 hrs + 3 hrs + 4 hrs = 9+ hours lost every single week`) lacked explicit illustrative framing.
  - Unverified ratios/percentages (`half the AI tools`, `handles 90% of the work`, `saves you three hours every week`, `40 hours of generic YouTube tutorials`, `15 spare hours`, `win back 5 hours a week`, `recover thousands`).
  - Rigid timing/UX promises (`60-second signup`, `under 60 seconds`, `in 20 seconds`, `Leave anytime in one click`).
- **Strengths Preserved**: Authentic founder bio (Donovin Sims, Roscoe IL, Uber, Walgreens), honest free/Pro/consulting separation, zero fabricated testimonials/member counts, zero banned AI-tell buzzwords, zero em-dashes.

### Structured Data (`JSON-LD`)
- Present in initial SSR HTML with `Organization`, `Person`, and `WebPage`.
- **Gaps**: Missing `WebSite` parent node (`WebPage.isPartOf`), missing `Beloit, Wisconsin` and structured `City`/`AdministrativeArea` types in `areaServed`, missing `Organization.slogan`/`description`/`location`/`sameAs`, missing `Person.description`/`knowsAbout`/`sameAs`, and missing `WebPage.isAccessibleForFree`/`author`/`audience`/`significantLink`.
- **Correctly Avoided**: Zero `FAQPage` (rich results fully retired by Google May 7, 2026), zero `HowTo`, zero fabricated `LocalBusiness` street address or ratings.

### Performance & Image SEO
- **Format Delivery**: `next.config.ts` did not enable `images.formats: ['image/avif', 'image/webp']`; `donovin-sims.jpg` served as `5,298 B` WebP instead of AVIF.
- **Loading Priority**: Header logo (`ClockoutWordmark`) rendered with `loading="lazy"` (`first-image-lazy-loaded` defect), and above-the-fold founder portrait lacked explicit `fetchPriority="high"`.
- **Unused Config**: `next.config.ts` retained an unused `picsum.photos` placeholder remote pattern.
- **Package Audit**: Template dependencies (`@google/genai`, `@hookform/resolvers`, `class-variance-authority`, `motion`) are unused in `app/` and `components/` and are excluded from client bundles by Next.js tree-shaking; left untouched in `package.json` to preserve template compatibility.

---

## 2. Search & Entity Grounding Check (WebSearch Proxy)

**Tested Date:** 2026-12-13 | **Recommended 30-Day Recheck Date:** 2027-01-12 (or 30 days post-production launch)  
*Disclaimer: Executed via web search grounding (no paid AI assistant scraper). AI search responses are non-deterministic and vary by model, geography, and session. This snapshot is directional baseline evidence only.*

| Query | Type | Appeared? | Domain Cited? | Sources Returned | Notes / Factual Errors |
|---|---|---|---|---|---|
| `site:clockout.us OR "clockout.us" "Donovin Sims" Roscoe Rockford` | Brand | `true` | `true` (`clockout.us`) | `clockout.us` | Accurately identifies Clockout as Roscoe, IL business automation/workflow service led by Donovin Sims. |
| `"Clockout Local Business Owners" OR "AI for Stateline Business Owners" Whop OR Donovin Sims` | Brand | `true` (Clockout/Donovin) | `true` (`clockout.us`; community landing not yet indexed) | `clockout.us`, `niuhuskies.com`, `medium.com`, `whop.com` | Community landing page is intentionally `noindex` on preview; `clockout.us` is indexed cleanly. |
| `"AI" "small business" OR "business owners" Rockford IL OR Roscoe IL OR Stateline workshop training community` | Category / Local | `false` | `false` | `rockfordaimeetup.com`, `rockford.edu`, `statelinetech.com`, `statelineai.com`, `sorcetek.com`, `rockfordillinoisaiconsultant.com`, `rockfordil.gov` | Shows active local competition (in-person Rockford AI Meetup, paid consultants, university certificates), validating a distinct gap for a **free online practical AI community for local/service owners**. |
| `"AI for local business owners" OR "AI for service businesses" free community practical automation` | Category | `false` | `false` | `mystartup365.com`, `medium.com`, `mindstudio.ai`, `youtube.com` | High intent match around missed-call text-back, inquiry triage, review follow-up, and free/no-code AI workflows. |
| `"AI training for small business owners" OR "small business AI automation" search intent community vs consulting` | Use-Case | `false` | `false` | `aiadvisoryboard.me`, `paretotalent.com`, `productivefocus.com`, `automatonagency.com` | Confirms clear search-intent split: **AI training/community** (DIY upskilling) vs. **AI automation consulting** (done-for-you `clockout.us`). |

### Off-Site Entity Consistency Observations
- **`https://clockout.us/`** (verified live HTTP 200): Title `"Clockout — Stop losing jobs to your voicemail"`, Meta description `"Clockout helps owner-led businesses across Winnebago County fix broken handoffs and automate repeat work. Start with a free look."`, zero JSON-LD currently on homepage, links externally to `https://www.threads.com/@bydonovin`.
- **Action Item for Parent Site (Outside This Repo)**: Add a visible link from `clockout.us/` to `https://clockout.us/community` upon launch and align `Organization` `@id` (`https://clockout.us/#organization`) across both properties.

---

## 3. Prioritized Issues & Implemented Improvements

| Priority | Issue | Status | Implementation |
|---|---|---|---|
| **P0** | Missing `/sitemap.xml` (404) & missing sitemap declaration in `/robots.txt` for production | **Implemented** | Added environment-aware `app/sitemap.ts` + `buildSitemapUrl()` / `buildSitemapEntries()` / `buildRobotsConfig()` in `lib/community-config.ts` and `lib/seo.ts`. Preview remains strictly `Disallow: /` + empty `<urlset>`. |
| **P0** | Missing `og:url` & production snippet directives when canonical URL is configured | **Implemented** | Centralized `buildSiteMetadata()` in `lib/seo.ts` syncing `alternates.canonical`, `openGraph.url`, and production `googleBot` snippet/preview directives. |
| **P1** | Title tag length (72 chars, SERP truncation risk) & opening entity clarity | **Implemented** | Shortened `<title>` to 54 chars (`AI for Rockford & Stateline Business Owners | Clockout`), tuned `<meta name="description">` to 160 chars, updated H1 and opening subheadline to explicitly define `Clockout Community` for local & service business owners. |
| **P1** | Unsubstantiated percentages, hard hour assertions & rigid timing promises in copy | **Implemented** | Reframed weekly pain math as illustrative (`~2 hrs`, `~3 hrs`, `~4 hrs`, `9+ hours of typical weekly admin drag`), replaced unverified percentages (`half`, `90%`) and rigid stopwatch/click promises (`60-second`, `20 seconds`, `one click`) with honest approximate/illustrative phrasing in `lib/landing-copy.ts`. |
| **P1** | Incomplete JSON-LD entity graph & missing `Beloit, Wisconsin` | **Implemented** | Expanded `buildStructuredData()` in `lib/seo.ts` to interconnected `Organization`, `Person`, `WebSite`, and `WebPage` nodes with all 8 Stateline cities/counties + Greater Stateline Region, verified `sameAs`, `slogan`, `knowsAbout`, `isAccessibleForFree`, and `BusinessAudience`. |
| **P1** | Mobile/tablet content parity bug in `FounderCredibility.tsx` | **Implemented** | Removed duplicated hidden `tabletSummary` block so `FOUNDER_COPY.story` renders identically across mobile, tablet, and desktop; promoted founder greeting to semantic `<h2>` inside `<aside>`. |
| **P2** | Image delivery format (WebP-only) & above-the-fold loading priority | **Implemented** | Enabled `formats: ['image/avif', 'image/webp']` in `next.config.ts`, removed unused `picsum.photos` remotePattern, set `priority` on Header `ClockoutWordmark`, added `fetchPriority="high"` and enriched `alt` text on founder portrait, and added `Beloit` to `app/opengraph-image.tsx`. |
| **P2** | `X-Powered-By` exposure & missing baseline security headers | **Implemented** | Configured `poweredByHeader: false` and iframe-safe `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` in `next.config.ts`. |
| **P2** | Bare footer link anchor text | **Implemented** | Updated footer links to `Clockout (clockout.us)` and `Privacy Policy` with clearer Stateline/service-business description. |
| **P3** | `/llms.txt`, `FAQPage` schema, `IndexNow`, additional topic pages | **Intentionally Deferred / Rejected** | Google Search ignores `llms.txt` and retired `FAQPage` rich results (May 7, 2026); IndexNow belongs on the permanent production domain after launch; new pages are out of scope for this single landing page. |

---

## 4. Measured Before-and-After Verification Results

| Check | Baseline (Before) | Post-Optimization (After) | Verification Source |
|---|---|---|---|
| `<title>` length | 72 chars (truncation risk) | **54 chars** | Live DOM (`playwright-cli`) + `lib/seo.test.ts` |
| `<meta name="description">` | 158 chars | **160 chars** (includes `service business`, `free`, `Rockford, Roscoe, Beloit`) | Live DOM + `lib/seo.test.ts` |
| Preview `<meta name="robots">` | `noindex, nofollow, nocache` | `noindex, nofollow, nocache` (preserved) | Live DOM + `curl` |
| `/robots.txt` (preview) | `User-Agent: *` / `Disallow: /` | `User-Agent: *` / `Disallow: /` (preserved) | `curl http://localhost:3000/robots.txt` |
| `/sitemap.xml` | `HTTP 404` | **`HTTP 200`** valid XML (empty in preview; populated in prod) | `curl http://localhost:3000/sitemap.xml` + `lib/seo.test.ts` |
| `X-Powered-By` header | `Next.js` exposed | **Removed** | `curl -D - http://localhost:3000/` |
| Security headers | None | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` | `curl -D - http://localhost:3000/` |
| JSON-LD `@graph` nodes | 3 (`Organization`, `Person`, `WebPage`) | **4** (`Organization`, `Person`, `WebSite`, `WebPage`) | Live DOM + `lib/seo.test.ts` |
| Founder image served format & size (`w=256`) | `image/webp` (`5,298` bytes) | **`image/avif` (`3,387` bytes — 36.1% smaller)** | `curl -H "Accept: image/avif,image/webp,*/*"` |
| Header logo loading attribute | `loading="lazy"` | **Eager (`priority`, `rel=preload`)** | Live DOM + HTTP `Link` header |
| Founder portrait `fetchpriority` | `null` | **`high`** | Live DOM |
| DOM node count | `638` | **`623`** (removed duplicate hidden tablet paragraph) | Live DOM |
| Visible word count | `1,783` | `1,821` | Live DOM |
| Unit & SEO regression tests | 11 passed | **15 passed, 0 failed** | `npx --yes tsx --test` |
| TypeScript & ESLint | N/A | **0 errors, 0 warnings** | `npx tsc --noEmit` & `lint_applet` |
| Console errors & horizontal overflow | 0 errors / no overflow | **0 errors, 0 warnings / no overflow (1440px & 390px)** | `playwright-cli` |
| UTM forwarding on all 5 Whop CTAs | Verified | **5/5 forward approved UTMs & strip `fbclid`** | `playwright-cli` |

---

## 5. Remaining Limitations & Unavailable Checks

- **No CrUX / Field Core Web Vitals Data**: The site is not yet live on its permanent production domain and has no Chrome User Experience Report field data.
- **No External Lighthouse / PageSpeed Insights API Run**: PSI/CrUX API keys and public production URLs are unavailable for a localhost/noindex preview environment; local browser checks verified DOM, headers, AVIF delivery, and layout stability instead.
- **No Google Search Console / Bing Webmaster Data**: Property verification cannot be executed until the final permanent URL (`https://clockout.us/community`) is deployed and DNS/routing is approved.
- **No Live AI Assistant Scraper (DataForSEO / SE Ranking)**: Grounding checks used web search proxy only, not paid LLM scraper APIs.

---

## 6. Production SEO Launch Checklist (Manual — Do Not Execute Until Approved)

1. **Confirm Final URL & Routing**: Deploy to the approved permanent URL (recommended: `https://clockout.us/community`, served cleanly with `HTTP 200`, HTTPS, and single-hop `301` redirect from any non-canonical variant such as `www.clockout.us` or trailing-slash mismatch).
2. **Set Production Environment Variables** (only on production, never on preview/staging):
   - `NEXT_PUBLIC_CANONICAL_URL="https://clockout.us/community"`
   - `NEXT_PUBLIC_ENABLE_INDEXING="true"`
3. **Keep Preview Strictly Non-Indexable**: Verify preview environments retain `NEXT_PUBLIC_ENABLE_INDEXING="false"` and empty `NEXT_PUBLIC_CANONICAL_URL`.
4. **Verify Live Production Crawl Signals**:
   - Inspect `https://clockout.us/community` source for `<meta name="robots" content="index, follow">`, `<link rel="canonical" href="https://clockout.us/community">`, `<meta property="og:url" content="https://clockout.us/community">`, and valid JSON-LD.
   - Verify `robots.txt` returns `Allow: /` and `Sitemap: https://clockout.us/community/sitemap.xml` (or ensure the parent `clockout.us/sitemap.xml` includes `https://clockout.us/community` if reverse-proxied under `clockout.us`).
   - Validate JSON-LD at `https://validator.schema.org/` and test social cards via OpenGraph / LinkedIn Post Inspector.
5. **Link from Parent Site (`clockout.us`)**: Add a crawlable navigation or footer link on `https://clockout.us/` pointing directly to `https://clockout.us/community` with descriptive anchor text (e.g., `"Free Stateline Business AI Community"`).
6. **Verify in Free Search Tools**:
   - **Google Search Console** (`https://search.google.com/search-console`): Verify `clockout.us` via DNS TXT (Domain property), submit the sitemap, run **URL Inspection → Request Indexing** on `https://clockout.us/community`, and confirm the **Search generative AI** control remains set to *Include*.
   - **Bing Webmaster Tools** (`https://www.bing.com/webmasters`): Import from Google Search Console (supports Bing Search, Copilot, and ChatGPT Search discovery) and submit the sitemap.
   - **PageSpeed Insights** (`https://pagespeed.web.dev/`): Run mobile and desktop checks after live launch to establish baseline lab metrics and monitor CrUX once traffic accumulates.
7. **Post-Launch 30-Day Review**: Re-check GSC Coverage/Indexing, Branded vs. Non-Branded queries, Core Web Vitals, and re-run the 5-query Entity Grounding Check.
