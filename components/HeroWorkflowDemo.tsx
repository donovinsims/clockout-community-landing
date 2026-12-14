import { HERO_COPY } from '@/lib/landing-copy';

export function HeroWorkflowDemo() {
  const { workflowDemo } = HERO_COPY;

  return (
    <aside
      aria-label={workflowDemo.badge}
      className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-subtle)] p-5 sm:p-6"
    >
      <div className="border-b border-[var(--border-subtle)] pb-3.5">
        <p className="text-[0.75rem] font-semibold tracking-[0.01em] text-[var(--action-primary)]">
          {workflowDemo.badge}
        </p>
        <h2 className="font-display mt-1 text-[1.1875rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] text-balance sm:text-[1.25rem]">
          {workflowDemo.title}
        </h2>
      </div>

      <ol className="mt-4 space-y-3.5">
        {workflowDemo.stages.map((stage, idx) => {
          const isFinalOutput = idx === workflowDemo.stages.length - 1;

          return (
            <li
              key={stage.step}
              className={
                idx > 0
                  ? 'border-t border-[var(--border-subtle)] pt-3.5'
                  : undefined
              }
            >
              <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
                <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                  {stage.step}
                </span>
                <span aria-hidden="true">·</span>
                <span>{stage.meta}</span>
              </p>

              {isFinalOutput ? (
                <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5">
                  <p className="text-[0.875rem] leading-[1.55] text-[var(--text-primary)] text-pretty">
                    {stage.content}
                  </p>
                </div>
              ) : (
                <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] text-pretty">
                  {stage.content}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[0.75rem] font-medium leading-[1.45] text-[var(--text-tertiary)]">
        {workflowDemo.reviewNote}
      </p>
    </aside>
  );
}
