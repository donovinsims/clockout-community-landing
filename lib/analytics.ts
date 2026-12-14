import type { CtaLocation, UtmParams } from './community-config';

export interface PageViewEvent {
  event: 'page_view';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export interface CommunityJoinClickEvent {
  event: 'community_join_click';
  cta_location: CtaLocation;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

export type CommunityAnalyticsEvent = PageViewEvent | CommunityJoinClickEvent;

export interface AnalyticsProvider {
  name: string;
  track: (payload: CommunityAnalyticsEvent) => void;
}

/**
 * Analytics remains inactive by default until an approved provider is explicitly
 * registered after launch approval. No third-party tracking scripts or network
 * requests are executed while `activeProvider` is null.
 */
let activeProvider: AnalyticsProvider | null = null;
let pageViewTracked = false;
let lastClickSignature = '';
let lastClickTimestamp = 0;

const DUPLICATE_CLICK_WINDOW_MS = 500;

export function registerAnalyticsProvider(provider: AnalyticsProvider | null): void {
  activeProvider = provider;
}

export function isAnalyticsActive(): boolean {
  return activeProvider !== null;
}

export function trackPageView(utms: UtmParams): void {
  if (pageViewTracked || !activeProvider) return;
  pageViewTracked = true;

  try {
    activeProvider.track({
      event: 'page_view',
      ...utms,
    });
  } catch {
    // Analytics failures must never affect page rendering or navigation.
  }
}

export function trackCommunityJoinClick(
  ctaLocation: CtaLocation,
  utms: UtmParams
): void {
  if (!activeProvider) return;

  const now = Date.now();
  const signature = `${ctaLocation}:${utms.utm_source ?? ''}:${utms.utm_campaign ?? ''}`;
  if (
    signature === lastClickSignature &&
    now - lastClickTimestamp < DUPLICATE_CLICK_WINDOW_MS
  ) {
    return;
  }

  lastClickSignature = signature;
  lastClickTimestamp = now;

  try {
    activeProvider.track({
      event: 'community_join_click',
      cta_location: ctaLocation,
      ...utms,
    });
  } catch {
    // Analytics failures must never block or delay Whop navigation.
  }
}
