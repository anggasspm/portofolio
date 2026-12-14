'use client';

import { ArrowUpRight, Command, Mail } from 'lucide-react';
import { PROJECTS, type ProjectId } from '@/data/projects';
import { Crosshair } from './ArchitecturalGrid';

interface HeroProps {
  onSelectProject: (id: ProjectId) => void;
  onOpenCommand: () => void;
}

export default function Hero({ onSelectProject, onOpenCommand }: HeroProps) {
  return (
    <section id="hero" className="relative border-b border-line">
      <div className="relative mx-auto max-w-[1120px] border-x border-line">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        {/* Main 12-col Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Narrative Column */}
          <div className="px-5 pb-12 pt-14 sm:px-10 sm:pb-16 sm:pt-20 lg:col-span-7 lg:border-r lg:border-line">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-signal animate-signal" />
              Available for SWE Internships &amp; Full-Time · Jakarta
            </div>

            <h1 className="mt-7 font-display text-[clamp(38px,5.6vw,66px)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
              Anggas builds
              <br />
              <span className="font-medium italic text-accent-soft">resilient systems</span>
              <span className="text-ink">.</span>
            </h1>

            <p className="mt-6 max-w-[50ch] text-[15.5px] leading-[1.7] text-muted sm:text-[16.5px]">
              Informatics student &amp; systems-minded full-stack engineer shipping production
              software across{' '}
              <span className="text-ink">TypeScript, Go, Python, and Rust WebAssembly</span> — from
              dial-time anti-SSRF telemetry and UU PDP Hybrid RAG auditing to 100% browser-local
              document engines.
            </p>

            {/* Concentric CTA Pair */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-ink px-4 font-mono text-[12px] font-semibold tracking-[0.01em] text-[#08090A] transition-all hover:bg-white active:scale-[0.98]"
              >
                Inspect 4 Systems
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-line bg-surface px-4 font-mono text-[12px] text-ink transition-colors hover:border-line-strong hover:bg-panel active:scale-[0.98]"
              >
                <Command className="h-3.5 w-3.5 text-accent" />
                Command Palette
                <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 text-[10px] text-subtle">
                  Ctrl K
                </kbd>
              </button>

              <a
                href="mailto:anggasspm@gmail.com"
                className="inline-flex h-10 items-center gap-2 rounded-[8px] px-3 font-mono text-[12px] text-muted transition-colors hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
            </div>
          </div>

          {/* Right Live System Registry Card */}
          <div className="flex flex-col justify-center border-t border-line bg-surface/40 px-5 py-10 sm:px-8 lg:col-span-5 lg:border-t-0">
            <div className="overflow-hidden rounded-[12px] border border-line bg-[#0B0D10]">
              <div className="flex items-center justify-between border-b border-line bg-surface/70 px-4 py-2.5 font-mono text-[10.5px] tracking-[0.1em] text-subtle uppercase">
                <span>Shipped Systems Index</span>
                <span className="text-emerald-signal tabular-nums">04 / VERIFIED</span>
              </div>

              <div className="divide-y divide-line">
                {PROJECTS.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            project.statusTone === 'emerald' ? 'bg-emerald-signal' : 'bg-accent'
                          }`}
                        />
                        <span className="truncate font-mono text-[12.5px] font-medium text-ink group-hover:text-accent-soft transition-colors">
                          {project.slug}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate pl-3.5 text-[12px] text-muted">
                        {project.domain}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-[5px] border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted tabular-nums">
                        {project.statusLabel}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-line bg-surface/40 px-4 py-2 font-mono text-[10.5px] text-subtle">
                <span>Click any row for Architecture Brief</span>
                <span className="text-muted">60 FPS · 0 WebGL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unified 4-Cell Architectural Metrics Rail */}
        <div className="grid grid-cols-2 divide-x divide-y divide-line border-t border-line sm:grid-cols-4 sm:divide-y-0">
          <div className="px-5 py-5 sm:px-8">
            <div className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
              Academic Standing
            </div>
            <div className="mt-1.5 font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
              3.92 <span className="font-mono text-[12px] font-normal text-muted">/ 4.00</span>
            </div>
          </div>

          <div className="px-5 py-5 sm:px-8">
            <div className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
              Flagship Systems
            </div>
            <div className="mt-1.5 font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">
              04 <span className="font-mono text-[12px] font-normal text-muted">Shipped</span>
            </div>
          </div>

          <div className="px-5 py-5 sm:px-8">
            <div className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
              Core Languages
            </div>
            <div className="mt-1.5 font-mono text-[14px] font-medium leading-[26px] text-ink">
              TS · Go · Py · Rust
            </div>
          </div>

          <div className="px-5 py-5 sm:px-8">
            <div className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
              Institution
            </div>
            <div className="mt-1.5 font-mono text-[13px] font-medium leading-[26px] text-ink">
              UPN Veteran Jakarta
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
