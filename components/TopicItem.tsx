import type { CSSProperties } from 'react';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import type {
  AssessmentProblemId,
  OperationalTopicId,
} from '@/lib/bottleneck-assessment';

interface TopicItemProps {
  index: OperationalTopicId;
  problemId: AssessmentProblemId;
  category: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: LucideIcon;
  isSelected?: boolean;
  onSelectProblem?: (problemId: AssessmentProblemId) => void;
  revealDelayMs?: number;
}

export function TopicItem({
  index,
  problemId,
  category,
  title,
  description,
  actionLabel,
  icon: Icon,
  isSelected = false,
  onSelectProblem,
  revealDelayMs = 0,
}: TopicItemProps) {
  const revealStyle = {
    '--reveal-delay': `${revealDelayMs}ms`,
  } as CSSProperties;

  return (
    <li
      style={revealStyle}
      data-selected={isSelected ? 'true' : 'false'}
      className="topic-item-editorial editorial-reveal-child flex flex-col justify-between border-t border-[var(--border-default)] pt-5"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-[var(--text-tertiary)]">
            <span className="font-semibold tabular-nums text-[var(--action-primary)]">
              {index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{category}</span>
          </p>
          <Icon
            size={16}
            strokeWidth={1.75}
            absoluteStrokeWidth
            aria-hidden="true"
            className="topic-item-icon shrink-0 text-[var(--text-tertiary)]"
          />
        </div>

        <h3 className="mt-2.5 text-[1.09375rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
          {title}
        </h3>

        <p className="mt-2 text-[0.9375rem] leading-[1.58] text-[var(--text-secondary)] text-pretty">
          {description}
        </p>
      </div>

      <div className="mt-3.5">
        {onSelectProblem ? (
          <button
            type="button"
            onClick={() => onSelectProblem(problemId)}
            aria-label={`${actionLabel}: ${title}`}
            className="group cta-tactile inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm text-[0.875rem] font-semibold whitespace-nowrap shrink-0 text-[var(--action-primary)] hover:text-[var(--action-hover)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              size={14}
              strokeWidth={2}
              absoluteStrokeWidth
              aria-hidden="true"
              className="cta-arrow-right shrink-0"
            />
          </button>
        ) : (
          <a
            href="#inside"
            className="group cta-tactile inline-flex min-h-[40px] items-center gap-1.5 rounded-sm text-[0.875rem] font-semibold whitespace-nowrap shrink-0 text-[var(--action-primary)]"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              size={14}
              strokeWidth={2}
              absoluteStrokeWidth
              aria-hidden="true"
              className="cta-arrow-right shrink-0"
            />
          </a>
        )}
      </div>
    </li>
  );
}
