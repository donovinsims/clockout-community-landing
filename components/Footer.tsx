import {
  CLOCKOUT_CONTACT_EMAIL,
  CLOCKOUT_PRIVACY_URL,
  CLOCKOUT_WEBSITE_URL,
  COMMUNITY_OFFICIAL_NAME,
} from '@/lib/community-config';
import { ClockoutWordmark } from './ClockoutWordmark';
import { SectionContainer } from './SectionContainer';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-10 pb-[max(2.75rem,env(safe-area-inset-bottom))] sm:py-12">
      <SectionContainer>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[460px]">
            <ClockoutWordmark />
            <p className="mt-2.5 text-[0.9375rem] font-semibold text-[var(--text-primary)]">
              {COMMUNITY_OFFICIAL_NAME}
            </p>
            <p className="mt-1 text-[0.875rem] leading-[1.58] text-[var(--text-secondary)]">
              A free AI education community by Clockout in Roscoe, Illinois,
              serving business owners across the Stateline region.
            </p>
          </div>

          <nav
            aria-label="Clockout links"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.875rem] font-medium text-[var(--text-secondary)]"
          >
            <a
              href={CLOCKOUT_WEBSITE_URL}
              className="inline-flex min-h-[44px] items-center rounded-sm underline decoration-[var(--border-default)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]"
            >
              clockout.us
            </a>
            <a
              href={CLOCKOUT_PRIVACY_URL}
              className="inline-flex min-h-[44px] items-center rounded-sm underline decoration-[var(--border-default)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]"
            >
              Privacy
            </a>
            <a
              href={`mailto:${CLOCKOUT_CONTACT_EMAIL}`}
              className="inline-flex min-h-[44px] items-center rounded-sm underline decoration-[var(--border-default)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]"
            >
              {CLOCKOUT_CONTACT_EMAIL}
            </a>
          </nav>
        </div>
      </SectionContainer>
    </footer>
  );
}
