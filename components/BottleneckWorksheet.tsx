'use client';

import { useState } from 'react';
import type {
  BottleneckQuestion,
  WorkedExampleEntry,
} from '@/lib/landing-copy';
import { ExerciseStep } from './ExerciseStep';

interface BottleneckWorksheetProps {
  title: string;
  subtitle: string;
  meta: string;
  questions: readonly BottleneckQuestion[];
  workedExampleTitle: string;
  workedExample: readonly WorkedExampleEntry[];
  workedExampleTakeaway: string;
}

export function BottleneckWorksheet({
  title,
  subtitle,
  meta,
  questions,
  workedExampleTitle,
  workedExample,
  workedExampleTakeaway,
}: BottleneckWorksheetProps) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [pinnedStep, setPinnedStep] = useState<number | null>(null);

  const activeStep = hoveredStep ?? pinnedStep;

  const handleToggle = (idx: number) => {
    setPinnedStep((prev) => {
      const next = prev === idx ? null : idx;
      if (next === null) {
        setHoveredStep(null);
      }
      return next;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && (hoveredStep !== null || pinnedStep !== null)) {
      setHoveredStep(null);
      setPinnedStep(null);
    }
  };

  return (
    <div
      onMouseLeave={() => setHoveredStep(null)}
      onKeyDown={handleKeyDown}
      className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:mt-12 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <div>
          <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
            {title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
            {subtitle}
          </p>
        </div>
        <p className="text-[0.8125rem] font-medium whitespace-nowrap text-[var(--text-tertiary)]">
          {meta}
        </p>
      </div>

      <ol className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-3 lg:gap-8">
        {questions.map((item, idx) => (
          <ExerciseStep
            key={item.stepNumber}
            stepNumber={item.stepNumber}
            question={item.question}
            guidance={item.guidance}
            isActive={activeStep === idx}
            isPinned={pinnedStep === idx}
            onHover={() => setHoveredStep(idx)}
            onToggle={() => handleToggle(idx)}
          />
        ))}
      </ol>

      <div className="mt-7 border-t border-[var(--border-subtle)] pt-5 sm:mt-8 sm:pt-6">
        <p className="text-[0.8125rem] font-semibold text-[var(--text-primary)]">
          {workedExampleTitle}
        </p>
        <dl className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
          {workedExample.map((entry, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={entry.label}
                data-active={isActive ? 'true' : 'false'}
                onMouseEnter={() => setHoveredStep(idx)}
                className="worksheet-example-item py-1.5 pr-2"
              >
                <dt
                  className={`text-[0.8125rem] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--action-primary)]'
                      : 'text-[var(--text-tertiary)]'
                  }`}
                >
                  {entry.label}
                </dt>
                <dd className="mt-1 text-[0.9375rem] leading-[1.58] text-[var(--text-primary)] text-pretty">
                  {entry.value}
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="mt-5 text-[0.875rem] font-medium leading-[1.58] text-[var(--text-secondary)]">
          {workedExampleTakeaway}
        </p>
      </div>
    </div>
  );
}
