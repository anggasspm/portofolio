'use client';

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { scrollToSection } from '@/lib/navigation';

const METRICS = [
  { value: '3.92 / 4.00', label: 'GPA · UPN Veteran Jakarta' },
  { value: '04', label: 'Shipped Systems' },
  { value: 'Go · TS · Py · Rust', label: 'Core Stack' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1040px] px-4 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36"
    >
      <Reveal className="max-w-[760px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111113] px-3.5 py-1 font-mono text-[11px] text-white/75">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
          Available for Internships &amp; Full-Time · Jakarta
        </div>

        <h1 className="mt-7 font-sans text-[clamp(44px,7.6vw,88px)] font-light leading-[1.02] tracking-[-0.045em] text-white">
          Anggas Putra
        </h1>

        <p className="mt-3 font-sans text-[clamp(18px,2.6vw,26px)] font-extralight tracking-[-0.02em] text-white/60">
          Full-Stack &amp; Systems Engineer
        </p>

        <p className="mt-6 max-w-[56ch] text-[15.5px] font-light leading-[1.75] text-[#9a9aa2] sm:text-[16.5px]">
          I Gusti Bagus Anggas Putra Maheswara — Informatics student building resilient backend
          systems in Go, privacy-first Hybrid RAG auditing in Python, and 100% browser-local tools
          in Rust WebAssembly.
        </p>

        {/* Clean Solid + Crystal Glass CTA Pair (Zero Gradients, Zero Bounce) */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[13.5px] font-medium text-[#0a0a0b] transition-opacity hover:opacity-90"
          >
            Explore 4 Systems
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="crystal-glass-pill inline-flex h-11 items-center gap-2 px-6 text-[13.5px] font-light text-white transition-colors hover:border-white/40"
          >
            Contact
          </button>
        </div>
      </Reveal>

      {/* Clean Solid 3-Column Metrics Strip */}
      <Reveal delayMs={100} className="mt-16 border-t border-white/10 pt-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {METRICS.map((item) => (
            <div key={item.label}>
              <div className="font-sans text-[22px] font-light tracking-[-0.02em] text-white tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[#686870] uppercase tracking-[0.06em]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
