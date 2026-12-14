# Clockout Community Website — Skill Manifest (Development Only)

Prepared using Method C (project-local reference loading into `.agents/skills/`).
Google AI Studio Build mode does not automatically discover or execute third-party Agent Skills from `.agents/skills/`; every listed `SKILL.md` was explicitly retrieved from its canonical GitHub source repository and relevant playbooks were read directly as development context. None of these files are imported into or bundled with the production Next.js frontend.

## Task routing (load selectively)

Choose one primary skill from the first column, then supporting skills only when the work warrants it. All 24 paths below exist in the reviewed tree. Each is a repository-local development reference: explicitly open its SKILL.md, follow only relevant bundled references, and do not assume skill execution or CLI availability in your agent environment. Generic advice is subordinate to [AGENTS.md](../AGENTS.md), [PRODUCT](PRODUCT.md), [DESIGN](DESIGN.md), [marketing](product-marketing.md) and [DEPLOYMENT](DEPLOYMENT.md). Do not install new skills or load all 24 for routine tasks.

| Task | Primary | Supporting, when needed |
|---|---|---|
| Visual hierarchy and polish | [impeccable](skills/impeccable/SKILL.md) | [better-ui](skills/better-ui/SKILL.md) |
| Frontend implementation | [frontend-ui-engineering](skills/frontend-ui-engineering/SKILL.md) | better-ui |
| Accessibility | [fixing-accessibility](skills/fixing-accessibility/SKILL.md) | frontend-ui-engineering |
| Direct response copy | [direct-response-copy](skills/direct-response-copy/SKILL.md) | [copywriting](skills/copywriting/SKILL.md), [copy-editing](skills/copy-editing/SKILL.md) |
| Copy QA | copy-editing | copywriting |
| Conversion diagnosis | [cro-methodology](skills/cro-methodology/SKILL.md) | [conversion-optimization](skills/conversion-optimization/SKILL.md), [cro](skills/cro/SKILL.md) |
| Offer design | [hundred-million-offers](skills/hundred-million-offers/SKILL.md) | [offers](skills/offers/SKILL.md), [pricing](skills/pricing/SKILL.md) (future Pro only if authorized) |
| Ethical persuasion | [marketing-psychology](skills/marketing-psychology/SKILL.md) | [influence-psychology](skills/influence-psychology/SKILL.md) |
| Community growth | [community-marketing](skills/community-marketing/SKILL.md) | [signup](skills/signup/SKILL.md) for Whop handoff, not custom forms |
| Positioning | [product-marketing](skills/product-marketing/SKILL.md) | copywriting |
| SEO / structured data | [seo-audit](skills/seo-audit/SKILL.md) | [schema](skills/schema/SKILL.md), [ai-seo](skills/ai-seo/SKILL.md); indexing remains off |
| Measurement | [analytics](skills/analytics/SKILL.md) | cro-methodology; no activation without approval |
| Ungated educational assets | [lead-magnets](skills/lead-magnets/SKILL.md) | [free-tools](skills/free-tools/SKILL.md); no gated form/runtime tool without authorization |

For documentation-only work, no specialized skill is mandatory. The historical provenance below describes previous loading, not proof of current execution or measured outcomes. Preserve the upstream files as vendored references.

## Historical provenance

| # | Skill | Source Repository | Resolved Path | Commit | Method | SKILL.md Read | References Read | Status | Responsibility | Limitations |
|---|-------|-------------------|---------------|--------|--------|---------------|-----------------|--------|----------------|-------------|
| 1 | `hundred-million-offers` | `wondelai/skills` | `hundred-million-offers/SKILL.md` | `436074a` | Method C (GitHub raw) | Yes | Core framework applied | `LOADED_AS_PROJECT_CONTEXT` | Primary offer validation (Value Equation, free value stack, risk reversal) | Adapted for free community; no paid pricing or fabricated dollar values |
| 2 | `conversion-optimization` | `wondelai/skills` | `conversion-optimization/SKILL.md` | `436074a` | Method C (GitHub raw) | Yes | Core phases applied | `LOADED_AS_PROJECT_CONTEXT` | Single-CTA conversion journey and friction reduction | Greenfield site; no historical funnel data |
| 3 | `cro-methodology` | `wondelai/skills` | `cro-methodology/SKILL.md` | `436074a` | Method C (GitHub raw) | Saved locally | Applied via prompt + CO brief | `LOADED_AS_PROJECT_CONTEXT` | Objection-to-counter placement across sections | No pre-launch VOC logs or A/B infrastructure |
| 4 | `influence-psychology` | `wondelai/skills` | `influence-psychology/SKILL.md` | `436074a` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Ethical authority, reciprocity (on-page exercise), local shared identity | No artificial urgency or scarcity |
| 5 | `product-marketing` | `coreyhaines31/marketingskills` | `skills/product-marketing/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Context written to `.agents/product-marketing.md` | `LOADED_AS_PROJECT_CONTEXT` | Positioning, audience definition, jobs-to-be-done | Authoritative prompt context only; no fabricated interviews |
| 6 | `community-marketing` | `coreyhaines31/marketingskills` | `skills/community-marketing/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core principles applied | `LOADED_AS_PROJECT_CONTEXT` | Shared local-owner identity, onboarding narrative, flywheel clarity | Does not modify Whop or run community ops |
| 7 | `marketing-psychology` | `coreyhaines31/marketingskills` | `skills/marketing-psychology/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Cognitive ease, realistic expectations, skepticism reduction | Ethical guardrails strictly enforced |
| 8 | `offers` | `coreyhaines31/marketingskills` | `skills/offers/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Clear free membership value framing | Free standalone membership only |
| 9 | `cro` | `coreyhaines31/marketingskills` | `skills/cro/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Message match, CTA prominence, sticky mobile CTA behavior | Greenfield; no baseline conversion rate |
| 10 | `copywriting` | `coreyhaines31/marketingskills` | `skills/copywriting/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core rules applied | `LOADED_AS_PROJECT_CONTEXT` | Verifying approved copy clarity, specificity, supportability | Approved copy preserved verbatim |
| 11 | `copy-editing` | `coreyhaines31/marketingskills` | `skills/copy-editing/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Seven Sweeps reviewed | `LOADED_AS_PROJECT_CONTEXT` | Final verification against AI tells, em dashes, and unsupported claims | No unauthorized copy rewrites |
| 12 | `signup` | `coreyhaines31/marketingskills` | `skills/signup/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Zero-friction handoff to existing Whop destination | No custom signup form created |
| 13 | `free-tools` | `coreyhaines31/marketingskills` | `skills/free-tools/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Immediate-value framing for Section 3 exercise | Kept strictly editorial (not an interactive software tool) |
| 14 | `lead-magnets` | `coreyhaines31/marketingskills` | `skills/lead-magnets/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Ungated immediate-value 3-question exercise | No email gate or lead capture form |
| 15 | `pricing` | `coreyhaines31/marketingskills` | `skills/pricing/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Saved locally | Applied via prompt | `LOADED_AS_PROJECT_CONTEXT` | Transparent free posture + single FAQ mention of future optional Pro | No pricing tables or paid plans |
| 16 | `seo-audit` | `coreyhaines31/marketingskills` | `skills/seo-audit/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core checklist applied | `LOADED_AS_PROJECT_CONTEXT` | Technical HTML metadata, heading hierarchy, draft noindex, robots | Draft preview remains noindex until approved |
| 17 | `ai-seo` | `coreyhaines31/marketingskills` | `skills/ai-seo/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core extractability rules applied | `LOADED_AS_PROJECT_CONTEXT` | Clear entity descriptions, direct Q&A answers, local relevance | No llms.txt or speculative AI metadata |
| 18 | `schema` | `coreyhaines31/marketingskills` | `skills/schema/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core rules applied | `LOADED_AS_PROJECT_CONTEXT` | Minimal truthful JSON-LD (`Organization`, `Person`, `WebPage`) | No FAQPage schema or unverified properties |
| 19 | `analytics` | `coreyhaines31/marketingskills` | `skills/analytics/SKILL.md` | `64d38bd` | Method C (GitHub raw) | Yes | Core principles applied | `LOADED_AS_PROJECT_CONTEXT` | Typed inactive-by-default event adapter (`page_view`, `community_join_click`) | No external analytics provider provisioned |
| 20 | `impeccable` | `pbakaus/impeccable` | `.agent/skills/impeccable/SKILL.md` | `3fb766b` | Method C (GitHub raw) | Yes | Yes (`craft-floor.md`, `typeset.md`, `layout.md`, `polish.md`, `critique.md`) | `LOADED_AS_PROJECT_CONTEXT` | Primary visual design authority, hierarchy, typography, layout, anti-slop review | Impeccable CLI scripts / slash commands not natively installed; playbooks applied manually |
| 21 | `better-ui` | `jakubkrehel/skills` | `skills/better-ui/SKILL.md` | `f8457b0` | Method C (GitHub raw) | Yes | Yes (`surfaces.md`, `icons.md`) | `LOADED_AS_PROJECT_CONTEXT` | Optical button padding, pure-black 10% image outlines, concentric radii, hover media guard | Verified via code and rendered inspection where supported |
| 22 | `frontend-ui-engineering` | `addyosmani/agent-skills` | `skills/frontend-ui-engineering/SKILL.md` | `57d90c8` | Method C (GitHub raw) | Yes | Core guidelines applied | `LOADED_AS_PROJECT_CONTEXT` | Component architecture, semantic tokens, lightweight client JS, responsive structure | Single-page marketing scope |
| 23 | `fixing-accessibility` | `ibelick/skills` | `skills/fixing-accessibility/SKILL.md` | `9cbc21e` | Method C (GitHub raw) | Yes | Core checklist applied | `LOADED_AS_PROJECT_CONTEXT` | WCAG 2.2 AA semantics, skip link, native `<details>`, focus visibility, contrast | Full assistive-tech screen-reader testing requires manual pass |
| 24 | `direct-response-copy` | `boringmarketer/boring-marketing-skills` | `skills/direct-response-copy/SKILL.md` | `bd5aaed` | Method C (GitHub raw) | Yes | Yes (`references/COPYWRITING_PLAYBOOK.md`) | `LOADED_AS_PROJECT_CONTEXT` | Direct-response landing page copywriting, headline matrices, pain quantification, velvet-rope qualification, claim gate & scoring loop | Adapted strictly to Clockout's verified facts with zero fabricated proof |

