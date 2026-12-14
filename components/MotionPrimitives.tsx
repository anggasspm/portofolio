'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Glass-Focus Entrance Reveal:
 * Animates smoothly from subtle blur + rise into razor-sharp focus,
 * then CLEARS inline filter & transform once settled so Chromium never isolates
 * child `backdrop-filter` Liquid Glass surfaces from sampling the real background.
 */
export function GlassReveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'hidden' | 'entering' | 'settled'>('hidden');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('settled');
      return;
    }

    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase('entering');
          settleTimer = setTimeout(() => setPhase('settled'), delayMs + 720);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (settleTimer) clearTimeout(settleTimer);
    };
  }, [delayMs]);

  const style: React.CSSProperties | undefined =
    phase === 'settled'
      ? undefined
      : {
          opacity: phase === 'entering' ? 1 : 0,
          transform:
            phase === 'entering'
              ? 'translate3d(0, 0, 0) scale(1)'
              : `translate3d(0, ${yOffset}px, 0) scale(0.98)`,
          filter: phase === 'entering' ? 'blur(0px)' : 'blur(8px)',
          transition: `opacity 540ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 640ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, filter 580ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}

/**
 * Interactive True Liquid Glass Card with dynamic cursor-tracking specular
 * reflection and gentle optional 3D refractive tilt.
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
  const [tiltTransform, setTiltTransform] = useState<string | undefined>(undefined);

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
      const rx = (-ny * 2.2).toFixed(2);
      const ry = (nx * 2.2).toFixed(2);
      setTiltTransform(
        `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`,
      );
    }
  };

  const handleLeave = () => {
    setGlint((prev) => ({ ...prev, active: false }));
    if (tilt) {
      setTiltTransform(undefined);
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: tiltTransform,
        transition: glint.active
          ? 'transform 150ms ease-out'
          : 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`liquid-glass ${className}`}
    >
      {/* Dynamic cursor-tracking liquid specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
        style={{
          opacity: glint.active ? 1 : 0,
          background: `radial-gradient(290px circle at ${glint.x}px ${glint.y}px, rgba(255, 250, 244, 0.22), transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
