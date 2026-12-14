import type { CSSProperties } from 'react';

interface OnboardingStepProps {
  stepNumber: string;
  title: string;
  description: string;
  isLast?: boolean;
  revealDelayMs?: number;
}

export function OnboardingStep({
  stepNumber,
  title,
  description,
  isLast = false,
  revealDelayMs = 0,
}: OnboardingStepProps) {
  const stepStyle = {
    '--reveal-delay': `${revealDelayMs}ms`,
  } as CSSProperties;

  const connectorStyle = {
    '--reveal-delay': `${revealDelayMs + 80}ms`,
  } as CSSProperties;

  return (
    <li
      style={stepStyle}
      className="editorial-reveal-child relative flex gap-4"
    >
      <div className="flex flex-col items-center">
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--bg-secondary)] text-[0.8125rem] font-semibold tabular-nums text-[var(--text-primary)]"
        >
          {stepNumber}
        </span>
        {!isLast && (
          <span
            aria-hidden="true"
            style={connectorStyle}
            className="timeline-connector-child mt-2 h-full w-px bg-[var(--border-subtle)]"
          />
        )}
      </div>

      <div className={isLast ? 'pb-1' : 'pb-7'}>
        <h4 className="pt-0.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
          {title}
        </h4>
        <p className="mt-1.5 max-w-[54ch] text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:text-[1rem]">
          {description}
        </p>
      </div>
    </li>
  );
}
