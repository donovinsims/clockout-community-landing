import { HEADER_COPY } from '@/lib/landing-copy';
import { ClockoutWordmark } from './ClockoutWordmark';
import { HeaderNav } from './HeaderNav';
import { JoinCommunityLink } from './JoinCommunityLink';
import { MobileJumpNav } from './MobileJumpNav';
import { SectionContainer } from './SectionContainer';

export function Header() {
  return (
    <>
      <header
        id="top"
        className="border-b border-[var(--border-subtle)] bg-[var(--surface-page)] md:sticky md:top-0 md:z-30 md:bg-[var(--surface-page)]/95 md:backdrop-blur-sm"
      >
        <SectionContainer className="flex h-[58px] items-center justify-between gap-6 sm:h-16 sm:gap-8">
          <a
            href="#top"
            aria-label="Clockout, return to top"
            className="link-press-subtle inline-flex min-h-[44px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          >
            <ClockoutWordmark priority />
          </a>

          <HeaderNav links={HEADER_COPY.navLinks} />

          <JoinCommunityLink
            ctaLocation="header"
            label={HEADER_COPY.ctaLabel}
            variant="header"
          />
        </SectionContainer>
      </header>

      <MobileJumpNav />
    </>
  );
}
