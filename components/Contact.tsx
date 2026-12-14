'use client';

import { Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Crosshair } from './ArchitecturalGrid';

interface ContactProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export default function Contact({ copied, onCopyEmail }: ContactProps) {
  return (
    <section id="contact" className="relative border-b border-line">
      <div className="relative mx-auto max-w-[1120px] border-x border-line">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        <div className="relative overflow-hidden px-5 py-16 text-center sm:px-10 sm:py-20">
          {/* Subtle top warm radial glow — static CSS */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(229,169,82,0.12), transparent 72%)',
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-signal animate-signal" />
              04 / Availability: Open
            </div>

            <h2 className="mt-6 font-display text-[clamp(32px,5vw,56px)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
              Let&apos;s build something
              <br />
              <span className="font-medium italic text-accent-soft">worth trusting.</span>
            </h2>

            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
              Open to software engineering internships and full-time roles across backend,
              full-stack, AI engineering, and privacy-first web systems.
            </p>

            <div className="mt-9 flex w-full flex-wrap items-center justify-center gap-2.5 sm:w-auto">
              <a
                href="mailto:anggasspm@gmail.com"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-ink px-5 font-mono text-[12px] font-semibold text-[#08090A] transition-colors hover:bg-white active:scale-[0.98] sm:w-auto"
              >
                <Mail className="h-3.5 w-3.5" />
                anggasspm@gmail.com
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-line bg-surface px-4 font-mono text-[12px] text-ink transition-colors hover:border-line-strong hover:bg-panel active:scale-[0.98] sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-signal" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
                download="CV_Anggas_FullStackDev.pdf"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-line bg-surface px-4 font-mono text-[12px] text-ink transition-colors hover:border-line-strong hover:bg-panel active:scale-[0.98] sm:w-auto"
              >
                <Download className="h-3.5 w-3.5 text-accent" />
                Download CV
              </a>

              <a
                href="https://www.linkedin.com/in/anggasspm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-line bg-surface px-4 font-mono text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink sm:w-auto"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>

              <a
                href="https://github.com/anggasspm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] border border-line bg-surface px-4 font-mono text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink sm:w-auto"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
