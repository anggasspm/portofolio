'use client';

import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Github, Linkedin, Mail } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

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
      className="relative mx-auto max-w-[1040px] px-4 pb-32 pt-16 sm:px-8 sm:pt-20"
    >
      <Reveal>
        <div data-scroll-anchor className="solid-panel rounded-[24px] p-7 sm:p-10 md:p-12">
          <div className="max-w-[540px]">
            <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#98abc7] uppercase">
              Contact
            </div>
            <h2 className="mt-2 font-sans text-[clamp(28px,4.6vw,46px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f8fbff]">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-3 text-[15px] font-normal leading-[1.7] text-[#c2d0e4]">
              Open to software engineering internships and full-time roles across backend,
              full-stack, applied AI, and privacy-first web systems.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative flex min-h-[140px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-5 text-left transition-colors hover:border-white/30"
            >
              <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/14 bg-[#0d1424]">
                {copied ? (
                  <Check className="h-4 w-4 text-[#22c55e]" />
                ) : (
                  <Mail className="h-4 w-4 text-[#dce7f6]" />
                )}
              </div>
              <span className="absolute right-5 top-5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#98abc7] uppercase">
                {copied ? 'Copied' : 'Copy'}
              </span>
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                Email
              </div>
              <div className="mt-1 font-mono text-[11.5px] text-[#c2d0e4]">
                anggasspm@gmail.com
              </div>
            </button>

            <a
              href="https://github.com/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[140px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-5 text-left transition-colors hover:border-white/30"
            >
              <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/14 bg-[#0d1424]">
                <Github className="h-4 w-4 text-[#dce7f6]" />
              </div>
              <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-[#98abc7] transition-colors group-hover:text-white" />
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                GitHub
              </div>
              <div className="mt-1 font-mono text-[11.5px] text-[#c2d0e4]">
                github.com/anggasspm
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[140px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-5 text-left transition-colors hover:border-white/30"
            >
              <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/14 bg-[#0d1424]">
                <Linkedin className="h-4 w-4 text-[#dce7f6]" />
              </div>
              <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-[#98abc7] transition-colors group-hover:text-white" />
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                LinkedIn
              </div>
              <div className="mt-1 font-mono text-[11.5px] text-[#c2d0e4]">
                linkedin.com/in/anggasspm
              </div>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <span className="font-mono text-[11px] text-[#98abc7]">
              © 2026 I Gusti Bagus Anggas Putra Maheswara · Jakarta
            </span>

            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
              download="CV_Anggas_FullStackDev.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#f8fbff] px-4 py-2 font-mono text-[11.5px] font-medium text-[#04070f] transition-opacity hover:opacity-90"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              Download CV (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
