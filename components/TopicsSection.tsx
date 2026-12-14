import {
  CalendarCheck,
  FileText,
  MessageSquare,
  PhoneIncoming,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react';
import { SectionContainer } from './SectionContainer';
import { TopicItem } from './TopicItem';

const TOPICS = [
  {
    index: '01',
    category: 'Lead response',
    title: 'Respond to new inquiries faster',
    description:
      'Turn missed calls and after-hours web inquiries into prompt, clear replies that guide potential customers to the right next step.',
    icon: PhoneIncoming,
  },
  {
    index: '02',
    category: 'Quotes & follow-up',
    title: 'Stay on top of open estimates',
    description:
      'Make estimate check-ins, appointment reminders, and past-customer follow-up more consistent when your schedule gets busy.',
    icon: CalendarCheck,
  },
  {
    index: '03',
    category: 'Admin & paperwork',
    title: 'Cut down on repetitive back-office work',
    description:
      'Draft routine emails, turn rough job or meeting notes into clean summaries, and organize recurring paperwork in less time.',
    icon: FileText,
  },
  {
    index: '04',
    category: 'Customer communication',
    title: 'Answer repeat questions clearly',
    description:
      'Prepare accurate, plain-English replies for common scheduling, service, and pricing questions without rewriting them from scratch.',
    icon: MessageSquare,
  },
  {
    index: '05',
    category: 'Daily operations',
    title: 'Tighten repeatable workflows',
    description:
      'Spot unnecessary steps, messy handoffs, and tasks that rely purely on memory before deciding whether software belongs in the process.',
    icon: Workflow,
  },
  {
    index: '06',
    category: 'Tool decisions',
    title: 'Choose tools that actually fit',
    description:
      'See what everyday AI tools can realistically do, when a free option is enough, and when a simpler non-AI fix makes more sense.',
    icon: SlidersHorizontal,
  },
] as const;

export function TopicsSection() {
  return (
    <section
      id="topics"
      aria-labelledby="topics-heading"
      className="scroll-mt-8 border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h2
              id="topics-heading"
              className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
            >
              Where AI actually helps in a local business.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-[58ch] text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
              The best place to start is a task you already repeat every week:
              missed calls while you&apos;re on a job, quotes waiting on a
              follow-up, or evening paperwork that drags on longer than it
              should.
            </p>
          </div>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-10">
          {TOPICS.map((topic) => (
            <TopicItem
              key={topic.index}
              index={topic.index}
              category={topic.category}
              title={topic.title}
              description={topic.description}
              icon={topic.icon}
            />
          ))}
        </ol>

        <div className="mt-12 border-t border-[var(--border-subtle)] pt-6">
          <p className="max-w-[680px] text-[1rem] font-medium leading-[1.6] text-[var(--text-primary)] text-pretty sm:text-[1.0625rem]">
            You don&apos;t need to learn every AI tool on the market. Start with
            one everyday business problem worth solving.
          </p>
        </div>
      </SectionContainer>
    </section>
  );
}
