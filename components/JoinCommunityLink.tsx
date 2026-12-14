'use client';

import { useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  buildWhopJoinUrl,
  extractAllowedUtms,
  WHOP_COMMUNITY_URL,
  type CtaLocation,
} from '@/lib/community-config';
import { trackCommunityJoinClick } from '@/lib/analytics';

interface JoinCommunityLinkProps {
  ctaLocation: CtaLocation;
  label?: string;
  variant?: 'primary' | 'header' | 'onDark' | 'sticky';
  fullWidthOnMobile?: boolean;
  tabIndex?: number;
  className?: string;
}

function subscribeToLocation(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

function getClientWhopHref(): string {
  return buildWhopJoinUrl(window.location.search);
}

function getServerWhopHref(): string {
  return WHOP_COMMUNITY_URL;
}

export function JoinCommunityLink({
  ctaLocation,
  label = 'Join free',
  variant = 'primary',
  fullWidthOnMobile = false,
  tabIndex,
  className = '',
}: JoinCommunityLinkProps) {
  const href = useSyncExternalStore(
    subscribeToLocation,
    getClientWhopHref,
    getServerWhopHref
  );

  const handleClick = () => {
    try {
      const utms = extractAllowedUtms(window.location.search);
      trackCommunityJoinClick(ctaLocation, utms);
    } catch {
      // Never obstruct membership navigation.
    }
  };

  const baseClasses =
    'group inline-flex items-center justify-center gap-2 rounded-lg border border-transparent font-medium whitespace-nowrap shrink-0 transition-[background-color,transform,box-shadow] duration-150 ease-out active:scale-[0.985]';

  const variantClasses: Record<
    NonNullable<JoinCommunityLinkProps['variant']>,
    string
  > = {
    primary:
      'min-h-[52px] ps-6 pe-5 text-[1rem] leading-none text-white bg-[var(--action-primary)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] shadow-[0_1px_2px_rgba(11,11,13,0.14)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--action-primary)]',
    header:
      'min-h-[44px] px-4 text-[0.875rem] sm:text-[0.9375rem] leading-none text-white bg-[var(--action-primary)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--action-primary)]',
    onDark:
      'min-h-[52px] ps-6 pe-5 text-[1rem] leading-none text-white bg-[var(--action-primary)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] shadow-[0_0_0_1px_rgba(255,255,255,0.16)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white',
    sticky:
      'min-h-[48px] ps-5 pe-4 text-[0.9375rem] leading-none text-white bg-[var(--action-primary)] hover:bg-[var(--action-hover)] active:bg-[var(--action-active)] shadow-[0_1px_2px_rgba(11,11,13,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)]',
  };

  const widthClasses = fullWidthOnMobile ? 'w-full sm:w-auto' : '';
  const showArrow = variant !== 'header';

  return (
    <a
      href={href}
      onClick={handleClick}
      tabIndex={tabIndex}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClasses} ${className}`}
    >
      <span className="block">{label}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          strokeWidth={2}
          absoluteStrokeWidth
          aria-hidden="true"
          className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5 rtl:-scale-x-100"
        />
      )}
    </a>
  );
}
