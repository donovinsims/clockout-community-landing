import { ArrowDown, Check } from 'lucide-react';
import { HERO_COPY } from '@/lib/landing-copy';
import { FounderCredibility } from './FounderCredibility';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[var(--bg-primary)] pt-7 pb-14 sm:pt-12 sm:pb-18 lg:pt-18 lg:pb-22"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-12 lg:gap-y-7">
          {/* Primary value proposition + immediate CTA */}
          <div className="lg:col-span-7">
            <p className="flex flex-col gap-0.5 text-[0.875rem] font-medium leading-snug text-[var(--text-secondary)] sm:flex-row sm:items-center sm:gap-2">
              <span className="font-semibold text-[var(--action-primary)]">
                {HERO_COPY.kickerHighlight}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[var(--text-tertiary)] sm:inline"
              >
                ·
              </span>
              <span>{HERO_COPY.kickerRegion}</span>
            </p>

            <h1
              id="hero-heading"
              className="font-display mt-3 text-[2.0625rem] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              {HERO_COPY.headline}
            </h1>

            <p className="mt-4 max-w-[60ch] text-[1.03125rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:mt-5 sm:text-[1.125rem]">
              {HERO_COPY.subheadline}
            </p>

            <div id="hero-cta-sentinel" className="mt-6 sm:mt-7">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-6">
                <JoinCommunityLink
                  ctaLocation="hero"
                  label={HERO_COPY.primaryCtaLabel}
                  variant="primary"
                  fullWidthOnMobile
                />

                <a
                  href="#inside"
                  className="link-press-subtle inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm text-[0.9375rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-primary)] underline decoration-[var(--border-default)] underline-offset-4 hover:text-[var(--action-primary)] hover:decoration-[var(--action-primary)] sm:justify-start"
                >
                  <span>{HERO_COPY.secondaryAnchorLabel}</span>
                  <ArrowDown
                    size={16}
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="cta-arrow-down shrink-0"
                  />
                </a>
              </div>

              <p className="mt-2 text-[0.84375rem] leading-snug text-[var(--text-tertiary)] sm:mt-2.5 sm:text-[0.875rem]">
                {HERO_COPY.frictionReducer}
              </p>
            </div>
          </div>

          {/* Founder credibility: first-person story right beside hero on desktop and right below CTA on mobile */}
          <div className="lg:col-span-5 lg:row-span-2 lg:pt-1">
            <FounderCredibility />
          </div>

          {/* Supporting differentiators */}
          <div className="lg:col-span-7">
            <ul
              className="space-y-3 border-t border-[var(--border-subtle)] pt-6"
              role="list"
            >
              {HERO_COPY.differentiators.map((item) => (
                <li
                  key={item.lead}
                  className="flex items-start gap-2.5 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)] text-pretty sm:text-[1rem]"
                >
                  <Check
                    size={16}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="mt-[0.25rem] shrink-0 text-[var(--action-primary)]"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {item.lead}
                    </strong>{' '}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
