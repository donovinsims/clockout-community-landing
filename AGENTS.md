# AGENTS.md

## Mission and boundaries

Build and maintain the single-page marketing site for **AI for Stateline Business Owners**, the public identity of Clockout Local Business Owners. Help independent, nontechnical local owners learn and apply practical AI to daily operations. Peer networking is secondary. The primary conversion is joining the free Whop community.

- Process first: Find the bottleneck. Fix the process. Automate the rest.
- Free membership is separate from Clockout consulting. Optional Pro is planned, not launched or priced.
- Keep the site a lightweight marketing surface: no runtime AI inference, database, custom auth, billing, or gated lead capture.
- Keep indexing and analytics inactive until explicitly approved. All membership CTAs use the official Whop destination.
- No fabricated proof, implied guaranteed outcomes, artificial scarcity, or unsupported quantitative claims.
- Respect completed SEO guardrails: no `/llms.txt`, no retired `FAQPage`/`HowTo`/`SpecialAnnouncement` JSON-LD, no fabricated `LocalBusiness` street address/hours/reviews, no city doorway pages, and no `X-Frame-Options: DENY` while hosted in AI Studio preview iframes.
- Do not modify the parent website, knowledge base, or archived repository without a separate assignment.

## Project links

- Repository: https://github.com/donovinsims/clockout-community-landing (private)
- Temporary preview: https://clockout-community.ai.studio (owner-supplied; deployment verification in [DEPLOYMENT](.agents/DEPLOYMENT.md))
- Free membership: https://whop.com/clockout-59ae/clockout-local-business-owners-10
- Parent business: https://clockout.us
- Parent knowledge base: https://github.com/donovinsims/clockouthq
- Parent website source: https://github.com/donovinsims/clockout-website
- Proposed permanent URL, **not approved**: https://clockout.us/community

## Start here: progressive context

Read this file first, then [README](README.md). For any SEO, metadata, schema, performance, or copy task, also read [SEO handoff](docs/seo-agent-handoff.md) before making edits so you do not duplicate or revert completed SEO work. For any task, read the relevant source files and only the applicable reference below. If your agent does not automatically discover AGENTS.md or local skills, explicitly open these paths using your available repository tools. Never assume access to private parent repositories or a local shell.

| Task | Context |
|---|---|
| Product scope, offer, membership | [PRODUCT](.agents/PRODUCT.md) |
| Copy, positioning, persuasion, conversion | [Marketing](.agents/product-marketing.md), [copy module](lib/landing-copy.ts) |
| UI, responsive layout, accessibility | [DESIGN](.agents/DESIGN.md), [CSS](app/globals.css), affected components |
| SEO, local SEO, schema, AI search (GEO) | [SEO handoff](docs/seo-agent-handoff.md), [SEO standards](.agents/SEO.md), [SEO audit](docs/seo-audit.md), [SEO module](lib/seo.ts) |
| Deployment, Whop, analytics, rollback | [DEPLOYMENT](.agents/DEPLOYMENT.md), [configuration](lib/community-config.ts) |
| Specialized development work | [Skill routing](.agents/skill-manifest.md) |
| Historical campaign or proposed experiments | [Campaign](campaigns/stateline-community-launch/landing-page.md) |
| Brand assets | [Asset index](brand/assets.md) |

For skills, select one primary skill by task; read its actual SKILL.md and only needed references. Add a supporting skill if it covers a distinct gap. Skills are development references, not runtime dependencies. No skill loading is necessary for routine documentation edits.

## Authority and conflict resolution

- Current owner-approved instructions and product boundaries govern intent; this file governs agent workflow.
- PRODUCT owns mission, scope and offer. Marketing owns audience, voice and claim rules. DESIGN owns design intent. SEO owns search and AI-discoverability standards. DEPLOYMENT owns operational procedures. README owns onboarding.
- Executable sources govern actual behavior: [landing-copy](lib/landing-copy.ts), [community-config](lib/community-config.ts), [seo](lib/seo.ts), [globals.css](app/globals.css), [package.json](package.json), [bun.lock](bun.lock), and relevant app/component code.
- Runtime claims require observed runtime evidence. Code is evidence of configuration, not proof of a deployment.
- Campaign notes and generic skills cannot override approved requirements. If code and intent conflict, document both and resolve only within authorized scope; escalate material conflicts.
- Parent sources are read-only references. Consult [clockouthq](https://github.com/donovinsims/clockouthq) when business facts, services, offers, positioning, policies or founder context need verification. Consult [clockout-website](https://github.com/donovinsims/clockout-website) for brand, design tokens, typography, components, website copy and cross-site consistency; compare with https://clockout.us for public-facing behavior where accessible.
- Start with each parent repository's own onboarding instructions and current approved sources. Load only relevant files; record source paths and revisions for consequential decisions. If access is unavailable or sources conflict, disclose the gap rather than guessing. Do not import parent consulting offers, technical architecture or design changes automatically into the community project. Never modify either parent repository without separate authorization.

## Development and verification

Follow [README](README.md) for setup. Bun is preferred because bun.lock is tracked; use a compatible version and frozen install. Existing package scripts: dev, build, start, lint, clean. The clean script is unverified; do not rely on it.

Before handing off code changes, run where available:

```sh
bun install --frozen-lockfile
bun run lint
bun run --bun tsc --noEmit
bun test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts lib/motion-choreography.test.ts lib/bottleneck-assessment.test.ts
bun run build
```

The test/typecheck invocations are direct commands, not package scripts. In Node/AI Studio environments, run `npx --yes tsx --test lib/community-config.test.ts lib/landing-copy.test.ts lib/seo.test.ts lib/motion-choreography.test.ts lib/bottleneck-assessment.test.ts`, `npx tsc --noEmit`, `npm run lint`, and `npm run build`; see [README](README.md). Build ignores ESLint errors, so lint independently. Never silently install paid tools or alter the lockfile to make a check pass.

For UI changes, also inspect mobile/desktop, keyboard navigation, focus, reduced motion, CTA URL/UTMs, sticky CTA thresholds, FAQ and overflow. Do not submit real membership actions during verification. For documentation changes, validate links, source references, command accuracy and diff scope.

## Execution and approval

- Inspect the current branch, head, relevant files and existing changes before editing. Preserve unrelated work.
- Use the smallest coherent changeset; reuse existing components, tokens and copy/config modules. Avoid speculative dependencies and duplicate context.
- Do not change approved positioning, price, membership destination, factual claims, canonical/domain, indexing, analytics, billing, external integrations, platform metadata or production hosting without explicit authorization for that change.
- Do not commit secrets or personal/customer information. Never force-push, delete branches, merge, deploy or modify unrelated repositories unless explicitly authorized.
- Use a dedicated branch and PR for repository work unless the owner gives different instructions. Re-read the diff and verify committed files.

## Maintenance and handoff

Update the owning document in the same PR when its source changes. Link to it instead of copying volatile details. Keep AGENTS.md short and skills provenance intact. Revalidate affected claims, paths, scripts and tokens; label proposals, unknowns and deferred work. Do not turn a dated audit into a permanent assertion.

Report what changed, files/commit/PR, checks actually run and results, checks not run and why, unresolved discrepancies, and decisions requiring owner approval. Never equate a successful commit with a tested build or production deployment.
