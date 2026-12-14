'use client';

import { useEffect, useState } from 'react';

/**
 * Generates an INWARD-sampling convex rounded-bevel displacement map.
 * Why inward (+nx, +ny) + 2px outer safety taper?
 * Sampling inward pulls pixels from INSIDE the backdrop rather than outside
 * the element bounds — completely eliminating the bottom/edge cut artifact
 * ("potongan di bawahnya") while keeping genuine curved glass rim refraction
 * and clean RGB chromatic edge dispersion at 60 FPS.
 */
function buildSeamlessGlassMap(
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

        // Smooth bell curve peaking cleanly inside the bevel (zero harsh cut at exact 0px border)
        const u = distFromEdge / bevelPx; // 0 at edge -> 1 inside flat center
        const outerFade = Math.min(1, distFromEdge / 2.2);
        const innerFade = Math.pow(1 - u, 1.8);
        const strength = outerFade * innerFade;

        // Positive (+nx, +ny) samples smoothly INWARD (magnifying lens, never out-of-bounds!)
        rx = Math.max(8, Math.min(248, Math.round(128 + nx * strength * 110)));
        gy = Math.max(8, Math.min(248, Math.round(128 + ny * strength * 110)));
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
 * Seamless Optical Liquid Glass Filter (Zero edge-cut artifacts):
 * - Extended filter region (-15%..-30%) + edgeMode="duplicate" blur prevents boundary clipping
 * - Refined subtle RGB prism split (R=11, G=8.5, B=6) keeps white labels razor-legible
 *   even over pure white project screenshots
 */
export default function LiquidGlassFilter() {
  const [pillMap, setPillMap] = useState<string>('');
  const [shellMap, setShellMap] = useState<string>('');

  useEffect(() => {
    setPillMap(buildSeamlessGlassMap(320, 64, 32, 13));
    setShellMap(buildSeamlessGlassMap(260, 120, 20, 13));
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
        <filter
          id="liquid-glass-pill"
          x="-15%"
          y="-35%"
          width="130%"
          height="170%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={pillMap}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="bevelMap"
          />
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="3.2"
            edgeMode="duplicate"
            result="polished"
          />

          <feDisplacementMap
            in="polished"
            in2="bevelMap"
            scale="11"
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
            in="polished"
            in2="bevelMap"
            scale="8.5"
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
            in="polished"
            in2="bevelMap"
            scale="6"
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

        <filter
          id="liquid-glass-shell"
          x="-15%"
          y="-25%"
          width="130%"
          height="150%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={shellMap}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="shellBevel"
          />
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="4"
            edgeMode="duplicate"
            result="polishedShell"
          />

          <feDisplacementMap
            in="polishedShell"
            in2="shellBevel"
            scale="10"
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
            in="polishedShell"
            in2="shellBevel"
            scale="8"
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
            in="polishedShell"
            in2="shellBevel"
            scale="6"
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
