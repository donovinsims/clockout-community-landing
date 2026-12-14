import type { LucideIcon } from 'lucide-react';

interface TopicItemProps {
  index: string;
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function TopicItem({
  index,
  category,
  title,
  description,
  icon: Icon,
}: TopicItemProps) {
  return (
    <li className="border-t border-[var(--border-default)] pt-5">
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
          className="shrink-0 text-[var(--text-tertiary)]"
        />
      </div>

      <h3 className="mt-2.5 text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
        {title}
      </h3>

      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
        {description}
      </p>
    </li>
  );
}
