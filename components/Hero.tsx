'use client';

import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import LiquidGlass from './LiquidGlass';
import { Reveal } from './MotionPrimitives';
import { scrollToElementId, scrollToSection } from '@/lib/navigation';

const METRICS = [
  { value: '3.92 / 4.00', label: 'GPA · UPNVJ' },
  { value: '04', label: 'Shipped Systems' },
  { value: 'Go · TS · Py · Rust', label: 'Core Stack' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1040px] px-4 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36"
    >
      {/* Balanced 12-Column Architectural Split over Liquid-Chrome Fluid */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 7 cols: Identity, Positioning & Actions */}
        <Reveal className="lg:col-span-7">
          <LiquidGlass
            variant="pill"
            className="inline-flex"
            contentClassName="inline-flex items-center gap-2 px-3.5 py-1 font-mono text-[11px] text-[#eef4fc]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            Available for Internships &amp; Full-Time · Jakarta
          </LiquidGlass>

          <h1 className="mt-6 font-sans text-[clamp(42px,6.2vw,76px)] font-light leading-[1.02] tracking-[-0.045em] text-[#f4f7fc] drop-shadow-[0_4px_24px_rgba(3,5,12,0.7)]">
            Anggas Putra
          </h1>

          <p className="mt-2.5 font-sans text-[clamp(18px,2.2vw,24px)] font-light tracking-[-0.02em] text-[#dce6f3] drop-shadow-[0_2px_14px_rgba(3,5,12,0.92)]">
            Full-Stack &amp; Systems Engineer
          </p>

          <p className="mt-5 max-w-[52ch] text-[15px] font-light leading-[1.75] text-[#e2ebf6] drop-shadow-[0_2px_14px_rgba(3,5,12,0.96)] sm:text-[16px]">
            I Gusti Bagus Anggas Putra Maheswara — Informatics student at UPN Veteran Jakarta
            building resilient backend infrastructure in Go, privacy-first Hybrid RAG auditing in
            Python, and 100% browser-local tools in Rust WebAssembly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f4f7fc] px-6 text-[13.5px] font-medium text-[#04070f] transition-opacity hover:opacity-90"
            >
              Explore 4 Systems
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <LiquidGlass variant="pill" className="inline-flex">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-light text-[#f4f7fc] transition-colors hover:bg-white/[0.06]"
              >
                Contact
              </button>
            </LiquidGlass>
          </div>
        </Reveal>

        {/* Right 5 cols: Real Liquid Glass Shipped Systems Index Slab (Refracts Chrome Fluid Live!) */}
        <Reveal delayMs={80} className="lg:col-span-5">
          <LiquidGlass variant="shell" radius={24}>
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5 font-mono text-[10.5px] tracking-[0.1em] text-[#9aa8bf] uppercase">
              <span>Shipped Index</span>
              <span className="text-[#eef4fc] tabular-nums">04 / 2026</span>
            </div>

            <div className="divide-y divide-white/[0.1]">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToElementId(`card-${project.id}`)}
                  className="group flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-white/[0.06]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10.5px] text-[#8fa0ba] tabular-nums">
                        {project.fig}
                      </span>
                      <span className="truncate text-[14.5px] font-normal text-[#f4f7fc]">
                        {project.title}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate pl-6 font-mono text-[10.5px] text-[#9aa8bf]">
                      {project.stack.slice(0, 2).join(' · ')}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full border border-white/18 bg-[#04070f]/55 px-2.5 py-0.5 font-mono text-[9.5px] text-[#dce6f3] uppercase">
                      {project.badge}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8fa0ba] transition-colors group-hover:text-white" />
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/15 bg-[#04070f]/35 px-5 py-3 font-mono text-[10.5px] text-[#9aa8bf]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[#b8c8df]" />
                Jakarta, Indonesia
              </span>
              <span className="text-[#dce6f3]">Zero-Docker Ready</span>
            </div>
          </LiquidGlass>
        </Reveal>
      </div>

      {/* Unified Bottom Metrics Strip */}
      <Reveal delayMs={120} className="mt-14 border-t border-white/15 pt-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {METRICS.map((item) => (
            <div key={item.label}>
              <div className="font-sans text-[21px] font-light tracking-[-0.02em] text-[#f4f7fc] [text-shadow:0_2px_14px_rgba(3,5,12,0.98),0_0_4px_rgba(3,5,12,0.95)] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 font-mono text-[10.5px] tracking-[0.06em] text-[#cddaf0] [text-shadow:0_2px_12px_rgba(3,5,12,1),0_0_4px_rgba(3,5,12,0.98)] uppercase">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
