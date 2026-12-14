/**
 * Lightweight static SVG optical refraction filter for Chromium Liquid Glass.
 * Uses a smooth pre-baked edge-bevel radial displacement texture (NOT live noise)
 * so glass edges bend scrolling light & typography at a locked 60 FPS.
 * Safari & Firefox cleanly fall back to crisp CSS backdrop-filter specular glass.
 */
const BEVEL_DISPLACEMENT_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 60' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='gx' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0%25' stop-color='%23ff8080'/%3E%3Cstop offset='12%25' stop-color='%23808080'/%3E%3Cstop offset='88%25' stop-color='%23808080'/%3E%3Cstop offset='100%25' stop-color='%23008080'/%3E%3C/linearGradient%3E%3ClinearGradient id='gy' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%2380ff80'/%3E%3Cstop offset='22%25' stop-color='%23808080'/%3E%3Cstop offset='78%25' stop-color='%23808080'/%3E%3Cstop offset='100%25' stop-color='%23800080'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='60' fill='%23808080'/%3E%3Crect width='200' height='60' fill='url(%23gx)' style='mix-blend-mode:overlay'/%3E%3Crect width='200' height='60' fill='url(%23gy)' style='mix-blend-mode:overlay'/%3E%3C/svg%3E";

export default function LiquidGlassFilter() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'fixed', width: 0, height: 0, pointerEvents: 'none' }}
    >
      <defs>
        <filter
          id="liquid-glass-refract"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={BEVEL_DISPLACEMENT_URI}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="bevelMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="bevelMap"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
