'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-screen max-w-[1240px] flex-col justify-center px-[6vw] pb-16 pt-32 sm:pt-36"
    >
      <div className="max-w-[650px]">
        {/* Availability Signal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,244,224,0.12)] bg-[rgba(11,13,18,0.68)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-gold-soft uppercase backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_#E8A855] animate-pulse" />
          Open to Internships &amp; Full-Time Roles
        </motion.div>

        {/* Monumental Editorial Serif Display with Tight Negative Tracking */}
        <h1 className="font-display text-[clamp(42px,6.8vw,86px)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink">
          <span className="block overflow-hidden pb-2 -mb-2">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="block"
            >
              Hi, I&apos;m Anggas —
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2 -mb-2">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="block font-medium italic text-gold-soft"
            >
              building resilient systems.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.52 }}
          className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.72] text-muted sm:text-[17px]"
        >
          Full-stack &amp; systems-minded engineer crafting production web platforms across{' '}
          <span className="text-ink">TypeScript, Go, Python, and Rust WebAssembly</span> — from
          anti-SSRF uptime telemetry and UU PDP-compliant Hybrid RAG auditing to 100% client-side
          document engines.
        </motion.p>

        {/* Concentric Restraint CTA Pair */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.62 }}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#projects"
            data-hover
            className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 font-mono text-[12.5px] font-semibold tracking-[0.04em] text-[#090A0D] transition-all duration-200 hover:bg-gold-soft active:scale-[0.98]"
          >
            Explore 4 Systems
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="mailto:anggasspm@gmail.com"
            data-hover
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[rgba(255,244,224,0.16)] bg-[rgba(11,13,18,0.65)] px-6 font-mono text-[12.5px] tracking-[0.04em] text-ink backdrop-blur-md transition-colors hover:border-gold/50 hover:text-gold-soft active:scale-[0.98]"
          >
            <Mail className="h-3.5 w-3.5" />
            Say hi
          </a>
        </motion.div>

        {/* Tabular-Nums Engineering Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.74 }}
          className="mt-14 grid max-w-[520px] grid-cols-3 divide-x divide-line border-t border-line pt-6"
        >
          <div className="pr-4">
            <b className="block font-display text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em] text-ink tabular-nums">
              3.92
            </b>
            <span className="mt-1 block font-mono text-[10.5px] tracking-[0.1em] text-muted uppercase">
              GPA / 4.00
            </span>
          </div>
          <div className="px-4">
            <b className="block font-display text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em] text-ink tabular-nums">
              04
            </b>
            <span className="mt-1 block font-mono text-[10.5px] tracking-[0.1em] text-muted uppercase">
              Shipped Systems
            </span>
          </div>
          <div className="pl-4">
            <b className="block font-display text-[clamp(26px,3.2vw,36px)] font-semibold tracking-[-0.02em] text-ink tabular-nums">
              4
            </b>
            <span className="mt-1 block font-mono text-[10.5px] tracking-[0.1em] text-muted uppercase">
              TS · Go · Py · Rust
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Subtle Scroll Cue & Relativistic Shader Telemetry */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
        <div className="flex items-center gap-3">
          <span className="h-6 w-[1px] bg-gradient-to-b from-gold to-transparent animate-hint" />
          <span>Scroll to Explore</span>
        </div>
        <div className="hidden items-center gap-3 text-[rgba(245,242,235,0.45)] sm:flex tabular-nums">
          <span>Gargantua · Null Geodesic GLSL</span>
          <span>·</span>
          <span>r_s = 1.0 · Photon Ring 1.5 r_s</span>
        </div>
      </div>
    </section>
  );
}
