'use client';

import { Compass, GraduationCap, Palette } from 'lucide-react';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';

const MILESTONES = [
  {
    Icon: GraduationCap,
    period: '2024 — 2028',
    title: 'B.S. in Informatics',
    org: 'UPN Veteran Jakarta · GPA 3.92 / 4.00',
    note: 'Distributed backend architecture, applied AI retrieval, security engineering, and interface craft.',
  },
  {
    Icon: Palette,
    period: '2024 — Present',
    title: 'UI/UX Designer',
    org: 'KSM Multimedia UPNVJ',
    note: 'Designed scalable component systems, interactive prototypes, and disciplined typography for student digital products.',
  },
  {
    Icon: Compass,
    period: '2025',
    title: 'Equipment & Logistics Staff',
    org: 'Sportavest UPNVJ',
    note: 'Coordinated technical readiness, venue equipment, and logistics execution under live event schedules.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1080px] scroll-mt-24 px-4 py-20 sm:px-8 md:pl-24 lg:px-12"
    >
      <GlassReveal>
        <LiquidGlassCard className="rounded-[30px] p-7 sm:p-10 md:p-12" tilt={false}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
                About Me
              </div>
              <h2 className="glow-title mt-3 font-sans text-[clamp(28px,4vw,42px)] font-extralight leading-[1.08] tracking-[-0.03em] text-white">
                Systems precision,{' '}
                <span className="accent-gradient-text font-light">tactile craft.</span>
              </h2>
              <p
                className="mt-5 text-[15px] font-light leading-[1.78]"
                style={{ color: 'var(--text-secondary)' }}
              >
                I care equally about what happens beneath the network boundary and how effortless
                software feels on screen. From writing dial-time anti-SSRF hooks in Go and
                pre-storage UU PDP PII redactors in FastAPI to compiling Rust WebAssembly engines,
                I build resilient systems with zero unnecessary bloat.
              </p>
            </div>

            {/* Right 3 Liquid Glass Experience Chips (v7o chip-about style) */}
            <div className="space-y-3.5 lg:col-span-7">
              {MILESTONES.map(({ Icon, period, title, org, note }) => (
                <div
                  key={title}
                  className="group flex items-start gap-4 rounded-[20px] border border-white/14 bg-white/[0.045] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08] sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-white/20 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                    <Icon className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[16px] font-normal tracking-[-0.01em] text-white">
                        {title}
                      </h3>
                      <span className="font-mono text-[10.5px] text-white/45 tabular-nums">
                        {period}
                      </span>
                    </div>
                    <div
                      className="mt-0.5 font-mono text-[11.5px]"
                      style={{ color: 'var(--accent-2)' }}
                    >
                      {org}
                    </div>
                    <p
                      className="mt-2 text-[13.5px] font-light leading-[1.6]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </LiquidGlassCard>
      </GlassReveal>
    </section>
  );
}
