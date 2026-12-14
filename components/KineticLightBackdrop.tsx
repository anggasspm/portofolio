/**
 * Slow, meditative diagonal architectural light beams (zero WebGL, 100% GPU translate3d).
 * Inspired by studio fluted-light liquid glass reels — monochrome silver light planes
 * drifting slowly behind the page so the floating Liquid Glass navbar & player
 * visibly refract real moving light even while idle, without AI gradient blobs.
 */
const BEAMS = [
  { left: '-12%', width: '2px', opacity: 0.22, blur: 0 },
  { left: '-4%', width: '54px', opacity: 0.055, blur: 18 },
  { left: '10%', width: '1.5px', opacity: 0.16, blur: 0 },
  { left: '19%', width: '88px', opacity: 0.07, blur: 26 },
  { left: '34%', width: '2px', opacity: 0.2, blur: 0 },
  { left: '43%', width: '64px', opacity: 0.05, blur: 20 },
  { left: '58%', width: '2px', opacity: 0.18, blur: 0 },
  { left: '66%', width: '96px', opacity: 0.075, blur: 28 },
  { left: '81%', width: '1.5px', opacity: 0.16, blur: 0 },
  { left: '92%', width: '58px', opacity: 0.055, blur: 18 },
  { left: '104%', width: '2px', opacity: 0.2, blur: 0 },
];

export default function KineticLightBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]"
    >
      {/* Crisp subtle static architectural 1px grid */}
      <div className="arch-grid-bg" />

      {/* Slow-drifting diagonal studio light beams (seamless 2x tiled loop, 42s gentle pace) */}
      <div className="absolute -inset-[45%] -rotate-[26deg]">
        <div className="kinetic-beam-track flex h-full w-[200%]">
          {[0, 1].map((copy) => (
            <div key={copy} className="relative h-full w-1/2 shrink-0">
              {BEAMS.map((beam, idx) => (
                <span
                  key={`${copy}-${idx}`}
                  style={{
                    left: beam.left,
                    width: beam.width,
                    opacity: beam.opacity,
                    filter: beam.blur ? `blur(${beam.blur}px)` : undefined,
                  }}
                  className="absolute bottom-0 top-0 block bg-white"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
