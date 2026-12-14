import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPIC_TO_PROBLEM_MAP } from './bottleneck-assessment';
import {
  ASSESSMENT_COPY,
  AUDIENCE_COPY,
  FAQ_COPY,
  FINAL_CTA_COPY,
  FOOTER_COPY,
  FOUNDER_COPY,
  HEADER_COPY,
  HERO_COPY,
  MEMBERSHIP_COPY,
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

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const ALL_COPY_STRINGS = collectStrings([
  SEO_COPY,
  HEADER_COPY,
  HERO_COPY,
  TOPICS_COPY,
  ASSESSMENT_COPY,
  MEMBERSHIP_COPY,
  FOUNDER_COPY,
  AUDIENCE_COPY,
  FAQ_COPY,
  FINAL_CTA_COPY,
  FOOTER_COPY,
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
  'seamless',
  'synergy',
  'transformative',
  "in today's fast-paced world",
  'without further ado',
  'take your business to the next level',
];

test('landing page copy contains zero banned AI-tell buzzwords or phrases', () => {
  const fullText = ALL_COPY_STRINGS.join('\n').toLowerCase();
  for (const banned of BANNED_AI_TELLS) {
    const pattern = new RegExp(
      `\\b${banned.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`,
      'i'
    );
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

test('hero and founder copy meet strict length, illustrative labeling, and first-person rules', () => {
  const heroSubWords = countWords(HERO_COPY.subheadline);
  assert.ok(
    heroSubWords >= 30 && heroSubWords <= 45,
    `Hero subheadline (${heroSubWords} words) must stay within 30-45 words`
  );
  assert.ok(
    /illustrative/i.test(HERO_COPY.workflowDemo.badge),
    'Hero workflow demo must be explicitly labeled illustrative'
  );
  assert.equal(HERO_COPY.workflowDemo.stages.length, 3);
  assert.equal(HERO_COPY.differentiators.length, 3);

  assert.ok(
    /\bI'm Donovin Sims\b/.test(FOUNDER_COPY.greeting),
    'Founder greeting should introduce Donovin in first person'
  );
  assert.ok(
    /\bI started this free community\b/.test(FOUNDER_COPY.story),
    'Founder story should speak directly in first person ("I")'
  );
  const founderStoryWords = countWords(FOUNDER_COPY.story);
  assert.ok(
    founderStoryWords >= 50 && founderStoryWords <= 75,
    `Founder story (${founderStoryWords} words) must stay within 50-75 words`
  );
});

test('topics section covers 6 concise operational problems without unsupported weekly hour-loss claims', () => {
  assert.equal(TOPICS_COPY.items.length, 6);
  const topicsText = collectStrings(TOPICS_COPY).join(' ');
  assert.equal(
    /~\d+\s*hrs|\b9\+\s*hours\b/i.test(topicsText),
    false,
    'Topics copy must not make unsupported typical weekly hour-loss assertions'
  );

  for (const item of TOPICS_COPY.items) {
    assert.equal(
      item.problemId,
      TOPIC_TO_PROBLEM_MAP[item.index],
      `Topic ${item.index} must map 1:1 to its assessment problem ID`
    );
    const words = countWords(item.description);
    assert.ok(
      words >= 15 && words <= 25,
      `Topic ${item.index} description (${words} words) must stay within 15-25 words`
    );
  }
});

test('membership previews carry explicit illustrative labels and honest Whop handoff details', () => {
  assert.equal(MEMBERSHIP_COPY.previews.length, 3);
  for (const preview of MEMBERSHIP_COPY.previews) {
    assert.ok(
      /illustrative/i.test(preview.badge),
      `Membership preview "${preview.title}" must carry an explicit illustrative badge`
    );
  }
  assert.equal(MEMBERSHIP_COPY.steps.length, 3);
  assert.ok(
    MEMBERSHIP_COPY.steps[0].title.includes('Clockout Local Business Owners'),
    'Whop onboarding must prepare visitors for the official Whop listing name'
  );
});

test('audience fit, CTAs, and 10 stable-ID FAQs preserve conversion and honesty invariants', () => {
  assert.ok(AUDIENCE_COPY.fitCriteria.length >= 4);
  assert.ok(AUDIENCE_COPY.notFitCriteria.length >= 3);

  assert.notEqual(HERO_COPY.primaryCtaLabel.toLowerCase(), 'sign up');
  assert.notEqual(HERO_COPY.primaryCtaLabel.toLowerCase(), 'learn more');
  assert.ok(HERO_COPY.frictionReducer.includes('$0'));
  assert.ok(HERO_COPY.frictionReducer.includes('Whop'));
  assert.ok(FINAL_CTA_COPY.frictionReducer.includes('$0'));

  assert.equal(FAQ_COPY.items.length, 10);
  const faqIds = FAQ_COPY.items.map((item) => item.id);
  assert.equal(new Set(faqIds).size, 10);
  for (const id of faqIds) {
    assert.ok(/^faq-[a-z0-9-]+$/.test(id), `Invalid FAQ anchor id "${id}"`);
  }
});
