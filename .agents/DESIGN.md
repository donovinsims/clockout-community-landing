# Clockout Community design system

## Intent

Calm editorial field-guide design, clear hierarchy, local credibility and a single conversion path. The current implementation uses Clockout-aligned paper/stone surfaces, deep ink, cobalt actions and authentic founder imagery verified against live public `https://clockout.us/`.

For brand-alignment work, consult the [parent website repository](https://github.com/donovinsims/clockout-website) for actual tokens, typography, logos and component conventions, and compare with the public [Clockout website](https://clockout.us) where accessible. Check relevant brand guidance in the [parent business knowledge base](https://github.com/donovinsims/clockouthq) when needed. Record the source revision and any intentional differences; do not blindly copy parent components or change this site's design without authorization. Local executable CSS remains authoritative for current community implementation.

The Clockout Community landing page intentionally uses rounded, flat membership buttons. This is an owner-approved product-specific design variation. Do not replace these with the parent Clockout website's sharp, dimensional buttons during future brand alignment work.

Dark mode is deferred until the light-mode landing page design and conversion experience are approved. The current implementation should use maintainable semantic styling without introducing dark-mode functionality.

## Implemented tokens

Source: [app/globals.css](../app/globals.css). Light-mode canonical tokens and semantic surface/border aliases:

| Token | Value |
|---|---|
| --bg-primary / --surface-page / --surface-card | #ffffff |
| --bg-secondary / --surface-subtle | #f5f5f3 |
| --bg-tertiary / --surface-tint | #f0f1f5 |
| --bg-ink / --surface-inverse | #0b0b0d |
| --text-primary | #0b0b0d |
| --text-secondary | #47474e |
| --text-tertiary | #5a5a64 |
| --action-primary / --focus-ring | #2337ff |
| --action-hover | #001aff |
| --action-active | #1322c4 |
| --action-tint | rgba(35, 55, 255, 0.08) |
| --border-subtle | rgba(11, 11, 13, 0.09) |
| --border-default | rgba(11, 11, 13, 0.2) |
| --border-active | rgba(35, 55, 255, 0.42) |
| --image-outline | oklch(0 0 0 / 0.1) |

--shadow-surface is a subtle three-layer shadow; use its exact definition in CSS. The closing dark section (`#final-cta`) has local light-text overrides. Implemented motion tokens in [app/globals.css](../app/globals.css) define custom easing curves (`--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-smooth-out`), durations (`--duration-stagger: 40ms` through `--duration-medium: 350ms`), `--distance-reveal: 10px`, `--scale-press: 0.97`, and `--blur-subtle: 2px`. Do not invent token values or claim unused tokens are applied everywhere.

## Type and layout

[layout.tsx](../app/layout.tsx) loads Fraunces (display) and Inter Tight (body/UI), weights 400/500/600, swap. CSS provides system fallbacks. Hero headings use 1.9375/2.5/2.875rem across breakpoints and tight tracking; section headings typically use 1.75/2.125/2.375rem. Body sizes vary by role; prefer readable approximately 16–17px main prose and measured line lengths. Numbered topics and workflow stages use tabular figures where implemented.

[SectionContainer](../components/SectionContainer.tsx) is 1120px maximum with px-5, sm:px-8, lg:px-12. Selected prose sections use 680px or character-based measures. The seven-section layout alternates `--surface-page`, `--surface-subtle`, `--surface-tint`, and `--surface-inverse` bands (`Hero` -> `Topics` -> `BottleneckAssessment` -> `MembershipValueSection` -> `AudienceSection` -> `FaqSection` -> `FinalCtaSection`). Layout stacks on small screens; editorial 12-column and 2/3-column grids activate at `sm`/`lg` in key sections. Desktop navigation appears at `md`; non-sticky [MobileJumpNav](../components/MobileJumpNav.tsx) and [StickyMobileCta](../components/StickyMobileCta.tsx) are hidden at `md` and above. Preserve native safe-area padding, zero horizontal overflow and responsive reading order.

## Component and interaction conventions

- Reuse SectionContainer and shared [JoinCommunityLink](../components/JoinCommunityLink.tsx). Membership CTA variants are primary/header/onDark/sticky (`rounded-lg`), with minimum heights 52/44/52/48px respectively. Primary uses optical ps-6 pe-5; current active press scale is 0.97 (`--scale-press`). Subtle hover nudges and hairline accents are gated to `@media (hover: hover) and (pointer: fine)` to avoid sticky touch hovers, and explicit focus-visible styles supply keyboard feedback; verify compiled hover behavior rather than assuming it.
- [Header](../components/Header.tsx) enforces a 3-zone Top Bar Contract (`ClockoutWordmark` left, 5-anchor `HeaderNav` center, `Join free` right), sticky at `md+` (`scroll-padding-top: 5rem`) with desktop scroll-spy that clears once `#faq` exits above the trigger line. [MobileJumpNav](../components/MobileJumpNav.tsx) renders a non-sticky mobile jump strip underneath the header.
- [ClockoutWordmark](../components/ClockoutWordmark.tsx) renders the Clockout isometric cube SVG paired with the lowercase `clockout` Fraunces serif wordmark aligned with `clockout.us`.
- [HeroSection](../components/HeroSection.tsx) pairs the value proposition, primary CTA, secondary `#inside` anchor, and compact founder trust signal (`40x40` eager avatar) with [HeroWorkflowDemo](../components/HeroWorkflowDemo.tsx) (3-stage illustrative voice-note -> process fix -> AI-assisted draft card) and a 3-column differentiator ledger.
- [FieldGuideInteractiveFlow](../components/FieldGuideInteractiveFlow.tsx) coordinates [TopicsSection](../components/TopicsSection.tsx) ([TopicItem](../components/TopicItem.tsx) 1:1 `Check bottleneck` triggers) with [BottleneckAssessment](../components/BottleneckAssessment.tsx), an ungated browser-only 3-step rule-based assessment ([lib/bottleneck-assessment.ts](../lib/bottleneck-assessment.ts)) featuring editable progress breadcrumbs, `Back`, `Start over`, polite `role="status"` live results, and a `<noscript>` static summary.
- [MembershipValueSection](../components/MembershipValueSection.tsx) (`#membership`) pairs three explicitly labeled illustrative community workflow excerpts with a verified 3-step Whop onboarding timeline and mid-page CTA sentinel (`data-sticky-cta-avoid="true"`).
- [AudienceSection](../components/AudienceSection.tsx) (`#who-its-for`) pairs the lazy-loaded [FounderCredibility](../components/FounderCredibility.tsx) portrait and story with welcoming fit/not-fit criteria, Stateline towns, and the posted zero-solicitation house rule.
- [StickyMobileCta](../components/StickyMobileCta.tsx) uses geometry from community-config, scroll/resize scheduling, asymmetric CSS drawer transitions (`280ms` enter / `180ms` exit), inert, aria-hidden, tabIndex and safe-area bottom padding. It shows after the hero sentinel leaves the viewport, hides whenever an in-page `[data-sticky-cta-avoid="true"]` primary CTA intersects the viewport, and hides when `#final-cta` reaches 92% of viewport height through the footer.
- [FaqSection](../components/FaqSection.tsx) renders [FaqAccordion](../components/FaqAccordion.tsx) using native `<details>`/`<summary>` with all 10 items initially collapsed (`0px` hydration CLS), keeping the top 5 visible and placing items 6–10 inside a native SSR `<details class="faq-more-group">` progressive disclosure group (preserving all 10 Q&As in SSR HTML and supporting `#faq-*` hash deep-link auto-open).
- [EditorialReveal](../components/EditorialReveal.tsx) uses native `IntersectionObserver` for secondary editorial headings/lists while keeping primary interactive surfaces and conversion cards immediately full-contrast.
- Lucide icons should be consistent, restrained, optically aligned and decorative where text already provides meaning. Retain semantic HTML and meaningful image alt text.

## Accessibility and design requirements

Target WCAG 2.2 AA; verify keyboard order, visible focus, accessible names, contrast, zoom, reflow, touch targets, reduced motion, sticky CTA visibility and screen reader behavior. Existing global focus outline is 2px cobalt with 3px offset, smooth scrolling only without reduced-motion preference, and scoped `@media (prefers-reduced-motion: reduce)` rules remove spatial travel, stagger, and blur while keeping quiet opacity/color feedback and instant native disclosure. [page.tsx](../app/page.tsx) includes a skip link. These features do not constitute a completed accessibility audit.

Avoid generic AI gradients/glows, pill/badge clutter, dashboard-style SaaS gimmicks, one-sided thick left accent borders on cards, decorative icons without meaning, fake portraits, nested card-in-card border clutter and new unrelated brand palettes. Validate changes in an actual rendered page and respect [product scope](PRODUCT.md).
