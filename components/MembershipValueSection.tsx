import type { CSSProperties } from 'react';
import { MEMBERSHIP_COPY } from '@/lib/landing-copy';
import { computeNonUniformStaggerMs } from '@/lib/motion-choreography';
import { EditorialReveal, EditorialRevealGroup } from './EditorialReveal';
import { JoinCommunityLink } from './JoinCommunityLink';
import { OnboardingStep } from './OnboardingStep';
import { SectionContainer } from './SectionContainer';

const PREVIEW_STAGGER_DELAYS = computeNonUniformStaggerMs(
  MEMBERSHIP_COPY.previews.length,
  { baseGapMs: 45, minGapMs: 30, maxTotalMs: 120 }
);

const TIMELINE_STAGGER_DELAYS = computeNonUniformStaggerMs(
  MEMBERSHIP_COPY.steps.length,
  { baseGapMs: 55, minGapMs: 45, maxTotalMs: 120 }
);

export function MembershipValueSection() {
  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--surface-tint)] py-14 sm:py-18 md:scroll-mt-20 lg:py-22"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <p className="text-[0.8125rem] font-semibold tracking-[0.01em] text-[var(--action-primary)]">
            {MEMBERSHIP_COPY.eyebrow}
          </p>
          <h2
            id="membership-heading"
            className="font-display mt-2 text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            {MEMBERSHIP_COPY.heading}
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.03125rem]">
            {MEMBERSHIP_COPY.intro}
          </p>
        </EditorialReveal>

        {/* Tangible illustrative community workflow/prompt/rule cards */}
        <EditorialRevealGroup
          as="ol"
          className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 lg:grid-cols-3 lg:gap-6"
        >
          {MEMBERSHIP_COPY.previews.map((item, idx) => (
            <li
              key={item.index}
              style={
                {
                  '--reveal-delay': `${PREVIEW_STAGGER_DELAYS[idx] ?? 0}ms`,
                } as CSSProperties
              }
              className="editorial-reveal-child flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-6"
            >
              <div>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
                  <span className="font-semibold tabular-nums text-[var(--action-primary)]">
                    {item.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.typeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.badge}</span>
                </p>

                <h3 className="mt-2.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[0.90625rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                  {item.excerpt}
                </p>
              </div>
            </li>
          ))}
        </EditorialRevealGroup>

        {/* Honest 3-step Whop onboarding walkthrough + mid-page primary CTA */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[var(--border-subtle)] pt-10 sm:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.5625rem]">
              {MEMBERSHIP_COPY.onboardingHeading}
            </h3>
            <p className="mt-1.5 text-[0.875rem] font-medium text-[var(--text-tertiary)]">
              {MEMBERSHIP_COPY.onboardingDestinationNote}
            </p>

            <EditorialRevealGroup as="ol" className="mt-6">
              {MEMBERSHIP_COPY.steps.map((step, idx) => (
                <OnboardingStep
                  key={step.stepNumber}
                  stepNumber={step.stepNumber}
                  title={step.title}
                  description={step.description}
                  isLast={idx === MEMBERSHIP_COPY.steps.length - 1}
                  revealDelayMs={TIMELINE_STAGGER_DELAYS[idx] ?? 0}
                />
              ))}
            </EditorialRevealGroup>
          </div>

          <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-card)] p-6 sm:p-7 lg:col-span-5">
            <div data-sticky-cta-avoid="true">
              <h3 className="font-display text-[1.3125rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.4375rem]">
                {MEMBERSHIP_COPY.ctaCardHeading}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                {MEMBERSHIP_COPY.ctaCardBody}
              </p>

              <div className="mt-5">
                <JoinCommunityLink
                  ctaLocation="onboarding"
                  label={MEMBERSHIP_COPY.ctaLabel}
                  variant="primary"
                  className="w-full"
                />
                <p className="mt-2.5 text-center text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                  {MEMBERSHIP_COPY.ctaSubnote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
