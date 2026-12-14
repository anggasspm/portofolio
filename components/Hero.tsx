'use client';

import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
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
      {/* Balanced 12-Column Asymmetric Architectural Split */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 7 cols: Identity, Positioning & Actions */}
        <Reveal className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114]/90 px-3.5 py-1 font-mono text-[11px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            Available for Internships &amp; Full-Time · Jakarta
          </div>

          <h1 className="mt-6 font-sans text-[clamp(42px,6.2vw,76px)] font-light leading-[1.02] tracking-[-0.045em] text-white">
            Anggas Putra
          </h1>

          <p className="mt-2.5 font-sans text-[clamp(18px,2.2vw,24px)] font-extralight tracking-[-0.02em] text-white/60">
            Full-Stack &amp; Systems Engineer
          </p>

          <p className="mt-5 max-w-[52ch] text-[15px] font-light leading-[1.75] text-[#9a9aa2] sm:text-[16px]">
            I Gusti Bagus Anggas Putra Maheswara — Informatics student at UPN Veteran Jakarta
            building resilient backend infrastructure in Go, privacy-first Hybrid RAG auditing in
            Python, and 100% browser-local tools in Rust WebAssembly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[13.5px] font-medium text-[#09090b] transition-opacity hover:opacity-90"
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

        {/* Right 5 cols: Balanced Interactive Shipped Systems Index Card */}
        <Reveal delayMs={80} className="lg:col-span-5">
          <div className="solid-panel overflow-hidden rounded-[20px]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[10.5px] tracking-[0.1em] text-[#686870] uppercase">
              <span>Shipped Index</span>
              <span className="text-white/70 tabular-nums">04 / 2026</span>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToElementId(`card-${project.id}`)}
                  className="group flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10.5px] text-[#686870] tabular-nums">
                        {project.fig}
                      </span>
                      <span className="truncate text-[14.5px] font-normal text-white">
                        {project.title}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate pl-6 font-mono text-[10.5px] text-[#8a8a92]">
                      {project.stack.slice(0, 2).join(' · ')}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full border border-white/12 bg-[#09090b] px-2.5 py-0.5 font-mono text-[9.5px] text-white/75 uppercase">
                      {project.badge}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#686870] transition-colors group-hover:text-white" />
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#0d0d10]/70 px-5 py-3 font-mono text-[10.5px] text-[#686870]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-white/50" />
                Jakarta, Indonesia
              </span>
              <span className="text-white/60">Zero-Docker Ready</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Unified Bottom Metrics Strip */}
      <Reveal delayMs={120} className="mt-14 border-t border-white/10 pt-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {METRICS.map((item) => (
            <div key={item.label}>
              <div className="font-sans text-[21px] font-light tracking-[-0.02em] text-white tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 font-mono text-[10.5px] tracking-[0.06em] text-[#686870] uppercase">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
