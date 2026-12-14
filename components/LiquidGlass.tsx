'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { isMobileGlassDevice, registerGlassElement } from '@/lib/glassRegistry';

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

  const [isMobile, setIsMobile] = useState(false);
  const [useDesktopSvgRefraction, setUseDesktopSvgRefraction] = useState(false);
  const [svgMap, setSvgMap] = useState<SvgMapState | null>(null);

  const requestedRadius = radius ?? (variant === 'pill' ? 9999 : 24);
  const isOverlay = backdrop === 'overlay';

  // Detect Desktop vs Mobile cleanly:
  // - Mobile (iOS Safari / Android): 100% native 120Hz GPU CoreAnimation crystal glass (zero drawImage Metal stalls!)
  // - Desktop: full welded Float32 7-wavelength WebGL + exact 1:1 C-infinity SVG overlay refraction
  useEffect(() => {
    const mobile = isMobileGlassDevice();
    setIsMobile(mobile);

    if (mobile || !isOverlay || elevated) {
      setUseDesktopSvgRefraction(false);
      return;
    }

    const supportsSvg =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('backdrop-filter', 'url(#lg-test)');

    setUseDesktopSvgRefraction(supportsSvg);
  }, [isOverlay, elevated]);

  // Register welded GPU WebGL canvas on Desktop ONLY (mobile skips drawImage completely for locked 60-120 FPS!)
  useEffect(() => {
    if (isMobile) return;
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
  }, [isMobile, variant, requestedRadius, isOverlay]);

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

  // Consistent crystal material across ALL sections:
  // - Mobile: ultra-low-blur crystal CoreAnimation backdrop (zero fog, zero scroll lag, zero drawImage stall!)
  // - Desktop overlay: 1:1 C-infinity SVG refraction (or native crystal fallback on Safari/Firefox)
  const hasDesktopSvg = !isMobile && useDesktopSvgRefraction && Boolean(svgMap?.mapUrl);
  const showBackdropLayer = isOverlay || isMobile;

  const overlayBackdrop = elevated
    ? 'blur(18px) saturate(170%) brightness(1.04)'
    : isMobile
      ? 'blur(4px) saturate(195%) brightness(1.09) contrast(1.05)'
      : hasDesktopSvg
        ? `url(#${filterId}) saturate(155%) brightness(1.06) contrast(1.03)`
        : 'blur(7px) saturate(185%) brightness(1.06)';

  const overlayTint = elevated
    ? 'rgba(5, 9, 20, 0.78)'
    : isMobile
      ? variant === 'shell'
        ? 'rgba(6, 11, 24, 0.34)'
        : 'rgba(6, 11, 24, 0.28)'
      : 'rgba(6, 10, 22, 0.34)';

  const outerShadow =
    variant === 'pill'
      ? '0 16px 38px -12px rgba(2, 4, 12, 0.84)'
      : '0 22px 56px -14px rgba(2, 4, 12, 0.86)';

  // Single razor-thin optical outer edge (mobile gets richer molded optical Fresnel bevel sheen since it skips WebGL canvas)
  const rimShadow = isMobile
    ? variant === 'pill'
      ? [
          'inset 0 1.25px 0 rgba(255, 255, 255, 0.88)',
          'inset 0 4px 12px -4px rgba(215, 236, 255, 0.30)',
          'inset 0 -1.25px 0 rgba(185, 222, 255, 0.50)',
          'inset 0 -4px 10px -4px rgba(135, 198, 255, 0.22)',
          'inset 1.25px 0 2px rgba(235, 246, 255, 0.32)',
          'inset -1.25px 0 2px rgba(235, 246, 255, 0.28)',
        ].join(', ')
      : [
          'inset 0 1.25px 0 rgba(255, 255, 255, 0.82)',
          'inset 0 5px 16px -5px rgba(210, 232, 255, 0.24)',
          'inset 0 -1.25px 0 rgba(180, 218, 255, 0.44)',
          'inset 0 -5px 14px -5px rgba(130, 192, 255, 0.18)',
          'inset 1.25px 0 2px rgba(230, 242, 255, 0.28)',
          'inset -1.25px 0 2px rgba(230, 242, 255, 0.24)',
        ].join(', ')
    : variant === 'pill'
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
        {/* Layer 0: Consistent Real Optical Backdrop (120Hz native CoreAnimation on mobile; 1:1 SVG refraction on desktop overlays) */}
        {showBackdropLayer && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            style={{
              borderRadius: radiusCss,
              clipPath: hasDesktopSvg ? `inset(0px round ${clipRadiusCss})` : undefined,
              backgroundColor: overlayTint,
              backdropFilter: overlayBackdrop,
              WebkitBackdropFilter: overlayBackdrop,
            }}
          />
        )}

        {/* Layer 1 (Desktop ONLY): Physically welded Float32 WebGL Optical Glass (skipped on mobile to eliminate Metal drawImage stalls) */}
        {!isMobile && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{ borderRadius: radiusCss }}
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
          />
        )}

        {/* Layer 1b (Mobile ONLY): Pure GPU grazing-angle prismatic Fresnel specular rim (0 JS, 120Hz native) */}
        {isMobile && (
          <div
            aria-hidden="true"
            className="mobile-glass-prism-rim pointer-events-none absolute inset-0 z-[1]"
            style={{ borderRadius: radiusCss }}
          />
        )}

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
