/**
 * Pure choreography and interaction state helpers.
 * Grounded in emilkowalski/skills (primary) and Jakubantalik/transitions.dev (secondary).
 */

export const MOTION_CURVES = {
  easeOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
  easeInOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  easeDrawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
  easeSmoothOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export const MOTION_BUDGET_MS = {
  staggerBase: 40,
  press: 160,
  quickExit: 180,
  accordion: 250,
  drawerEnter: 280,
  editorialReveal: 350,
  maxGroupStagger: 220,
} as const;

export interface StaggerOptions {
  baseGapMs?: number;
  minGapMs?: number;
  maxTotalMs?: number;
}

/**
 * Generates non-uniform, shrinking-gap stagger delays (ms) for group entrances.
 * Per emilkowalski/skills/choreograph: shrinking gaps read as an organic wave
 * rather than a mechanical queue, and total group stagger stays well under 300ms.
 */
export function computeNonUniformStaggerMs(
  count: number,
  options: StaggerOptions = {}
): number[] {
  if (count <= 0) return [];
  if (count === 1) return [0];

  const baseGapMs = options.baseGapMs ?? MOTION_BUDGET_MS.staggerBase;
  const minGapMs = options.minGapMs ?? 15;
  const maxTotalMs = options.maxTotalMs ?? MOTION_BUDGET_MS.maxGroupStagger;

  const gaps: number[] = [];
  const intervals = count - 1;

  for (let i = 0; i < intervals; i++) {
    const progress = intervals === 1 ? 0 : i / (intervals - 1);
    const rawGap = baseGapMs - (baseGapMs - minGapMs) * progress;
    gaps.push(Math.max(minGapMs, Math.round(rawGap)));
  }

  const rawTotal = gaps.reduce((sum, g) => sum + g, 0);
  const scale = rawTotal > maxTotalMs && rawTotal > 0 ? maxTotalMs / rawTotal : 1;

  const delays: number[] = [0];
  let elapsed = 0;
  for (let i = 0; i < gaps.length; i++) {
    elapsed += Math.round(gaps[i] * scale);
    delays.push(Math.min(maxTotalMs, elapsed));
  }

  return delays;
}

export interface FaqDisclosureState {
  open: boolean;
  expanded: boolean;
  reducedMotion: boolean;
}

export type FaqDisclosureAction =
  | 'native'
  | 'open-from-closed'
  | 'resume-open'
  | 'close';

/**
 * Pure state resolver for progressively enhanced native <details> FAQ items.
 * - Under reduced motion, defers to native browser <details> toggling immediately.
 * - Supports mid-close interruption ('resume-open') so rapid clicks never snap.
 */
export function resolveFaqDisclosureAction(
  state: FaqDisclosureState
): FaqDisclosureAction {
  if (state.reducedMotion) return 'native';
  if (state.expanded) return 'close';
  return state.open ? 'resume-open' : 'open-from-closed';
}

export interface SectionBounds {
  id: string;
  top: number;
  bottom: number;
}

export interface ScrollSpyOptions {
  trailingSectionTop?: number;
  trailingClearLineY?: number;
}

/**
 * Deterministic scroll-spy helper for desktop header wayfinding.
 * Returns the ID of the section currently spanning or most recently passed
 * the viewport trigger line, or null when the visitor is above the first
 * tracked section (Hero) or has scrolled below the last tracked section
 * (into Final CTA or Footer, including on tall desktop monitors where
 * Final CTA + Footer combined height is shorter than the viewport).
 */
export function resolveActiveSectionId(
  sections: readonly SectionBounds[],
  triggerLineY: number,
  options?: ScrollSpyOptions
): string | null {
  if (sections.length === 0) return null;

  if (
    options?.trailingSectionTop !== undefined &&
    options?.trailingClearLineY !== undefined &&
    options.trailingSectionTop <= options.trailingClearLineY
  ) {
    return null;
  }

  const lastSection = sections[sections.length - 1];
  if (lastSection && lastSection.bottom <= triggerLineY) {
    return null;
  }

  let activeId: string | null = null;
  for (const section of sections) {
    if (section.top <= triggerLineY) {
      activeId = section.id;
    }
  }
  return activeId;
}
