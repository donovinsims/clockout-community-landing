import { ArrowDown, Check, Mic } from 'lucide-react';
import { HERO_COPY } from '@/lib/landing-copy';

const WAVEFORM_BAR_CLASSES: readonly string[] = [
  'h-1.5',
  'h-3',
  'h-2',
  'h-3.5',
  'h-2.5',
  'h-1.5',
  'h-3.5',
  'h-4',
  'h-2.5',
  'h-1.5',
  'h-3',
  'h-3.5',
  'h-2',
  'h-3',
  'h-2',
  'h-1.5',
  'h-2.5',
  'h-1.5',
];

export function HeroWorkflowDemo() {
  const { workflowDemo } = HERO_COPY;
  const { rawStage, processStage, outputStage } = workflowDemo;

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

      <ol className="mt-4">
        {/* Stage 1: Raw voice-note capture (purely illustrative waveform, no playback affordance) */}
        <li>
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
              <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                {rawStage.step}
              </span>
              <span aria-hidden="true">·</span>
              <span>{rawStage.meta}</span>
            </p>

            <div
              aria-hidden="true"
              className="flex items-center gap-2 text-[var(--action-primary)]"
            >
              <Mic size={14} strokeWidth={2} className="shrink-0" />
              <div className="flex items-center gap-[2.5px]">
                {WAVEFORM_BAR_CLASSES.map((heightClass, index) => (
                  <span
                    key={index}
                    className={`w-[2px] rounded-full bg-[var(--action-primary)]/45 ${heightClass}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-2 text-[0.84375rem] italic leading-[1.52] text-[var(--text-secondary)] text-pretty">
            {rawStage.transcript}
          </p>
        </li>

        {/* Visual flow connector 1 -> 2 */}
        <li aria-hidden="true" className="my-2.5 flex items-center gap-2.5">
          <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          <ArrowDown
            size={14}
            strokeWidth={2}
            className="shrink-0 text-[var(--action-primary)]"
          />
          <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        </li>

        {/* Stage 2: Explicit process-first 4-fact capture grid */}
        <li>
          <p className="flex items-center gap-2 text-[0.78125rem] font-medium text-[var(--text-tertiary)]">
            <span className="font-semibold tabular-nums text-[var(--action-primary)]">
              {processStage.step}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[var(--text-primary)]">
              {processStage.meta}
            </span>
          </p>

          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl bg-[var(--surface-tint)] px-3.5 py-3">
            {processStage.fields.map((field) => (
              <div key={field.label} className="min-w-0">
                <dt className="text-[0.71875rem] font-medium leading-tight text-[var(--text-tertiary)]">
                  {field.label}
                </dt>
                <dd className="mt-0.5 text-[0.8125rem] font-semibold leading-snug tabular-nums text-[var(--text-primary)]">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </li>

        {/* Visual flow connector 2 -> 3 */}
        <li aria-hidden="true" className="my-2.5 flex items-center gap-2.5">
          <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          <ArrowDown
            size={14}
            strokeWidth={2}
            className="shrink-0 text-[var(--action-primary)]"
          />
          <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        </li>

        {/* Stage 3: Clean AI-assisted customer follow-up draft with owner-review status */}
        <li>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.78125rem]">
            <p className="flex items-center gap-2 font-medium text-[var(--text-tertiary)]">
              <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                {outputStage.step}
              </span>
              <span aria-hidden="true">·</span>
              <span>{outputStage.meta}</span>
            </p>

            <p className="inline-flex items-center gap-1 text-[0.75rem] font-semibold text-[var(--action-primary)]">
              <Check size={13} strokeWidth={2.25} aria-hidden="true" />
              <span>{outputStage.statusLabel}</span>
            </p>
          </div>

          <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5">
            <p className="text-[0.875rem] leading-[1.54] text-[var(--text-primary)] text-pretty">
              {outputStage.draft}
            </p>
          </div>
        </li>
      </ol>

      <p className="mt-3.5 border-t border-[var(--border-subtle)] pt-3 text-[0.75rem] font-medium leading-[1.45] text-[var(--text-tertiary)]">
        {workflowDemo.reviewNote}
      </p>
    </aside>
  );
}
