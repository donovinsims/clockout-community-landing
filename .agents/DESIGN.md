# Clockout Community design system

## Intent

Calm editorial field-guide design, clear hierarchy, local credibility and a single conversion path. The current implementation uses Clockout-aligned paper/stone surfaces, deep ink, cobalt actions and authentic founder imagery verified against live public `https://clockout.us/`.

For brand-alignment work, consult the [parent website repository](https://github.com/donovinsims/clockout-website) for actual tokens, typography, logos and component conventions, and compare with the public [Clockout website](https://clockout.us) where accessible. Check relevant brand guidance in the [parent business knowledge base](https://github.com/donovinsims/clockouthq) when needed. Record the source revision and any intentional differences; do not blindly copy parent components or change this site's design without authorization. Local executable CSS remains authoritative for current community implementation.

The Clockout Community landing page intentionally uses a simplified mobile header containing the Clockout wordmark and primary membership CTA. The secondary mobile section navigation strip was removed following explicit owner feedback. Do not reintroduce a mobile jump bar, hamburger menu, navigation drawer, or other secondary mobile navigation without owner approval.

The Clockout Community landing page intentionally uses rounded, flat membership buttons. This is an owner-approved product-specific design variation. Do not replace them with the parent Clockout website's sharp, dimensional buttons during future brand alignment work.

Dark mode remains deferred until the owner approves the completed light-mode design and conversion experience. The current implementation uses maintainable semantic styling without introducing dark-mode functionality, toggles, or scripts.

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

[layout.tsx](../app/layout.tsx) loads Fraunces (display) and Inter Tight (body/UI), weights 400/500/600, swap. CSS provides system fallbacks. Hero headings use 1.9375/2.5/2.875rem across breakpoints and tight tracking; section headings typically use 1.75/2.125/2.375rem without redundant numbered section eyebrows (`01 · ...`), keeping tabular numerals only where sequence is meaningful (six operational problems, 3-stage workflow diagram, 3-step assessment, and 3-step Whop onboarding). Body sizes vary by role; prefer readable approximately 16–17px main prose and measured line lengths.

[SectionContainer](../components/SectionContainer.tsx) is 1120px maximum with px-5, sm:px-8, lg:px-12. Selected prose sections use 680px or character-based measures. The seven-section layout alternates `--surface-page`, `--surface-subtle`, `--surface-tint`, and `--surface-inverse` bands (`Hero` -> `Topics` -> `BottleneckAssessment` -> `MembershipValueSection` -> `AudienceSection` -> `FaqSection` -> `FinalCtaSection`). Layout stacks on small screens; editorial 12-column and 2/3-column grids activate at `sm`/`lg` in key sections. The header becomes sticky at `md` (`768px`), while the full 5-link centered desktop navigation activates at `lg` (`1024px`) inside a balanced 3-column grid so intermediate tablet widths (`768px`–`1023px`) stay spacious and uncluttered. [StickyMobileCta](../components/StickyMobileCta.tsx) is hidden at `md` and above. Preserve native safe-area padding, zero horizontal overflow and responsive reading order.

## Component and interaction conventions

- Reuse SectionContainer and shared [JoinCommunityLink](../components/JoinCommunityLink.tsx). Membership CTA variants are primary/header/onDark/sticky (`rounded-lg`), with minimum heights 52/44/52/48px respectively. Primary uses optical ps-6 pe-5; current active press scale is 0.97 (`--scale-press`). Subtle hover nudges and hairline accents are gated to `@media (hover: hover) and (pointer: fine)` to avoid sticky touch hovers, and explicit focus-visible styles supply keyboard feedback; verify compiled hover behavior rather than assuming it.
- [Header](../components/Header.tsx) renders a single-row mobile/tablet bar (`ClockoutWordmark` left, `Join free` right) and promotes to a balanced 3-column grid at `lg` (`1fr auto 1fr`) optically centering the 5-link [HeaderNav](../components/HeaderNav.tsx) (`Problems`, `Workflow check`, `What's inside`, `Who it's for`, `FAQ` -> `#topics`, `#inside`, `#membership`, `#who-its-for`, `#faq`). Sticky from `md+` (`scroll-padding-top: 5rem`) with `ResizeObserver`-backed desktop scroll-spy that clears in Hero and once `#final-cta` dominates the viewport through the footer.
- [ClockoutWordmark](../components/ClockoutWordmark.tsx) renders the Clockout isometric cube mark paired with the lowercase `clockout` Fraunces serif wordmark aligned with `clockout.us`.
- [HeroSection](../components/HeroSection.tsx) pairs the concise value proposition (`Run your business. Let AI help with the busywork.`), primary CTA, immediate `$0` + no-solicitation reassurance, secondary `#inside` anchor, and compact founder attribution (`40x40` eager avatar) with [HeroWorkflowDemo](../components/HeroWorkflowDemo.tsx) (a 3-stage visual transformation diagram: raw voice-note capture with illustrative CSS bar waveform -> directional arrow -> 2×2 4-fact process fix grid -> directional arrow -> owner-reviewed customer text draft) and a clean 3-column differentiator ledger.
- [FieldGuideInteractiveFlow](../components/FieldGuideInteractiveFlow.tsx) coordinates [TopicsSection](../components/TopicsSection.tsx) ([TopicItem](../components/TopicItem.tsx) progressive-enhancement `<a href="#inside">` triggers that preserve modifier-key link behavior and no-JavaScript anchor navigation) with [BottleneckAssessment](../components/BottleneckAssessment.tsx), an ungated, browser-only, rule-based 3-step assessment ([lib/bottleneck-assessment.ts](../lib/bottleneck-assessment.ts)). State transitions run through pure `transitionAssessmentState`: changing the operational problem resets dependent frequency and maturity answers; re-selecting the same problem preserves existing valid answers; independent edits (such as changing frequency) retain logically valid state and recalculate cleanly; the progress header renders a compact single-row 3-step segmented bar with fixed short labels (`Bottleneck`, `Frequency`, `Routine`), completion check icons, and accessible `aria-label`s (while result metadata and step context use truthful `shortLabel` values: `No set routine`, `Inconsistent routine`, `Consistent, slow`); privacy-sensitive scenarios render a contextual privacy reminder; and a top `<noscript>` block provides a 3-step self-check when JavaScript is unavailable.
- [MembershipValueSection](../components/MembershipValueSection.tsx) (`#membership`) showcases three distinct, explicitly labeled illustrative community artifact formats (a featured visual **Process checklist**, a **Reusable prompt**, and a 3-point **Tool evaluation guide**) above a verified 3-step Whop onboarding timeline and mid-page CTA sentinel (`data-sticky-cta-avoid="true"`).
- [AudienceSection](../components/AudienceSection.tsx) (`#who-its-for`) pairs the lazy-loaded [FounderCredibility](../components/FounderCredibility.tsx) portrait and story with welcoming fit/not-fit criteria, Stateline towns, and the posted no-solicitation house rule.
- [StickyMobileCta](../components/StickyMobileCta.tsx) uses geometry from community-config, scroll/resize/`ResizeObserver`/FAQ `<details>` `toggle` scheduling, asymmetric CSS drawer transitions (`280ms` enter / `180ms` exit), safe focus handoff before hiding, inert, aria-hidden, tabIndex and safe-area bottom padding. It shows after the hero sentinel leaves the viewport, hides whenever an in-page `[data-sticky-cta-avoid="true"]` primary CTA intersects the viewport, and hides when `#final-cta` reaches 92% of viewport height through the footer.
- [FaqSection](../components/FaqSection.tsx) renders [FaqAccordion](../components/FaqAccordion.tsx) using native `<details>`/`<summary>` with all 10 items initially collapsed (`0px` hydration CLS), keeping the top 5 visible and placing items 6–10 inside a native SSR `<details class="faq-more-group">` progressive disclosure group (preserving all 10 Q&As in SSR HTML and supporting `#faq-*` hash deep-link auto-open).
- [EditorialReveal](../components/EditorialReveal.tsx) uses native `IntersectionObserver` plus `focusin`/`hashchange` auto-reveal and a CSS `:focus-within` safeguard for secondary editorial headings/lists while keeping primary interactive surfaces and conversion cards immediately full-contrast.
- Lucide icons should be consistent, restrained, optically aligned and decorative where text already provides meaning. Retain semantic HTML and meaningful image alt text.

## Accessibility and design requirements

Target WCAG 2.2 AA; verify keyboard order, visible focus, accessible names, contrast, zoom, reflow, touch targets, reduced motion, sticky CTA visibility and screen reader behavior. Existing global focus outline is 2px cobalt with 3px offset, smooth scrolling only without reduced-motion preference, and scoped `@media (prefers-reduced-motion: reduce)` rules remove spatial travel, stagger, and blur while keeping quiet opacity/color feedback and instant native disclosure. [page.tsx](../app/page.tsx) includes a skip link. These features do not constitute a completed accessibility audit.

Avoid generic AI gradients/glows, pill/badge clutter, dashboard-style SaaS gimmicks, one-sided thick left accent borders on cards, decorative icons without meaning, fake portraits, nested card-in-card border clutter and new unrelated brand palettes. Validate changes in an actual rendered page and respect [product scope](PRODUCT.md).
