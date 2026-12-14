import { FINAL_CTA_COPY } from '@/lib/landing-copy';
import { EditorialReveal } from './EditorialReveal';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-[var(--bg-ink)] py-18 text-white sm:py-22 lg:py-26"
    >
      <SectionContainer>
        <EditorialReveal distancePx={8}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                id="final-cta-heading"
                className="font-display text-[1.875rem] font-medium leading-[1.13] tracking-[-0.02em] text-white text-balance sm:text-[2.3125rem] lg:text-[2.625rem]"
              >
                {FINAL_CTA_COPY.heading}
              </h2>

              <p className="mt-4 max-w-[56ch] text-[1rem] leading-[1.64] tracking-[0.005em] text-[#e0e0e8] text-pretty sm:text-[1.125rem]">
                {FINAL_CTA_COPY.body}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
              <JoinCommunityLink
                ctaLocation="final_cta"
                label={FINAL_CTA_COPY.ctaLabel}
                variant="onDark"
                fullWidthOnMobile
              />
              <p className="mt-3 text-[0.875rem] leading-snug tracking-[0.005em] text-[#b6b6c4]">
                {FINAL_CTA_COPY.frictionReducer}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.9375rem] font-medium tracking-[0.01em] text-[#ececf2]">
              {FINAL_CTA_COPY.motto}
            </p>
            <p className="text-[0.8125rem] tracking-[0.01em] text-[#a8a8b6]">
              {FINAL_CTA_COPY.signoff}
            </p>
          </div>
        </EditorialReveal>
      </SectionContainer>
    </section>
  );
}
