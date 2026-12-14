import Image from 'next/image';
import { FOUNDER_COPY } from '@/lib/landing-copy';
import founderPhoto from '@/public/images/donovin-sims.jpg';

export function FounderCredibility() {
  return (
    <aside
      aria-label="Note from founder Donovin Sims"
      className="rounded-2xl border border-[var(--border-default)] bg-[var(--surface-subtle)] p-5 sm:p-6 lg:p-7"
    >
      <div className="flex items-center gap-4">
        <Image
          src={founderPhoto}
          alt="Donovin Sims, founder of Clockout and host of AI for Stateline Business Owners"
          width={88}
          height={88}
          sizes="(max-width: 640px) 68px, 84px"
          referrerPolicy="no-referrer"
          className="h-[68px] w-[68px] shrink-0 rounded-xl object-cover object-top outline outline-1 -outline-offset-1 outline-black/10 sm:h-[84px] sm:w-[84px]"
        />
        <div className="min-w-0">
          <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
            {FOUNDER_COPY.greeting}
          </h3>
          <p className="mt-1 text-[0.875rem] font-medium leading-snug text-[var(--text-secondary)]">
            {FOUNDER_COPY.roleLine}
          </p>
        </div>
      </div>

      <p className="mt-4 text-[0.9375rem] leading-[1.62] text-[var(--text-secondary)] text-pretty">
        {FOUNDER_COPY.story}
      </p>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <p className="font-display text-[0.96875rem] font-medium leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
          &ldquo;{FOUNDER_COPY.operatingRule}&rdquo;
        </p>
      </div>
    </aside>
  );
}
