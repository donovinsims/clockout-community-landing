import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHOP_COMMUNITY_URL,
  buildWhopJoinUrl,
  computeStickyCtaVisibility,
  extractAllowedUtms,
} from './community-config';
import {
  isAnalyticsActive,
  registerAnalyticsProvider,
  trackCommunityJoinClick,
  trackPageView,
  type CommunityAnalyticsEvent,
} from './analytics';

test('extractAllowedUtms keeps only approved UTM parameters and strips arbitrary params', () => {
  const result = extractAllowedUtms(
    '?utm_source=facebook_group&utm_medium=social&utm_campaign=stateline_q4&fbclid=secret123&email=test@example.com'
  );
  assert.deepEqual(result, {
    utm_source: 'facebook_group',
    utm_medium: 'social',
    utm_campaign: 'stateline_q4',
  });
});

test('buildWhopJoinUrl preserves base Whop URL when no approved UTMs exist', () => {
  assert.equal(buildWhopJoinUrl(''), WHOP_COMMUNITY_URL);
  assert.equal(buildWhopJoinUrl('?ref=other&foo=bar'), WHOP_COMMUNITY_URL);
});

test('buildWhopJoinUrl appends sanitized UTMs to official Whop destination', () => {
  const url = buildWhopJoinUrl('?utm_source=roscoe_owners&utm_content=hero');
  assert.equal(
    url,
    `${WHOP_COMMUNITY_URL}?utm_source=roscoe_owners&utm_content=hero`
  );
});

test('computeStickyCtaVisibility hides while hero CTA, mid-page CTA, Final CTA, or Footer are active', () => {
  // Initial load: hero CTA still in viewport
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: 410,
      finalTop: 3200,
      viewportHeight: 844,
    }),
    false
  );

  // Scrolled past hero CTA into mid-page sections with mid CTA still below fold
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: -120,
      finalTop: 2200,
      viewportHeight: 844,
      midCtaBounds: [{ top: 920, bottom: 1120 }],
    }),
    true
  );

  // Mid-page primary CTA visible on screen -> hide sticky bar to prevent double blue CTAs
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: -900,
      finalTop: 1400,
      viewportHeight: 844,
      midCtaBounds: [{ top: 420, bottom: 620 }],
    }),
    false
  );

  // Scrolled past mid-page primary CTA into Audience / FAQ -> show sticky bar again
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: -1550,
      finalTop: 950,
      viewportHeight: 844,
      midCtaBounds: [{ top: -210, bottom: -10 }],
    }),
    true
  );

  // Approaching Final CTA
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: -2200,
      finalTop: 720,
      viewportHeight: 844,
    }),
    false
  );

  // Scrolled past Final CTA into Footer (e.g., short landscape viewport)
  assert.equal(
    computeStickyCtaVisibility({
      heroBottom: -2900,
      finalTop: -80,
      viewportHeight: 375,
    }),
    false
  );
});

test('analytics deduplicates rapid join clicks and never throws when provider is inactive', () => {
  const events: CommunityAnalyticsEvent[] = [];
  assert.equal(isAnalyticsActive(), false);
  trackCommunityJoinClick('hero', { utm_source: 'local' });
  assert.equal(events.length, 0);

  registerAnalyticsProvider({
    name: 'test',
    track: (evt) => events.push(evt),
  });
  assert.equal(isAnalyticsActive(), true);

  trackPageView({ utm_source: 'local' });
  trackCommunityJoinClick('hero', { utm_source: 'local' });
  trackCommunityJoinClick('hero', { utm_source: 'local' }); // duplicate within 500ms window
  trackCommunityJoinClick('final_cta', { utm_source: 'local' }); // distinct location

  assert.equal(events.length, 3);
  registerAnalyticsProvider(null);
});
