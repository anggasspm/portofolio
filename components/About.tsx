'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-[1240px] px-[6vw] py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs tracking-[0.14em] text-gold tabular-nums">01</span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] font-semibold tracking-[-0.025em] text-ink">
            Profile &amp; Trajectory
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
          Jakarta, Indonesia · Informatics
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Education Panel */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="cosmic-card flex flex-col justify-between gap-6 rounded-[16px] p-6 sm:p-8 md:col-span-7"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
              Education
            </span>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              <div className="flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center rounded-[10px] border border-gold/30 bg-gold/[0.06] font-mono">
                <span className="text-[17px] font-bold leading-none text-gold-soft tabular-nums">
                  3.92
                </span>
                <span className="mt-1 text-[9px] tracking-[0.12em] text-muted uppercase">GPA</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                  Universitas Pembangunan Nasional &ldquo;Veteran&rdquo; Jakarta
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  B.Sc. Computer Science, Informatics · 2024–2028
                </p>
              </div>
            </div>

            <p className="mt-6 text-[14.5px] leading-[1.78] text-muted">
              Engineering reliable full-stack systems with strong attention to security, privacy,
              and visual craft — spanning concurrent Go backends, Hybrid RAG compliance pipelines,
              and Rust WebAssembly utilities built well ahead of graduation.
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-line border-t border-line pt-4 font-mono text-[11px]">
            <div className="pr-3">
              <span className="block text-muted">Focus</span>
              <span className="mt-0.5 block text-ink">Full-Stack · Systems</span>
            </div>
            <div className="px-3">
              <span className="block text-muted">Security</span>
              <span className="mt-0.5 block text-ink">Anti-SSRF · UU PDP</span>
            </div>
            <div className="pl-3">
              <span className="block text-muted">Approach</span>
              <span className="mt-0.5 block text-ink">Design Engineering</span>
            </div>
          </div>
        </motion.div>

        {/* Experience Timeline Panel */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="cosmic-card rounded-[16px] p-6 sm:p-8 md:col-span-5"
        >
          <span className="font-mono text-[11px] tracking-[0.12em] text-gold uppercase">
            Experience
          </span>

          <div className="relative mt-6 space-y-7 pl-6 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-[1px] before:bg-gradient-to-b before:from-gold before:via-line before:to-transparent">
            <div className="relative">
              <span className="absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-gold bg-[#040508] shadow-[0_0_10px_rgba(232,168,85,0.5)]" />
              <p className="font-mono text-[11px] tracking-[0.06em] text-gold-soft tabular-nums">
                Mar 2025 – Nov 2025
              </p>
              <h3 className="mt-1 font-display text-[17px] font-semibold text-ink">
                UI/UX Designer
              </h3>
              <p className="mt-0.5 text-[13.5px] text-muted">
                KSM Multimedia, UPN Veteran Jakarta
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted/85">
                Designed component systems, wireframes, and interactive prototypes with disciplined
                typography and grid hierarchy.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-[rgba(255,244,224,0.35)] bg-[#040508]" />
              <p className="font-mono text-[11px] tracking-[0.06em] text-muted tabular-nums">
                Oct 2024 – Nov 2024
              </p>
              <h3 className="mt-1 font-display text-[17px] font-semibold text-ink">
                Equipment &amp; Logistics Staff
              </h3>
              <p className="mt-0.5 text-[13.5px] text-muted">Sportavest UPNVJ 2025</p>
              <p className="mt-2 text-xs leading-relaxed text-muted/85">
                Coordinated operational logistics and venue readiness under tight campus event
                schedules.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
