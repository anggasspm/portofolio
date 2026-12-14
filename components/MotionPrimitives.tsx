'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Quiet editorial scroll-reveal (Justin Schueler inspired calm pacing).
 * Uses a single IntersectionObserver and GPU transform/opacity only.
 */
export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${yOffset}px, 0)`,
        transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Crisp 1.5px / 1px architectural rule that draws itself cleanly left-to-right on scroll.
 */
export function DrawRule({
  className = 'h-[1.5px] bg-ink',
  delayMs = 0,
}: {
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        transform: drawn ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: `transform 820ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
      className={`w-full ${className}`}
    />
  );
}

/**
 * Tactile rubber-stamp impression reveal when a specimen scrolls into view.
 */
export function StampReveal({
  children,
  className = '',
  delayMs = 180,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLanded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLanded(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delayMs}ms` }}
      className={`${landed ? 'animate-stamp-land' : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Ultra-lightweight scroll-linked GPU parallax container.
 * Only subscribes to scroll while element is near the viewport — 0% wasted CPU offscreen.
 */
export function ParallaxBox({
  children,
  speed = 24,
  scale = 1,
  className = '',
}: {
  children: React.ReactNode;
  speed?: number;
  scale?: number;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let inView = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!outer || !inner) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Normalized progress from -1 (bottom entry) to +1 (top exit)
      const progress = ((vh * 0.5 - (rect.top + rect.height * 0.5)) / vh) * 2;
      const clamped = Math.max(-1.2, Math.min(1.2, progress));
      const y = clamped * speed;
      inner.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale})`;
    };

    const schedule = () => {
      if (!inView || raf) return;
      raf = window.requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) schedule();
      },
      { rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(outer);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [speed, scale]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        style={{
          transform: `translate3d(0, 0, 0) scale(${scale})`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
