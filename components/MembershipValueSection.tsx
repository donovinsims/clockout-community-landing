import { Check, Square } from 'lucide-react';
import { MEMBERSHIP_COPY } from '@/lib/landing-copy';
import { computeNonUniformStaggerMs } from '@/lib/motion-choreography';
import { EditorialReveal, EditorialRevealGroup } from './EditorialReveal';
import { JoinCommunityLink } from './JoinCommunityLink';
import { OnboardingStep } from './OnboardingStep';
import { SectionContainer } from './SectionContainer';

const TIMELINE_STAGGER_DELAYS = computeNonUniformStaggerMs(
  MEMBERSHIP_COPY.steps.length,
  { baseGapMs: 55, minGapMs: 45, maxTotalMs: 120 }
);

export function MembershipValueSection() {
  const { checklistArtifact, promptArtifact, decisionArtifact } =
    MEMBERSHIP_COPY;

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--surface-tint)] py-14 sm:py-18 md:scroll-mt-20 lg:py-22"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <h2
            id="membership-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            {MEMBERSHIP_COPY.heading}
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.03125rem]">
            {MEMBERSHIP_COPY.intro}
          </p>
          <p className="mt-2.5 text-[0.90625rem] font-medium leading-[1.58] text-[var(--text-primary)] text-pretty">
            {MEMBERSHIP_COPY.foundingNote}
          </p>
        </EditorialReveal>

        {/* Asymmetric tangible educational artifacts: 1 featured checklist + 2 supporting representations */}
        <EditorialReveal delayMs={40}>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-12 lg:gap-6">
            {/* Featured left artifact: visual usable checklist preview */}
            <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-default)] bg-[var(--surface-card)] p-5 sm:p-6 lg:col-span-6">
              <div>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
                  <span className="font-semibold text-[var(--action-primary)]">
                    {checklistArtifact.typeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{checklistArtifact.badge}</span>
                </p>

                <h3 className="font-display mt-2 text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] text-balance sm:text-[1.375rem]">
                  {checklistArtifact.title}
                </h3>

                <ul
                  role="list"
                  className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]"
                >
                  {checklistArtifact.items.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-3 py-3 text-[0.90625rem] leading-[1.54] text-[var(--text-primary)]"
                    >
                      {item.checked ? (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] bg-[var(--action-tint)] text-[var(--action-primary)] outline outline-1 outline-[var(--border-active)]"
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                      ) : (
                        <Square
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[var(--text-tertiary)]"
                        />
                      )}
                      <span className="text-pretty">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 border-t border-[var(--border-subtle)] pt-3.5 text-[0.84375rem] leading-[1.52] text-[var(--text-secondary)]">
                {checklistArtifact.memberNote}
              </p>
            </article>

            {/* Right column: reusable instructional prompt artifact + structured 2-week tool filter */}
            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-6">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
                  <span className="font-semibold text-[var(--action-primary)]">
                    {promptArtifact.typeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{promptArtifact.badge}</span>
                </p>

                <h3 className="mt-2 text-[1.09375rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
                  {promptArtifact.title}
                </h3>

                <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3">
                  <p className="text-[0.875rem] leading-[1.58] text-[var(--text-primary)] text-pretty">
                    {promptArtifact.promptText}
                  </p>
                </div>

                <p className="mt-2.5 text-[0.78125rem] leading-snug text-[var(--text-tertiary)]">
                  {promptArtifact.privacyHint}
                </p>
              </article>

              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-6">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
                  <span className="font-semibold text-[var(--action-primary)]">
                    {decisionArtifact.typeLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{decisionArtifact.badge}</span>
                </p>

                <h3 className="mt-2 text-[1.09375rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
                  {decisionArtifact.title}
                </h3>

                <dl className="mt-3 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                  {decisionArtifact.criteria.map((criterion, index) => (
                    <div
                      key={criterion.label}
                      className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-[155px_1fr] sm:gap-3"
                    >
                      <dt className="text-[0.84375rem] font-semibold text-[var(--text-primary)]">
                        <span className="mr-1.5 tabular-nums text-[var(--action-primary)]">
                          {index + 1}.
                        </span>
                        {criterion.label}
                      </dt>
                      <dd className="text-[0.84375rem] leading-[1.52] text-[var(--text-secondary)]">
                        {criterion.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </div>
        </EditorialReveal>

        {/* Transparent 3-step Whop onboarding walkthrough + single mid-page primary CTA */}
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
