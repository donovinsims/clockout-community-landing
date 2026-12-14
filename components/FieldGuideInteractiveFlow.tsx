'use client';

import { useState } from 'react';
import type {
  AssessmentFrequencyId,
  AssessmentMaturityId,
  AssessmentProblemId,
} from '@/lib/bottleneck-assessment';
import {
  BottleneckAssessment,
  type AssessmentStage,
} from './BottleneckAssessment';
import { TopicsSection } from './TopicsSection';

export function FieldGuideInteractiveFlow() {
  const [problemId, setProblemId] = useState<AssessmentProblemId | null>(null);
  const [frequencyId, setFrequencyId] = useState<AssessmentFrequencyId | null>(
    null
  );
  const [maturityId, setMaturityId] = useState<AssessmentMaturityId | null>(
    null
  );
  const [activeStage, setActiveStage] = useState<AssessmentStage>(1);
  const [focusTrigger, setFocusTrigger] = useState<number>(0);

  const advanceFocus = () => {
    setFocusTrigger((n) => n + 1);
  };

  const scrollToAssessment = () => {
    const target = document.getElementById('inside');
    if (!target) return;
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleSelectFromTopicCard = (id: AssessmentProblemId) => {
    setProblemId(id);
    if (frequencyId && maturityId) {
      setActiveStage('result');
    } else if (frequencyId) {
      setActiveStage(3);
    } else {
      setActiveStage(2);
    }
    scrollToAssessment();
    advanceFocus();
  };

  const handleSelectProblemInStep1 = (id: AssessmentProblemId) => {
    setProblemId(id);
    if (frequencyId && maturityId) {
      setActiveStage('result');
    } else {
      setActiveStage(2);
    }
    advanceFocus();
  };

  const handleSelectFrequency = (id: AssessmentFrequencyId) => {
    setFrequencyId(id);
    if (maturityId) {
      setActiveStage('result');
    } else {
      setActiveStage(3);
    }
    advanceFocus();
  };

  const handleSelectMaturity = (id: AssessmentMaturityId) => {
    setMaturityId(id);
    setActiveStage('result');
    advanceFocus();
  };

  const handleGoToStage = (stage: 1 | 2 | 3) => {
    setActiveStage(stage);
    advanceFocus();
  };

  const handleBack = () => {
    if (activeStage === 'result') {
      setActiveStage(3);
    } else if (activeStage === 3) {
      setActiveStage(2);
    } else {
      setActiveStage(1);
    }
    advanceFocus();
  };

  const handleReset = () => {
    setProblemId(null);
    setFrequencyId(null);
    setMaturityId(null);
    setActiveStage(1);
    advanceFocus();
  };

  return (
    <>
      <TopicsSection
        selectedProblemId={problemId}
        onSelectProblem={handleSelectFromTopicCard}
      />

      <BottleneckAssessment
        activeStage={activeStage}
        problemId={problemId}
        frequencyId={frequencyId}
        maturityId={maturityId}
        focusTrigger={focusTrigger}
        onSelectProblem={handleSelectProblemInStep1}
        onSelectFrequency={handleSelectFrequency}
        onSelectMaturity={handleSelectMaturity}
        onGoToStage={handleGoToStage}
        onBack={handleBack}
        onReset={handleReset}
      />
    </>
  );
}
