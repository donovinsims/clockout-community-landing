import { HEADER_COPY } from '@/lib/landing-copy';
import { SectionContainer } from './SectionContainer';

export function MobileJumpNav() {
  return (
    <nav
      aria-label={HEADER_COPY.mobileJumpLabel}
      className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] md:hidden"
    >
      <SectionContainer className="no-scrollbar flex items-center justify-between gap-1 overflow-x-auto py-1">
        {HEADER_COPY.navLinks.map((link, idx) => (
          <div key={link.href} className="flex items-center shrink-0">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className="pr-1 text-[0.75rem] text-[var(--text-tertiary)]"
              >
                ·
              </span>
            )}
            <a
              href={link.href}
              className="link-press-subtle inline-flex min-h-[40px] items-center rounded-md px-1 text-[0.78125rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          </div>
        ))}
      </SectionContainer>
    </nav>
  );
}
