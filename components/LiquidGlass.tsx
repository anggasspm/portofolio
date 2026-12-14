'use client';

import { useEffect, useId, useRef, useState } from 'react';

type GlassVariant = 'pill' | 'shell';

interface LiquidGlassProps {
  children: React.ReactNode;
  variant?: GlassVariant;
  /** Override border radius in pixels. Defaults to pill (9999) or shell (24). */
  radius?: number;
  /** Deeper smoked crystal tint for overlay menus/popovers over dense text. */
  elevated?: boolean;
  scrollable?: boolean;
  className?: string;
  contentClassName?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

interface FilterState {
  mapUrl: string;
  radiusPx: number;
  scaleR: number;
  scaleG: number;
  scaleB: number;
}

/**
 * Generates a 1:1 aspect-accurate rounded-rect / capsule convex bevel displacement map
 * matched to the exact rendered (width, height, borderRadius) of the host element.
 *
 * Why exact geometry matters:
 * - Stretching a generic 5:1 map onto a 15:1 Navbar or 5.5:1 MusicPlayer stretches the
 *   rounded corner SDF arc by 2.5x-3.5x horizontally, creating seam artifacts at all 4 corners.
 * - Measuring exact (w, h, r) guarantees the SDF corner circle lies 100% on top of the CSS
 *   border-radius curve, with uniform bevel thickness 360deg around the entire glass lip.
 * - True inward lookup (128 - nx, 128 - ny) + scale clamping prevents out-of-bounds edge cuts.
 */
function buildExactOpticalMap(
  domW: number,
  domH: number,
  targetRadius: number,
  bevelPx: number,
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
  const bevel = Math.max(4, Math.min(bevelPx * ratio, Math.min(halfW, halfH) * 0.72));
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
      const distFromEdge = -sdf;

      let rx = 128;
      let gy = 128;

      if (distFromEdge > 0 && distFromEdge < bevel) {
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

        // Thick molded quarter-circle glass bevel profile (DgvtCc1t_Dc optics):
        // strong optical Snell refraction across the curved outer rim, smoothly flattening to 0 in crystal interior.
        const u = distFromEdge / bevel;
        const outerRamp = Math.min(1, distFromEdge / Math.max(1.0, bevel * 0.08));
        const lensSlope = Math.pow(Math.cos(u * Math.PI * 0.5), 0.85);
        const strength = outerRamp * lensSlope;

        // Subtract (nx, ny) so feDisplacementMap samples STRICTLY INWARD toward center
        rx = Math.max(4, Math.min(252, Math.round(128 - nx * strength * 122)));
        gy = Math.max(4, Math.min(252, Math.round(128 - ny * strength * 122)));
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
  radius,
  elevated = false,
  scrollable = false,
  className = '',
  contentClassName = '',
  onClick,
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const filterId = `lg-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const [supportsSvgFilter, setSupportsSvgFilter] = useState(false);
  const [filterState, setFilterState] = useState<FilterState | null>(null);

  const requestedRadius = radius ?? (variant === 'pill' ? 9999 : 24);

  useEffect(() => {
    setSupportsSvgFilter(
      typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('backdrop-filter', 'url(#lg-test)'),
    );
  }, []);

  useEffect(() => {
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

      const effectiveR = Math.min(requestedRadius, Math.floor(Math.min(w, h) / 2));
      const key = `${w}x${h}r${effectiveR}v${variant}`;
      if (key === lastKey) return;
      lastKey = key;

      const bevelPx = variant === 'pill' ? Math.min(15, Math.min(w, h) * 0.34) : 24;
      // Clamp max scale to 0.84*minDim so peak inward shift (0.48*scale <= 0.40*minDim) NEVER crosses center/bounds
      const desiredScale = variant === 'pill' ? 44 : 58;
      const maxSafeScale = Math.min(
        desiredScale,
        Math.max(12, Math.floor(Math.min(w, h) * 0.84)),
      );

      const mapUrl = buildExactOpticalMap(w, h, effectiveR, bevelPx);
      if (!mapUrl) return;

      setFilterState({
        mapUrl,
        radiusPx: effectiveR,
        scaleR: maxSafeScale,
        scaleG: Number((maxSafeScale * 0.66).toFixed(1)),
        scaleB: Number((maxSafeScale * 0.32).toFixed(1)),
      });
    };

    const scheduleRebuild = () => {
      if (!rafId) rafId = window.requestAnimationFrame(rebuild);
    };

    rebuild();

    const ro = new ResizeObserver(scheduleRebuild);
    ro.observe(el);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [requestedRadius, variant]);

  const radiusCss = requestedRadius >= 999 ? '9999px' : `${requestedRadius}px`;
  const clipRadiusCss = filterState
    ? `${filterState.radiusPx}px`
    : radiusCss;
  const blurStd = elevated ? 4 : variant === 'pill' ? 0.35 : 0.45;
  const tintBg = elevated
    ? 'rgba(5, 9, 20, 0.78)'
    : variant === 'pill'
      ? supportsSvgFilter
        ? 'rgba(5, 9, 20, 0.24)'
        : 'rgba(6, 10, 22, 0.46)'
      : supportsSvgFilter
        ? 'rgba(5, 9, 20, 0.34)'
        : 'rgba(6, 10, 22, 0.56)';

  const outerShadow =
    variant === 'pill'
      ? '0 20px 50px -10px rgba(2, 4, 12, 0.9), 0 0 0 0.5px rgba(255, 255, 255, 0.14)'
      : '0 28px 72px -14px rgba(2, 4, 12, 0.92), 0 0 0 0.5px rgba(255, 255, 255, 0.12)';

  // Multi-layered physical Fresnel rim light (top specular lip + soft inner bevel sheen + bottom caustic + shoulder glints)
  const rimShadow =
    variant === 'pill'
      ? [
          'inset 0 1.5px 0.5px rgba(255, 255, 255, 0.92)',
          'inset 0 5px 14px -4px rgba(220, 238, 255, 0.34)',
          'inset 0 -1.5px 1px rgba(196, 224, 255, 0.58)',
          'inset 0 -5px 14px -4px rgba(152, 204, 255, 0.22)',
          'inset 1.5px 0 1.5px rgba(240, 248, 255, 0.46)',
          'inset -1.5px 0 1.5px rgba(240, 248, 255, 0.4)',
        ].join(', ')
      : [
          'inset 0 1.5px 0.5px rgba(255, 255, 255, 0.86)',
          'inset 0 6px 18px -5px rgba(214, 234, 255, 0.28)',
          'inset 0 -1.5px 1px rgba(190, 220, 255, 0.52)',
          'inset 0 -6px 16px -5px rgba(146, 198, 255, 0.18)',
          'inset 1.5px 0 1.5px rgba(235, 245, 255, 0.4)',
          'inset -1.5px 0 1.5px rgba(235, 245, 255, 0.34)',
        ].join(', ');

  const useSvg = supportsSvgFilter && Boolean(filterState?.mapUrl);
  const activeBackdrop = useSvg
    ? `url(#${filterId}) saturate(240%) brightness(1.12) contrast(1.08)`
    : 'blur(12px) saturate(165%) brightness(1.06)';

  return (
    <>
      {filterState?.mapUrl && (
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
              <feImage
                href={filterState.mapUrl}
                preserveAspectRatio="none"
                result="bevelMap"
              />
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={blurStd}
                edgeMode="duplicate"
                result="crystal"
              />

              <feDisplacementMap
                in="crystal"
                in2="bevelMap"
                scale={filterState.scaleR}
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
                scale={filterState.scaleG}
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
                scale={filterState.scaleB}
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
        {/* Layer 1: Optical refraction backdrop razor-clipped to exact corner radius */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            borderRadius: radiusCss,
            clipPath: `inset(0px round ${clipRadiusCss})`,
            backgroundColor: tintBg,
            backdropFilter: activeBackdrop,
            WebkitBackdropFilter: activeBackdrop,
          }}
        />

        {/* Layer 2: Foreground interactive UI clipped cleanly inside the capsule */}
        <div
          style={{ borderRadius: radiusCss }}
          className={`relative z-10 ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'} ${contentClassName}`}
        >
          {children}
        </div>

        {/* Layer 3: Crisp razor outer border + physical Fresnel specular rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            borderRadius: radiusCss,
            border:
              variant === 'pill'
                ? '1px solid rgba(232, 242, 255, 0.36)'
                : '1px solid rgba(226, 238, 255, 0.32)',
            boxShadow: rimShadow,
          }}
        />
      </div>
    </>
  );
}
