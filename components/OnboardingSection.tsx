import { Check } from 'lucide-react';
import { ExerciseStep } from './ExerciseStep';
import { JoinCommunityLink } from './JoinCommunityLink';
import { OnboardingStep } from './OnboardingStep';
import { SectionContainer } from './SectionContainer';

const EXERCISE_QUESTIONS = [
  {
    stepNumber: '1',
    question: 'What task do you repeat every week?',
    guidance:
      'Think about answering routine inquiries, following up on estimates, summarizing job notes, or organizing paperwork.',
  },
  {
    stepNumber: '2',
    question: 'Where does that task slow down?',
    guidance:
      'Look for manual re-typing, searching old messages for details, or steps that depend entirely on your memory.',
  },
  {
    stepNumber: '3',
    question: 'What would a smoother process look like?',
    guidance:
      'Picture replying faster, keeping follow-up consistent during busy weeks, or cutting evening admin in half.',
  },
] as const;

const WORKED_EXAMPLE = [
  {
    label: '1. Weekly task',
    value: 'Following up on sent service estimates.',
  },
  {
    label: '2. Slow part',
    value: 'Checking old threads and rewriting check-in messages days later.',
  },
  {
    label: '3. Practical fix',
    value:
      'A simple 3-day check-in routine with a drafted reply ready for you to review and send.',
  },
] as const;

const MEMBERSHIP_STEPS = [
  {
    stepNumber: '1',
    title: 'Join free on Whop',
    description:
      "Select Join free to open Clockout's membership page on Whop, where the community is hosted, and create your free account.",
  },
  {
    stepNumber: '2',
    title: 'Bring one everyday bottleneck',
    description:
      'Use the task you just identified as your starting point, or browse practical operational examples from other owners.',
  },
  {
    stepNumber: '3',
    title: 'Learn and test at your own pace',
    description:
      'Ask plain-English questions, see how other local business owners approach similar work, and apply one small improvement when ready.',
  },
] as const;

const ACTION_REASSURANCES = [
  'Free membership with zero obligation to buy services',
  'Flexible pace built around a busy owner schedule',
  'Beginner-friendly discussions in plain English',
] as const;

export function OnboardingSection() {
  return (
    <section
      id="inside"
      aria-labelledby="onboarding-heading"
      className="scroll-mt-8 bg-[var(--bg-primary)] py-16 sm:py-20 lg:py-24"
    >
      <SectionContainer>
        <div className="max-w-[680px]">
          <h2
            id="onboarding-heading"
            className="font-display text-[1.75rem] font-medium leading-[1.13] tracking-[-0.025em] text-[var(--text-primary)] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
          >
            Start with one bottleneck in your business.
          </h2>

          <p className="mt-4 text-[1rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:text-[1.0625rem]">
            You don&apos;t need to overhaul how your entire business runs to get
            value from AI. Try this quick three-question check right now. It is
            the same process-first method we use inside the community.
          </p>
        </div>

        {/* 1. Immediate-value educational exercise: distinct worksheet surface */}
        <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:mt-12 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <div>
              <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
                Find your first AI opportunity
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                Answer these three questions for one routine task in your week.
              </p>
            </div>
            <p className="text-[0.8125rem] font-medium whitespace-nowrap text-[var(--text-tertiary)]">
              2-minute self-check · No signup needed
            </p>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-3 lg:gap-8">
            {EXERCISE_QUESTIONS.map((item) => (
              <ExerciseStep
                key={item.stepNumber}
                stepNumber={item.stepNumber}
                question={item.question}
                guidance={item.guidance}
              />
            ))}
          </ol>

          <div className="mt-7 border-t border-[var(--border-subtle)] pt-5 sm:mt-8 sm:pt-6">
            <p className="text-[0.8125rem] font-semibold text-[var(--text-primary)]">
              Example walkthrough
            </p>
            <dl className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
              {WORKED_EXAMPLE.map((entry) => (
                <div key={entry.label}>
                  <dt className="text-[0.8125rem] font-medium text-[var(--text-tertiary)]">
                    {entry.label}
                  </dt>
                  <dd className="mt-1 text-[0.9375rem] leading-[1.55] text-[var(--text-primary)] text-pretty">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.875rem] font-medium leading-[1.55] text-[var(--text-secondary)]">
              Notice the order: clarify the bottleneck first, tighten the
              routine second, then let AI handle the repetitive drafting.
            </p>
          </div>
        </div>

        {/* 2. Membership journey + 3. Decisive next action panel */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-[1.375rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.625rem]">
              What happens after you join
            </h3>
            <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] sm:text-[1rem]">
              Getting started is straightforward and designed for owners with
              full schedules.
            </p>

            <ol className="mt-7">
              {MEMBERSHIP_STEPS.map((step, idx) => (
                <OnboardingStep
                  key={step.stepNumber}
                  stepNumber={step.stepNumber}
                  title={step.title}
                  description={step.description}
                  isLast={idx === MEMBERSHIP_STEPS.length - 1}
                />
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-primary)] p-6 sm:p-7 lg:col-span-5">
            <h3 className="font-display text-[1.25rem] font-medium leading-[1.22] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.375rem]">
              Bring your first bottleneck inside.
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
              One practical improvement to your weekly workload is worth more
              than watching hours of generic tutorials.
            </p>

            <ul className="mt-5 space-y-2.5" role="list">
              {ACTION_REASSURANCES.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[0.875rem] leading-[1.5] text-[var(--text-primary)] sm:text-[0.9375rem]"
                >
                  <Check
                    size={16}
                    strokeWidth={2}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className="mt-[0.18rem] shrink-0 text-[var(--action-primary)]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <JoinCommunityLink
                ctaLocation="onboarding"
                variant="primary"
                className="w-full"
              />
              <p className="mt-2.5 text-center text-[0.8125rem] leading-snug text-[var(--text-tertiary)]">
                Opens Clockout Local Business Owners on Whop
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
