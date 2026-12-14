import { HEADER_COPY } from '@/lib/landing-copy';
import { ClockoutWordmark } from './ClockoutWordmark';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function Header() {
  return (
    <header
      id="top"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <SectionContainer className="flex h-[58px] items-center justify-between gap-6 sm:h-16 sm:gap-8">
        <a
          href="#top"
          aria-label="Clockout, return to top"
          className="inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--action-primary)]"
        >
          <ClockoutWordmark priority />
        </a>

        <nav
          aria-label="Page sections"
          className="hidden md:flex md:items-center md:gap-7"
        >
          {HEADER_COPY.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-[0.875rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-[var(--text-primary)] hover:underline hover:decoration-[var(--border-default)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <JoinCommunityLink
          ctaLocation="header"
          label={HEADER_COPY.ctaLabel}
          variant="header"
        />
      </SectionContainer>
    </header>
  );
}
