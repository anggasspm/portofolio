'use client';

import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Github, Linkedin, Mail } from 'lucide-react';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('anggasspm@gmail.com').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="relative mx-auto max-w-[1080px] scroll-mt-24 px-4 pb-28 pt-20 sm:px-8 md:pl-24 lg:px-12"
    >
      <GlassReveal>
        <LiquidGlassCard className="rounded-[30px] p-7 sm:p-10 md:p-12" tilt={false}>
          <div className="text-center">
            <div className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
              Connect
            </div>
            <h2 className="glow-title mt-3 font-sans text-[clamp(30px,5vw,52px)] font-extralight tracking-[-0.035em] text-white">
              Let&apos;s build something{' '}
              <span className="accent-gradient-text font-light">worth shipping.</span>
            </h2>
            <p
              className="mx-auto mt-3 max-w-[50ch] text-[14.5px] font-light leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Open for software engineering internships and full-time opportunities across backend,
              full-stack, AI retrieval, and privacy-first web systems.
            </p>
          </div>

          {/* v7o-inspired 3-Column Liquid Glass Contact Cards */}
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Email Card (click to copy) */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative flex min-h-[150px] flex-col items-start justify-end overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.05] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.09]"
            >
              <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/20 bg-white/[0.08]">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-300" />
                ) : (
                  <Mail className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                )}
              </div>
              <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.08em] text-white/45 uppercase">
                {copied ? 'Copied!' : 'Click to copy'}
              </span>
              <div className="text-[16px] font-normal text-white">Email</div>
              <div className="mt-1 font-mono text-[11.5px] text-white/60">
                anggasspm@gmail.com
              </div>
            </button>

            {/* GitHub Card */}
            <a
              href="https://github.com/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[150px] flex-col items-start justify-end overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.05] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.09]"
            >
              <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/20 bg-white/[0.08]">
                <Github className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
              </div>
              <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              <div className="text-[16px] font-normal text-white">GitHub</div>
              <div className="mt-1 font-mono text-[11.5px] text-white/60">
                github.com/anggasspm
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[150px] flex-col items-start justify-end overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.05] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.09]"
            >
              <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/20 bg-white/[0.08]">
                <Linkedin className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
              </div>
              <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              <div className="text-[16px] font-normal text-white">LinkedIn</div>
              <div className="mt-1 font-mono text-[11.5px] text-white/60">
                linkedin.com/in/anggasspm
              </div>
            </a>
          </div>

          {/* Direct CV Download Pill & Colophon */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <span className="font-mono text-[11px] text-white/45">
              © 2026 I Gusti Bagus Anggas Putra Maheswara · Jakarta
            </span>

            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
              download="CV_Anggas_FullStackDev.pdf"
              className="glass-shimmer inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-4 py-2 font-mono text-[11.5px] text-white transition-all hover:border-white/45 hover:bg-white/[0.15]"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
              Download CV (PDF)
            </a>
          </div>
        </LiquidGlassCard>
      </GlassReveal>
    </footer>
  );
}
