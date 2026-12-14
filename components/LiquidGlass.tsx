'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { registerGlassElement } from '@/lib/glassRegistry';

type GlassVariant = 'pill' | 'shell';
type BackdropMode = 'canvas' | 'overlay';

interface LiquidGlassProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  /**
   * - 'canvas': element sits directly above the live WebGL liquid-chrome canvas (Hero pills & Shipped Index)
   *   -> uses full welded Float32 7-wavelength WebGL optical refraction (0.0px drift on iOS/Android/Desktop).
   * - 'overlay': element floats above real HTML cards & background across all sections (Navbar, MusicPlayer, Modals)
   *   -> refracts real page DOM (including white project cards!) consistently in every section without hiding content.
   */
  backdrop?: BackdropMode;
  /** Override border radius in pixels. Defaults to pill (9999) or shell (24). */
  radius?: number;
  /** Deeper smoked crystal frost for overlay drawers/modals over dense text. */
  elevated?: boolean;
  scrollable?: boolean;
  className?: string;
  contentClassName?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

interface SvgMapState {
  mapUrl: string;
  radiusPx: number;
  scaleR: number;
  scaleG: number;
  scaleB: number;
}

/**
 * Generates an exact 1:1 aspect-accurate rounded-rect / capsule displacement map
 * using a C-infinity smooth EXPONENTIAL optical dome decay (`exp(-d / falloff)`).
 * Because there is NO hard bevel cutoff threshold, ZERO inner-box seam can ever appear.
 */
function buildSmoothExponentialMap(
  domW: number,
  domH: number,
  targetRadius: number,
  falloffPx: number,
): string {
  const maxDim = 420;
  const ratio = Math.min(1, maxDim / Math.max(domW, domH, 1));
  const width = Math.max(24, Math.round(domW * ratio));
  const height = Math.max(16, Math.round(domH * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;

  const halfW = width / 2;
  const halfH = height / 2;
  const r = Math.min(targetRadius * ratio, halfW, halfH);
  const falloff = Math.max(2.0, falloffPx * ratio);
  const bx = Math.max(0, halfW - r);
  const by = Math.max(0, halfH - r);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - halfW;
      const py = y + 0.5 - halfH;

      const ax = Math.abs(px) - bx;
      const ay = Math.abs(py) - by;
      const qx = Math.max(ax, 0);
      const qy = Math.max(ay, 0);

      const outsideDist = Math.hypot(qx, qy);
      const insideDist = Math.min(Math.max(ax, ay), 0);
      const sdf = outsideDist + insideDist - r;
      const d = -sdf;

      let rx = 128;
      let gy = 128;

      if (d > 0) {
        let nx = 0;
        let ny = 0;
        if (qx > 0 || qy > 0) {
          const len = Math.hypot(qx, qy) || 1;
          nx = (px >= 0 ? 1 : -1) * (qx / len);
          ny = (py >= 0 ? 1 : -1) * (qy / len);
        } else if (ax > ay) {
          nx = px >= 0 ? 1 : -1;
          ny = 0;
        } else {
          nx = 0;
          ny = py >= 0 ? 1 : -1;
        }

        // Smooth C-infinity exponential dome decay + 1px anti-alias outer ramp (ZERO hard cutoff!)
        const outerRamp = Math.min(1, d / Math.max(1.0, falloff * 0.14));
        const expDecay = Math.exp(-d / falloff);
        const strength = outerRamp * expDecay;

        // Subtract (nx, ny) -> true inward optical sampling (never clips out-of-bounds)
        rx = Math.max(8, Math.min(248, Math.round(128 - nx * strength * 114)));
        gy = Math.max(8, Math.min(248, Math.round(128 - ny * strength * 114)));
      }

      const idx = (y * width + x) * 4;
      data[idx] = rx;
      data[idx + 1] = gy;
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export default function LiquidGlass({
  children,
  variant = 'pill',
  backdrop = 'canvas',
  radius,
  elevated = false,
  scrollable = false,
  className = '',
  contentClassName = '',
  onClick,
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rawId = useId();
  const filterId = `lg-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const [useDesktopSvgRefraction, setUseDesktopSvgRefraction] = useState(false);
  const [svgMap, setSvgMap] = useState<SvgMapState | null>(null);

  const requestedRadius = radius ?? (variant === 'pill' ? 9999 : 24);
  const isOverlay = backdrop === 'overlay';

  // Detect Desktop Chromium ONLY for live DOM+Canvas optical SVG refraction on floating overlays.
  // Mobile browsers (iOS Safari + Android Chrome) stay strictly on native GPU backdrop-filter + welded WebGL rim.
  useEffect(() => {
    if (!isOverlay || elevated) {
      setUseDesktopSvgRefraction(false);
      return;
    }
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const isMobileUa = /Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS/i.test(ua);
    const hasTouch =
      typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    const supportsSvg =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('backdrop-filter', 'url(#lg-test)');

    setUseDesktopSvgRefraction(!isMobileUa && !hasTouch && supportsSvg);
  }, [isOverlay, elevated]);

  // Register welded GPU WebGL canvas:
  // - backdrop='canvas': full Float32 7-wavelength optical crystal glass
  // - backdrop='overlay': translucent rim-only Fresnel & chromatic gleam (center alpha=0 so real HTML cards show cleanly!)
  useEffect(() => {
    const el = hostRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;

    return registerGlassElement({
      element: el,
      canvas,
      variant,
      radius: requestedRadius,
      rimOnly: isOverlay,
    });
  }, [variant, requestedRadius, isOverlay]);

  // Measure exact 1:1 geometry for Desktop Chromium overlay SVG refraction (Navbar & MusicPlayer)
  useEffect(() => {
    if (!useDesktopSvgRefraction) {
      setSvgMap(null);
      return;
    }
    const el = hostRef.current;
    if (!el) return;

    let lastKey = '';
    let rafId = 0;

    const rebuild = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 12 || h < 12) return;

      const effR = Math.min(requestedRadius, Math.floor(Math.min(w, h) / 2));
      const key = `${w}x${h}r${effR}v${variant}`;
      if (key === lastKey) return;
      lastKey = key;

      const minDim = Math.min(w, h);
      const falloffPx = variant === 'pill' ? Math.min(7.5, minDim * 0.17) : 11;
      const maxScale = Math.min(variant === 'pill' ? 22 : 28, Math.max(8, Math.floor(minDim * 0.48)));

      const mapUrl = buildSmoothExponentialMap(w, h, effR, falloffPx);
      if (!mapUrl) return;

      setSvgMap({
        mapUrl,
        radiusPx: effR,
        scaleR: maxScale,
        scaleG: Number((maxScale * 0.74).toFixed(1)),
        scaleB: Number((maxScale * 0.48).toFixed(1)),
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(rebuild);
    };

    rebuild();
    const ro = new ResizeObserver(schedule);
    ro.observe(el);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [useDesktopSvgRefraction, requestedRadius, variant]);

  const radiusCss = requestedRadius >= 999 ? '9999px' : `${requestedRadius}px`;
  const clipRadiusCss = svgMap ? `${svgMap.radiusPx}px` : radiusCss;

  // Consistent overlay material across ALL sections (Hero -> Projects -> About -> Stack -> Contact!)
  const hasDesktopSvg = useDesktopSvgRefraction && Boolean(svgMap?.mapUrl);
  const overlayBackdrop = elevated
    ? 'blur(18px) saturate(165%) brightness(1.04)'
    : hasDesktopSvg
      ? `url(#${filterId}) saturate(155%) brightness(1.06) contrast(1.03)`
      : 'blur(7px) saturate(185%) brightness(1.06)';

  const overlayTint = elevated ? 'rgba(5, 9, 20, 0.78)' : 'rgba(6, 10, 22, 0.34)';

  const outerShadow =
    variant === 'pill'
      ? '0 18px 44px -12px rgba(2, 4, 12, 0.86)'
      : '0 24px 64px -14px rgba(2, 4, 12, 0.88)';

  // Single razor-thin optical outer edge (no double border!)
  const rimShadow =
    variant === 'pill'
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.76), inset 0 -1px 0 rgba(190, 220, 255, 0.34)'
      : 'inset 0 1px 0 rgba(255, 255, 255, 0.70), inset 0 -1px 0 rgba(186, 216, 255, 0.30)';

  return (
    <>
      {hasDesktopSvg && svgMap && (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: 'fixed', width: 0, height: 0, pointerEvents: 'none' }}
        >
          <defs>
            <filter
              id={filterId}
              filterUnits="objectBoundingBox"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage href={svgMap.mapUrl} preserveAspectRatio="none" result="bevelMap" />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="1.35"
                edgeMode="duplicate"
                result="crystal"
              />

              <feDisplacementMap
                in="crystal"
                in2="bevelMap"
                scale={svgMap.scaleR}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispR"
              />
              <feColorMatrix
                in="dispR"
                type="matrix"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="chR"
              />

              <feDisplacementMap
                in="crystal"
                in2="bevelMap"
                scale={svgMap.scaleG}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispG"
              />
              <feColorMatrix
                in="dispG"
                type="matrix"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="chG"
              />

              <feDisplacementMap
                in="crystal"
                in2="bevelMap"
                scale={svgMap.scaleB}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispB"
              />
              <feColorMatrix
                in="dispB"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                result="chB"
              />

              <feBlend in="chR" in2="chG" mode="screen" result="rg" />
              <feBlend in="rg" in2="chB" mode="screen" />
            </filter>
          </defs>
        </svg>
      )}

      <div
        ref={hostRef}
        onClick={onClick}
        style={{ borderRadius: radiusCss, boxShadow: outerShadow }}
        className={`relative ${className}`}
      >
        {/* Layer 0: Consistent Real Optical Backdrop for floating overlays (refracts real HTML cards + fluid!) */}
        {isOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            style={{
              borderRadius: radiusCss,
              clipPath: `inset(0px round ${clipRadiusCss})`,
              backgroundColor: overlayTint,
              backdropFilter: overlayBackdrop,
              WebkitBackdropFilter: overlayBackdrop,
            }}
          />
        )}

        {/* Layer 1: Physically welded Float32 WebGL Optical Glass (full crystal on Hero, translucent Fresnel rim on overlays) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ borderRadius: radiusCss }}
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        />

        {/* Layer 2: Foreground interactive UI clipped cleanly inside the curve */}
        <div
          style={{ borderRadius: radiusCss }}
          className={`relative z-10 ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'} ${contentClassName}`}
        >
          {children}
        </div>

        {/* Layer 3: Single razor-clean outer optical hairline + top Fresnel specular glint */}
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
    </>
  );
}
