import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ASSESSMENT_FREQUENCIES,
  ASSESSMENT_MATURITIES,
  ASSESSMENT_PROBLEMS,
  TOPIC_TO_PROBLEM_MAP,
  buildAssessmentRecommendation,
  resolveTopicToProblemId,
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

test('recommendations vary meaningfully across process maturity and frequency without fake scores', () => {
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

  // Sweep all 54 combinations for zero em-dashes, zero fake diagnostic scores, and non-empty fields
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
        }
      }
    }
  }
});
