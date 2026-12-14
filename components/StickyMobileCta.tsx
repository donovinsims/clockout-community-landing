'use client';

import { useEffect, useState } from 'react';
import { computeStickyCtaVisibility } from '@/lib/community-config';
import { STICKY_MOBILE_COPY } from '@/lib/landing-copy';
import { JoinCommunityLink } from './JoinCommunityLink';

export function StickyMobileCta() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero-cta-sentinel');
    const finalEl = document.getElementById('final-cta');
    if (!heroEl || !finalEl) return;

    let rafId: number | null = null;

    const evaluate = () => {
      rafId = null;
      const heroRect = heroEl.getBoundingClientRect();
      const finalRect = finalEl.getBoundingClientRect();
      const avoidEls = document.querySelectorAll<HTMLElement>(
        '[data-sticky-cta-avoid="true"]'
      );
      const midCtaBounds = Array.from(avoidEls).map((el) => {
        const rect = el.getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom };
      });

      const nextVisible = computeStickyCtaVisibility({
        heroBottom: heroRect.bottom,
        finalTop: finalRect.top,
        viewportHeight: window.innerHeight,
        midCtaBounds,
      });
      setIsVisible((prev) => (prev === nextVisible ? prev : nextVisible));
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, []);

  return (
    <div
      aria-hidden={!isVisible}
      inert={!isVisible ? true : undefined}
      data-visible={isVisible ? 'true' : 'false'}
      className="sticky-cta-bar fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-default)] bg-[var(--surface-page)]/96 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[0.8125rem] font-semibold leading-tight text-[var(--text-primary)]">
            {STICKY_MOBILE_COPY.title}
          </p>
          <p className="truncate text-[0.75rem] leading-tight text-[var(--text-tertiary)]">
            {STICKY_MOBILE_COPY.subtitle}
          </p>
        </div>
        <JoinCommunityLink
          ctaLocation="sticky_mobile"
          label={STICKY_MOBILE_COPY.ctaLabel}
          variant="sticky"
          tabIndex={isVisible ? 0 : -1}
        />
      </div>
    </div>
  );
}
