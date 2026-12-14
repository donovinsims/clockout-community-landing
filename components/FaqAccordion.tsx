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
}

interface PendingAnimation {
  rafId?: number;
  closeTimer?: number;
  cleanupListener?: () => void;
}

/**
 * Progressively enhanced native <details>/<summary> FAQ accordion.
 * - Without JavaScript: renders native HTML disclosure elements (Question 1 open,
 *   all 10 answers in SSR HTML, native keyboard Enter/Space and screen-reader semantics).
 * - With JavaScript (standard motion): adds smooth, interruptible 0fr <-> 1fr
 *   grid-track height transitions and subtle opacity/blur settle (transitions.dev 21-accordion).
 * - Under prefers-reduced-motion: delegates immediately to native <details> toggling.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pendingRef = useRef<Map<number, PendingAnimation>>(new Map());
  const openingRef = useRef<Set<number>>(new Set());

  const clearPending = (idx: number) => {
    const pending = pendingRef.current.get(idx);
    if (!pending) return;
    if (pending.rafId !== undefined) {
      window.cancelAnimationFrame(pending.rafId);
    }
    if (pending.closeTimer !== undefined) {
      window.clearTimeout(pending.closeTimer);
    }
    pending.cleanupListener?.();
    pendingRef.current.delete(idx);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.dataset.enhanced = 'true';

    const pendingMap = pendingRef.current;
    const openingSet = openingRef.current;

    return () => {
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
    idx: number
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
      clearPending(idx);
      openingRef.current.delete(idx);
      return;
    }

    event.preventDefault();
    clearPending(idx);

    if (action === 'resume-open') {
      openingRef.current.delete(idx);
      details.dataset.expanded = 'true';
      return;
    }

    if (action === 'open-from-closed') {
      openingRef.current.add(idx);
      details.dataset.expanded = 'false';
      details.open = true;

      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          openingRef.current.delete(idx);
          pendingRef.current.delete(idx);
          details.dataset.expanded = 'true';
        });
        pendingRef.current.set(idx, { rafId: raf2 });
      });
      pendingRef.current.set(idx, { rafId: raf1 });
      return;
    }

    // action === 'close'
    openingRef.current.delete(idx);
    details.dataset.expanded = 'false';

    const panel = details.querySelector<HTMLElement>('.faq-panel');
    const finalizeClose = () => {
      clearPending(idx);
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

    pendingRef.current.set(idx, {
      closeTimer,
      cleanupListener: panel
        ? () => panel.removeEventListener('transitionend', onTransitionEnd)
        : undefined,
    });
  };

  const handleNativeToggle = (
    event: SyntheticEvent<HTMLDetailsElement>,
    idx: number
  ) => {
    if (openingRef.current.has(idx)) return;
    const details = event.currentTarget;
    details.dataset.expanded = details.open ? 'true' : 'false';
  };

  return (
    <div
      ref={containerRef}
      className="faq-accordion border-t border-[var(--border-default)] lg:col-span-8"
    >
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          data-expanded={idx === 0 ? 'true' : 'false'}
          onToggle={(event) => handleNativeToggle(event, idx)}
          className="faq-item border-b border-[var(--border-subtle)]"
        >
          <summary
            onClick={(event) => handleSummaryClick(event, idx)}
            className="faq-trigger -mx-2.5 flex min-h-[58px] cursor-pointer items-center justify-between gap-5 rounded-md px-2.5 py-4 text-left text-[1.03125rem] font-semibold leading-snug text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--action-primary)] sm:text-[1.0625rem]"
          >
            <span>{item.question}</span>
            <ChevronDown
              size={20}
              strokeWidth={1.75}
              absoluteStrokeWidth
              aria-hidden="true"
              className="faq-chevron shrink-0 text-[var(--text-tertiary)]"
            />
          </summary>

          <div className="faq-panel">
            <div className="faq-panel-inner">
              <div className="pb-5 pr-6 text-[0.9375rem] leading-[1.64] text-[var(--text-secondary)] text-pretty sm:pr-10 sm:text-[1rem]">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
