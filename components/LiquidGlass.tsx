'use client';

import { useEffect, useRef } from 'react';
import { registerGlassElement } from '@/lib/glassRegistry';

type GlassVariant = 'pill' | 'shell';

interface LiquidGlassProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  /** Override border radius in pixels. Defaults to pill (9999) or shell (24). */
  radius?: number;
  /** Deeper smoked crystal tint & frost for overlay menus/modals over dense text. */
  elevated?: boolean;
  /** Gentle cross-platform native backdrop frost when floating above opaque HTML cards/text. */
  frost?: 'none' | 'subtle' | 'medium';
  scrollable?: boolean;
  className?: string;
  contentClassName?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

/**
 * 100% Smooth Cross-Platform Real Liquid Glass Surface:
 * - Registers live geometry with KineticLightBackdrop's Float32 WebGL Optical Glass Engine
 *   for silky sub-pixel Snell refraction, 5-wavelength spectral dispersion, and analytical
 *   Fresnel rim lighting across Desktop Chrome/Safari/Firefox, iOS Safari, and Android Chrome.
 * - Zero SVG `backdrop-filter: url(#...)` (eliminates 8-bit PNG banding AND the Android Chrome /
 *   iOS Safari blank-glass bug completely).
 * - Pairs with pure-optical multi-layer Fresnel specular borders + optional native frost when
 *   floating above HTML cards/text.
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
  const requestedRadius = radius ?? (variant === 'pill' ? 9999 : 24);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    return registerGlassElement({
      element: el,
      variant,
      radius: requestedRadius,
      elevated,
    });
  }, [variant, requestedRadius, elevated]);

  const radiusCss = requestedRadius >= 999 ? '9999px' : `${requestedRadius}px`;

  // Native backdrop filter (100% supported on iOS Safari, Android Chrome, and Desktop)
  const backdropValue = elevated
    ? 'blur(18px) saturate(165%) brightness(1.04)'
    : frost === 'medium'
      ? 'blur(12px) saturate(165%) brightness(1.06)'
      : frost === 'subtle'
        ? 'blur(4px) saturate(145%) brightness(1.04)'
        : 'none';

  const bgTint = elevated
    ? 'rgba(5, 9, 20, 0.76)'
    : frost === 'medium'
      ? 'rgba(6, 10, 22, 0.52)'
      : frost === 'subtle'
        ? 'rgba(5, 9, 20, 0.22)'
        : 'transparent';

  const outerShadow =
    variant === 'pill'
      ? '0 20px 48px -12px rgba(2, 4, 12, 0.88), 0 0 0 0.5px rgba(255, 255, 255, 0.14)'
      : '0 26px 68px -14px rgba(2, 4, 12, 0.90), 0 0 0 0.5px rgba(255, 255, 255, 0.12)';

  const rimShadow =
    variant === 'pill'
      ? [
          'inset 0 1.25px 0.5px rgba(255, 255, 255, 0.84)',
          'inset 0 4px 12px -4px rgba(220, 238, 255, 0.28)',
          'inset 0 -1.25px 1px rgba(196, 224, 255, 0.48)',
          'inset 1.25px 0 1.25px rgba(240, 248, 255, 0.36)',
          'inset -1.25px 0 1.25px rgba(240, 248, 255, 0.32)',
        ].join(', ')
      : [
          'inset 0 1.25px 0.5px rgba(255, 255, 255, 0.78)',
          'inset 0 5px 16px -5px rgba(214, 234, 255, 0.22)',
          'inset 0 -1.25px 1px rgba(190, 220, 255, 0.44)',
          'inset 1.25px 0 1.25px rgba(235, 245, 255, 0.32)',
          'inset -1.25px 0 1.25px rgba(235, 245, 255, 0.28)',
        ].join(', ');

  return (
    <div
      ref={hostRef}
      onClick={onClick}
      style={{ borderRadius: radiusCss, boxShadow: outerShadow }}
      className={`relative ${className}`}
    >
      {/* Layer 1: Smooth native optical surface (zero SVG filter bugs on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-[background-color,backdrop-filter] duration-300"
        style={{
          borderRadius: radiusCss,
          backgroundColor: bgTint,
          backdropFilter: backdropValue,
          WebkitBackdropFilter: backdropValue,
        }}
      />

      {/* Layer 2: Foreground UI clipped cleanly inside the glass curve */}
      <div
        style={{ borderRadius: radiusCss }}
        className={`relative z-10 ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'} ${contentClassName}`}
      >
        {children}
      </div>

      {/* Layer 3: Razor-clean outer hairline + smooth Fresnel specular rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          borderRadius: radiusCss,
          border:
            variant === 'pill'
              ? '1px solid rgba(232, 242, 255, 0.34)'
              : '1px solid rgba(226, 238, 255, 0.30)',
          boxShadow: rimShadow,
        }}
      />
    </div>
  );
}
