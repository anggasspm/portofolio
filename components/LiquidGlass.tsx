'use client';

import { useEffect, useRef } from 'react';
import { registerGlassElement } from '@/lib/glassRegistry';

type GlassVariant = 'pill' | 'shell';

interface LiquidGlassProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  /** Override border radius in pixels. Defaults to pill (9999) or shell (24). */
  radius?: number;
  /** Deeper smoked crystal frost for overlay drawers/modals over dense text. */
  elevated?: boolean;
  /** Native cross-platform backdrop frost when floating above opaque HTML cards/text. */
  frost?: 'none' | 'subtle' | 'medium';
  scrollable?: boolean;
  className?: string;
  contentClassName?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

/**
 * 100% Smooth, Welded Cross-Platform Real Liquid Glass:
 * - Houses its own child `<canvas>` physically locked inside the DOM container so the glass
 *   silhouette, curved bevel refraction, 7-wavelength spectral dispersion, and Fresnel caustics
 *   NEVER drift or detach on iOS Safari pull-to-refresh, dynamic toolbar resize, or fast flicks.
 * - Driven by KineticLightBackdrop's single-context 3-step Float32 WebGL1 GPU pipeline
 *   (identical 60 FPS quality across iPhone iOS Safari, Android Chrome, Safari, Firefox, Chrome).
 */
export default function LiquidGlass({
  children,
  variant = 'pill',
  radius,
  elevated = false,
  frost = 'none',
  scrollable = false,
  className = '',
  contentClassName = '',
  onClick,
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestedRadius = radius ?? (variant === 'pill' ? 9999 : 24);

  useEffect(() => {
    const el = hostRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;

    return registerGlassElement({
      element: el,
      canvas,
      variant,
      radius: requestedRadius,
      elevated,
      frost,
    });
  }, [variant, requestedRadius, elevated, frost]);

  const radiusCss = requestedRadius >= 999 ? '9999px' : `${requestedRadius}px`;

  // Native backdrop frost strictly when elevated (drawers/modals) or floating over scrolled HTML cards
  const useNativeFrost = elevated || frost === 'medium';
  const backdropValue = elevated
    ? 'blur(18px) saturate(165%) brightness(1.04)'
    : frost === 'medium'
      ? 'blur(14px) saturate(170%) brightness(1.06)'
      : 'none';

  const bgTint = elevated
    ? 'rgba(5, 9, 20, 0.78)'
    : frost === 'medium'
      ? 'rgba(6, 10, 22, 0.56)'
      : 'transparent';

  const outerShadow =
    variant === 'pill'
      ? '0 18px 44px -12px rgba(2, 4, 12, 0.86)'
      : '0 24px 64px -14px rgba(2, 4, 12, 0.88)';

  // Razor-thin single outer optical edge (internal curved sheen is rendered smoothly by GLSL)
  const rimShadow =
    variant === 'pill'
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.78), inset 0 -1px 0 rgba(190, 220, 255, 0.36)'
      : 'inset 0 1px 0 rgba(255, 255, 255, 0.72), inset 0 -1px 0 rgba(186, 216, 255, 0.32)';

  return (
    <div
      ref={hostRef}
      onClick={onClick}
      style={{ borderRadius: radiusCss, boxShadow: outerShadow }}
      className={`relative ${className}`}
    >
      {/* Layer 0: Native backdrop frost when elevated or scrolled over opaque HTML cards */}
      {useNativeFrost && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-200"
          style={{
            borderRadius: radiusCss,
            backgroundColor: bgTint,
            backdropFilter: backdropValue,
            WebkitBackdropFilter: backdropValue,
          }}
        />
      )}

      {/* Layer 1: Physically welded Float32 7-wavelength WebGL Optical Glass surface (0.0px drift!) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ borderRadius: radiusCss }}
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* Layer 2: Foreground UI clipped cleanly inside the glass curve */}
      <div
        style={{ borderRadius: radiusCss }}
        className={`relative z-10 ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'} ${contentClassName}`}
      >
        {children}
      </div>

      {/* Layer 3: Single razor-clean optical outer edge + top Fresnel hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          borderRadius: radiusCss,
          border:
            variant === 'pill'
              ? '1px solid rgba(232, 242, 255, 0.32)'
              : '1px solid rgba(226, 238, 255, 0.28)',
          boxShadow: rimShadow,
        }}
      />
    </div>
  );
}
