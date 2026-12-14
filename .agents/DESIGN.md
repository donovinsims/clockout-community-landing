# Clockout Community design system

## Intent

Calm editorial design, clear hierarchy, local credibility and a single conversion path. The current implementation uses Clockout-inspired paper/stone surfaces, deep ink, cobalt actions and authentic founder imagery. Parent-site parity is a design intention; it was not independently checked in this review.

For brand-alignment work, consult the [parent website repository](https://github.com/donovinsims/clockout-website) for actual tokens, typography, logos and component conventions, and compare with the public [Clockout website](https://clockout.us) where accessible. Check relevant brand guidance in the [parent business knowledge base](https://github.com/donovinsims/clockouthq) when needed. Record the source revision and any intentional differences; do not blindly copy parent components or change this site's design without authorization. Local executable CSS remains authoritative for current community implementation.

## Implemented tokens

Source: [app/globals.css](../app/globals.css). These are current values, not unverified contrast measurements.

| Token | Value |
|---|---|
| --bg-primary | #ffffff |
| --bg-secondary | #f5f5f2 |
| --bg-tertiary | #f0f2f7 |
| --bg-ink | #0b0b0d |
| --text-primary | #0b0b0d |
| --text-secondary | #47474e |
| --text-tertiary | #5a5a64 |
| --action-primary | #2337ff |
| --action-hover | #001aff |
| --action-active | #1322c4 |
| --action-tint | rgba(35, 55, 255, 0.08) |
| --border-subtle | rgba(11, 11, 13, 0.09) |
| --border-default | rgba(11, 11, 13, 0.2) |
| --image-outline | oklch(0 0 0 / 0.1) |

--shadow-surface is a subtle three-layer shadow; use its exact definition in CSS. The closing dark section has local light-text overrides. Implemented motion tokens in [app/globals.css](../app/globals.css) define custom easing curves (`--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-smooth-out`), durations (`--duration-stagger: 40ms` through `--duration-medium: 350ms`), `--distance-reveal: 10px`, `--scale-press: 0.97`, and `--blur-subtle: 2px`. Do not invent token values or claim unused tokens are applied everywhere.

## Type and layout

[layout.tsx](../app/layout.tsx) loads Fraunces (display) and Inter Tight (body/UI), weights 400/500/600, swap. CSS provides system fallbacks. Hero headings use 2.0625/2.75/3.25rem across breakpoints and tight tracking; section headings typically use 1.75/2.125/2.5rem. Body sizes vary by role; prefer readable approximately 16–18px main prose and measured line lengths. Numbered topics and pain math use tabular figures where implemented.

[SectionContainer](../components/SectionContainer.tsx) is 1120px maximum with px-5, sm:px-8, lg:px-12. Selected prose sections use 680px or character-based measures. Typical content bands use py-16 sm:py-20 lg:py-24. Hero, final CTA and footer have their own rhythm. Layout stacks on small screens; editorial 12-column grids activate at lg in key sections. Desktop navigation appears at md; sticky mobile CTA is hidden at md and above. Preserve native safe-area padding, no horizontal overflow and responsive reading order.

## Component and interaction conventions

- Reuse SectionContainer and shared [JoinCommunityLink](../components/JoinCommunityLink.tsx). Membership CTA variants are primary/header/onDark/sticky, with minimum heights 52/44/52/48px respectively. Primary uses optical ps-6 pe-5; current active press scale is 0.97 (`--scale-press`). Subtle hover nudges and hairline accents are gated to `@media (hover: hover) and (pointer: fine)` to avoid sticky touch hovers, and explicit focus-visible styles supply keyboard feedback; verify compiled hover behavior rather than assuming it.
- [Header](../components/Header.tsx) is sticky at `md+` (`scroll-padding-top: 5rem`) with desktop scroll-spy and animated hairline navigation in [HeaderNav](../components/HeaderNav.tsx).
- [StickyMobileCta](../components/StickyMobileCta.tsx) uses geometry from community-config, scroll/resize scheduling, asymmetric CSS drawer transitions (`280ms` enter / `180ms` exit), inert, aria-hidden, tabIndex and safe-area bottom padding. Show after hero sentinel leaves viewport; hide when final CTA reaches 92% of viewport height and keep hidden through footer.
- [FaqSection](../components/FaqSection.tsx) renders [FaqAccordion](../components/FaqAccordion.tsx) using native `<details>`/`<summary>` with the first item initially open so SSR HTML, keyboard interaction, reduced motion, and no-JavaScript browsing work natively; when JavaScript and standard motion are active, progressive enhancement adds interruptible `0fr` ↔ `1fr` grid-track transitions, subtle opacity/blur settle, and `scaleY(-1)` chevron flip.
- [BottleneckWorksheet](../components/BottleneckWorksheet.tsx) adds zero-gate synchronized hover/click/keyboard focus (Escape to clear) pairing each diagnostic question with its illustrative walkthrough item. [EditorialReveal](../components/EditorialReveal.tsx) uses native `IntersectionObserver` to progressively reveal below-the-fold bands (SSR defaults to visible, zero hero load delay).
- [FounderCredibility](../components/FounderCredibility.tsx) uses the authentic photo with a pure black 10% inset outline and responsive size. [ClockoutWordmark](../components/ClockoutWordmark.tsx) uses the existing SVG. See [brand assets](../brand/assets.md).
- Lucide icons should be consistent, restrained, optically aligned and decorative where text already provides meaning. Retain semantic HTML and meaningful image alt text.

## Accessibility and design requirements

Target WCAG 2.2 AA; verify keyboard order, visible focus, accessible names, contrast, zoom, reflow, touch targets, reduced motion, sticky CTA visibility and screen reader behavior. Existing global focus outline is 2px cobalt with 3px offset, smooth scrolling only without reduced-motion preference, and scoped `@media (prefers-reduced-motion: reduce)` rules remove spatial travel, stagger, and blur while keeping quiet opacity/color feedback and instant native disclosure. [page.tsx](../app/page.tsx) includes a skip link. These features do not constitute a completed accessibility audit.

Avoid generic AI gradients/glows, excessive pills, dashboard-style card grids, decorative icons without meaning, fake portraits, nested card clutter and new unrelated brand palettes. Selective bordered panels and editorial grids already exist; retain useful surfaces. No redesign implied by this document. Validate changes in an actual rendered page and respect [product scope](PRODUCT.md).
