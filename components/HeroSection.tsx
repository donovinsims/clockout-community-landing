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
      className="bg-[var(--surface-page)] pt-6 pb-12 sm:pt-11 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          {/* Left column: concise direct-response offer sequence, CTA, and compact founder trust */}
          <div className="lg:col-span-7">
            <p className="text-[0.84375rem] font-semibold leading-snug text-[var(--action-primary)] sm:text-[0.875rem]">
              {HERO_COPY.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="font-display mt-2.5 max-w-[16ch] text-[2.1875rem] font-medium leading-[1.07] tracking-[-0.03em] text-[var(--text-primary)] text-balance sm:mt-3 sm:text-[2.875rem] lg:text-[3.3125rem]"
            >
              {HERO_COPY.headline}
            </h1>

            <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:mt-5 sm:text-[1.0625rem]">
              {HERO_COPY.subheadline}
            </p>

            <div id="hero-cta-sentinel" className="mt-6 sm:mt-7">
              <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-5 sm:gap-y-2.5">
                <JoinCommunityLink
                  ctaLocation="hero"
                  label={HERO_COPY.primaryCtaLabel}
                  variant="primary"
                  fullWidthOnMobile
                />

                <p className="text-center text-[0.8125rem] leading-snug text-[var(--text-tertiary)] sm:col-span-2 sm:row-start-2 sm:text-left sm:text-[0.84375rem]">
                  {HERO_COPY.frictionReducer}
                </p>

                <a
                  href="#inside"
                  className="link-press-subtle inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm text-[0.9375rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-primary)] underline decoration-[var(--border-default)] underline-offset-4 hover:text-[var(--action-primary)] hover:decoration-[var(--action-primary)] sm:col-start-2 sm:row-start-1 sm:w-fit sm:justify-start"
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
            </div>

            {/* Compact human founder attribution directly below hero actions */}
            <div className="mt-5 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4 sm:mt-6">
              <Image
                src={founderPhoto}
                alt="Donovin Sims"
                width={38}
                height={38}
                loading="eager"
                sizes="38px"
                referrerPolicy="no-referrer"
                className="h-[38px] w-[38px] shrink-0 rounded-full object-cover object-top outline outline-1 -outline-offset-1 outline-black/10"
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

          {/* Right column: visual 3-stage voice-note -> process fix -> customer draft transformation */}
          <div className="lg:col-span-5">
            <HeroWorkflowDemo />
          </div>
        </div>

        {/* Full-width 3-column differentiator ledger (unnumbered pillars to keep workflow numbering distinct) */}
        <ul
          role="list"
          className="mt-10 grid grid-cols-1 gap-5 border-t border-[var(--border-subtle)] pt-6 sm:mt-12 md:grid-cols-3 md:gap-8"
        >
          {HERO_COPY.differentiators.map((item) => (
            <li
              key={item.lead}
              className="text-[0.90625rem] leading-[1.55] text-[var(--text-secondary)] text-pretty"
            >
              <p className="font-semibold text-[var(--text-primary)]">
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
