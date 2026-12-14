import { HEADER_COPY } from '@/lib/landing-copy';
import { ClockoutWordmark } from './ClockoutWordmark';
import { HeaderNav } from './HeaderNav';
import { JoinCommunityLink } from './JoinCommunityLink';
import { SectionContainer } from './SectionContainer';

export function Header() {
  return (
    <header
      id="top"
      className="border-b border-[var(--border-subtle)] bg-[var(--surface-page)] md:sticky md:top-0 md:z-30 md:bg-[var(--surface-page)]/95 md:backdrop-blur-sm"
    >
      <SectionContainer className="flex h-[58px] items-center justify-between gap-4 sm:h-16 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <div className="flex items-center lg:justify-self-start">
          <a
            href="#top"
            aria-label="Clockout, return to top"
            className="link-press-subtle inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          >
            <ClockoutWordmark priority />
          </a>
        </div>

        <HeaderNav links={HEADER_COPY.navLinks} />

        <div className="flex items-center lg:justify-self-end">
          <JoinCommunityLink
            ctaLocation="header"
            label={HEADER_COPY.ctaLabel}
            variant="header"
          />
        </div>
      </SectionContainer>
    </header>
  );
}
