'use client';

import { useReducer, useState } from 'react';
import {
  INITIAL_ASSESSMENT_FLOW_STATE,
  transitionAssessmentState,
  type AssessmentFrequencyId,
  type AssessmentMaturityId,
  type AssessmentProblemId,
} from '@/lib/bottleneck-assessment';
import {
  BottleneckAssessment,
  type AssessmentFocusRequest,
} from './BottleneckAssessment';
import { TopicsSection } from './TopicsSection';

export function FieldGuideInteractiveFlow() {
  const [flowState, dispatch] = useReducer(
    transitionAssessmentState,
    INITIAL_ASSESSMENT_FLOW_STATE
  );
  const [focusRequest, setFocusRequest] = useState<AssessmentFocusRequest>({
    seq: 0,
    scrollToSection: false,
  });

  const requestFocus = (scrollToSection: boolean) => {
    setFocusRequest((prev) => ({
      seq: prev.seq + 1,
      scrollToSection,
    }));
  };

  const handleSelectFromTopicCard = (problemId: AssessmentProblemId) => {
    dispatch({ type: 'select_problem', problemId });
    requestFocus(true);
  };

  const handleSelectProblemInAssessment = (problemId: AssessmentProblemId) => {
    dispatch({ type: 'select_problem', problemId });
    requestFocus(false);
  };

  const handleSelectFrequency = (frequencyId: AssessmentFrequencyId) => {
    dispatch({ type: 'select_frequency', frequencyId });
    requestFocus(false);
  };

  const handleSelectMaturity = (maturityId: AssessmentMaturityId) => {
    dispatch({ type: 'select_maturity', maturityId });
    requestFocus(false);
  };

  const handleGoToStage = (stage: 1 | 2 | 3) => {
    dispatch({ type: 'go_to_stage', stage });
    requestFocus(false);
  };

  const handleBack = () => {
    dispatch({ type: 'back' });
    requestFocus(false);
  };

  const handleReset = () => {
    dispatch({ type: 'reset' });
    requestFocus(false);
  };

  return (
    <>
      <TopicsSection
        selectedProblemId={flowState.problemId}
        onSelectProblem={handleSelectFromTopicCard}
      />

      <BottleneckAssessment
        activeStage={flowState.activeStage}
        problemId={flowState.problemId}
        frequencyId={flowState.frequencyId}
        maturityId={flowState.maturityId}
        focusRequest={focusRequest}
        onSelectProblem={handleSelectProblemInAssessment}
        onSelectFrequency={handleSelectFrequency}
        onSelectMaturity={handleSelectMaturity}
        onGoToStage={handleGoToStage}
        onBack={handleBack}
        onReset={handleReset}
      />
    </>
  );
}
