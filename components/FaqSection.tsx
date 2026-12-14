import { ChevronDown } from 'lucide-react';
import { SectionContainer } from './SectionContainer';

const FAQ_ITEMS = [
  {
    question: 'Is the community really free?',
    answer:
      "Yes. Membership in Clockout Local Business Owners is free. You do not need to hire Clockout or purchase professional services to join.",
  },
  {
    question: 'Do I need any experience with AI?',
    answer:
      'No. Discussions and examples are written in plain English for owners who are brand new to AI, while still giving early experimenters practical ways to apply it.',
  },
  {
    question: 'Will this apply to my type of business?',
    answer:
      'Yes, if your business deals with everyday operational work like incoming inquiries, quotes, scheduling, customer replies, follow-up, or routine paperwork. Those bottlenecks show up across trades, home services, real estate, property management, and local shops.',
  },
  {
    question: 'What makes this different from AI tutorials online?',
    answer:
      'Most online AI content chases new software tools built for tech teams. Here, we start with real owner-operated business problems, fix the underlying process first, and compare notes alongside other Stateline owners.',
  },
  {
    question: 'How much time does participation take?',
    answer:
      'As much or as little as fits your week. Bring one question or bottleneck when you have a few spare minutes and check in at a pace that works around your business.',
  },
  {
    question: 'Do I have to pay for AI software?',
    answer:
      'Not to join or learn. Many everyday tasks can be tested with free versions of common AI tools, and sometimes a simpler process change solves the problem without new software at all.',
  },
  {
    question: 'Where is the community hosted?',
    answer:
      "On Whop, an online membership platform. Selecting Join free takes you straight to Clockout's official page on Whop, where you create your free member login.",
  },
  {
    question:
      'Can I share customer or business details when asking questions?',
    answer:
      'Never post private customer records, passwords, financial statements, or competitively sensitive data. Describe the workflow or bottleneck in general terms so your business information stays protected.',
  },
  {
    question: 'Is this a sales pitch for Clockout?',
    answer:
      'No. Clockout runs this community as an educational resource for local business owners. Clockout offers separate consulting and implementation services for companies that ask for hands-on help, and buying those services is never required.',
  },
  {
    question: 'Will there be a paid membership later?',
    answer:
      'Clockout may introduce an optional Pro tier in the future for owners who want deeper resources. The current community membership is free, and joining commits you to nothing.',
  },
] as const;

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
                Questions before you join.
              </h2>
              <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                Straight answers on cost, time commitment, privacy, and how
                membership works.
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--border-default)] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => (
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
