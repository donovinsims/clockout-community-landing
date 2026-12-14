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
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 font-semibold tracking-[-0.02em] text-[var(--text-primary)] ${className}`}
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
      <span className="text-[1.125rem] leading-none">clockout</span>
    </span>
  );
}
