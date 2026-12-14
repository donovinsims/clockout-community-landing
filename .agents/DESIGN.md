# DESIGN.md — Clockout Community Design System

Aligned directly with Clockout's verified brand identity at `https://clockout.us/`.

## Color Tokens
- `--bg-primary`: `#FFFFFF` (dominant clean paper canvas)
- `--bg-secondary`: `#F5F5F2` (`hsl(60 9.1% 95.7%)`, warm-stone editorial alternating surface)
- `--bg-tertiary`: `#F0F2F7` (`hsl(228 20% 95.1%)`, cool-tinted subtle surface)
- `--text-primary`: `#0B0B0D` (`hsl(240 8% 5%)`, deep crisp ink)
- `--text-secondary`: `#47474E` (`hsl(240 4.7% 29.2%)`, >= 8.4:1 contrast)
- `--text-tertiary`: `#5E5E67` (tuned muted ink, >= 6.0:1 contrast on primary & secondary canvases)
- `--action-primary`: `#2337FF` (Clockout electric cobalt, 6.0:1 contrast with white text)
- `--action-hover`: `#001AFF`
- `--action-active`: `#1322C4`
- `--border-subtle`: `rgba(11, 11, 13, 0.09)`
- `--border-default`: `rgba(11, 11, 13, 0.20)`

## Typography
- **Display / Headings**: `Fraunces` (optical-size editorial serif, variable, tight refined tracking `-0.025em` to `-0.03em`)
- **Body / UI**: `Inter Tight` (verified Clockout body typeface, crisp readability, `16px–18px`, line-height `1.55–1.65`)
- **Numeric Rhythm**: `tabular-nums` on step indices and topic numbering.

## Layout & Rhythm
- Max content container: `1120px` (`max-w-[1120px]`)
- Max prose measure: `680px` (`max-w-[680px]`, ~65–72ch)
- Alternating paper (`#FFFFFF`) and warm-stone (`#F5F5F2`) bands separated by 1px hairlines, closing on deep ink (`#0B0B0D`) for the decisive Final CTA.
- Ruled editorial grids and single coherent surfaces; zero nested cards, zero pill badges, zero decorative gradients or glows.

## Component Polish (`better-ui` & `fixing-accessibility`)
- Primary CTA: `min-h-[52px]`, optical icon padding (`ps-6 pe-5`), hover guarded by Tailwind v4 `@media (hover: hover)`, tactile `active:scale-[0.99]`, crisp `focus-visible` ring.
- Authentic founder portrait: `outline outline-1 -outline-offset-1 outline-black/10` (pure black 10% inset outline).
- Native `<details>` / `<summary>` FAQ with item 1 open by default.
- Respects `prefers-reduced-motion` globally.
