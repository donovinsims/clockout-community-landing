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

test('header copy preserves 5 section anchors and omits removed mobile jump nav copy', () => {
  assert.equal('mobileJumpLabel' in HEADER_COPY, false);
  assert.deepEqual(
    HEADER_COPY.navLinks.map((link) => link.href),
    ['#topics', '#inside', '#membership', '#who-its-for', '#faq']
  );
});

test('hero and founder copy meet concise direct-response, illustrative labeling, and first-person rules', () => {
  const headlineWords = countWords(HERO_COPY.headline);
  assert.ok(
    headlineWords >= 6 && headlineWords <= 14,
    `Hero headline (${headlineWords} words) must stay concise (6-14 words)`
  );
  const heroSubWords = countWords(HERO_COPY.subheadline);
  assert.ok(
    heroSubWords >= 24 && heroSubWords <= 42,
    `Hero subheadline (${heroSubWords} words) must stay within 24-42 words`
  );
  assert.ok(
    /illustrative/i.test(HERO_COPY.workflowDemo.badge),
    'Hero workflow demo must be explicitly labeled illustrative'
  );
  assert.equal(HERO_COPY.workflowDemo.processStage.fields.length, 4);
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
    founderStoryWords >= 48 && founderStoryWords <= 75,
    `Founder story (${founderStoryWords} words) must stay within 48-75 words`
  );
});

test('topics section covers 6 concise operational problems without unsupported claims', () => {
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

test('membership artifacts carry explicit illustrative labels and honest Whop handoff details', () => {
  const artifacts = [
    MEMBERSHIP_COPY.checklistArtifact,
    MEMBERSHIP_COPY.promptArtifact,
    MEMBERSHIP_COPY.decisionArtifact,
  ];
  for (const artifact of artifacts) {
    assert.ok(
      /illustrative/i.test(artifact.badge),
      `Membership artifact "${artifact.title}" must carry an explicit illustrative badge`
    );
  }
  assert.ok(MEMBERSHIP_COPY.checklistArtifact.items.length >= 3);
  assert.equal(MEMBERSHIP_COPY.decisionArtifact.criteria.length, 3);
  assert.equal(MEMBERSHIP_COPY.steps.length, 3);
  assert.ok(
    MEMBERSHIP_COPY.steps[0].title.includes('Clockout Local Business Owners'),
    'Whop onboarding must prepare visitors for the official Whop listing name'
  );
  assert.ok(
    /building this in the open/i.test(MEMBERSHIP_COPY.foundingNote) &&
      /early members/i.test(MEMBERSHIP_COPY.foundingNote),
    'Membership section should include honest founding-stage disclosure'
  );
  assert.equal(
    /founding spots|limited spots|\b\d+\s+members\b/i.test(
      MEMBERSHIP_COPY.foundingNote
    ),
    false,
    'Founding-stage note must not invent member counts or scarcity framing'
  );
});

test('audited unsupported or adversarial marketing claims (Claims A-E) remain absent', () => {
  const fullText = ALL_COPY_STRINGS.join('\n');

  // Claim A: unsupported member-behavior quantifier
  assert.equal(/most members simply use/i.test(fullText), false);
  // Claim B: overly absolute technical skill guarantee
  assert.equal(
    /have every skill needed|every technical skill required/i.test(fullText),
    false
  );
  // Claim C: sweeping attack on software products
  assert.equal(/overpriced wrappers/i.test(fullText), false);
  // Claim D: adversarial generalization about YouTube educators
  assert.equal(/never dispatched a crew/i.test(fullText), false);
  // Claim E: unverified automatic removal claim
  assert.equal(/are removed when spotted/i.test(fullText), false);
});

test('visible non-FAQ marketing copy preserves the <= 1,180-word conciseness benchmark', () => {
  const {
    noscriptHeading: _noscriptHeading,
    noscriptIntro: _noscriptIntro,
    noscriptSteps: _noscriptSteps,
    step2Legend: _step2,
    step3Legend: _step3,
    resultEyebrow: _resEyebrow,
    processHeading: _procHeading,
    aiHeading: _aiHeading,
    todayHeading: _todayHeading,
    communityHeading: _commHeading,
    ...defaultVisibleAssessmentCopy
  } = ASSESSMENT_COPY;

  const visibleHeaderLabels: string[] = [
    ...HEADER_COPY.navLinks.map((l) => l.label),
    HEADER_COPY.ctaLabel,
  ];
  const { founderSignal, ...restHero } = HERO_COPY;
  const visibleTopics = {
    heading: TOPICS_COPY.heading,
    intro: TOPICS_COPY.intro,
    items: TOPICS_COPY.items.map(({ problemId: _pid, ...visible }) => visible),
  };

  const nonFaqVisibleText = collectStrings([
    visibleHeaderLabels,
    restHero,
    founderSignal.line,
    founderSignal.linkLabel,
    visibleTopics,
    defaultVisibleAssessmentCopy,
    MEMBERSHIP_COPY,
    FOUNDER_COPY,
    AUDIENCE_COPY,
    FINAL_CTA_COPY,
    FOOTER_COPY,
  ]).join(' ');

  const totalNonFaqWords = countWords(nonFaqVisibleText);
  assert.ok(
    totalNonFaqWords <= 1180,
    `Expected visible non-FAQ marketing copy (${totalNonFaqWords} words) to remain <= 1,180 words`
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

  const freeCatchFaq = FAQ_COPY.items.find(
    (item) => item.id === 'faq-free-catch'
  );
  assert.ok(freeCatchFaq, 'Expected faq-free-catch item');
  assert.equal(
    /businesses hire us when/i.test(freeCatchFaq.answer),
    false,
    'faq-free-catch should offer consulting without implying an active client roster'
  );
  assert.ok(
    /can hire Clockout/i.test(freeCatchFaq.answer) &&
      freeCatchFaq.answer.includes('Hiring Clockout is never required.'),
    'faq-free-catch should keep consulting optional and preserve "Hiring Clockout is never required."'
  );
});
