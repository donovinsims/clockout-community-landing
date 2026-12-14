interface ExerciseStepProps {
  stepNumber: string;
  question: string;
  guidance: string;
  isActive?: boolean;
  isPinned?: boolean;
  onHover?: () => void;
  onToggle?: () => void;
}

export function ExerciseStep({
  stepNumber,
  question,
  guidance,
  isActive = false,
  isPinned = false,
  onHover,
  onToggle,
}: ExerciseStepProps) {
  return (
    <li
      data-active={isActive ? 'true' : 'false'}
      onMouseEnter={onHover}
      className="worksheet-step border-t border-[var(--border-default)] pt-4 sm:pt-5"
    >
      <p className="text-[0.8125rem] font-semibold tabular-nums text-[var(--action-primary)]">
        {onToggle ? (
          <button
            type="button"
            aria-pressed={isPinned}
            aria-label={`Highlight Question ${stepNumber} in the illustrative walkthrough`}
            onClick={onToggle}
            onFocus={onHover}
            className="cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]"
          >
            Question {stepNumber}
          </button>
        ) : (
          <>Question {stepNumber}</>
        )}
      </p>
      <h4 className="mt-1.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] text-balance">
        {question}
      </h4>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty">
        {guidance}
      </p>
    </li>
  );
}
