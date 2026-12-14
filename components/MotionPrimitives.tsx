'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Calm, restrained entrance reveal (opacity + subtle 10px rise, zero blur, zero bounce).
 * Immediately reveals any element already inside or above the viewport (e.g. anchor links),
 * and clears inline styles once settled so child backdrop-filter glass never isolates.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'hidden' | 'visible' | 'settled'>('settled');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Only animate elements that start below the current viewport fold
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    setPhase('hidden');
    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase('visible');
          timer = setTimeout(() => setPhase('settled'), delayMs + 460);
          observer.disconnect();
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [delayMs]);

  const style: React.CSSProperties | undefined =
    phase === 'settled'
      ? undefined
      : {
          opacity: phase === 'visible' ? 1 : 0,
          transform: phase === 'visible' ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transition: `opacity 380ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
