import {
  CalendarCheck,
  FileText,
  MessageSquare,
  PhoneIncoming,
  SlidersHorizontal,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type { AssessmentProblemId } from '@/lib/bottleneck-assessment';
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

const TOPIC_STAGGER_DELAYS = computeNonUniformStaggerMs(
  TOPICS_COPY.items.length,
  { baseGapMs: 40, minGapMs: 20, maxTotalMs: 200 }
);

interface TopicsSectionProps {
  selectedProblemId?: AssessmentProblemId | null;
  onSelectProblem?: (problemId: AssessmentProblemId) => void;
}

export function TopicsSection({
  selectedProblemId = null,
  onSelectProblem,
}: TopicsSectionProps) {
  return (
    <section
      id="topics"
      aria-labelledby="topics-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--surface-subtle)] py-14 sm:py-18 md:scroll-mt-20 lg:py-22"
    >
      <SectionContainer>
        <EditorialReveal>
          <p className="text-[0.8125rem] font-semibold tracking-[0.01em] text-[var(--action-primary)]">
            {TOPICS_COPY.eyebrow}
          </p>
          <div className="mt-2 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <h2
                id="topics-heading"
                className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.375rem]"
              >
                {TOPICS_COPY.heading}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="max-w-[58ch] text-[0.96875rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1.03125rem]">
                {TOPICS_COPY.intro}
              </p>
            </div>
          </div>
        </EditorialReveal>

        <EditorialRevealGroup
          as="ol"
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-9"
        >
          {TOPICS_COPY.items.map((topic, idx) => (
            <TopicItem
              key={topic.index}
              index={topic.index}
              problemId={topic.problemId}
              category={topic.category}
              title={topic.title}
              description={topic.description}
              actionLabel={topic.actionLabel}
              icon={TOPIC_ICONS[idx] ?? Workflow}
              isSelected={selectedProblemId === topic.problemId}
              onSelectProblem={onSelectProblem}
              revealDelayMs={TOPIC_STAGGER_DELAYS[idx] ?? 0}
            />
          ))}
        </EditorialRevealGroup>
      </SectionContainer>
    </section>
  );
}
