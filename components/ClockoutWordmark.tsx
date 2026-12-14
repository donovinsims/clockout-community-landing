import Image from 'next/image';
import clockoutMark from '@/public/images/clockout-mark.svg';

interface ClockoutWordmarkProps {
  className?: string;
  priority?: boolean;
}

export function ClockoutWordmark({
  className = '',
  priority = false,
}: ClockoutWordmarkProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-[var(--text-primary)] ${className}`}
    >
      <Image
        src={clockoutMark}
        alt=""
        width={22}
        height={22}
        priority={priority}
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="h-[22px] w-[22px] shrink-0"
      />
      <span className="font-display text-[1.3125rem] font-normal leading-none tracking-[-0.03em] sm:text-[1.4375rem]">
        clockout
      </span>
    </span>
  );
}
