'use client';

import { useEffect, useState } from 'react';

/**
 * Generates an INWARD-sampling superellipse/pill convex bevel displacement map
 * modeled directly on the thick molded glass cross-section in reel DgvtCc1t_Dc:
 * - Flat interior (R=128, G=128) -> near-zero distortion, razor-clear liquid chrome behind text
 * - Steep curved perimeter bevel -> strong inward optical bending + vivid RGB spectral splitting
 * - 2px smooth outer edge taper -> ZERO harsh bottom/edge clipping artifacts
 */
function buildOpticalGlassMap(
  width: number,
  height: number,
  cornerRadius: number,
  bevelPx: number,
) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const halfW = width / 2;
  const halfH = height / 2;
  const r = Math.min(cornerRadius, halfW, halfH);
  const bx = halfW - r;
  const by = halfH - r;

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

      if (distFromEdge > 0 && distFromEdge < bevelPx) {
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

        // Convex molded glass bevel profile: smooth bend near perimeter, crystal flat interior
        const u = distFromEdge / bevelPx;
        const outerSafety = Math.min(1, distFromEdge / 1.5);
        const slope = Math.pow(1 - u, 1.8);
        const strength = outerSafety * slope;

        // SVG feDisplacementMap formula: P'(x,y) = P(x + scale*(R-0.5), y + scale*(G-0.5)).
        // Subtracting (nx, ny) shifts the lookup STRICTLY INWARD toward the element center
        // so R, G, and B NEVER sample out-of-bounds transparency (eliminates blue/cut edge artifacts!).
        rx = Math.max(4, Math.min(252, Math.round(128 - nx * strength * 116)));
        gy = Math.max(4, Math.min(252, Math.round(128 - ny * strength * 116)));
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

/**
 * REAL LIQUID GLASS SVG Filter (DgvtCc1t_Dc specification):
 * - Near-zero blur (stdDeviation 0.65) -> crystal clear, NOT CSS fog
 * - Wavelength-dependent 3-channel RGB refraction (R=18, G=13.5, B=9)
 *   producing live Red / Emerald Green / Electric Cyan prismatic ribbons wherever
 *   bright liquid-chrome ridges cross behind the curved glass edge.
 */
export default function LiquidGlassFilter() {
  const [pillMap, setPillMap] = useState<string>('');
  const [shellMap, setShellMap] = useState<string>('');

  useEffect(() => {
    setPillMap(buildOpticalGlassMap(320, 64, 32, 16));
    setShellMap(buildOpticalGlassMap(320, 220, 24, 24));
  }, []);

  if (!pillMap) return null;

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'fixed', width: 0, height: 0, pointerEvents: 'none' }}
    >
      <defs>
        {/* Floating Pill Glass (Top Navbar & Hero Contact Pill) */}
        {/* Note: Omitting x/y/width/height on <feImage> maps it to the exact filter region (0..100% of element bbox),
            avoiding the <svg width="0" height="0"> percentage trap while keeping scale/stdDeviation in exact CSS px. */}
        <filter
          id="liquid-glass-pill"
          filterUnits="objectBoundingBox"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={pillMap}
            preserveAspectRatio="none"
            result="bevelMap"
          />
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="0.55"
            edgeMode="duplicate"
            result="crystal"
          />

          <feDisplacementMap
            in="crystal"
            in2="bevelMap"
            scale="26"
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
            scale="20"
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
            scale="14"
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

        {/* Molded Rounded-Rectangle Glass Shell (Shipped Index Card, Music Player & Modals) */}
        <filter
          id="liquid-glass-shell"
          filterUnits="objectBoundingBox"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={shellMap}
            preserveAspectRatio="none"
            result="shellBevel"
          />
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="0.7"
            edgeMode="duplicate"
            result="crystalShell"
          />

          <feDisplacementMap
            in="crystalShell"
            in2="shellBevel"
            scale="28"
            xChannelSelector="R"
            yChannelSelector="G"
            result="sR"
          />
          <feColorMatrix
            in="sR"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="sRed"
          />

          <feDisplacementMap
            in="crystalShell"
            in2="shellBevel"
            scale="21"
            xChannelSelector="R"
            yChannelSelector="G"
            result="sG"
          />
          <feColorMatrix
            in="sG"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="sGreen"
          />

          <feDisplacementMap
            in="crystalShell"
            in2="shellBevel"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
            result="sB"
          />
          <feColorMatrix
            in="sB"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="sBlue"
          />

          <feBlend in="sRed" in2="sGreen" mode="screen" result="sRG" />
          <feBlend in="sRG" in2="sBlue" mode="screen" />
        </filter>
      </defs>
    </svg>
  );
}
