'use client';

import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';

const STATS = [
  { value: '3.92', label: 'GPA · UPNVJ' },
  { value: '04', label: 'Shipped Systems' },
  { value: 'Go · Rust', label: 'TS · Python' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-16 pt-28 sm:px-8 md:pl-24 lg:px-12"
    >
      <GlassReveal yOffset={24} className="w-full max-w-[920px]">
        <LiquidGlassCard className="rounded-[30px] p-7 sm:p-11 md:p-14" tilt={false}>
          <div className="flex flex-col items-center text-center">
            {/* Glowing Liquid Glass Monogram Halo (v7o centered avatar focal point) */}
            <div className="relative mb-7">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full opacity-55 blur-xl"
                style={{
                  background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)',
                }}
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span className="font-sans text-[24px] font-light tracking-[-0.04em] text-white">
                  AP
                </span>
              </div>
            </div>

            {/* Subtle Floating Glass Availability Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1 font-mono text-[10.5px] tracking-[0.12em] text-white/80 uppercase">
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
              crafting production Go anti-SSRF infrastructure, UU PDP Hybrid RAG document auditing,
              and 100% browser-local Rust WebAssembly software.
            </p>

            {/* 3 Sculpted Liquid Glass Stat Badges */}
            <div className="mt-8 grid w-full max-w-[540px] grid-cols-3 gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[18px] border border-white/15 bg-white/[0.05] px-3 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 hover:-translate-y-1 hover:border-white/30"
                >
                  <div className="font-sans text-[clamp(18px,2.6vw,24px)] font-light tracking-[-0.02em] text-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-white/55 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tactile Liquid Glass CTA Pair */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                className="glass-shimmer inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium text-[#0c0607] transition-transform hover:scale-[1.03] active:scale-[0.97]"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                  boxShadow: '0 12px 32px -8px var(--accent-glow)',
                }}
              >
                Explore 4 Systems
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="glass-shimmer inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-6 text-[13.5px] font-light text-white transition-all hover:border-white/40 hover:bg-white/[0.13] active:scale-[0.97]"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </LiquidGlassCard>
      </GlassReveal>

      {/* Quiet Bottom Scroll Indicator */}
      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="mt-10 inline-flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase transition-colors hover:text-white/85"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
