import { Check, X } from 'lucide-react';
import { AUDIENCE_COPY } from '@/lib/landing-copy';
import { EditorialReveal } from './EditorialReveal';
import { FounderCredibility } from './FounderCredibility';
import { SectionContainer } from './SectionContainer';

export function AudienceSection() {
  return (
    <section
      id="who-its-for"
      aria-labelledby="audience-heading"
      className="scroll-mt-8 bg-[var(--surface-page)] py-14 sm:py-18 md:scroll-mt-20 lg:py-22"
    >
      <SectionContainer>
        <EditorialReveal className="max-w-[680px]">
          <p className="text-[0.8125rem] font-semibold tracking-[0.01em] text-[var(--action-primary)]">
            {AUDIENCE_COPY.eyebrow}
          </p>
          <h2
            id="audience-heading"
            className="font-display mt-2 text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.375rem]"
          >
            {AUDIENCE_COPY.heading}
          </h2>
          <p className="mt-3 text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.03125rem]">
            {AUDIENCE_COPY.intro}
          </p>
        </EditorialReveal>

        <EditorialReveal delayMs={50}>
          <div className="mt-9 grid grid-cols-1 gap-8 lg:mt-11 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left column: Founder credibility after practical value is demonstrated */}
            <div className="lg:col-span-5">
              <FounderCredibility />
            </div>

            {/* Right column: Welcoming fit criteria, proportionate non-fit boundaries, and posted house rule */}
            <div className="lg:col-span-7">
              <div>
                <h3 className="text-[1.09375rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                  {AUDIENCE_COPY.fitHeading}
                </h3>

                <ul className="mt-3.5 space-y-2.5" role="list">
                  {AUDIENCE_COPY.fitCriteria.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9375rem] leading-[1.58] text-[var(--text-primary)]"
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
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h3 className="text-[1.03125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
                  {AUDIENCE_COPY.notFitHeading}
                </h3>

                <ul className="mt-3 space-y-2" role="list">
                  {AUDIENCE_COPY.notFitCriteria.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.90625rem] leading-[1.58] text-[var(--text-secondary)]"
                    >
                      <X
                        size={16}
                        strokeWidth={2}
                        absoluteStrokeWidth
                        aria-hidden="true"
                        className="mt-[0.22rem] shrink-0 text-[var(--text-tertiary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2 sm:gap-8">
                <p className="text-[0.875rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                  {AUDIENCE_COPY.localTowns}
                </p>

                <div>
                  <h3 className="text-[0.90625rem] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                    {AUDIENCE_COPY.standardsHeading}
                  </h3>
                  <p className="mt-1.5 text-[0.84375rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
                    {AUDIENCE_COPY.standardsBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </SectionContainer>
    </section>
  );
}
