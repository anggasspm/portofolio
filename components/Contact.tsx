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
      className="relative mx-auto max-w-[1040px] px-4 pb-24 pt-12 sm:px-8 sm:pb-32 sm:pt-20"
    >
      <Reveal>
        <div data-scroll-anchor className="solid-panel rounded-[22px] p-5 sm:rounded-[24px] sm:p-10 md:p-12">
          <div className="max-w-[540px]">
            <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#98abc7] uppercase">
              Contact
            </div>
            <h2 className="mt-2 font-sans text-[clamp(26px,7vw,46px)] font-medium leading-[1.08] tracking-[-0.035em] text-[#f8fbff]">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-3 text-[14.5px] font-normal leading-[1.7] text-[#c2d0e4] sm:text-[15px]">
              Open to software engineering internships and full-time roles across backend,
              full-stack, applied AI, and privacy-first web systems.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-9 sm:gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative flex min-h-[112px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-4 text-left transition-colors hover:border-white/30 sm:min-h-[140px] sm:p-5"
            >
              <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/14 bg-[#0d1424] sm:left-5 sm:top-5 sm:h-10 sm:w-10 sm:rounded-[11px]">
                {copied ? (
                  <Check className="h-4 w-4 text-[#22c55e]" />
                ) : (
                  <Mail className="h-4 w-4 text-[#dce7f6]" />
                )}
              </div>
              <span className="absolute right-4 top-4 font-mono text-[10px] font-medium tracking-[0.06em] text-[#98abc7] uppercase sm:right-5 sm:top-5">
                {copied ? 'Copied' : 'Copy'}
              </span>
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                Email
              </div>
              <div className="mt-0.5 truncate font-mono text-[11.5px] text-[#c2d0e4] sm:mt-1">
                anggasspm@gmail.com
              </div>
            </button>

            <a
              href="https://github.com/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[112px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-4 text-left transition-colors hover:border-white/30 sm:min-h-[140px] sm:p-5"
            >
              <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/14 bg-[#0d1424] sm:left-5 sm:top-5 sm:h-10 sm:w-10 sm:rounded-[11px]">
                <Github className="h-4 w-4 text-[#dce7f6]" />
              </div>
              <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-[#98abc7] transition-colors group-hover:text-white sm:right-5 sm:top-5" />
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                GitHub
              </div>
              <div className="mt-0.5 truncate font-mono text-[11.5px] text-[#c2d0e4] sm:mt-1">
                github.com/anggasspm
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/anggasspm"
              target="_blank"
              rel="noreferrer"
              className="group relative flex min-h-[112px] flex-col items-start justify-end rounded-[16px] border border-white/12 bg-[#060a14]/90 p-4 text-left transition-colors hover:border-white/30 sm:min-h-[140px] sm:p-5"
            >
              <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/14 bg-[#0d1424] sm:left-5 sm:top-5 sm:h-10 sm:w-10 sm:rounded-[11px]">
                <Linkedin className="h-4 w-4 text-[#dce7f6]" />
              </div>
              <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-[#98abc7] transition-colors group-hover:text-white sm:right-5 sm:top-5" />
              <div className="text-[15px] font-medium tracking-[-0.015em] text-[#f8fbff]">
                LinkedIn
              </div>
              <div className="mt-0.5 truncate font-mono text-[11.5px] text-[#c2d0e4] sm:mt-1">
                linkedin.com/in/anggasspm
              </div>
            </a>
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:pt-6">
            <span className="font-mono text-[10.5px] leading-relaxed text-[#98abc7] sm:text-[11px]">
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
