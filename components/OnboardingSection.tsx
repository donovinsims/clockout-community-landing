import { Check } from 'lucide-react';
import { ONBOARDING_COPY } from '@/lib/landing-copy';
import { computeNonUniformStaggerMs } from '@/lib/motion-choreography';
import { BottleneckWorksheet } from './BottleneckWorksheet';
import { EditorialReveal, EditorialRevealGroup } from './EditorialReveal';
import { JoinCommunityLink } from './JoinCommunityLink';
import { OnboardingStep } from './OnboardingStep';
import { SectionContainer } from './SectionContainer';

const TIMELINE_STAGGER_DELAYS = computeNonUniformStaggerMs(
  ONBOARDING_COPY.steps.length,
  { baseGapMs: 60, minGapMs: 50, maxTotalMs: 120 }
);

export function OnboardingSection() {
  return (
    <section
      id="inside"
      aria-labelledby="onboarding-heading"
      className="scroll-mt-8 bg-[var(--bg-primary)] py-16 sm:py-20 md:scroll-mt-20 lg:py-24"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <h2
            id="onboarding-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            {ONBOARDING_COPY.heading}
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            {ONBOARDING_COPY.intro}
          </p>
        </EditorialReveal>

        {/* 1. Immediate-value educational exercise: distinct worksheet surface with synchronized step focus */}
        <EditorialReveal>
          <BottleneckWorksheet
            title={ONBOARDING_COPY.worksheetTitle}
            subtitle={ONBOARDING_COPY.worksheetSubtitle}
            meta={ONBOARDING_COPY.worksheetMeta}
            questions={ONBOARDING_COPY.questions}
            workedExampleTitle={ONBOARDING_COPY.workedExampleTitle}
            workedExample={ONBOARDING_COPY.workedExample}
            workedExampleTakeaway={ONBOARDING_COPY.workedExampleTakeaway}
          />
        </EditorialReveal>

        {/* 2. Membership journey + 3. Decisive next action panel */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
              {ONBOARDING_COPY.timelineHeading}
            </h3>
            <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] sm:text-[1rem]">
              {ONBOARDING_COPY.timelineIntro}
            </p>

            <EditorialRevealGroup as="ol" className="mt-7">
              {ONBOARDING_COPY.steps.map((step, idx) => (
                <OnboardingStep
                  key={step.stepNumber}
                  stepNumber={step.stepNumber}
                  title={step.title}
                  description={step.description}
                  isLast={idx === ONBOARDING_COPY.steps.length - 1}
                  revealDelayMs={TIMELINE_STAGGER_DELAYS[idx] ?? 0}
                />
              ))}
            </EditorialRevealGroup>
          </div>

          <EditorialReveal
            delayMs={80}
            className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-primary)] p-6 sm:p-7 lg:col-span-5"
          >
            <h3 className="font-display text-[1.25rem] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.375rem]">
              {ONBOARDING_COPY.cardHeading}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
              {ONBOARDING_COPY.cardBody}
            </p>

            <ul className="mt-5 space-y-2.5" role="list">
              {ONBOARDING_COPY.cardReassurances.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[0.875rem] leading-[1.5] text-[var(--text-primary)] sm:text-[0.9375rem]"
                >
                  <Check
                    size={16}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="mt-[0.18rem] shrink-0 text-[var(--action-primary)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <JoinCommunityLink
                ctaLocation="onboarding"
                label={ONBOARDING_COPY.cardCtaLabel}
                variant="primary"
                className="w-full"
              />
              <p className="mt-2.5 text-center text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                {ONBOARDING_COPY.cardSubnote}
              </p>
            </div>
          </EditorialReveal>
        </div>
      </SectionContainer>
    </section>
  );
}
