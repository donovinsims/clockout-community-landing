'use client';

import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import {
  ASSESSMENT_FREQUENCIES,
  ASSESSMENT_MATURITIES,
  ASSESSMENT_PROBLEMS,
  buildAssessmentRecommendation,
  type AssessmentFrequencyId,
  type AssessmentMaturityId,
  type AssessmentProblemId,
  type AssessmentStage,
} from '@/lib/bottleneck-assessment';
import { ASSESSMENT_COPY } from '@/lib/landing-copy';
import { EditorialReveal } from './EditorialReveal';
import { SectionContainer } from './SectionContainer';

export interface AssessmentFocusRequest {
  seq: number;
  scrollToSection: boolean;
}

interface BottleneckAssessmentProps {
  activeStage: AssessmentStage;
  problemId: AssessmentProblemId | null;
  frequencyId: AssessmentFrequencyId | null;
  maturityId: AssessmentMaturityId | null;
  focusRequest: AssessmentFocusRequest;
  onSelectProblem: (id: AssessmentProblemId) => void;
  onSelectFrequency: (id: AssessmentFrequencyId) => void;
  onSelectMaturity: (id: AssessmentMaturityId) => void;
  onGoToStage: (stage: 1 | 2 | 3) => void;
  onBack: () => void;
  onReset: () => void;
}

export function BottleneckAssessment({
  activeStage,
  problemId,
  frequencyId,
  maturityId,
  focusRequest,
  onSelectProblem,
  onSelectFrequency,
  onSelectMaturity,
  onGoToStage,
  onBack,
  onReset,
}: BottleneckAssessmentProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const stageHeadingRef = useRef<HTMLDivElement | null>(null);
  const previousFocusSeqRef = useRef<number>(0);

  useEffect(() => {
    if (
      focusRequest.seq === 0 ||
      focusRequest.seq === previousFocusSeqRef.current
    ) {
      return;
    }
    previousFocusSeqRef.current = focusRequest.seq;

    // Focus with preventScroll first so subsequent scroll alignment is never interrupted
    stageHeadingRef.current?.focus({ preventScroll: true });

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const topClearance = isMobile ? 16 : 84;

    if (focusRequest.scrollToSection) {
      if (isMobile && cardRef.current) {
        const cardRect = cardRef.current.getBoundingClientRect();
        window.scrollBy({
          top: cardRect.top - topClearance,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
        return;
      }
      if (sectionRef.current) {
        sectionRef.current.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }
    }

    const stageEl = stageHeadingRef.current;
    const cardEl = cardRef.current;
    if (stageEl) {
      const stageRect = stageEl.getBoundingClientRect();
      if (stageRect.top < topClearance) {
        if (isMobile && cardEl) {
          const cardRect = cardEl.getBoundingClientRect();
          window.scrollBy({
            top: cardRect.top - topClearance,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        } else {
          sectionRef.current?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
        return;
      }
    }

    // On mobile, ensure interactive controls (choices + Back button) at the bottom of the card
    // sit clear above the fixed bottom StickyMobileCta without scrolling the top of the card offscreen.
    if (isMobile && cardEl) {
      const stickyBar = document.querySelector<HTMLElement>('.sticky-cta-bar');
      const stickyAllowance = (stickyBar?.offsetHeight ?? 72) + 16;
      const usableBottom = window.innerHeight - stickyAllowance;
      const cardRect = cardEl.getBoundingClientRect();

      if (cardRect.bottom > usableBottom && cardRect.top > topClearance) {
        const delta = Math.min(
          cardRect.bottom - usableBottom,
          cardRect.top - topClearance
        );
        if (delta > 0) {
          window.scrollBy({
            top: delta,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
      }
    }
  }, [focusRequest]);

  const selectedProblem =
    ASSESSMENT_PROBLEMS.find((p) => p.id === problemId) ?? null;
  const selectedFrequency =
    ASSESSMENT_FREQUENCIES.find((f) => f.id === frequencyId) ?? null;
  const selectedMaturity =
    ASSESSMENT_MATURITIES.find((m) => m.id === maturityId) ?? null;

  const recommendation =
    problemId && frequencyId && maturityId
      ? buildAssessmentRecommendation({
          problemId,
          frequencyId,
          maturityId,
        })
      : null;

  const hasAnySelection =
    problemId !== null || frequencyId !== null || maturityId !== null;

  return (
    <section
      ref={sectionRef}
      id="inside"
      aria-labelledby="assessment-heading"
      className="scroll-mt-8 bg-[var(--surface-page)] pt-14 pb-24 sm:pt-18 sm:pb-24 md:scroll-mt-20 md:py-18 lg:py-22"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <h2
            id="assessment-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            {ASSESSMENT_COPY.heading}
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.03125rem]">
            {ASSESSMENT_COPY.intro}
          </p>
        </EditorialReveal>

        <div
          ref={cardRef}
          className="mt-8 rounded-2xl border border-[var(--border-default)] bg-[var(--surface-subtle)] p-5 sm:mt-10 sm:p-7 lg:p-8"
        >
          {/* No-JavaScript fallback placed prominently at top of utility when scripting is disabled */}
          <noscript>
            <div className="mb-6 rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 sm:p-5">
              <p className="text-[0.9375rem] font-semibold text-[var(--text-primary)]">
                {ASSESSMENT_COPY.noscriptHeading}
              </p>
              <p className="mt-1.5 text-[0.875rem] leading-[1.58] text-[var(--text-secondary)]">
                {ASSESSMENT_COPY.noscriptIntro}
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[0.875rem] leading-[1.58] text-[var(--text-primary)]">
                {ASSESSMENT_COPY.noscriptSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-3 text-[0.84375rem]">
                <a
                  href="#membership"
                  className="font-semibold text-[var(--action-primary)] underline underline-offset-4"
                >
                  Continue to what is inside the free community
                </a>
              </p>
            </div>
          </noscript>

          {/* Top progress & editable breadcrumb bar */}
          <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <ol
              aria-label="Assessment progress"
              className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.8125rem]"
            >
              <li>
                <button
                  type="button"
                  onClick={() => onGoToStage(1)}
                  aria-current={activeStage === 1 ? 'step' : undefined}
                  className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
                    activeStage === 1
                      ? 'bg-[var(--surface-card)] font-semibold text-[var(--action-primary)] outline outline-1 outline-[var(--border-default)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="tabular-nums">1.</span>
                  <span>
                    {selectedProblem ? selectedProblem.shortLabel : 'Bottleneck'}
                  </span>
                </button>
              </li>
              <li aria-hidden="true" className="text-[var(--text-tertiary)]">
                /
              </li>
              <li>
                <button
                  type="button"
                  disabled={!problemId}
                  onClick={() => problemId && onGoToStage(2)}
                  aria-current={activeStage === 2 ? 'step' : undefined}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
                    activeStage === 2
                      ? 'bg-[var(--surface-card)] font-semibold text-[var(--action-primary)] outline outline-1 outline-[var(--border-default)]'
                      : problemId
                        ? 'cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        : 'cursor-not-allowed text-[var(--text-tertiary)] opacity-60'
                  }`}
                >
                  <span className="tabular-nums">2.</span>
                  <span>
                    {selectedFrequency ? selectedFrequency.shortLabel : 'Frequency'}
                  </span>
                </button>
              </li>
              <li aria-hidden="true" className="text-[var(--text-tertiary)]">
                /
              </li>
              <li>
                <button
                  type="button"
                  disabled={!problemId || !frequencyId}
                  onClick={() => problemId && frequencyId && onGoToStage(3)}
                  aria-current={activeStage === 3 ? 'step' : undefined}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2 py-1 font-medium whitespace-nowrap shrink-0 ${
                    activeStage === 3
                      ? 'bg-[var(--surface-card)] font-semibold text-[var(--action-primary)] outline outline-1 outline-[var(--border-default)]'
                      : problemId && frequencyId
                        ? 'cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        : 'cursor-not-allowed text-[var(--text-tertiary)] opacity-60'
                  }`}
                >
                  <span className="tabular-nums">3.</span>
                  <span>
                    {selectedMaturity
                      ? selectedMaturity.shortLabel
                      : 'Current routine'}
                  </span>
                </button>
              </li>
            </ol>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-[0.78125rem] font-medium whitespace-nowrap text-[var(--text-tertiary)]">
                {ASSESSMENT_COPY.meta}
              </p>
              {hasAnySelection && (
                <button
                  type="button"
                  onClick={onReset}
                  className="link-press-subtle inline-flex min-h-[36px] scroll-mb-24 cursor-pointer items-center gap-1.5 rounded-md px-2 text-[0.8125rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] underline decoration-[var(--border-default)] underline-offset-4 hover:text-[var(--text-primary)] md:scroll-mb-8"
                >
                  <RotateCcw
                    size={13}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span>{ASSESSMENT_COPY.resetLabel}</span>
                </button>
              )}
            </div>
          </div>

          {/* Focus target wrapper when transitioning steps or arriving from Section 2 */}
          <div
            ref={stageHeadingRef}
            tabIndex={-1}
            className="mt-5 focus:outline-none sm:mt-6"
          >
            {activeStage === 1 && (
              <fieldset key="stage-1">
                <legend className="font-display text-[1.25rem] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.4375rem]">
                  {ASSESSMENT_COPY.step1Legend}
                </legend>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ASSESSMENT_PROBLEMS.map((option) => {
                    const isSelected = problemId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => onSelectProblem(option.id)}
                        className="assessment-choice flex min-h-[68px] scroll-mb-24 cursor-pointer flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 text-left md:scroll-mb-8"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[0.9375rem] font-semibold leading-snug text-[var(--text-primary)]">
                            <span className="mr-1.5 tabular-nums text-[var(--action-primary)]">
                              {option.topicIndex}.
                            </span>
                            {option.shortLabel}
                          </span>
                          {isSelected && (
                            <Check
                              size={16}
                              strokeWidth={2.25}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--action-primary)]"
                            />
                          )}
                        </div>
                        <span className="mt-1.5 text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                          {option.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {activeStage === 2 && (
              <fieldset key="stage-2">
                <legend className="font-display text-[1.25rem] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.4375rem]">
                  {ASSESSMENT_COPY.step2Legend}
                </legend>
                {selectedProblem && (
                  <p className="mt-1.5 text-[0.875rem] text-[var(--text-secondary)]">
                    Selected bottleneck:{' '}
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {selectedProblem.shortLabel}
                    </strong>
                  </p>
                )}

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ASSESSMENT_FREQUENCIES.map((option) => {
                    const isSelected = frequencyId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => onSelectFrequency(option.id)}
                        className="assessment-choice flex min-h-[72px] scroll-mb-24 cursor-pointer flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 text-left md:scroll-mb-8"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[0.96875rem] font-semibold leading-snug text-[var(--text-primary)]">
                            {option.label}
                          </span>
                          {isSelected && (
                            <Check
                              size={16}
                              strokeWidth={2.25}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--action-primary)]"
                            />
                          )}
                        </div>
                        <span className="mt-1.5 text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                          {option.helper}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={onBack}
                    className="link-press-subtle inline-flex min-h-[40px] scroll-mb-24 cursor-pointer items-center gap-1.5 rounded-md text-[0.875rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:scroll-mb-8"
                  >
                    <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{ASSESSMENT_COPY.backLabel}</span>
                  </button>
                </div>
              </fieldset>
            )}

            {activeStage === 3 && (
              <fieldset key="stage-3">
                <legend className="font-display text-[1.25rem] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.4375rem]">
                  {ASSESSMENT_COPY.step3Legend}
                </legend>
                {selectedProblem && selectedFrequency && (
                  <p className="mt-1.5 text-[0.875rem] text-[var(--text-secondary)]">
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {selectedProblem.shortLabel}
                    </strong>{' '}
                    <span aria-hidden="true">·</span> {selectedFrequency.label}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ASSESSMENT_MATURITIES.map((option) => {
                    const isSelected = maturityId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        data-selected={isSelected ? 'true' : 'false'}
                        onClick={() => onSelectMaturity(option.id)}
                        className="assessment-choice flex min-h-[82px] scroll-mb-24 cursor-pointer flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 text-left md:scroll-mb-8"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[0.96875rem] font-semibold leading-snug text-[var(--text-primary)]">
                            {option.label}
                          </span>
                          {isSelected && (
                            <Check
                              size={16}
                              strokeWidth={2.25}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--action-primary)]"
                            />
                          )}
                        </div>
                        <span className="mt-1.5 text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                          {option.helper}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={onBack}
                    className="link-press-subtle inline-flex min-h-[40px] scroll-mb-24 cursor-pointer items-center gap-1.5 rounded-md text-[0.875rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:scroll-mb-8"
                  >
                    <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{ASSESSMENT_COPY.backLabel}</span>
                  </button>
                </div>
              </fieldset>
            )}

            {activeStage === 'result' && recommendation && (
              <div key="stage-result" role="status" aria-live="polite" className="pt-1">
                <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="text-[0.78125rem] font-semibold text-[var(--action-primary)]">
                      {ASSESSMENT_COPY.resultEyebrow} ·{' '}
                      {recommendation.priorityLevel}
                    </p>
                    <h3 className="font-display mt-1 text-[1.3125rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.5rem]">
                      {recommendation.problemLabel}
                    </h3>
                  </div>

                  {selectedFrequency && selectedMaturity && (
                    <p className="text-[0.8125rem] font-medium text-[var(--text-tertiary)]">
                      {selectedFrequency.label} · {selectedMaturity.shortLabel}
                    </p>
                  )}
                </div>

                <p className="mt-4 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                  {recommendation.prioritySummary}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-5 border-t border-[var(--border-subtle)] pt-5 lg:grid-cols-3 lg:gap-7">
                  <div>
                    <dt className="text-[0.84375rem] font-semibold text-[var(--text-primary)]">
                      {ASSESSMENT_COPY.processHeading}
                    </dt>
                    <dd className="mt-1.5 text-[0.90625rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                      {recommendation.processFix}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[0.84375rem] font-semibold text-[var(--text-primary)]">
                      {ASSESSMENT_COPY.aiHeading}
                    </dt>
                    <dd className="mt-1.5 text-[0.90625rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                      {recommendation.aiAssist}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[0.84375rem] font-semibold text-[var(--text-primary)]">
                      {ASSESSMENT_COPY.todayHeading}
                    </dt>
                    <dd className="mt-1.5 text-[0.90625rem] leading-[1.58] text-[var(--text-primary)] text-pretty">
                      {recommendation.firstStepToday}
                    </dd>
                  </div>
                </dl>

                {recommendation.privacyNote && (
                  <p className="mt-4 rounded-lg bg-[var(--surface-card)] px-3.5 py-2.5 text-[0.8125rem] leading-[1.52] text-[var(--text-secondary)]">
                    {recommendation.privacyNote}
                  </p>
                )}

                <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[60ch] text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] text-pretty">
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {ASSESSMENT_COPY.communityHeading}:
                    </strong>{' '}
                    {recommendation.communityNextStep}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={onBack}
                      className="link-press-subtle inline-flex min-h-[40px] scroll-mb-24 cursor-pointer items-center gap-1.5 rounded-md text-[0.84375rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:scroll-mb-8"
                    >
                      <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{ASSESSMENT_COPY.backLabel}</span>
                    </button>

                    <a
                      href={recommendation.ctaHref}
                      className="group cta-tactile inline-flex min-h-[40px] scroll-mb-24 items-center gap-1.5 rounded-sm text-[0.875rem] font-semibold whitespace-nowrap shrink-0 text-[var(--action-primary)] underline decoration-[var(--border-active)] underline-offset-4 hover:decoration-[var(--action-primary)] md:scroll-mb-8"
                    >
                      <span>{recommendation.ctaLabel}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="cta-arrow-right shrink-0"
                      />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
