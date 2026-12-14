import { ChevronDown } from 'lucide-react';
import { FAQ_COPY } from '@/lib/landing-copy';
import { SectionContainer } from './SectionContainer';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-8 bg-[var(--bg-primary)] py-16 sm:py-20 lg:py-24"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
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

          <div className="border-t border-[var(--border-default)] lg:col-span-8">
            {FAQ_COPY.items.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="faq-item border-b border-[var(--border-subtle)]"
              >
                <summary className="-mx-2.5 flex min-h-[58px] cursor-pointer items-center justify-between gap-5 rounded-md px-2.5 py-4 text-left text-[1.03125rem] font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--action-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)] sm:text-[1.0625rem]">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={20}
                    strokeWidth={1.75}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="faq-chevron shrink-0 text-[var(--text-tertiary)] transition-transform duration-150 ease-out"
                  />
                </summary>
                <div className="pb-5 pr-6 text-[0.9375rem] leading-[1.64] text-[var(--text-secondary)] text-pretty sm:pr-10 sm:text-[1rem]">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
