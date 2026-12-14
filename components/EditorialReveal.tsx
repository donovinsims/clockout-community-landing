'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Synchronizes progressive reveal state directly on the DOM element's
 * `data-reveal-state` attribute using native IntersectionObserver and
 * prefers-reduced-motion media checks (zero extra client runtime bundle).
 * - SSR HTML omits `pending`, so all content renders at opacity 1 for SEO & no-JS.
 * - On client mount, only elements genuinely below the initial viewport arm `pending`.
 * - Immediately reveals on intersection, hash jump, or keyboard `focusin` so
 *   focusable controls never remain visually hidden.
 */
function useProgressiveRevealDom(
  ref: React.RefObject<HTMLElement | null>,
  amount = 0.08
) {
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;

    const revealImmediately = () => {
      el.dataset.revealState = 'visible';
      observer?.disconnect();
      observer = null;
    };

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediately();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      revealImmediately();
      return;
    }

    el.dataset.revealState = 'pending';

    const handleFocusIn = () => {
      revealImmediately();
    };

    const handleHashChange = () => {
      const currentRect = el.getBoundingClientRect();
      if (
        currentRect.top <= window.innerHeight &&
        currentRect.bottom >= 0
      ) {
        revealImmediately();
      }
    };

    el.addEventListener('focusin', handleFocusIn);
    window.addEventListener('hashchange', handleHashChange);

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight * 0.96
          ) {
            revealImmediately();
            return;
          }
        }
      },
      { threshold: amount }
    );

    observer.observe(el);

    return () => {
      observer?.disconnect();
      el.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [amount, ref]);
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  distancePx?: number;
}

/**
 * Progressive, SEO-safe below-the-fold reveal container.
 * Renders at full opacity in SSR HTML; only elements genuinely below the fold
 * arm a subtle compositor-only rise + fade before settling into view.
 */
export function EditorialReveal({
  children,
  className = '',
  delayMs = 0,
  distancePx,
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useProgressiveRevealDom(ref);

  const style: CSSProperties = {
    ...(delayMs > 0 ? { '--reveal-delay': `${delayMs}ms` } : {}),
    ...(distancePx !== undefined
      ? { '--reveal-distance': `${distancePx}px` }
      : {}),
  } as CSSProperties;

  return (
    <div ref={ref} style={style} className={`editorial-reveal ${className}`}>
      {children}
    </div>
  );
}

interface EditorialRevealGroupProps {
  children: ReactNode;
  as?: 'div' | 'ol';
  className?: string;
}

/**
 * Single-observer group coordinator for non-uniform editorial waves
 * (per emilkowalski/skills/choreograph: one entrance trigger per container).
 */
export function EditorialRevealGroup({
  children,
  as = 'div',
  className = '',
}: EditorialRevealGroupProps) {
  const divRef = useRef<HTMLDivElement | null>(null);
  const olRef = useRef<HTMLOListElement | null>(null);
  const activeRef = as === 'ol' ? olRef : divRef;
  useProgressiveRevealDom(activeRef, 0.08);

  if (as === 'ol') {
    return (
      <ol ref={olRef} className={`editorial-group ${className}`}>
        {children}
      </ol>
    );
  }

  return (
    <div ref={divRef} className={`editorial-group ${className}`}>
      {children}
    </div>
  );
}
