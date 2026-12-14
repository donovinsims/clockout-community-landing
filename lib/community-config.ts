export const WHOP_COMMUNITY_URL =
  'https://whop.com/clockout-59ae/clockout-local-business-owners-10';

export const CLOCKOUT_WEBSITE_URL = 'https://clockout.us/';
export const CLOCKOUT_PRIVACY_URL = 'https://clockout.us/privacy';
export const CLOCKOUT_CONTACT_EMAIL = 'donovin@clockout.us';

export const COMMUNITY_OFFICIAL_NAME = 'Clockout Local Business Owners';
export const COMMUNITY_PUBLIC_IDENTITY = 'AI for Stateline Business Owners';

export const ALLOWED_UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type AllowedUtmKey = (typeof ALLOWED_UTM_PARAMS)[number];

export type UtmParams = Partial<Record<AllowedUtmKey, string>>;

export type CtaLocation =
  | 'header'
  | 'hero'
  | 'onboarding'
  | 'final_cta'
  | 'sticky_mobile';

export const FOUNDER_THREADS_URL = 'https://www.threads.com/@bydonovin';

/**
 * Normalizes and validates an optional canonical URL string.
 * Returns undefined when unset or invalid so preview builds never emit a broken canonical.
 */
export function parseCanonicalUrl(raw?: string): string | undefined {
  const trimmed = raw?.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().replace(/\/$/, '') === parsed.origin
        ? `${parsed.origin}/`
        : parsed.toString().replace(/\/+$/, '');
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Draft indexing control.
 * Remains false (noindex, nofollow) in preview until explicitly enabled
 * after final launch approval via NEXT_PUBLIC_ENABLE_INDEXING="true".
 */
export const IS_INDEXING_ENABLED =
  process.env.NEXT_PUBLIC_ENABLE_INDEXING === 'true';

/**
 * Canonical URL remains unset until the final public address
 * (preferred future address: https://clockout.us/community) is approved.
 */
export const APPROVED_CANONICAL_URL = parseCanonicalUrl(
  process.env.NEXT_PUBLIC_CANONICAL_URL
);

/**
 * Builds the sitemap URL from an approved canonical URL, preserving subpath hosting
 * (e.g., https://clockout.us/community -> https://clockout.us/community/sitemap.xml,
 * or https://community.clockout.us/ -> https://community.clockout.us/sitemap.xml).
 */
export function buildSitemapUrl(canonicalUrl?: string): string | undefined {
  const normalized = parseCanonicalUrl(canonicalUrl);
  if (!normalized) return undefined;
  const base = normalized.endsWith('/') ? normalized : `${normalized}/`;
  return new URL('sitemap.xml', base).toString();
}

const MAX_UTM_VALUE_LENGTH = 120;

/**
 * Extracts only the five explicitly approved UTM parameters from a query string.
 * Arbitrary query parameters, tokens, secrets, and personal identifiers are discarded.
 */
export function extractAllowedUtms(search: string): UtmParams {
  if (!search) return {};
  try {
    const params = new URLSearchParams(search);
    const extracted: UtmParams = {};

    for (const key of ALLOWED_UTM_PARAMS) {
      const raw = params.get(key);
      if (!raw) continue;
      const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim();
      if (!cleaned) continue;
      extracted[key] = cleaned.slice(0, MAX_UTM_VALUE_LENGTH);
    }

    return extracted;
  } catch {
    return {};
  }
}

/**
 * Safely constructs the Whop membership URL while preserving only approved UTM parameters.
 */
export function buildWhopJoinUrl(search?: string): string {
  if (!search) return WHOP_COMMUNITY_URL;
  const utms = extractAllowedUtms(search);
  const entries = Object.entries(utms) as [AllowedUtmKey, string][];
  if (entries.length === 0) return WHOP_COMMUNITY_URL;

  try {
    const target = new URL(WHOP_COMMUNITY_URL);
    for (const [key, value] of entries) {
      target.searchParams.set(key, value);
    }
    return target.toString();
  } catch {
    return WHOP_COMMUNITY_URL;
  }
}

export interface ViewportVerticalBounds {
  top: number;
  bottom: number;
}

export interface StickyCtaGeometry {
  heroBottom: number;
  finalTop: number;
  viewportHeight: number;
  midCtaBounds?: readonly ViewportVerticalBounds[];
}

/**
 * Pure visibility predicate for the mobile sticky CTA.
 * - Shows only after the hero CTA sentinel has scrolled completely above the viewport (`heroBottom < 0`).
 * - Hides whenever an in-page primary CTA sentinel is visible within the active viewport (`top < viewportHeight * 0.96 && bottom > 8`)
 *   so mobile visitors never see two competing primary cobalt CTAs stacked on screen.
 * - Hides once the Final CTA enters the lower 92% of the viewport (`finalTop <= viewportHeight * 0.92`)
 *   AND stays hidden even if the visitor scrolls further down into the footer (`finalTop < 0`).
 */
export function computeStickyCtaVisibility({
  heroBottom,
  finalTop,
  viewportHeight,
  midCtaBounds = [],
}: StickyCtaGeometry): boolean {
  if (viewportHeight <= 0) return false;
  const heroPassed = heroBottom < 0;
  if (!heroPassed) return false;

  const finalOrFooterReached = finalTop <= viewportHeight * 0.92;
  if (finalOrFooterReached) return false;

  const midCtaVisible = midCtaBounds.some(
    (rect) => rect.top < viewportHeight * 0.96 && rect.bottom > 8
  );
  return !midCtaVisible;
}
