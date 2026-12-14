import { FAQ_COPY } from '@/lib/landing-copy';
import { FaqAccordion } from './FaqAccordion';
import { SectionContainer } from './SectionContainer';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-8 bg-[var(--bg-primary)] py-16 sm:py-20 md:scroll-mt-20 lg:py-24"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2
                id="faq-heading"
                className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem]"
              >
                {FAQ_COPY.heading}
              </h2>
              <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                {FAQ_COPY.intro}
              </p>
            </div>
          </div>

          <FaqAccordion items={FAQ_COPY.items} />
        </div>
      </SectionContainer>
    </section>
  );
}
