'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * v7o-inspired Glass-Focus Blur Reveal:
 * Elements glide upward from subtle crystal blur (10px) into razor-sharp focus.
 */
export function GlassReveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 28,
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
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0) scale(1)'
          : `translate3d(0, ${yOffset}px, 0) scale(0.975)`,
        filter: visible ? 'blur(0px)' : 'blur(10px)',
        transition: `opacity 580ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, filter 640ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Interactive Liquid Glass Card with subtle 3D refractive tilt & cursor-tracking specular glint.
 * Zero idle loops — updates only while hovering.
 */
export function LiquidGlassCard({
  children,
  className = '',
  tilt = true,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glint, setGlint] = useState({ x: 0, y: 0, active: false });
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlint({ x, y, active: true });

    if (tilt) {
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      const rx = (-ny * 3.2).toFixed(2);
      const ry = (nx * 3.2).toFixed(2);
      setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`);
    }
  };

  const handleLeave = () => {
    setGlint((prev) => ({ ...prev, active: false }));
    if (tilt) {
      setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)');
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: tilt ? transform : undefined,
        transition: glint.active
          ? 'transform 140ms ease-out, border-color 240ms ease, box-shadow 260ms ease'
          : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), border-color 240ms ease, box-shadow 260ms ease',
      }}
      className={`liquid-glass ${className}`}
    >
      {/* Dynamic Liquid Glass Specular Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: glint.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${glint.x}px ${glint.y}px, rgba(255, 246, 238, 0.17), transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Viewport-gated scroll depth parallax container (GPU translate3d only).
 */
export function ParallaxBox({
  children,
  speed = 16,
  scale = 1.07,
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
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = ((vh * 0.5 - (rect.top + rect.height * 0.5)) / vh) * 2;
      const clamped = Math.max(-1.2, Math.min(1.2, progress));
      inner.style.transform = `translate3d(0, ${(clamped * speed).toFixed(2)}px, 0) scale(${scale})`;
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
