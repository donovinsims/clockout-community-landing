import type { CSSProperties } from 'react';
import {
  CalendarCheck,
  FileText,
  MessageSquare,
  PhoneIncoming,
  SlidersHorizontal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { TOPICS_COPY } from '@/lib/landing-copy';
import { computeNonUniformStaggerMs } from '@/lib/motion-choreography';
import { EditorialReveal, EditorialRevealGroup } from './EditorialReveal';
import { SectionContainer } from './SectionContainer';
import { TopicItem } from './TopicItem';

const TOPIC_ICONS: readonly LucideIcon[] = [
  PhoneIncoming,
  CalendarCheck,
  FileText,
  MessageSquare,
  Workflow,
  SlidersHorizontal,
];

const PAIN_EQUATION_DELAYS = computeNonUniformStaggerMs(
  TOPICS_COPY.painEquationItems.length + 1,
  { baseGapMs: 45, minGapMs: 35, maxTotalMs: 135 }
);

const TOPIC_STAGGER_DELAYS = computeNonUniformStaggerMs(
  TOPICS_COPY.items.length,
  { baseGapMs: 40, minGapMs: 20, maxTotalMs: 200 }
);

export function TopicsSection() {
  return (
    <section
      id="topics"
      aria-labelledby="topics-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 md:scroll-mt-20 lg:py-24"
    >
      <SectionContainer>
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <h2
                id="topics-heading"
                className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
              >
                {TOPICS_COPY.heading}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="max-w-[58ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
                {TOPICS_COPY.intro}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* Pain quantification bar: concrete weekly hours lost before showing the 6 fixes */}
        <EditorialRevealGroup className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 sm:mt-10 sm:p-7">
          <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-3 lg:gap-y-2">
            {TOPICS_COPY.painEquationItems.map((entry, idx) => (
              <div
                key={entry.task}
                style={
                  {
                    '--reveal-delay': `${PAIN_EQUATION_DELAYS[idx] ?? 0}ms`,
                    '--reveal-distance': '8px',
                  } as CSSProperties
                }
                className="editorial-reveal-child flex items-baseline gap-2 text-[0.9375rem] leading-snug text-[var(--text-secondary)] sm:text-[1rem]"
              >
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="font-semibold text-[var(--text-tertiary)]"
                  >
                    +
                  </span>
                )}
                <span>
                  <strong className="font-semibold tabular-nums text-[var(--text-primary)]">
                    {entry.hours}
                  </strong>{' '}
                  {entry.task}
                </span>
              </div>
            ))}

            <div
              style={
                {
                  '--reveal-delay': `${PAIN_EQUATION_DELAYS[TOPICS_COPY.painEquationItems.length] ?? 130}ms`,
                  '--reveal-distance': '8px',
                } as CSSProperties
              }
              className="editorial-reveal-child flex items-baseline gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[1rem] font-semibold leading-snug text-[var(--action-primary)] lg:border-t-0 lg:pt-0 lg:text-[1.0625rem]"
            >
              <span aria-hidden="true">=</span>
              <span className="tabular-nums">{TOPICS_COPY.painTotal}</span>
            </div>
          </div>

          <p
            style={
              {
                '--reveal-delay': '160ms',
                '--reveal-distance': '0px',
              } as CSSProperties
            }
            className="editorial-reveal-child mt-3.5 max-w-[74ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1rem]"
          >
            {TOPICS_COPY.painConsequence}
          </p>
        </EditorialRevealGroup>

        <EditorialRevealGroup
          as="ol"
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10"
        >
          {TOPICS_COPY.items.map((topic, idx) => (
            <TopicItem
              key={topic.index}
              index={topic.index}
              category={topic.category}
              title={topic.title}
              description={topic.description}
              icon={TOPIC_ICONS[idx] ?? Workflow}
              revealDelayMs={TOPIC_STAGGER_DELAYS[idx] ?? 0}
            />
          ))}
        </EditorialRevealGroup>

        <div className="mt-12 border-t border-[var(--border-subtle)] pt-6">
          <p className="max-w-[700px] text-[1rem] font-medium leading-[1.6] text-[var(--text-primary)] text-pretty sm:text-[1.0625rem]">
            {TOPICS_COPY.closingLoop}
          </p>
        </div>
      </SectionContainer>
    </section>
  );
}
