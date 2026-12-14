'use client';

import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import LiquidGlass from './LiquidGlass';
import { Reveal } from './MotionPrimitives';
import { scrollToElementId, scrollToSection } from '@/lib/navigation';

const METRICS = [
  { value: '3.88 / 4.00', label: 'GPA · UPNVJ' },
  { value: '04', label: 'Shipped Systems' },
  { value: 'Go · TS · Py · Rust', label: 'Core Stack' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1040px] px-4 pb-12 pt-24 sm:px-8 sm:pb-20 sm:pt-36"
    >
      {/* Balanced 12-Column Architectural Split over Liquid-Chrome Fluid */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left 7 cols: Identity, Positioning & Actions */}
        <Reveal className="lg:col-span-7">
          <LiquidGlass
            variant="pill"
            className="inline-flex max-w-full"
            contentClassName="inline-flex items-center gap-2 whitespace-nowrap px-3.5 py-1.5 font-mono text-[10.5px] font-medium text-[#f4f8ff] [text-shadow:0_1px_8px_rgba(3,5,14,0.92)] sm:text-[11px]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22c55e]" />
            <span className="sm:hidden">Available · Internships &amp; Full-Time</span>
            <span className="hidden sm:inline">
              Available for Internships &amp; Full-Time · Jakarta
            </span>
          </LiquidGlass>

          <h1 className="mt-5 font-sans text-[clamp(38px,10vw,74px)] font-medium leading-[1.02] tracking-[-0.045em] text-[#f8fbff] [text-shadow:0_4px_26px_rgba(3,5,12,0.85)] sm:mt-6">
            Anggas Putra
          </h1>

          <p className="mt-2 font-sans text-[clamp(17px,4.5vw,23px)] font-normal tracking-[-0.025em] text-[#e2ecf8] [text-shadow:0_2px_16px_rgba(3,5,12,0.96)] sm:mt-2.5">
            Full-Stack &amp; Systems Engineer
          </p>

          <p className="mt-4 max-w-[52ch] text-[14.5px] font-normal leading-[1.7] text-[#dce7f6] [text-shadow:0_2px_16px_rgba(3,5,12,0.98)] sm:mt-5 sm:text-[16px] sm:leading-[1.72]">
            I Gusti Bagus Anggas Putra Maheswara — Informatics student at UPN Veteran Jakarta
            building resilient backend infrastructure in Go, privacy-first Hybrid RAG auditing in
            Python, and 100% browser-local tools in Rust WebAssembly.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f8fbff] px-5 text-[13.5px] font-medium tracking-[-0.01em] text-[#04070f] transition-opacity hover:opacity-90 sm:px-6"
            >
              Explore 4 Systems
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <LiquidGlass variant="pill" className="inline-flex">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-medium tracking-[-0.01em] text-[#f8fbff] transition-colors [text-shadow:0_1px_12px_rgba(2,5,14,0.98),0_0_4px_rgba(2,5,14,0.95)] hover:bg-white/[0.08] sm:px-6"
              >
                Contact
              </button>
            </LiquidGlass>
          </div>
        </Reveal>

        {/* Right 5 cols: Real Liquid Glass Shipped Systems Index Slab (Refracts Chrome Fluid Live!) */}
        <Reveal delayMs={80} className="lg:col-span-5">
          <LiquidGlass variant="shell" radius={24}>
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 font-mono text-[10.5px] tracking-[0.1em] text-[#c2d0e4] [text-shadow:0_1px_8px_rgba(3,5,14,0.9)] uppercase sm:px-5 sm:py-3.5">
              <span>Shipped Index</span>
              <span className="font-medium text-[#f8fbff] tabular-nums">04 / 2026</span>
            </div>

            <div className="divide-y divide-white/[0.1]">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToElementId(`card-${project.id}`)}
                  className="group flex w-full items-center justify-between gap-2.5 px-4 py-3 text-left transition-colors hover:bg-white/[0.07] sm:gap-3 sm:px-5 sm:py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <span className="font-mono text-[10.5px] text-[#aebfd8] [text-shadow:0_1px_8px_rgba(3,5,14,0.9)] tabular-nums">
                        {project.fig}
                      </span>
                      <span className="truncate text-[14px] font-medium tracking-[-0.015em] text-[#f8fbff] [text-shadow:0_1px_8px_rgba(3,5,14,0.92)] sm:text-[14.5px]">
                        {project.title}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate pl-5 font-mono text-[10px] text-[#c2d1e6] [text-shadow:0_1px_8px_rgba(3,5,14,0.95)] sm:pl-6 sm:text-[10.5px]">
                      {project.stack.slice(0, 2).join(' · ')}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="rounded-full border border-white/22 bg-[#04070f]/65 px-2 py-0.5 font-mono text-[9px] font-medium text-[#eef4fc] uppercase sm:px-2.5 sm:text-[9.5px]">
                      {project.badge}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#aebfd8] transition-colors group-hover:text-white" />
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/14 bg-white/[0.02] px-4 py-3 font-mono text-[10px] text-[#cfdbee] [text-shadow:0_1px_8px_rgba(3,5,14,0.92)] sm:px-5 sm:text-[10.5px]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-[#d6e4f6]" />
                Jakarta, Indonesia
              </span>
              <span className="font-medium text-[#eef4fc]">Zero-Docker Ready</span>
            </div>
          </LiquidGlass>
        </Reveal>
      </div>

      {/* Symmetrical Bottom Metrics Strip (aligned flush-left, exact-center, flush-right) */}
      <Reveal delayMs={120} className="mt-10 border-t border-white/15 pt-6 sm:mt-14 sm:pt-7">
        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-4 sm:grid-cols-3 sm:gap-6">
          {METRICS.map((item, idx) => {
            const alignClass =
              idx === 0
                ? 'text-left'
                : idx === 1
                  ? 'text-right sm:text-center'
                  : 'col-span-2 border-t border-white/10 pt-4 text-center sm:col-span-1 sm:border-t-0 sm:pt-0 sm:text-right';
            return (
              <div key={item.label} className={alignClass}>
                <div className="font-sans text-[19px] font-medium tracking-[-0.025em] text-[#f8fbff] [text-shadow:0_2px_14px_rgba(3,5,12,0.98),0_0_4px_rgba(3,5,12,0.95)] tabular-nums sm:text-[21px]">
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#d4e0f2] [text-shadow:0_2px_12px_rgba(3,5,12,1),0_0_4px_rgba(3,5,12,0.98)] uppercase sm:text-[10.5px]">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
