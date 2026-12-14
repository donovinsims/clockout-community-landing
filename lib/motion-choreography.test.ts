import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MOTION_BUDGET_MS,
  computeNonUniformStaggerMs,
  resolveActiveSectionId,
  resolveFaqDisclosureAction,
} from './motion-choreography';

test('computeNonUniformStaggerMs handles empty and single-item groups cleanly', () => {
  assert.deepEqual(computeNonUniformStaggerMs(0), []);
  assert.deepEqual(computeNonUniformStaggerMs(1), [0]);
});

test('computeNonUniformStaggerMs produces shrinking gaps and stays within total budget', () => {
  const sixTopics = computeNonUniformStaggerMs(6, {
    baseGapMs: 40,
    minGapMs: 20,
    maxTotalMs: 200,
  });

  assert.equal(sixTopics.length, 6);
  assert.equal(sixTopics[0], 0);
  assert.ok(
    sixTopics[sixTopics.length - 1] <= 200,
    `Expected last topic delay (${sixTopics[sixTopics.length - 1]}ms) <= 200ms`
  );

  // Verify monotonic increase and non-increasing gap progression (organic wave)
  const gaps: number[] = [];
  for (let i = 1; i < sixTopics.length; i++) {
    const gap = sixTopics[i] - sixTopics[i - 1];
    assert.ok(gap > 0, `Gap at index ${i} must be positive`);
    gaps.push(gap);
  }
  assert.ok(
    gaps[0] >= gaps[gaps.length - 1],
    `First gap (${gaps[0]}ms) should be >= last gap (${gaps[gaps.length - 1]}ms)`
  );
});

test('computeNonUniformStaggerMs caps long groups inside maxGroupStagger budget', () => {
  const longGroup = computeNonUniformStaggerMs(12, {
    baseGapMs: 50,
    minGapMs: 20,
    maxTotalMs: MOTION_BUDGET_MS.maxGroupStagger,
  });
  assert.equal(longGroup.length, 12);
  assert.ok(
    longGroup[longGroup.length - 1] <= MOTION_BUDGET_MS.maxGroupStagger,
    'Total stagger must stay capped under maxGroupStagger'
  );
});

test('resolveFaqDisclosureAction preserves native reduced-motion and interruptible disclosure states', () => {
  assert.equal(
    resolveFaqDisclosureAction({ open: false, expanded: false, reducedMotion: true }),
    'native'
  );
  assert.equal(
    resolveFaqDisclosureAction({ open: true, expanded: true, reducedMotion: true }),
    'native'
  );
  assert.equal(
    resolveFaqDisclosureAction({ open: false, expanded: false, reducedMotion: false }),
    'open-from-closed'
  );
  assert.equal(
    resolveFaqDisclosureAction({ open: true, expanded: false, reducedMotion: false }),
    'resume-open'
  );
  assert.equal(
    resolveFaqDisclosureAction({ open: true, expanded: true, reducedMotion: false }),
    'close'
  );
});

test('resolveActiveSectionId returns null above sections and tracks active section cleanly', () => {
  const sections = [
    { id: 'topics', top: 640, bottom: 1400 },
    { id: 'inside', top: 1400, bottom: 2300 },
    { id: 'who-its-for', top: 2300, bottom: 3000 },
    { id: 'faq', top: 3000, bottom: 3900 },
  ];

  // Still in hero (trigger line 220px is above #topics at 640px)
  assert.equal(resolveActiveSectionId(sections, 220), null);

  // Scrolled into #topics
  assert.equal(
    resolveActiveSectionId(
      sections.map((s) => ({ ...s, top: s.top - 500, bottom: s.bottom - 500 })),
      220
    ),
    'topics'
  );

  // Scrolled into #inside
  assert.equal(
    resolveActiveSectionId(
      sections.map((s) => ({ ...s, top: s.top - 1300, bottom: s.bottom - 1300 })),
      220
    ),
    'inside'
  );

  // Scrolled into #faq
  assert.equal(
    resolveActiveSectionId(
      sections.map((s) => ({ ...s, top: s.top - 2950, bottom: s.bottom - 2950 })),
      220
    ),
    'faq'
  );
});
