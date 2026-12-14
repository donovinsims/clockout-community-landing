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

[.env.example](../.env.example) documents the first three settings. [community-config](../lib/community-config.ts), [layout](../app/layout.tsx), [robots](../app/robots.ts) and [next.config](../next.config.ts) govern behavior.

| Variable | Default / behavior |
|---|---|
| APP_URL | Template MY_APP_URL placeholder, documented AI Studio runtime injection; fallback metadataBase if canonical absent. Invalid/unset candidate returns undefined. |
| NEXT_PUBLIC_ENABLE_INDEXING | false / unset => noindex,nofollow and robots Disallow: /; exact true enables index/follow and Allow: / |
| NEXT_PUBLIC_CANONICAL_URL | Empty/unset => no explicit canonical; trimmed valid HTTP(S) URL sets canonical and metadataBase |
| DISABLE_HMR | Optional AI Studio dev flag; true disables webpack file watching |

NEXT_PUBLIC_ settings may be incorporated at build time; verify final build and HTTP responses after changes. Indexing gate is not access control. No environment secret belongs in git or a public variable. No Gemini API key is needed by inspected application code.

Whop: https://whop.com/clockout-59ae/clockout-local-business-owners-10 is the single membership destination. JoinCommunityLink preserves five sanitized UTM keys with max length 120; arbitrary keys are discarded. UTM values must not carry PII or secrets. Check link destinations and approved query forwarding without completing signup. Whop hosts membership/auth, not this site.

[Analytics](../lib/analytics.ts) has a null provider until registered. PageViewTracker calls page_view once per active module lifecycle; join clicks carry cta_location and permitted UTMs, deduplicated for 500ms by location/source/campaign signature. Errors cannot block navigation. No outbound tracking by this adapter while inactive. A click is not a completed membership. Provider registration, consent/privacy review, retention and cross-domain measurement need separate approval.

## Hosting and release workflow

Keep AI Studio compatibility: next.config separates development .next/cache/dev and production .next, retains DISABLE_HMR handling, standalone output and motion transpilation. Build ignores lint errors, not TypeScript errors. Do not remove platform flags casually.

Vercel may import the private repository with Next.js preset and existing build script; verify package manager/runtime and hosting access first. Standalone Node/container option after a successful build:

```sh
bun run build
cp -r public .next/standalone/public
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/static
PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

These are deployment options, not commands executed by this documentation review. The proposed subpath is not implemented by a basePath setting. Before approving it, validate parent-site routing/proxy strategy, assets, links, metadata, robots and redirects; coordinate separately with the parent website owner.

Before release:
1. Obtain domain, hosting and release approval; capture known-good commit, deployment ID and nonsecret config.
2. Verify Whop free listing, actual join steps, claims and membership destination. Complete [claim review](../campaigns/stateline-community-launch/landing-page.md).
3. Frozen install and lint, typecheck, both test files, build; check mobile/desktop, keyboard, CTA geometry, UTM behavior, metadata, OG and robots. See [README](../README.md).
4. Deploy preview with indexing off and analytics inactive; compare rendered page against intended commit. No real signup actions in tests without separate approval.
5. Once approved, configure final canonical URL and verify routing, then explicitly approve indexing activation. Verify rendered headers/HTML and robots again. Analytics remains inactive unless separately approved.
6. Record release commit, host, URL, verification outcomes, config changes and rollback pointer.

Rollback: use host's known-good deployment/redeploy prior approved commit and restore prior configuration. Recheck canonical, indexing, Whop links and analytics. If domain or tracking state is wrong, disable indexing/tracking as authorized and notify owner. Revert changes via PR; no force-push or destructive branch operations. Host-specific rollback access remains unknown.

## Technical follow-up (deferred)

Static inspection at the baseline found:

| Finding | Next action and reason deferred |
|---|---|
| bun.lock is sole lockfile, root dependency declarations match inspected lock header; no pinned runtime/package-manager | Confirm AI Studio supported Bun/Node versions; pin only after frozen install and build pass |
| No test/typecheck package scripts or .github/workflows directory | In executable checkout verify bun test lib/community-config.test.ts lib/landing-copy.test.ts and local tsc --noEmit, then add test and typecheck scripts; if Bun node:test behavior differs, pin a compatible runner and regenerate lock only with approval |
| No verified CI | After scripts pass, create non-deploying PR/push CI with read-only contents permission, tested runtime versions, frozen install, lint, typecheck, both tests and build; verify Actions runs, costs and permissions before enabling |
| clean script is next clean, unverified CLI support | Check installed Next CLI help; if unsupported replace with a narrowly scoped, cross-platform removal of generated .next output only, after confirming no dev process is active |
| Next 15 dependency range with eslint-config-next 16; flat and legacy ESLint configs | Run frozen lint and build, confirm compatibility and configuration precedence; align only if tests show need |
| metadata.json declares MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API; @google/genai and firebase-tools declared | No application imports of these found in inspected source. Confirm AI Studio platform requirements, scan all dynamic/tooling references, then consider removing capability/deps in a separately verified change. Do not change metadata or lockfile based solely on static non-use |
| Other possible template dependencies: @hookform/resolvers, class-variance-authority, motion, @tailwindcss/typography, tw-animate-css; picsum.photos allowed by config | Audit direct/dynamic usage, CSS and AI Studio requirements; motion is explicitly configured for transpilation. Remove only with verified install/build/preview compatibility |
| Copy tests assert quantified pain structure | In separate authorized copy review, ensure tests protect truthful illustrative framing rather than forcing unsupported figures |

Documentation review used GitHub source inspection, not a runnable checkout; no lint/typecheck/test/build or rendered preview was executed. Keep these findings open until verified rather than treating them as failures or completed fixes.
