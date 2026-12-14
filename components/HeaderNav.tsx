'use client';

import { useEffect, useState } from 'react';
import { resolveActiveSectionId } from '@/lib/motion-choreography';

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

interface HeaderNavProps {
  links: readonly NavLinkItem[];
}

export function HeaderNav({ links }: HeaderNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sectionIds = links
      .map((link) => link.href.replace(/^#/, ''))
      .filter(Boolean);

    if (sectionIds.length === 0) return;

    let rafId: number | null = null;

    const evaluate = () => {
      rafId = null;
      const bounds = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id, top: rect.top, bottom: rect.bottom };
        })
        .filter((item): item is { id: string; top: number; bottom: number } =>
          Boolean(item)
        );

      const triggerLineY = Math.min(220, window.innerHeight * 0.3);
      const finalCtaEl = document.getElementById('final-cta');
      const next = resolveActiveSectionId(bounds, triggerLineY, {
        trailingSectionTop: finalCtaEl
          ? finalCtaEl.getBoundingClientRect().top
          : undefined,
        trailingClearLineY: window.innerHeight * 0.52,
      });
      setActiveId((prev) => (prev === next ? prev : next));
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleEvaluate);
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
      resizeObserver?.disconnect();
    };
  }, [links]);

  return (
    <nav
      aria-label="Page sections"
      className="hidden lg:flex lg:items-center lg:justify-center lg:gap-7"
    >
      {links.map((link) => {
        const targetId = link.href.replace(/^#/, '');
        const isActive = activeId === targetId;

        return (
          <a
            key={link.href}
            href={link.href}
            data-active={isActive ? 'true' : 'false'}
            aria-current={isActive ? 'location' : undefined}
            className="nav-link-editorial inline-flex min-h-[44px] items-center rounded-sm text-[0.875rem] font-medium whitespace-nowrap shrink-0 text-[var(--text-secondary)]"
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
