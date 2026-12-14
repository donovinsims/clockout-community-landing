import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSESSMENT_FREQUENCIES,
  ASSESSMENT_MATURITIES,
  ASSESSMENT_PROBLEMS,
  ASSESSMENT_RESULT_CTA,
  INITIAL_ASSESSMENT_FLOW_STATE,
  TOPIC_TO_PROBLEM_MAP,
  buildAssessmentRecommendation,
  buildAssessmentStepperItems,
  resolveTopicToProblemId,
  transitionAssessmentState,
} from './bottleneck-assessment';

test('all 6 operational topics map 1:1 to distinct assessment problems', () => {
  const topicIndices = ['01', '02', '03', '04', '05', '06'] as const;
  const mappedIds = topicIndices.map((idx) => resolveTopicToProblemId(idx));

  assert.equal(mappedIds.includes(null), false);
  assert.equal(new Set(mappedIds).size, 6);
  assert.equal(ASSESSMENT_PROBLEMS.length, 6);

  for (const option of ASSESSMENT_PROBLEMS) {
    assert.equal(TOPIC_TO_PROBLEM_MAP[option.topicIndex], option.id);
  }
  assert.equal(resolveTopicToProblemId('99'), null);
});

test('recommendations vary meaningfully across process maturity and frequency without fake scores or guaranteed outcomes', () => {
  for (const problem of ASSESSMENT_PROBLEMS) {
    const adHocDaily = buildAssessmentRecommendation({
      problemId: problem.id,
      frequencyId: 'most_days',
      maturityId: 'ad_hoc',
    });
    const inconsistentWeekly = buildAssessmentRecommendation({
      problemId: problem.id,
      frequencyId: 'several_weekly',
      maturityId: 'inconsistent',
    });
    const consistentDaily = buildAssessmentRecommendation({
      problemId: problem.id,
      frequencyId: 'most_days',
      maturityId: 'consistent_slow',
    });
    const adHocOccasional = buildAssessmentRecommendation({
      problemId: problem.id,
      frequencyId: 'occasionally',
      maturityId: 'ad_hoc',
    });

    assert.notEqual(adHocDaily.processFix, inconsistentWeekly.processFix);
    assert.notEqual(inconsistentWeekly.processFix, consistentDaily.processFix);
    assert.notEqual(adHocDaily.aiAssist, consistentDaily.aiAssist);
    assert.notEqual(adHocDaily.firstStepToday, consistentDaily.firstStepToday);
    assert.notEqual(adHocDaily.priorityLevel, consistentDaily.priorityLevel);
    assert.notEqual(adHocDaily.priorityLevel, adHocOccasional.priorityLevel);
  }

  for (const problem of ASSESSMENT_PROBLEMS) {
    for (const freq of ASSESSMENT_FREQUENCIES) {
      for (const mat of ASSESSMENT_MATURITIES) {
        const rec = buildAssessmentRecommendation({
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
        });
        const fields = [
          rec.problemLabel,
          rec.priorityLevel,
          rec.prioritySummary,
          rec.processFix,
          rec.aiAssist,
          rec.firstStepToday,
          rec.communityNextStep,
          ...(rec.privacyNote ? [rec.privacyNote] : []),
        ];
        for (const text of fields) {
          assert.ok(text.trim().length > 10);
          assert.equal(
            text.includes('—'),
            false,
            `Found em-dash in recommendation text: "${text}"`
          );
          assert.equal(
            /\b\d{1,3}\/100\b|\bscore\b|\bROI\b/i.test(text),
            false,
            `Recommendation must not invent diagnostic scores or ROI claims: "${text}"`
          );
          assert.equal(
            /pay off right away|fast AI drafting win|Strong weekly time-saver/i.test(
              text
            ),
            false,
            `Recommendation must avoid guaranteed payoff phrasing: "${text}"`
          );
        }
      }
    }
  }
});

test('privacy-sensitive scenarios include explicit contextual privacy reminders', () => {
  const privacySensitiveProblems = [
    'missed_calls',
    'quiet_estimates',
    'evening_paperwork',
    'repeat_questions',
    'team_handoffs',
  ] as const;

  for (const problemId of privacySensitiveProblems) {
    const rec = buildAssessmentRecommendation({
      problemId,
      frequencyId: 'most_days',
      maturityId: 'inconsistent',
    });
    assert.ok(
      rec.privacyNote && /privacy/i.test(rec.privacyNote),
      `Expected contextual privacy note for scenario "${problemId}"`
    );
  }
});

test('maturity shortLabel accurately represents ad-hoc and inconsistent choices without saying Routine set', () => {
  const shortLabels = ASSESSMENT_MATURITIES.map((m) => m.shortLabel);
  assert.equal(shortLabels.includes('Routine set'), false);
  assert.deepEqual(shortLabels, [
    'No set routine',
    'Inconsistent routine',
    'Consistent, slow',
  ]);
});

test('transitionAssessmentState clears dependent answers when switching to a different problem and preserves them for the same problem', () => {
  let state = INITIAL_ASSESSMENT_FLOW_STATE;

  // Complete assessment for missed_calls
  state = transitionAssessmentState(state, {
    type: 'select_problem',
    problemId: 'missed_calls',
  });
  assert.deepEqual(state, {
    problemId: 'missed_calls',
    frequencyId: null,
    maturityId: null,
    activeStage: 2,
  });

  state = transitionAssessmentState(state, {
    type: 'select_frequency',
    frequencyId: 'most_days',
  });
  assert.equal(state.activeStage, 3);
  assert.equal(state.frequencyId, 'most_days');

  state = transitionAssessmentState(state, {
    type: 'select_maturity',
    maturityId: 'inconsistent',
  });
  assert.equal(state.activeStage, 'result');
  assert.equal(state.maturityId, 'inconsistent');

  // Re-selecting the SAME problem preserves completed answers and keeps result coherent
  const sameProblemState = transitionAssessmentState(state, {
    type: 'select_problem',
    problemId: 'missed_calls',
  });
  assert.deepEqual(sameProblemState, {
    problemId: 'missed_calls',
    frequencyId: 'most_days',
    maturityId: 'inconsistent',
    activeStage: 'result',
  });

  // Selecting a DIFFERENT problem resets frequencyId and maturityId and advances to Step 2
  const differentProblemState = transitionAssessmentState(state, {
    type: 'select_problem',
    problemId: 'evening_paperwork',
  });
  assert.deepEqual(differentProblemState, {
    problemId: 'evening_paperwork',
    frequencyId: null,
    maturityId: null,
    activeStage: 2,
  });
});

test('transitionAssessmentState preserves valid independent answers during frequency/maturity edits, back, breadcrumb jumps, and reset', () => {
  let state = transitionAssessmentState(INITIAL_ASSESSMENT_FLOW_STATE, {
    type: 'select_problem',
    problemId: 'quiet_estimates',
  });
  state = transitionAssessmentState(state, {
    type: 'select_frequency',
    frequencyId: 'most_days',
  });
  state = transitionAssessmentState(state, {
    type: 'select_maturity',
    maturityId: 'ad_hoc',
  });
  assert.equal(state.activeStage, 'result');

  // Jump via breadcrumb to Step 2 and edit frequency -> preserves maturity and returns to recalculated result
  state = transitionAssessmentState(state, { type: 'go_to_stage', stage: 2 });
  assert.equal(state.activeStage, 2);
  state = transitionAssessmentState(state, {
    type: 'select_frequency',
    frequencyId: 'occasionally',
  });
  assert.deepEqual(state, {
    problemId: 'quiet_estimates',
    frequencyId: 'occasionally',
    maturityId: 'ad_hoc',
    activeStage: 'result',
  });

  // Back walks result -> 3 -> 2 -> 1 cleanly without losing selections
  state = transitionAssessmentState(state, { type: 'back' });
  assert.equal(state.activeStage, 3);
  state = transitionAssessmentState(state, { type: 'back' });
  assert.equal(state.activeStage, 2);
  state = transitionAssessmentState(state, { type: 'back' });
  assert.equal(state.activeStage, 1);
  assert.equal(state.problemId, 'quiet_estimates');

  // Reset clears everything back to initial state
  state = transitionAssessmentState(state, { type: 'reset' });
  assert.deepEqual(state, INITIAL_ASSESSMENT_FLOW_STATE);

  // Guard: cannot jump to stage 2 or 3 when prerequisites are unset
  assert.equal(
    transitionAssessmentState(state, { type: 'go_to_stage', stage: 3 })
      .activeStage,
    1
  );
});

test('Back from result restores the exact selected maturity, frequency, and problem on every step (never drifting ad_hoc to inconsistent)', () => {
  for (const problem of ASSESSMENT_PROBLEMS) {
    for (const freq of ASSESSMENT_FREQUENCIES) {
      for (const mat of ASSESSMENT_MATURITIES) {
        let state = transitionAssessmentState(INITIAL_ASSESSMENT_FLOW_STATE, {
          type: 'select_problem',
          problemId: problem.id,
        });
        state = transitionAssessmentState(state, {
          type: 'select_frequency',
          frequencyId: freq.id,
        });
        state = transitionAssessmentState(state, {
          type: 'select_maturity',
          maturityId: mat.id,
        });
        assert.equal(state.activeStage, 'result');
        assert.equal(state.maturityId, mat.id);

        // Back to Step 3 restores exact maturityId (e.g. 'ad_hoc' -> 'No set routine', never 'inconsistent')
        const step3State = transitionAssessmentState(state, { type: 'back' });
        assert.deepEqual(step3State, {
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
          activeStage: 3,
        });

        // Back to Step 2 restores exact frequencyId
        const step2State = transitionAssessmentState(step3State, {
          type: 'back',
        });
        assert.deepEqual(step2State, {
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
          activeStage: 2,
        });

        // Back to Step 1 restores exact problemId
        const step1State = transitionAssessmentState(step2State, {
          type: 'back',
        });
        assert.deepEqual(step1State, {
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
          activeStage: 1,
        });
      }
    }
  }
});

test('buildAssessmentRecommendation produces deterministic output and identical result CTA across repeated runs', () => {
  for (const problem of ASSESSMENT_PROBLEMS) {
    for (const freq of ASSESSMENT_FREQUENCIES) {
      for (const mat of ASSESSMENT_MATURITIES) {
        const firstRun = buildAssessmentRecommendation({
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
        });
        const secondRun = buildAssessmentRecommendation({
          problemId: problem.id,
          frequencyId: freq.id,
          maturityId: mat.id,
        });

        assert.deepEqual(firstRun, secondRun);
        assert.equal(firstRun.ctaLabel, ASSESSMENT_RESULT_CTA.label);
        assert.equal(firstRun.ctaHref, ASSESSMENT_RESULT_CTA.href);
        assert.equal(firstRun.ctaLabel, 'See what is inside');
        assert.equal(firstRun.ctaHref, '#membership');
      }
    }
  }
});

test('buildAssessmentStepperItems keeps visible labels compact across all selections while exposing full selected summaries in ariaLabel', () => {
  // Zero-state: Step 1 active & unlocked, Steps 2 and 3 locked, fixed short labels
  const initialItems = buildAssessmentStepperItems(
    INITIAL_ASSESSMENT_FLOW_STATE
  );
  assert.deepEqual(
    initialItems.map((i) => i.label),
    ['Bottleneck', 'Frequency', 'Routine']
  );
  assert.deepEqual(
    initialItems.map((i) => ({
      isActive: i.isActive,
      isCompleted: i.isCompleted,
      isUnlocked: i.isUnlocked,
    })),
    [
      { isActive: true, isCompleted: false, isUnlocked: true },
      { isActive: false, isCompleted: false, isUnlocked: false },
      { isActive: false, isCompleted: false, isUnlocked: false },
    ]
  );

  // Answer Step 1 with the longest bottleneck label ("Re-typing repeat customer answers")
  let state = transitionAssessmentState(INITIAL_ASSESSMENT_FLOW_STATE, {
    type: 'select_problem',
    problemId: 'repeat_questions',
  });
  const step2Items = buildAssessmentStepperItems(state);
  assert.deepEqual(
    step2Items.map((i) => i.label),
    ['Bottleneck', 'Frequency', 'Routine']
  );
  assert.equal(step2Items[0].isCompleted, true);
  assert.equal(step2Items[0].isActive, false);
  assert.equal(
    step2Items[0].ariaLabel,
    'Step 1: Bottleneck, Re-typing repeat customer answers'
  );
  assert.equal(step2Items[1].isActive, true);
  assert.equal(step2Items[1].isUnlocked, true);
  assert.equal(step2Items[2].isUnlocked, false);

  // Answer Step 2 ("several_weekly") -> Step 3 unlocked & active
  state = transitionAssessmentState(state, {
    type: 'select_frequency',
    frequencyId: 'several_weekly',
  });
  const step3Items = buildAssessmentStepperItems(state);
  assert.deepEqual(
    step3Items.map((i) => i.label),
    ['Bottleneck', 'Frequency', 'Routine']
  );
  assert.equal(step3Items[0].isCompleted, true);
  assert.equal(step3Items[1].isCompleted, true);
  assert.equal(step3Items[1].ariaLabel, 'Step 2: Frequency, Several / week');
  assert.equal(step3Items[2].isActive, true);
  assert.equal(step3Items[2].isUnlocked, true);

  // Answer Step 3 ("ad_hoc") -> Result stage: all 3 steps completed & unlocked, none active
  state = transitionAssessmentState(state, {
    type: 'select_maturity',
    maturityId: 'ad_hoc',
  });
  const resultItems = buildAssessmentStepperItems(state);
  assert.deepEqual(
    resultItems.map((i) => i.label),
    ['Bottleneck', 'Frequency', 'Routine']
  );
  assert.deepEqual(
    resultItems.map((i) => ({
      isActive: i.isActive,
      isCompleted: i.isCompleted,
      isUnlocked: i.isUnlocked,
    })),
    [
      { isActive: false, isCompleted: true, isUnlocked: true },
      { isActive: false, isCompleted: true, isUnlocked: true },
      { isActive: false, isCompleted: true, isUnlocked: true },
    ]
  );
  assert.equal(resultItems[2].ariaLabel, 'Step 3: Routine, No set routine');
});

