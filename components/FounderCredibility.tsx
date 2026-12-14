import Image from 'next/image';
import founderPhoto from '@/public/images/donovin-sims.jpg';

export function FounderCredibility() {
  return (
    <aside
      aria-label="Community host"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 lg:p-7"
    >
      <div className="flex items-center gap-4 sm:items-start lg:gap-5">
        <Image
          src={founderPhoto}
          alt="Donovin Sims, founder of Clockout"
          width={112}
          height={112}
          priority
          sizes="(max-width: 640px) 72px, (max-width: 1024px) 84px, 108px"
          referrerPolicy="no-referrer"
          className="h-[72px] w-[72px] shrink-0 rounded-lg object-cover object-top outline outline-1 -outline-offset-1 outline-black/10 sm:h-[84px] sm:w-[84px] lg:h-[108px] lg:w-[108px]"
        />
        <div className="min-w-0">
          <p className="text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--text-primary)] lg:text-[1.0625rem]">
            Hosted by Donovin Sims
          </p>
          <p className="mt-1 text-[0.875rem] font-medium leading-snug text-[var(--text-secondary)]">
            Founder of Clockout · Roscoe, Illinois
          </p>
          <p className="mt-2 hidden text-[0.875rem] leading-[1.55] text-[var(--text-tertiary)] sm:block lg:hidden">
            Product &amp; operations background at Uber and digital product work
            at Walgreens.
          </p>
        </div>
      </div>

      <p className="mt-4 text-[0.9375rem] leading-[1.6] text-[var(--text-secondary)] text-pretty sm:hidden lg:mt-5 lg:block">
        Before founding Clockout in Roscoe, Donovin worked in product and
        operations at Uber and digital product at Walgreens. He started this
        community to help nearby owners cut through AI noise and fix practical
        operational bottlenecks.
      </p>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <p className="font-display text-[0.9375rem] font-medium leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
          &ldquo;Find the bottleneck. Fix the process. Automate the rest.&rdquo;
        </p>
        <p className="mt-2 text-[0.8125rem] leading-[1.55] text-[var(--text-tertiary)] text-pretty">
          Open to business owners in Roscoe, Rockford, Rockton, Loves Park,
          Machesney Park, South Beloit, and the greater Stateline area.
        </p>
      </div>
    </aside>
  );
}
