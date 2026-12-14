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
 * - Once scrolled into view (or under reduced motion), flips permanently to `visible`.
 */
function useProgressiveRevealDom(
  ref: React.RefObject<HTMLElement | null>,
  amount = 0.12
) {
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealImmediately = () => {
      el.dataset.revealState = 'visible';
    };

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediately();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      revealImmediately();
      return;
    }

    el.dataset.revealState = 'pending';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight * 0.94
          ) {
            revealImmediately();
            observer.disconnect();
            return;
          }
        }
      },
      { threshold: amount }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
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
  useProgressiveRevealDom(activeRef, 0.1);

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
