import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIENCE_COPY,
  FAQ_COPY,
  FINAL_CTA_COPY,
  FOUNDER_COPY,
  HEADER_COPY,
  HERO_COPY,
  ONBOARDING_COPY,
  SEO_COPY,
  STICKY_MOBILE_COPY,
  TOPICS_COPY,
} from './landing-copy';

function collectStrings(node: unknown): string[] {
  if (typeof node === 'string') return [node];
  if (Array.isArray(node)) return node.flatMap(collectStrings);
  if (node && typeof node === 'object') {
    return Object.values(node).flatMap(collectStrings);
  }
  return [];
}

const ALL_COPY_STRINGS = collectStrings([
  SEO_COPY,
  HEADER_COPY,
  HERO_COPY,
  FOUNDER_COPY,
  TOPICS_COPY,
  ONBOARDING_COPY,
  AUDIENCE_COPY,
  FAQ_COPY,
  FINAL_CTA_COPY,
  STICKY_MOBILE_COPY,
]);

const BANNED_AI_TELLS = [
  'delve',
  'dive into',
  'dig into',
  'comprehensive',
  'robust',
  'cutting-edge',
  'utilize',
  'leverage',
  'crucial',
  'vital',
  'essential',
  'unlock',
  'unleash',
  'supercharge',
  'game-changer',
  'revolutionary',
  'landscape',
  'navigate',
  'streamline',
  'empower',
  'elevate',
  "in today's fast-paced world",
  'without further ado',
  'take your business to the next level',
];

test('landing page copy contains zero banned AI-tell buzzwords or phrases', () => {
  const fullText = ALL_COPY_STRINGS.join('\n').toLowerCase();
  for (const banned of BANNED_AI_TELLS) {
    const pattern = new RegExp(`\\b${banned.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    assert.equal(
      pattern.test(fullText),
      false,
      `Found banned AI-tell word/phrase "${banned}" in landing page copy`
    );
  }
});

test('landing page copy avoids em-dash punctuation tells entirely', () => {
  for (const line of ALL_COPY_STRINGS) {
    assert.equal(
      line.includes('—'),
      false,
      `Found em-dash punctuation tell in line: "${line}"`
    );
  }
});

test('founder credibility uses authentic first-person direct-response voice', () => {
  assert.ok(
    /\bI'm Donovin Sims\b/.test(FOUNDER_COPY.greeting),
    'Founder greeting should introduce Donovin in first person'
  );
  assert.ok(
    /\bI started this free community\b/.test(FOUNDER_COPY.story),
    'Founder story should speak directly in first person ("I")'
  );
});

test('topics section quantifies weekly operational pain with concrete hour breakdown', () => {
  assert.equal(TOPICS_COPY.painEquationItems.length, 3);
  assert.ok(
    /\d+\+?\s*hours/i.test(TOPICS_COPY.painTotal),
    'Pain equation must sum to a concrete weekly hours total'
  );
  assert.equal(TOPICS_COPY.items.length, 6);
});

test('audience section includes both positive fit criteria and velvet-rope disqualification criteria', () => {
  assert.ok(AUDIENCE_COPY.fitCriteria.length >= 4);
  assert.ok(
    AUDIENCE_COPY.notFitCriteria.length >= 3,
    'Disqualification section must pre-filter bad-fit visitors (velvet-rope principle)'
  );
});

test('primary CTAs are benefit-oriented and paired with concrete friction reducers', () => {
  assert.notEqual(HERO_COPY.primaryCtaLabel.toLowerCase(), 'sign up');
  assert.notEqual(HERO_COPY.primaryCtaLabel.toLowerCase(), 'learn more');
  assert.ok(HERO_COPY.frictionReducer.includes('$0'));
  assert.ok(HERO_COPY.frictionReducer.includes('Whop'));
  assert.ok(FINAL_CTA_COPY.frictionReducer.includes('$0'));
  assert.equal(FAQ_COPY.items.length, 10);
});
