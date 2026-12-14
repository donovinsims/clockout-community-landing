# Deployment and operational reference

## Status and authority

Repository: https://github.com/donovinsims/clockout-community-landing (private; default branch main as verified in documentation review on 2026-12-14). Review baseline: 1655a50222bed1f40a9108b3c2eaf87904c53b6b. Check current branch and commit before future releases.

| Resource/state | Classification |
|---|---|
| https://clockout-community.ai.studio | Owner-supplied temporary preview; attempted retrieval was unsuccessful, deployed revision and behavior unknown |
| https://clockout.us/community | Proposed permanent URL; not approved or verified deployed |
| AI Studio / Cloud Run | Platform integration described in .env.example and next.config.ts; hosting configuration not independently inspected |
| Vercel or standalone Node/container hosting | Possible options, not verified active deployments |
| Whop membership URL | Verified in source; current listing and checkout not independently verified |
| Search indexing | Disabled by default in source; preview settings unknown |
| Analytics | Inactive by default in source; no provider registration found in app/component call sites; deployed settings unknown |
| Pro, custom auth, database, billing, inference | Not implemented in inspected application source; Pro planned only; Gemini capability metadata conflicts with intended no-inference scope |

No production deploy, domain attachment, indexing, analytics, paid membership or integration activation without owner approval.

## Environment and routing

[.env.example](../.env.example) documents the first three settings. [community-config](../lib/community-config.ts), [seo](../lib/seo.ts), [layout](../app/layout.tsx), [robots](../app/robots.ts), [sitemap](../app/sitemap.ts) and [next.config](../next.config.ts) govern behavior. See [SEO handoff](../docs/seo-agent-handoff.md) and [SEO audit](../docs/seo-audit.md) for SEO launch steps and open owner questions.

| Variable | Default / behavior |
|---|---|
| APP_URL | Template MY_APP_URL placeholder, documented AI Studio runtime injection; fallback metadataBase if canonical absent. Invalid/unset candidate returns undefined. |
| NEXT_PUBLIC_ENABLE_INDEXING | false / unset => `noindex, nofollow, nocache` metadata, robots `Disallow: /`, and empty `/sitemap.xml` `<urlset>`; exact `true` enables `index, follow` (+ large preview directives), robots `Allow: /` + `Sitemap`, and canonical entry in `/sitemap.xml` |
| NEXT_PUBLIC_CANONICAL_URL | Empty/unset => no explicit canonical or `og:url`; trimmed valid HTTP(S) URL sets canonical, `og:url`, `metadataBase`, JSON-LD `WebPage.url`, and sitemap URL |
| DISABLE_HMR | Optional AI Studio dev flag; true disables webpack file watching |

NEXT_PUBLIC_ settings may be incorporated at build time; verify final build and HTTP responses after changes. Indexing gate is not access control. No environment secret belongs in git or a public variable. No Gemini API key is needed by inspected application code.

Whop: https://whop.com/clockout-59ae/clockout-local-business-owners-10 is the single membership destination. JoinCommunityLink preserves five sanitized UTM keys with max length 120; arbitrary keys are discarded. UTM values must not carry PII or secrets. Check link destinations and approved query forwarding without completing signup. Whop hosts membership/auth, not this site.

[Analytics](../lib/analytics.ts) has a null provider until registered. PageViewTracker calls page_view once per active module lifecycle; join clicks carry cta_location and permitted UTMs, deduplicated for 500ms by location/source/campaign signature. Errors cannot block navigation. No outbound tracking by this adapter while inactive. A click is not a completed membership. Provider registration, consent/privacy review, retention and cross-domain measurement need separate approval.

## Hosting and release workflow

Keep AI Studio compatibility: `next.config.ts` separates development `.next/cache/dev` and production `.next`, retains `DISABLE_HMR` handling, `output: 'standalone'`, `outputFileTracingRoot: path.resolve(__dirname)`, `poweredByHeader: false`, `images: { formats: ['image/avif', 'image/webp'] }`, iframe-safe security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`), and `motion` transpilation. Never add `X-Frame-Options: DENY` while hosted in AI Studio preview iframes. Build ignores lint errors, not TypeScript errors. Do not remove platform flags casually.

Vercel may import the private repository with Next.js preset and existing build script; verify package manager/runtime and hosting access first. For Cloud Run Source Deploy, a multi-stage `Dockerfile` (paired with `.dockerignore`) builds `output: 'standalone'` on `node:22-slim`, stages `public/` and `.next/static/` via `node server.js --stage-only`, and launches Next.js standalone on `0.0.0.0:${PORT:-3000}`. For Cloud Run Buildpacks and standalone Node/container hosting without Docker, `build` and `gcp-build` both invoke `next build && node server.js --stage-only` directly (compatible with both Bun and npm buildpacks), while `Procfile` (`web: node server.js`) and `start` (`node server.js`) normalize container `HOSTNAME` values to `0.0.0.0` and launch the standalone Next.js server:

```sh
bun run build
PORT=3000 HOSTNAME=0.0.0.0 node server.js
```

These are deployment options, not commands executed by this documentation review. The proposed subpath (`https://clockout.us/community`) is not implemented by a `basePath` setting. Before approving it, validate parent-site routing/proxy strategy, assets (`/_next/static`, `/_next/image`, `/opengraph-image`), links, metadata, robots, sitemap ownership, and redirects; coordinate separately with the parent website owner.

Before release:
1. Obtain domain, hosting and release approval; capture known-good commit, deployment ID and nonsecret config.
2. Verify Whop free listing, actual join steps, claims and membership destination. Complete remaining Whop/moderation checks from [claim review](../campaigns/stateline-community-launch/landing-page.md) and [SEO open loops](../docs/seo-agent-handoff.md).
3. Frozen install and lint, typecheck, all three test files (`lib/community-config.test.ts`, `lib/landing-copy.test.ts`, `lib/seo.test.ts`), and build; check mobile/desktop, keyboard, CTA geometry, UTM behavior, metadata, OG, JSON-LD, `/robots.txt`, and `/sitemap.xml`. See [README](../README.md).
4. Deploy preview with indexing off and analytics inactive; compare rendered page against intended commit. No real signup actions in tests without separate approval.
5. Once approved, configure final canonical URL and verify routing, then explicitly approve indexing activation. Verify rendered headers/HTML, JSON-LD, `/robots.txt`, and `/sitemap.xml` again. Analytics remains inactive unless separately approved.
6. Record release commit, host, URL, verification outcomes, config changes and rollback pointer.

Rollback: use host's known-good deployment/redeploy prior approved commit and restore prior configuration. Recheck canonical, indexing, Whop links and analytics. If domain or tracking state is wrong, disable indexing/tracking as authorized and notify owner. Revert changes via PR; no force-push or destructive branch operations. Host-specific rollback access remains unknown.

## Technical follow-up (deferred)

| Finding | Next action and reason deferred |
|---|---|
| `bun.lock` is sole lockfile, root dependency declarations match inspected lock header; no pinned runtime/package-manager | Confirm AI Studio supported Bun/Node versions; pin only after frozen install and build pass |
| No test/typecheck package scripts or `.github/workflows` directory | Verify `bun test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts` and local `tsc --noEmit` in CI environment, then add `test` and `typecheck` scripts with owner approval |
| No verified CI | After scripts pass, create non-deploying PR/push CI with read-only contents permission, tested runtime versions, frozen install, lint, typecheck, all three test files and build; verify Actions runs, costs and permissions before enabling |
| `clean` script is `next clean`, unverified CLI support | Check installed Next CLI help; if unsupported replace with a narrowly scoped, cross-platform removal of generated `.next` output only, after confirming no dev process is active |
| Next 15 dependency range with `eslint-config-next` 16; flat and legacy ESLint configs | Verified `npm run lint` (`eslint .`) passes in Node/AI Studio; align configs only if frozen Bun/CI runs show conflict |
| `metadata.json` declares `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`; `@google/genai` and `firebase-tools` declared | No application imports of these found in inspected source. Confirm AI Studio platform requirements before removing capability/deps in a separately verified change |
| Other unused template dependencies (`@hookform/resolvers`, `class-variance-authority`, `motion`, `@tailwindcss/typography`, `tw-animate-css`) | Unused `picsum.photos` remote pattern was already removed from `next.config.ts`. Audit remaining template deps once deployed independently outside AI Studio |
| Copy claim framing vs. Whop flow verification | Illustrative weekly math and approximate phrasing were already updated in `lib/landing-copy.ts` during the Dec 13 SEO/E-E-A-T pass; Whop checkout steps and moderation enforcement still require owner verification before launch |

Keep deferred findings open until verified in the target production/CI environment rather than assuming local AI Studio checks cover external hosts.
