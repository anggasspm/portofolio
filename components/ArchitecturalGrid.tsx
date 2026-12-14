export function ArchitecturalBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle Linear-style top horizon wash — static single layer, zero animation */}
      <div
        className="absolute left-1/2 top-[-180px] h-[460px] w-[960px] -translate-x-1/2 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(229, 169, 82, 0.085) 0%, rgba(255, 255, 255, 0.02) 45%, transparent 72%)',
        }}
      />
      {/* Crisp architectural dot grid masked near top */}
      <div className="arch-dot-bg absolute inset-0" />
    </div>
  );
}

/**
 * Tiny 9x9 architectural crosshair (+) anchored to 1px grid intersections
 * (Vercel Geist / Linear blueprint signature).
 */
export function Crosshair({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const posClass =
    position === 'top-left'
      ? '-left-[5px] -top-[5px]'
      : position === 'top-right'
        ? '-right-[5px] -top-[5px]'
        : position === 'bottom-left'
          ? '-bottom-[5px] -left-[5px]'
          : '-bottom-[5px] -right-[5px]';

  return (
    <svg
      aria-hidden="true"
      width="9"
      height="9"
      viewBox="0 0 9 9"
      className={`pointer-events-none absolute z-20 hidden text-white/30 sm:block ${posClass}`}
    >
      <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
