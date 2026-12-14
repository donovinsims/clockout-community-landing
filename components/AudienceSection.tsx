import { Check, X } from 'lucide-react';
import { AUDIENCE_COPY } from '@/lib/landing-copy';
import { EditorialReveal } from './EditorialReveal';
import { SectionContainer } from './SectionContainer';

export function AudienceSection() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="audience-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 md:scroll-mt-20 lg:py-24"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <h2
            id="audience-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            {AUDIENCE_COPY.heading}
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            {AUDIENCE_COPY.intro}
          </p>
        </EditorialReveal>

        <EditorialReveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            {/* Left column: positive self-recognition + velvet-rope disqualification */}
            <div className="lg:col-span-7">
              <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                {AUDIENCE_COPY.fitHeading}
              </h3>

              <ul className="mt-4 space-y-3" role="list">
                {AUDIENCE_COPY.fitCriteria.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.9375rem] leading-[1.58] text-[var(--text-primary)] sm:text-[1rem]"
                  >
                    <Check
                      size={16}
                      strokeWidth={2}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="mt-[0.25rem] shrink-0 text-[var(--action-primary)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                  {AUDIENCE_COPY.notFitHeading}
                </h3>

                <ul className="mt-3.5 space-y-2.5" role="list">
                  {AUDIENCE_COPY.notFitCriteria.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)] sm:text-[0.96875rem]"
                    >
                      <X
                        size={16}
                        strokeWidth={2}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="mt-[0.25rem] shrink-0 text-[var(--text-tertiary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {AUDIENCE_COPY.industriesHeading}
                </h3>
                <ul
                  className="mt-3.5 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2"
                  role="list"
                >
                  {AUDIENCE_COPY.industries.map((industry) => (
                    <li
                      key={industry}
                      className="flex items-baseline gap-2.5 text-[0.9375rem] leading-[1.5] text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[var(--action-primary)]"
                      >
                        ·
                      </span>
                      <span>{industry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right column: local Stateline identity & pitch-free community norms */}
            <div className="border-t border-[var(--border-default)] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10 lg:pt-0">
              <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                {AUDIENCE_COPY.localHeading}
              </h3>

              <p className="mt-3 text-[0.9375rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
                {AUDIENCE_COPY.localBody}
              </p>

              <p className="mt-4 text-[0.9375rem] font-medium leading-[1.6] text-[var(--text-primary)] text-pretty sm:text-[1rem]">
                {AUDIENCE_COPY.localTowns}
              </p>

              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  {AUDIENCE_COPY.standardsHeading}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                  {AUDIENCE_COPY.standardsBody}
                </p>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </SectionContainer>
    </section>
  );
}
