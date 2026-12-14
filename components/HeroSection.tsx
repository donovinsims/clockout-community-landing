import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { HERO_COPY } from '@/lib/landing-copy';
import founderPhoto from '@/public/images/donovin-sims.jpg';
import { HeroWorkflowDemo } from './HeroWorkflowDemo';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[var(--surface-page)] pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          {/* Left column: primary value proposition, CTA, and compact founder trust anchor */}
          <div className="lg:col-span-7">
            <p className="flex flex-col gap-0.5 text-[0.84375rem] font-medium leading-snug text-[var(--text-secondary)] sm:flex-row sm:items-center sm:gap-2 sm:text-[0.875rem]">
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
              className="font-display mt-3 text-[2.0625rem] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:text-[2.75rem] lg:text-[3.1875rem]"
            >
              {HERO_COPY.headline}
            </h1>

            <p className="mt-4 max-w-[58ch] text-[1rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:mt-5 sm:text-[1.09375rem]">
              {HERO_COPY.subheadline}
            </p>

            <div id="hero-cta-sentinel" className="mt-6 sm:mt-7">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5">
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

              <p className="mt-2.5 text-[0.8125rem] leading-snug text-[var(--text-tertiary)] sm:text-[0.875rem]">
                {HERO_COPY.frictionReducer}
              </p>
            </div>

            {/* Compact human founder trust signal directly below hero CTA */}
            <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
              <Image
                src={founderPhoto}
                alt="Donovin Sims"
                width={40}
                height={40}
                loading="eager"
                sizes="40px"
                referrerPolicy="no-referrer"
                className="h-10 w-10 shrink-0 rounded-full object-cover object-top outline outline-1 -outline-offset-1 outline-black/10"
              />
              <div className="flex min-w-0 flex-col gap-0.5 text-[0.84375rem] leading-snug text-[var(--text-secondary)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                <span className="font-medium text-[var(--text-primary)]">
                  {HERO_COPY.founderSignal.line}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-[var(--text-tertiary)] sm:inline"
                >
                  ·
                </span>
                <a
                  href={HERO_COPY.founderSignal.href}
                  className="link-press-subtle inline-flex w-fit font-medium whitespace-nowrap text-[var(--action-primary)] underline decoration-[var(--border-active)] underline-offset-3 hover:decoration-[var(--action-primary)]"
                >
                  {HERO_COPY.founderSignal.linkLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Right column: immediate visual before-and-after workflow artifact */}
          <div className="lg:col-span-5">
            <HeroWorkflowDemo />
          </div>
        </div>

        {/* Full-width 3-column editorial differentiator ledger */}
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-5 border-t border-[var(--border-subtle)] pt-6 sm:mt-12 md:grid-cols-3 md:gap-8"
        >
          {HERO_COPY.differentiators.map((item, idx) => (
            <li
              key={item.lead}
              className="text-[0.90625rem] leading-[1.55] text-[var(--text-secondary)] text-pretty"
            >
              <p className="font-semibold text-[var(--text-primary)]">
                <span className="mr-1.5 tabular-nums text-[var(--action-primary)]">
                  0{idx + 1}.
                </span>
                {item.lead}
              </p>
              <p className="mt-1">{item.detail}</p>
            </li>
          ))}
        </ul>
      </SectionContainer>
    </section>
  );
}
