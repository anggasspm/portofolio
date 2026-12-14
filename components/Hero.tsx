'use client';

import { ArrowUpRight, Sparkles } from 'lucide-react';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';
import { travelToSection } from '@/lib/navigation';

const STATS = [
  { value: '3.92', label: 'GPA · UPNVJ' },
  { value: '04', label: 'Shipped Systems' },
  { value: 'Go · Rust', label: 'TS · Python' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-14 pt-28 sm:px-8 md:px-24 xl:px-8"
    >
      <GlassReveal yOffset={22} className="w-full max-w-[920px]">
        <LiquidGlassCard className="rounded-[32px] p-7 sm:p-11 md:p-14" tilt={false}>
          <div className="flex flex-col items-center text-center">
            {/* Sculpted Liquid Glass Monogram Ring */}
            <div className="relative mb-6">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full opacity-60 blur-2xl"
                style={{
                  background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)',
                }}
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/35 bg-white/[0.08] shadow-[inset_0_2px_1px_rgba(255,255,255,0.58),0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span className="font-sans text-[24px] font-light tracking-[-0.04em] text-white">
                  AP
                </span>
              </div>
            </div>

            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-3.5 py-1 font-mono text-[10.5px] tracking-[0.12em] text-white/85 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              <Sparkles className="h-3 w-3" style={{ color: 'var(--accent-1)' }} />
              Open to Internships &amp; Full-Time · Jakarta
            </div>

            {/* Airy Geometric Outfit Display Name */}
            <h1 className="glow-title mt-6 font-sans text-[clamp(40px,7vw,78px)] font-extralight leading-[1.02] tracking-[-0.04em] text-white">
              Anggas Putra
            </h1>

            <p className="accent-gradient-text mt-2.5 text-[clamp(16px,2.2vw,22px)] font-light tracking-[0.02em]">
              Full-Stack &amp; Systems Engineer
            </p>

            <p
              className="mt-5 max-w-[56ch] text-[15px] font-light leading-[1.75] sm:text-[16px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              I Gusti Bagus Anggas Putra Maheswara — Informatics student at UPN Veteran Jakarta
              building production Go anti-SSRF telemetry, UU PDP Hybrid RAG document auditing, and
              100% browser-local Rust WebAssembly tools.
            </p>

            {/* 3 Sculpted Glass Stat Tiles */}
            <div className="mt-8 grid w-full max-w-[540px] grid-cols-3 gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[18px] border border-white/18 bg-white/[0.055] px-3 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.09]"
                >
                  <div className="font-sans text-[clamp(17px,2.5vw,23px)] font-light tracking-[-0.02em] text-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.08em] text-white/55 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tactile Liquid Glass CTA Pair */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => travelToSection('projects')}
                className="glass-shimmer inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium text-[#0c0607] transition-transform hover:scale-[1.03] active:scale-[0.97]"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                  boxShadow: '0 12px 32px -8px var(--accent-glow)',
                }}
              >
                Explore 4 Systems
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => travelToSection('contact')}
                className="glass-shimmer inline-flex h-11 items-center gap-2 rounded-full border border-white/28 bg-white/[0.08] px-6 text-[13.5px] font-light text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all hover:border-white/45 hover:bg-white/[0.15] active:scale-[0.97]"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </LiquidGlassCard>
      </GlassReveal>

      {/* Refined Vertical Scroll Light Pulse */}
      <button
        type="button"
        onClick={() => travelToSection('projects')}
        aria-label="Scroll to projects"
        className="mt-10 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white/85"
      >
        <span>Scroll</span>
        <span className="block h-7 w-[1px] overflow-hidden bg-white/15">
          <span
            className="animate-scroll-line block h-full w-full"
            style={{ backgroundColor: 'var(--accent-1)' }}
          />
        </span>
      </button>
    </section>
  );
}
