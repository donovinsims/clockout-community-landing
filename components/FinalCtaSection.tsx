import { FINAL_CTA_COPY } from '@/lib/landing-copy';
import { EditorialReveal } from './EditorialReveal';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-[var(--surface-inverse)] py-16 text-[var(--text-on-inverse)] sm:py-20 lg:py-24"
    >
      <SectionContainer>
        <EditorialReveal distancePx={8}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                id="final-cta-heading"
                className="font-display text-[1.875rem] font-medium leading-[1.13] tracking-[-0.02em] text-[var(--text-on-inverse)] text-balance sm:text-[2.25rem] lg:text-[2.5625rem]"
              >
                {FINAL_CTA_COPY.heading}
              </h2>

              <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.62] tracking-[0.005em] text-[var(--text-on-inverse-muted)] text-pretty sm:text-[1.09375rem]">
                {FINAL_CTA_COPY.body}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-inverse)] lg:pl-10">
              <JoinCommunityLink
                ctaLocation="final_cta"
                label={FINAL_CTA_COPY.ctaLabel}
                variant="onDark"
                fullWidthOnMobile
              />
              <p className="mt-3 text-[0.84375rem] leading-snug tracking-[0.005em] text-[var(--text-on-inverse-subtle)] sm:text-[0.875rem]">
                {FINAL_CTA_COPY.frictionReducer}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-inverse)] pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.9375rem] font-medium tracking-[0.01em] text-[var(--text-on-inverse)]">
              {FINAL_CTA_COPY.motto}
            </p>
            <p className="text-[0.8125rem] tracking-[0.01em] text-[var(--text-on-inverse-subtle)]">
              {FINAL_CTA_COPY.signoff}
            </p>
          </div>
        </EditorialReveal>
      </SectionContainer>
    </section>
  );
}
