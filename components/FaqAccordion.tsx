'use client';

import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItemCopy } from '@/lib/landing-copy';
import {
  MOTION_BUDGET_MS,
  resolveFaqDisclosureAction,
} from '@/lib/motion-choreography';

interface FaqAccordionProps {
  items: readonly FaqItemCopy[];
  initialVisibleCount?: number;
  showMoreLabel: string;
  showLessLabel: string;
}

interface PendingAnimation {
  rafId?: number;
  closeTimer?: number;
  cleanupListener?: () => void;
}

/**
 * Progressively enhanced, zero-CLS native <details>/<summary> FAQ accordion.
 * - All 10 FAQ items exist in initial SSR HTML and start collapsed for zero hydration shift.
 * - Top 5 highest-intent objections render immediately; questions 6-10 live inside a native
 *   outer <details class="faq-more-group"> so expanding works 100% with or without JavaScript.
 * - Hash links targeting any `#faq-*` item (including items 6-10) automatically open the outer
 *   group and the target question.
 */
export function FaqAccordion({
  items,
  initialVisibleCount = 5,
  showMoreLabel,
  showLessLabel,
}: FaqAccordionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const moreGroupRef = useRef<HTMLDetailsElement | null>(null);
  const pendingRef = useRef<Map<string, PendingAnimation>>(new Map());
  const openingRef = useRef<Set<string>>(new Set());

  const clearPending = (id: string) => {
    const pending = pendingRef.current.get(id);
    if (!pending) return;
    if (pending.rafId !== undefined) {
      window.cancelAnimationFrame(pending.rafId);
    }
    if (pending.closeTimer !== undefined) {
      window.clearTimeout(pending.closeTimer);
    }
    pending.cleanupListener?.();
    pendingRef.current.delete(id);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.dataset.enhanced = 'true';

    const openFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, '');
      if (!rawHash) return;
      const target = container.querySelector<HTMLDetailsElement>(
        `details.faq-item#${CSS.escape(rawHash)}`
      );
      if (!target) return;

      const moreGroup = moreGroupRef.current;
      if (moreGroup && moreGroup.contains(target) && !moreGroup.open) {
        moreGroup.open = true;
      }

      target.open = true;
      target.dataset.expanded = 'true';
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);

    const pendingMap = pendingRef.current;
    const openingSet = openingRef.current;

    return () => {
      window.removeEventListener('hashchange', openFromHash);
      for (const [, pending] of pendingMap) {
        if (pending.rafId !== undefined) {
          window.cancelAnimationFrame(pending.rafId);
        }
        if (pending.closeTimer !== undefined) {
          window.clearTimeout(pending.closeTimer);
        }
        pending.cleanupListener?.();
      }
      pendingMap.clear();
      openingSet.clear();
      delete container.dataset.enhanced;
    };
  }, []);

  const handleSummaryClick = (
    event: MouseEvent<HTMLElement>,
    id: string
  ) => {
    const details = event.currentTarget.parentElement as HTMLDetailsElement | null;
    if (!details) return;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const action = resolveFaqDisclosureAction({
      open: details.open,
      expanded: details.dataset.expanded === 'true',
      reducedMotion,
    });

    if (action === 'native') {
      clearPending(id);
      openingRef.current.delete(id);
      return;
    }

    event.preventDefault();
    clearPending(id);

    if (action === 'resume-open') {
      openingRef.current.delete(id);
      details.dataset.expanded = 'true';
      return;
    }

    if (action === 'open-from-closed') {
      openingRef.current.add(id);
      details.dataset.expanded = 'false';
      details.open = true;

      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          openingRef.current.delete(id);
          pendingRef.current.delete(id);
          details.dataset.expanded = 'true';
        });
        pendingRef.current.set(id, { rafId: raf2 });
      });
      pendingRef.current.set(id, { rafId: raf1 });
      return;
    }

    // action === 'close'
    openingRef.current.delete(id);
    details.dataset.expanded = 'false';

    const panel = details.querySelector<HTMLElement>('.faq-panel');
    const finalizeClose = () => {
      clearPending(id);
      if (details.dataset.expanded === 'false') {
        details.open = false;
      }
    };

    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.target === panel && e.propertyName === 'grid-template-rows') {
        finalizeClose();
      }
    };

    if (panel) {
      panel.addEventListener('transitionend', onTransitionEnd);
    }

    const closeTimer = window.setTimeout(
      finalizeClose,
      MOTION_BUDGET_MS.accordion + 70
    );

    pendingRef.current.set(id, {
      closeTimer,
      cleanupListener: panel
        ? () => panel.removeEventListener('transitionend', onTransitionEnd)
        : undefined,
    });
  };

  const handleNativeToggle = (
    event: SyntheticEvent<HTMLDetailsElement>,
    id: string
  ) => {
    if (openingRef.current.has(id)) return;
    const details = event.currentTarget;
    details.dataset.expanded = details.open ? 'true' : 'false';
  };

  const primaryItems = items.slice(0, initialVisibleCount);
  const additionalItems = items.slice(initialVisibleCount);

  const renderFaqItem = (item: FaqItemCopy) => (
    <details
      key={item.id}
      id={item.id}
      data-expanded="false"
      onToggle={(event) => handleNativeToggle(event, item.id)}
      className="faq-item scroll-mt-24 scroll-mb-24 border-b border-[var(--border-subtle)] md:scroll-mb-8"
    >
      <summary
        onClick={(event) => handleSummaryClick(event, item.id)}
        className="faq-trigger -mx-2.5 flex min-h-[56px] cursor-pointer items-center justify-between gap-5 rounded-md px-2.5 py-3.5 text-left text-[1rem] font-semibold leading-snug text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:text-[1.03125rem]"
      >
        <span>{item.question}</span>
        <ChevronDown
          size={19}
          strokeWidth={1.75}
          absoluteStrokeWidth
          aria-hidden="true"
          className="faq-chevron shrink-0 text-[var(--text-tertiary)]"
        />
      </summary>

      <div className="faq-panel">
        <div className="faq-panel-inner">
          <div className="pb-5 pr-6 text-[0.9375rem] leading-[1.62] text-[var(--text-secondary)] text-pretty sm:pr-10">
            <p>{item.answer}</p>
          </div>
        </div>
      </div>
    </details>
  );

  return (
    <div
      ref={containerRef}
      className="faq-accordion border-t border-[var(--border-default)] lg:col-span-8"
    >
      {primaryItems.map(renderFaqItem)}

      {additionalItems.length > 0 && (
        <details ref={moreGroupRef} className="faq-more-group">
          <summary className="faq-more-summary mt-4 inline-flex min-h-[44px] scroll-mb-24 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--surface-card)] px-4 py-2 text-[0.875rem] font-semibold whitespace-nowrap shrink-0 text-[var(--text-primary)] hover:border-[var(--border-active)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] md:scroll-mb-8">
            <span className="faq-more-text">{showMoreLabel}</span>
            <span className="faq-less-text">{showLessLabel}</span>
            <ChevronDown
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="faq-chevron faq-more-chevron shrink-0 text-[var(--text-tertiary)]"
            />
          </summary>

          <div className="mt-3 border-t border-[var(--border-subtle)]">
            {additionalItems.map(renderFaqItem)}
          </div>
        </details>
      )}
    </div>
  );
}
