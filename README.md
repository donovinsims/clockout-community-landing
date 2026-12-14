# AI for Stateline Business Owners

Official single-page marketing site for **Clockout Local Business Owners**, a free online community by Clockout and founder Donovin Sims in Roscoe, Illinois. Its purpose is practical AI education and implementation for independent local business owners; networking is secondary. The conversion goal is joining the free community on Whop.

| Resource | Location |
|---|---|
| Temporary AI Studio preview (owner-supplied) | https://clockout-community.ai.studio |
| Parent business | https://clockout.us |
| Parent business knowledge base (read-only reference) | https://github.com/donovinsims/clockouthq |
| Parent business website repository (read-only reference) | https://github.com/donovinsims/clockout-website |
| Free membership | https://whop.com/clockout-59ae/clockout-local-business-owners-10 |
| Proposed permanent URL (not approved) | https://clockout.us/community |

**AI agents:** Start with [AGENTS.md](AGENTS.md), then load only task-relevant documents and skills. See [deployment status](.agents/DEPLOYMENT.md) before making claims about the live preview.

For business accuracy, consult the parent knowledge base when local documentation is insufficient. For brand or website consistency, inspect the parent website repository and public site where available. Follow the [agent authority and conflict rules](AGENTS.md#authority-and-conflict-resolution); neither parent repository is a runtime dependency.

## Stack and setup

Next.js 15 App Router (standalone output), React 19, TypeScript 5.9 strict, Tailwind CSS 4 via PostCSS, Lucide React, Fraunces and Inter Tight via next/font/google. Mostly server-rendered components with small client components for links, analytics, desktop navigation scroll-spy, interactive three-step bottleneck assessment, progressive FAQ disclosure, below-the-fold reveals, and the sticky CTA.

Use Node.js compatible with the locked dependencies (Node 20 types are declared, but actual runtime compatibility must be checked) and a Bun release supporting lockfile version 2. No runtime version is pinned. Bun is preferred because [bun.lock](bun.lock) is the only tracked lockfile; do not generate a second lockfile casually. AI Studio may manage installation independently.

```sh
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

Open http://localhost:3000 (or the port reported by Next). Leave indexing disabled and canonical unset. Replace the APP_URL placeholder with a valid local URL or leave it unset if not needed. For npm-only environments, npm install is possible but not locked/reproducible from this repo; avoid committing an incidental package-lock.json.

## Commands and verification

[package.json](package.json) is the authoritative script list.

| Command | Status / purpose |
|---|---|
| bun run dev | Existing: next dev; development output .next/cache/dev |
| bun run build | Existing: `next build && node server.js --stage-only`; production output `.next` (standalone + staged `public/` and `.next/static/`) |
| bun run gcp-build | Cloud Run / Google Cloud Buildpacks build hook (`next build && node server.js --stage-only`) |
| bun run start | Existing: `node server.js`; normalizes container `HOSTNAME` to `0.0.0.0` and launches standalone Next.js server on `0.0.0.0:${PORT:-3000}` |
| bun run lint | Existing: eslint .; required separately because build ignores lint errors |
| bun run clean | Existing: next clean; validity unverified, see deployment follow-up |
| bun run --bun tsc --noEmit | Direct local compiler invocation; no package typecheck script |
| bun test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts lib/motion-choreography.test.ts lib/bottleneck-assessment.test.ts lib/standalone-launcher.test.ts | Direct Bun invocation for all six `node:test` suites (UTM/config, copy hygiene & budgets, SEO/indexing/schema safety, motion choreography/disclosure helpers, rule-based bottleneck assessment, and standalone Cloud Run launcher) |

Node alternative after installing dependencies: `npm run dev`, `npm run build`, `npm run lint`, `npx --no-install tsc --noEmit`, and `npx --yes tsx --test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts lib/motion-choreography.test.ts lib/bottleneck-assessment.test.ts lib/standalone-launcher.test.ts` (note: `tsx` is not declared in `package.json`, so use an approved runner in offline/CI environments). Build checks TypeScript but ignores lint errors, so run lint independently. Development and production output paths are intentionally separated in [next.config.ts](next.config.ts); retain this AI Studio compatibility behavior.

## Repository orientation

| Path | Responsibility |
|---|---|
| [AGENTS.md](AGENTS.md) | Agent instructions, approval boundaries, task routing |
| [.agents/](.agents/) | Product, design, marketing, deployment, [SEO standards](.agents/SEO.md), and 33 project-local skills (including `claude-seo` v2.7.1) |
| [docs/seo-agent-handoff.md](docs/seo-agent-handoff.md) | Complete SEO changelog, future-agent handoff, intentional exclusions, remaining backlog, and open owner questions |
| [docs/seo-audit.md](docs/seo-audit.md) | Baseline-to-post-optimization SEO audit, entity grounding snapshot, and manual production launch checklist |
| [app/page.tsx](app/page.tsx) | Seven-section page, skip link, header/footer, server-rendered JSON-LD, client trackers |
| [app/layout.tsx](app/layout.tsx) | Fonts, metadata, canonical, OpenGraph, and indexing gate (`buildSiteMetadata`) |
| [app/globals.css](app/globals.css) | Light-mode design tokens, semantic surface/border aliases, motion tokens, fine-pointer hover guards, focus, and scoped reduced motion |
| [app/robots.ts](app/robots.ts) | Environment-aware `/robots.txt` (`Disallow: /` in preview; `Allow: /` + `Sitemap` in production) |
| [app/sitemap.ts](app/sitemap.ts) | Environment-aware `/sitemap.xml` (empty `<urlset>` in preview; canonical URL in production) |
| [app/opengraph-image.tsx](app/opengraph-image.tsx), [app/icon.svg](app/icon.svg) | Dynamic 1200x630 social card and favicon |
| [components/](components/) | Landing sections and shared UI |
| [hooks/use-mobile.ts](hooks/use-mobile.ts) | Viewport hook |
| [lib/landing-copy.ts](lib/landing-copy.ts) | Central implemented landing-page and SEO copy module |
| [lib/bottleneck-assessment.ts](lib/bottleneck-assessment.ts) | Pure rule-based 3-step bottleneck assessment engine and 1:1 topic mapping |
| [lib/community-config.ts](lib/community-config.ts) | Official destinations, identity, indexing, canonical/sitemap URL builders, UTMs and sticky CTA geometry |
| [lib/seo.ts](lib/seo.ts) | Centralized metadata, robots, sitemap, and Schema.org JSON-LD (`Organization`, `Person`, `WebSite`, `WebPage`) builders |
| [lib/analytics.ts](lib/analytics.ts) | Opt-in, inactive-by-default analytics abstraction |
| [lib/community-config.test.ts](lib/community-config.test.ts) | UTM, Whop URL, sticky geometry (including mid-page CTA avoidance) and analytics tests |
| [lib/landing-copy.test.ts](lib/landing-copy.test.ts) | Copy budgets, claim truthfulness, founder voice, 10-FAQ structure and CTA tests |
| [lib/bottleneck-assessment.test.ts](lib/bottleneck-assessment.test.ts) | Unit tests for 1:1 topic mapping and maturity × frequency rule-based recommendations |
| [lib/seo.test.ts](lib/seo.test.ts) | SERP length/non-templated gates, preview noindex safety, production canonical/sitemap, and JSON-LD truthfulness tests |
| [lib/motion-choreography.ts](lib/motion-choreography.ts) | Pure stagger curve, scroll-spy resolution, and progressive FAQ disclosure helpers |
| [lib/motion-choreography.test.ts](lib/motion-choreography.test.ts) | Unit tests for non-uniform stagger budgets, scroll-spy (including clear past last section), and progressive FAQ disclosure states |
| [lib/utils.ts](lib/utils.ts) | Class merging helper |
| [public/images/](public/images/) | Clockout mark and founder photo |
| [brand/assets.md](brand/assets.md) | Asset reference |
| [campaign history](campaigns/stateline-community-launch/landing-page.md) | Historical copy audit and untested variants |

### Component responsibilities

Header, HeaderNav and ClockoutWordmark provide a single-row mobile/tablet top bar (`clockout` wordmark left, `Join free` right; sticky from `md+`) and a centered 3-column desktop header (`lg+`) with scroll-spy navigation. HeroSection and HeroWorkflowDemo establish the value proposition, compact founder attribution, 3-stage visual voice-note-to-follow-up transformation diagram, and 3-column differentiator ledger. FieldGuideInteractiveFlow coordinates TopicsSection (six operational bottlenecks via progressive-enhancement `<a href="#inside">` TopicItem links) 1:1 with BottleneckAssessment (an ungated browser-only three-step assessment backed by pure `transitionAssessmentState` state transitions, truthful progress breadcrumbs, contextual privacy reminders, `Back`, `Start over`, and a `<noscript>` 3-step self-check). MembershipValueSection showcases three labeled illustrative community artifact formats (process checklist, reusable prompt, and tool evaluation guide) above a transparent 3-step Whop onboarding timeline (using OnboardingStep) and mid-page CTA sentinel (`data-sticky-cta-avoid="true"`). AudienceSection pairs lazy-loaded FounderCredibility with fit/not-fit criteria, Stateline towns, and the posted no-solicitation house rule; FaqSection and FaqAccordion preserve all 10 Q&As in SSR HTML using native `<details>`/`<summary>` (top 5 visible + 5 inside a native progressive disclosure group, all initially collapsed with `#faq-*` hash deep-link auto-open); EditorialReveal coordinates subtle below-the-fold reveals via `IntersectionObserver` with focus/hash auto-reveal safeguards; FinalCtaSection closes with the membership CTA; Footer links to Clockout, privacy and contact.

SectionContainer defines the shared 1120px max width and responsive horizontal padding. JoinCommunityLink provides all five CTA placements (`header`, `hero`, `onboarding`, `final_cta`, `sticky_mobile`); StickyMobileCta appears only between the hero and final CTA on mobile while hiding whenever the mid-page primary CTA sentinel is on screen and recalculating on dynamic layout changes. PageViewTracker calls the inactive analytics adapter. Keep customer-facing copy centralized in `landing-copy.ts` and `bottleneck-assessment.ts` where applicable.

## Membership and environment

The only membership destination is WHOP_COMMUNITY_URL in community-config.ts. UTM forwarding allows utm_source, utm_medium, utm_campaign, utm_content and utm_term; values are trimmed, control characters removed and limited to 120 characters. Other query keys are discarded; allowed UTM values must still never contain personal data.

| Variable | Template/default behavior |
|---|---|
| APP_URL | Template placeholder MY_APP_URL; AI Studio is documented as injecting an origin. Used as metadataBase fallback; invalid/unset returns undefined. |
| NEXT_PUBLIC_ENABLE_INDEXING | false; only exact string true enables indexing |
| NEXT_PUBLIC_CANONICAL_URL | Empty; valid HTTP(S) URL accepted when configured, otherwise unset |
| DISABLE_HMR | Platform-provided optional flag; exact true disables dev webpack watching |

See [.env.example](.env.example), [DEPLOYMENT](.agents/DEPLOYMENT.md), and [SEO handoff](docs/seo-agent-handoff.md) for environment, analytics, hosting options, SEO launch steps, and recovery details. No approved production domain or active analytics provider is established. The source contains no custom auth, database, paid membership or AI inference implementation. Optional Pro is planned only; consulting is separate. The temporary preview URL is supplied by the owner, not proof of current deployed revision.

## Further context

[Product](.agents/PRODUCT.md) · [Marketing](.agents/product-marketing.md) · [Design](.agents/DESIGN.md) · [SEO](.agents/SEO.md) · [SEO Handoff](docs/seo-agent-handoff.md) · [SEO Audit](docs/seo-audit.md) · [Deployment](.agents/DEPLOYMENT.md) · [Skill routing](.agents/skill-manifest.md).
