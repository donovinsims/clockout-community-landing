# AI for Stateline Business Owners (`clockout-community-landing`)

Official marketing landing page for **Clockout Local Business Owners** (public-facing identity: **AI for Stateline Business Owners**) — a free online community hosted by [Clockout](https://clockout.us/) and founder Donovin Sims for small and midsized business owners across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, Beloit, South Beloit, Janesville, and the greater Stateline area.

---

## Project Purpose

This website introduces busy, nontechnical local business owners to practical ways AI can save time, speed up customer response and follow-up, reduce repetitive administrative work, and improve everyday operations — without hype, coding requirements, or unsolicited sales pitches.

Core positioning and architectural boundaries:

- **Primary value**: Practical AI education, real operational examples, and beginner-friendly implementation guidance for established local businesses.
- **Secondary value**: Peer connection with fellow Stateline-area business owners tackling similar day-to-day bottlenecks.
- **Single conversion destination**: Free membership hosted on Whop (`https://whop.com/clockout-59ae/clockout-local-business-owners-10`).
- **Clear offer separation**: Free community membership, future optional Pro membership, and Clockout's separate consulting/custom software engagements (`https://clockout.us/`) are kept distinct and transparent.

---

## Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, `output: 'standalone'`)
- **UI Runtime**: [React 19](https://react.dev/) (Server Components by default; minimal leaf Client Components)
- **Language**: [TypeScript 5.9](https://www.typescriptlang.org/) (`strict: true`)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/postcss` and Clockout CSS custom properties (`app/globals.css`)
- **Typography**: `Fraunces` (editorial display serif) + `Inter Tight` (UI and body sans) self-hosted via `next/font/google`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing & Quality**: Node.js built-in test runner (`node:test` via `tsx`), TypeScript compiler (`tsc --noEmit`), and ESLint 9 (`eslint-config-next`)

---

## Local Development

### Prerequisites

- **Node.js** `20.x` or newer (or **Bun** `1.1+`)

### Setup

1. Install dependencies:

   ```bash
   npm install
   # or: bun install
   ```

2. Create a local environment file from the template:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server on port `3000`:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## Build, Test & Verification Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server (`distDir: .next/cache/dev`). |
| `npm run build` | Creates an optimized standalone production build (`distDir: .next`). |
| `npm run start` | Serves the production build via `next start`. |
| `npm run lint` | Runs ESLint across the repository (`eslint .`). |
| `npx tsc --noEmit` | Runs full TypeScript type checking with zero emitted files. |
| `npx --yes tsx --test lib/community-config.test.ts` | Runs unit tests for UTM sanitization, Whop URL generation, sticky CTA scroll geometry, and analytics click deduplication. |
| `npm run clean` | Cleans Next.js build output (`next clean`). |

> **Note on concurrent dev & build isolation**: `next.config.ts` uses `.next/cache/dev` during `PHASE_DEVELOPMENT_SERVER` and `.next` for production builds so running `npm run build` alongside a live `npm run dev` instance never clobbers `routes-manifest.json` or compiled route manifests.

---

## Architecture & Directory Structure

```text
clockout-community-landing/
├── .agents/                    # Product spec, design system, marketing brief & 23 agent skills
│   ├── DESIGN.md               # Clockout aesthetic direction, color tokens & typography rules
│   ├── PRODUCT.md              # Offer boundaries, positioning & conversion requirements
│   ├── product-marketing.md    # Stateline audience & messaging context
│   ├── skill-manifest.md       # Index of curated project-local skills
│   └── skills/                 # 23 specialized design, CRO, accessibility & copy skills
├── app/
│   ├── globals.css             # Tailwind v4 import, Clockout tokens, focus & reduced-motion rules
│   ├── icon.svg                # Clockout isometric cube favicon
│   ├── layout.tsx              # Root layout, Google Fonts, metadata & robots indexing gate
│   ├── opengraph-image.tsx     # Dynamic 1200x630 OpenGraph social card (next/og)
│   ├── page.tsx                # Six-section landing page composition (Server Component)
│   └── robots.ts               # Dynamic /robots.txt synced with NEXT_PUBLIC_ENABLE_INDEXING
├── components/
│   ├── Header.tsx              # Brand wordmark, desktop section anchors & header CTA
│   ├── HeroSection.tsx         # 5-second value proposition, primary CTA & founder dossier
│   ├── FounderCredibility.tsx  # Donovin Sims portrait, background & regional roots
│   ├── TopicsSection.tsx       # Section 2: Six practical business AI use cases (#topics)
│   ├── TopicItem.tsx           # Individual numbered operational topic row
│   ├── OnboardingSection.tsx   # Section 3: 3-question check, walkthrough & join timeline (#inside)
│   ├── ExerciseStep.tsx        # Prompt card within the 3-question bottleneck check
│   ├── OnboardingStep.tsx      # Connected step in the post-join timeline
│   ├── AudienceSection.tsx     # Section 4: Stateline business fit & community standards (#who-its-for)
│   ├── FaqSection.tsx          # Section 5: Native <details> FAQ accordion (#faq)
│   ├── FinalCtaSection.tsx     # Section 6: Dark-surface closing conversion section (#final-cta)
│   ├── Footer.tsx              # Clockout corporate link, contact email & privacy policy
│   ├── JoinCommunityLink.tsx   # Client CTA link with UTM forwarding & click tracking
│   ├── StickyMobileCta.tsx     # Mobile-only fixed CTA bar with scroll-bound visibility & inert handling
│   ├── PageViewTracker.tsx     # Client page-view analytics hook on initial visit
│   ├── SectionContainer.tsx    # Shared 1200px max-width container & vertical rhythm wrapper
│   └── ClockoutWordmark.tsx    # Official Clockout cube + wordmark component
├── hooks/
│   └── use-mobile.ts           # Viewport breakpoint hook via React.useSyncExternalStore
├── lib/
│   ├── community-config.ts     # Canonical URLs, UTM sanitizer, Whop URL builder & sticky CTA logic
│   ├── community-config.test.ts# Deterministic unit test suite (node:test)
│   ├── analytics.ts            # Zero-dependency, opt-in analytics provider abstraction
│   └── utils.ts                # Tailwind class merging helper (clsx + tailwind-merge)
└── public/
    └── images/
        ├── clockout-mark.svg   # Clockout vector mark
        └── donovin-sims.jpg    # Authentic founder portrait
```

---

## Whop Integration & UTM Forwarding

All membership calls-to-action route visitors to Clockout's free Whop community page defined in `lib/community-config.ts`:

```ts
export const WHOP_COMMUNITY_URL =
  'https://whop.com/clockout-59ae/clockout-local-business-owners-10';
```

### Tracked CTA Locations

Every `JoinCommunityLink` instance identifies its placement using `CtaLocation`:

- `header` — Top navigation bar CTA
- `hero` — Primary above-the-fold CTA
- `onboarding` — Mid-page conversion card beside the post-join timeline
- `final_cta` — Closing dark-surface CTA section
- `sticky_mobile` — Mobile sticky bottom bar (visible only after scrolling past the hero CTA and hidden before `#final-cta` and `<footer>`)

### Sanitized UTM Passthrough

When a visitor arrives with campaign parameters (e.g., `?utm_source=linkedin&utm_campaign=stateline_launch`), `JoinCommunityLink` forwards **only** the five approved UTM keys to Whop:

- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`

`extractAllowedUtms()` strips ASCII control characters, trims whitespace, caps each parameter value at `120` characters, and discards all unapproved query parameters, tokens, or personal identifiers.

---

## Environment Variables

Copy `.env.example` to `.env.local` for local development or configure these variables in your hosting platform:

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `APP_URL` | Optional | `""` | Runtime origin URL used as fallback `metadataBase` for resolving OpenGraph metadata URLs when `NEXT_PUBLIC_CANONICAL_URL` is not set. |
| `NEXT_PUBLIC_ENABLE_INDEXING` | Optional | `"false"` | Search indexing safety switch. When `"false"` (or unset), renders `noindex, nofollow` metadata and `Disallow: /` in `/robots.txt`. Set to `"true"` **only** when live on the final production domain. |
| `NEXT_PUBLIC_CANONICAL_URL` | Optional | `""` | Approved public canonical URL (e.g., `https://clockout.us/community`). Must be a valid `https://` or `http://` URL; populates `<link rel="canonical">` and `metadataBase` when set. |

---

## Analytics Configuration

Analytics in `lib/analytics.ts` is **inactive by default** (`activeProvider = null`). While unregistered, zero third-party scripts are loaded and zero tracking requests are made.

### Supported Events

1. `page_view` — Fired once per page load by `PageViewTracker` with sanitized UTM parameters.
2. `community_join_click` — Fired on Whop CTA activation with `cta_location` and sanitized UTM parameters (deduplicated within a `500ms` window per CTA signature, wrapped in `try/catch` so analytics errors can never block navigation).

### Activating an Analytics Provider

To wire an approved analytics service (such as Plausible, PostHog, GA4, or a first-party endpoint), call `registerAnalyticsProvider()` during client initialization (for example inside `components/PageViewTracker.tsx`):

```ts
import { registerAnalyticsProvider } from '@/lib/analytics';

registerAnalyticsProvider({
  name: 'clockout-analytics',
  track: (payload) => {
    // Forward `page_view` or `community_join_click` to your approved provider
  },
});
```

---

## Deployment Instructions

### Pre-Launch Checklist

1. Verify `WHOP_COMMUNITY_URL` in `lib/community-config.ts` resolves to the active free Whop listing.
2. Set `NEXT_PUBLIC_CANONICAL_URL` in your production environment (e.g., `https://clockout.us/community`).
3. Set `NEXT_PUBLIC_ENABLE_INDEXING="true"` once the site is live on its final public URL so search engines can index `/` and `/robots.txt` serves `Allow: /`.
4. Run `npm run lint && npx tsc --noEmit && npm run build` to confirm a clean build.

### Option A: Vercel (Recommended for Next.js)

1. Import the private `clockout-community-landing` GitHub repository into Vercel.
2. Framework Preset: **Next.js** (auto-detected), Build Command: `npm run build`.
3. Configure `NEXT_PUBLIC_ENABLE_INDEXING` and `NEXT_PUBLIC_CANONICAL_URL` under **Project Settings → Environment Variables**.
4. Attach your custom domain (or configure subpath routing from `clockout.us/community`).

### Option B: Standalone Node.js / Docker / Google Cloud Run

`next.config.ts` enables `output: 'standalone'` for minimal container deployments:

```bash
npm run build
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```
