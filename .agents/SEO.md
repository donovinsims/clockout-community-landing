# SEO.md — Clockout Community SEO & AI Search Standards

Canonical search optimization guide for the **Clockout Community** landing page (`Clockout Local Business Owners` / `AI for Stateline Business Owners`), aligned with Google Search Central guidance (as of December 2026) and adapted from `AgriciDaniel/claude-seo` (`v2.7.1`, commit `ab9fe9f`).

> **For future AI agents**: Read `docs/seo-agent-handoff.md` first for the complete file-by-file changelog of what is already implemented, intentional exclusions, remaining SEO backlog, recommended enhancements, and open owner questions. See `docs/seo-audit.md` for baseline-to-post-optimization measurements and the manual production launch checklist.

---

## 1. Approved Keyword Strategy & Search Intent

### Single-Page Positioning & Cannibalization Boundary
- **Parent site (`https://clockout.us/`)** owns **commercial done-for-you intent**: business automation consulting, broken handoff audits, and custom workflow/software implementation in Winnebago County.
- **Community landing page (future `https://clockout.us/community`)** owns **educational, DIY, and peer-community intent**: free practical AI education and implementation guidance for independent local and service business owners.
- **Never target on this page**: `AI consultant Rockford IL`, `AI automation agency`, `AI software for small business`, or `in-person AI workshops` (cannibalizes `clockout.us` or misrepresents the free online community).

### Approved Target Themes
- **Primary Keyword**: `AI for local business owners` (geographically qualified for `Rockford`, `Roscoe`, `Beloit`, and the `Stateline` region).
- **Secondary Keywords**:
  - `AI for Rockford & Stateline business owners`
  - `free online AI community for business owners`
  - `practical AI for service businesses`
  - `AI education for nontechnical business owners`
  - `small business AI workflow automation` (strictly DIY / educational framing)
- **Long-Tail Operational Problem Intent**:
  - Missed-call text-back and lead intake for service businesses
  - Following up on open residential/commercial service estimates with AI
  - Turning truck voice notes into clean job summaries and scopes of work
  - Plain-English customer reply playbooks and team handoff checklists
  - Evaluating free AI tools vs. paid monthly software subscriptions

---

## 2. Local SEO Strategy

- **Target Geography**: Roscoe, IL; Rockford, IL; Rockton, IL; Loves Park, IL; Machesney Park, IL; South Beloit, IL; Beloit, WI; Winnebago County, IL; and the greater Stateline region.
- **Geographic Signal Placement**: Visible naturally in the title tag, meta description, hero kicker, hero subheadline, founder story, audience qualification section, FAQ, footer, OpenGraph card, and JSON-LD `areaServed`.
- **Hard Truthfulness Guardrails**:
  - Do **not** invent a physical community street address, separate Google Business Profile for the community, business hours, phone number, or in-person events/workshops.
  - Do **not** create thin city-swapped doorway pages (e.g., `/ai-rockford`, `/ai-beloit`).

---

## 3. Entity Relationships

All machine-readable and human-readable copy maintains one consistent entity graph:
- **Parent Organization**: `Clockout` (`https://clockout.us/#organization`), headquartered in Roscoe, Illinois (`donovin@clockout.us`), operating philosophy: *"Find the bottleneck. Fix the process. Automate the rest."*
- **Founder**: `Donovin Sims` (`https://clockout.us/#founder-donovin-sims`), Founder of Clockout, Roscoe, Illinois; prior product & operations at Uber and digital product at Walgreens; verified Threads profile (`https://www.threads.com/@bydonovin`, linked from `clockout.us/`).
- **Parent Website**: `Clockout` (`https://clockout.us/#website`).
- **Community Landing Page**: `WebPage` (`isPartOf` `Clockout` website, `publisher` `Clockout`, `author` `Donovin Sims`, `isAccessibleForFree: true`, `significantLink` pointing to the official Whop membership `https://whop.com/clockout-59ae/clockout-local-business-owners-10`).

---

## 4. Metadata Standards (`lib/seo.ts` & `lib/landing-copy.ts`)

- **Single source of truth**: Copy lives in `lib/landing-copy.ts` (`SEO_COPY`); metadata assembly lives in `lib/seo.ts` (`buildSiteMetadata()`).
- **Title tag**: 30–60 characters (`54 chars` current: `AI for Rockford & Stateline Business Owners | Clockout`). Primary topic + regional modifier upfront, parent brand at end.
- **Meta description**: 120–160 characters (`160 chars` current), unique, non-templated (must not open by repeating the title verbatim), states free online community + local/service business owners + practical outcomes.
- **OpenGraph & Twitter Cards**: `og:type=website`, `og:locale=en_US`, `og:site_name=Clockout`, `og:url` synced automatically with `APPROVED_CANONICAL_URL`, dynamic `1200x630` PNG card via `app/opengraph-image.tsx`, `twitter:card=summary_large_image`.
- **Canonical URL**: Emitted only when `NEXT_PUBLIC_CANONICAL_URL` is explicitly configured and valid. Normalized via `parseCanonicalUrl()` in `lib/community-config.ts`.

---

## 5. Structured Data Standards (`lib/seo.ts`)

- **Format**: Single server-rendered JSON-LD `<script type="application/ld+json">` graph in initial SSR HTML (`app/page.tsx`).
- **Allowed Types**: `Organization`, `Person`, `WebSite`, `WebPage` (with nested `Place`, `City`, `AdministrativeArea`, `Thing`, `BusinessAudience`).
- **Disallowed / Deprecated Types**:
  - No `FAQPage` (Google fully retired FAQ rich results for all sites on May 7, 2026).
  - No `HowTo` (retired Sept 2023), `SpecialAnnouncement` (retired July 2025), or other deprecated types.
  - No `LocalBusiness` with fabricated street address/hours/phone, no `Review`/`AggregateRating`, and no `Event`.
- **Verified-Facts Rule**: Every field in JSON-LD must match visible page content or verified parent-site attributes. Never ship placeholder tokens.

---

## 6. Content Quality & E-E-A-T Requirements

- **Google Who / How / Why**: Clearly identify Donovin Sims and Clockout (Who), root guidance in real operational workflow diagnosis before software (How), and maintain an authentic education-first, pitch-free free membership (Why).
- **Claim Substantiation**: Quantified examples (weekly admin hours, signup time, software costs, potential estimate recovery) must use clearly illustrative or approximate framing. Never fabricate testimonials, member counts, case studies, or guaranteed ROI.
- **Editorial Hygiene**: Enforced by `lib/landing-copy.test.ts` — zero banned AI-tell buzzwords, zero em-dashes, first-person founder voice, and visible mobile/tablet/desktop content parity (no hidden duplicate text blocks).

---

## 7. AI Search Optimization (Google AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini)

Aligned with Google's official AI Optimization Guide (`developers.google.com/search/docs/fundamentals/ai-optimization-guide`):
- Treat AI search optimization as strong foundational SEO: server-rendered HTML, clear entity definition in the opening 50 words, logical H1–H4 hierarchy, direct answer-first FAQ responses, accurate claims, and consistent cross-surface brand identity.
- Allow standard search and AI search crawlers via `User-Agent: * / Allow: /` in production `robots.txt` once `NEXT_PUBLIC_ENABLE_INDEXING="true"`.
- **Do not add** `/llms.txt`, speculative AI-specific meta tags, hidden AI directives, or artificial "content chunking" — Google explicitly states Google Search ignores `llms.txt` and requires no AI-specific files.

---

## 8. Performance & Image SEO Standards

- **Core Web Vitals Targets** (75th percentile real-user CrUX once live): `LCP <= 2.5s`, `INP <= 200ms` (never reference retired FID), `CLS <= 0.1`.
- **Rendering**: React Server Components by default; tiny leaf Client Components (`JoinCommunityLink`, `StickyMobileCta`, `PageViewTracker`). Zero third-party analytics scripts while provider is unregistered.
- **Images**: Next.js `<Image>` with `formats: ['image/avif', 'image/webp']`, explicit `width`/`height` and `sizes`, `referrerPolicy="no-referrer"`, `priority` on above-the-fold header mark and founder portrait, `fetchPriority="high"` on the founder portrait, and `loading="lazy"` below the fold.
- **Headers**: `poweredByHeader: false`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Never set `X-Frame-Options: DENY` while hosted in AI Studio preview iframes.

---

## 9. Indexing Safeguards (`lib/community-config.ts`, `app/robots.ts`, `app/sitemap.ts`)

| Environment | `NEXT_PUBLIC_ENABLE_INDEXING` | `NEXT_PUBLIC_CANONICAL_URL` | `<meta name="robots">` | `/robots.txt` | `/sitemap.xml` |
|---|---|---|---|---|---|
| Preview / Draft (default) | `"false"` (or unset) | `""` (unset) | `noindex, nofollow, nocache` | `Disallow: /` | Empty `<urlset>` |
| Approved Production | `"true"` | `"https://clockout.us/community"` | `index, follow` (+ large preview directives) | `Allow: /` + `Sitemap: ...` | Single canonical URL entry |

---

## 10. SEO Verification Procedures & Skill Routing

Run before every release:
1. Unit & SEO regression suite: `npx --yes tsx --test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts`
2. Type check & lint: `npx tsc --noEmit && npm run lint`
3. Production build: `npm run build`
4. Rendered check: Verify `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, JSON-LD, `/robots.txt`, `/sitemap.xml`, image `Content-Type` (`image/avif` / `image/webp`), mobile & desktop layout, and UTM forwarding on all 5 Whop CTAs.

**Local SEO Skill Routing (Development References Only — Never Bundled)**:
- On-page checks: `.agents/skills/claude-seo/seo-page/SKILL.md`
- Technical & rendering: `.agents/skills/claude-seo/seo-technical/SKILL.md`
- Content & E-E-A-T: `.agents/skills/claude-seo/seo-content/SKILL.md`
- Local SEO: `.agents/skills/claude-seo/seo-local/SKILL.md`
- Schema & deprecations: `.agents/skills/claude-seo/seo-schema/SKILL.md`
- AI Search / GEO: `.agents/skills/claude-seo/seo-geo/SKILL.md`
- Core Web Vitals: `.agents/skills/claude-seo/seo-performance/agent.md` + `seo/references/cwv-thresholds.md`
- Images: `.agents/skills/claude-seo/seo-images/SKILL.md`

---

## 11. Future SEO Maintenance

- Re-verify Google Search Console indexing, canonical selection, and Core Web Vitals 14–30 days after production domain launch.
- Re-run the 6-query Search & Entity Grounding Check (documented in `docs/seo-audit.md`) 30 days after launch to confirm entity pickup for `Clockout Community` / `AI for Stateline Business Owners`.
- Keep parent site `https://clockout.us/` linking prominently to `https://clockout.us/community` so internal link equity and brand entity signals flow cleanly between Clockout's consulting homepage and the free community.
