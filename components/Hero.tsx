import { ArrowDownRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-80px)] flex-col justify-between px-6 pb-8 pt-6 md:px-12 md:pb-10 lg:px-16"
    >
      {/* Top Asymmetric Swiss Intro Row */}
      <div className="grid grid-cols-1 gap-8 pt-4 md:grid-cols-12 md:pt-10">
        <div className="md:col-span-5">
          <div className="inline-flex items-center gap-2 text-[14px] text-ink-muted">
            <ArrowDownRight className="h-4 w-4 text-ink" />
            <span>Full-Stack &amp; Systems Engineer</span>
          </div>
          <p className="mt-2 font-mono text-[12px] text-ink-muted tabular-nums">
            UPN Veteran Jakarta · GPA 3.92
          </p>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="max-w-[38ch] text-[16px] leading-[1.6] tracking-[-0.01em] text-ink md:text-[18px]">
            Designing and engineering calm, resilient web software — across Go backend systems,
            privacy-first AI retrieval, and Rust WebAssembly.
          </p>
        </div>
      </div>

      {/* Bottom Monumental Edge-to-Edge Poster Typography */}
      <div className="mt-16 md:mt-20">
        <h1 className="select-none font-sans text-[clamp(56px,13.8vw,216px)] font-medium leading-[0.88] tracking-[-0.052em] text-ink">
          Anggas Putra
        </h1>

        {/* Crisp Baseline Architectural Rule */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-5 text-[13px] text-ink-muted">
          <span>I Gusti Bagus Anggas Putra Maheswara</span>

          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">TypeScript · Go · Python · Rust</span>
            <a href="#work" className="editorial-link font-medium text-ink">
              Selected Work (04)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Editorial statement band right below the hero — massive whitespace,
 * asymmetric 12-col split, and ONE sculptural magnetic circular button.
 */
export function EditorialIntro() {
  return (
    <section className="px-6 py-24 md:px-12 md:py-36 lg:px-16">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="text-[clamp(24px,3.2vw,44px)] font-normal leading-[1.2] tracking-[-0.03em] text-ink">
            Building software that holds up under real engineering constraints — fast in the
            browser, safe at the network boundary, and clear by design.
          </p>
        </div>

        <div className="flex flex-col items-start gap-10 md:col-span-4 md:col-start-9">
          <p className="text-[15px] leading-[1.7] text-ink-muted">
            The intersection of systems programming, security, and sharp interface craft is where I
            do my best work. Every project below was engineered end-to-end without bloated
            dependencies.
          </p>

          <MagneticButton
            href="#about"
            strength={0.32}
            className="inline-flex h-36 w-36 items-center justify-center rounded-full bg-ink text-[14px] font-medium tracking-[-0.01em] text-stone-canvas transition-colors duration-300 hover:bg-cobalt hover:text-white"
          >
            About me
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
