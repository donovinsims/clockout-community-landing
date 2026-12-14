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
      const next = resolveActiveSectionId(bounds, triggerLineY);
      setActiveId((prev) => (prev === next ? prev : next));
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
  }, [links]);

  return (
    <nav
      aria-label="Page sections"
      className="hidden md:flex md:items-center md:gap-7"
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
