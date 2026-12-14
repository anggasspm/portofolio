'use client';

import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ScrollReveal, StampReveal } from './MotionPrimitives';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} WIB`);
      } catch {
        setTimeStr('UTC+7');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('anggasspm@gmail.com').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="scroll-mt-20 border-t-[2px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1360px] px-4 pb-12 pt-20 sm:px-8 md:pt-28 lg:px-12">
        {/* Top Sign-Off Register */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-paper/15 pb-5">
          <div className="font-mono text-[11px] tracking-[0.12em] text-paper/60 uppercase">
            Section 04 — Dispatch &amp; Sign-Off · File AP-2026
          </div>
          <StampReveal delayMs={160}>
            <span className="inline-flex items-center border-[1.5px] border-[#E05242] bg-[#E05242]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.13em] text-[#F17A6D] uppercase -rotate-1">
              Available · Internships &amp; Full-Time
            </span>
          </StampReveal>
        </div>

        {/* Main Closing Typography + Printed Contact Ledger */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <ScrollReveal yOffset={24} className="lg:col-span-7">
            <h2 className="text-[clamp(40px,7.2vw,104px)] font-normal leading-[0.95] tracking-[-0.045em] text-paper">
              Let&apos;s build
              <br />
              something reliable.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.7] text-paper/65">
              Interested in backend, full-stack, applied AI, or privacy-first web engineering
              teams. Reach out directly or download the PDF résumé.
            </p>
          </ScrollReveal>

          {/* Crisp Ruled Contact Table */}
          <ScrollReveal delayMs={110} yOffset={20} className="lg:col-span-5">
            <div className="divide-y divide-paper/15 border-y border-paper/20">
              <div className="flex items-center justify-between gap-3 py-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.12em] text-paper/45 uppercase">
                    Direct Email
                  </div>
                  <a
                    href="mailto:anggasspm@gmail.com"
                    className="ink-link mt-1 text-[15px] font-medium text-paper"
                  >
                    anggasspm@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-paper/25 px-3 py-1.5 font-mono text-[11px] text-paper transition-all hover:border-paper hover:bg-paper hover:text-ink active:scale-[0.97]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.12em] text-paper/45 uppercase">
                    Curriculum Vitae
                  </div>
                  <div className="mt-1 text-[14px] text-paper/85">CV_Anggas_FullStackDev.pdf</div>
                </div>
                <a
                  href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
                  download="CV_Anggas_FullStackDev.pdf"
                  className="inline-flex items-center gap-1.5 border border-[#E05242] bg-[#C23424] px-3.5 py-1.5 font-mono text-[11px] font-medium text-paper-sheet transition-all hover:opacity-90 active:scale-[0.97]"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="font-mono text-[10px] tracking-[0.12em] text-paper/45 uppercase">
                  External Profiles
                </div>
                <div className="flex items-center gap-5 font-mono text-[12px]">
                  <a
                    href="https://github.com/anggasspm"
                    target="_blank"
                    rel="noreferrer"
                    className="ink-link text-paper"
                  >
                    GitHub
                    <ArrowUpRight className="ml-0.5 h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/anggasspm"
                    target="_blank"
                    rel="noreferrer"
                    className="ink-link text-paper"
                  >
                    LinkedIn
                    <ArrowUpRight className="ml-0.5 h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Archival Colophon */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-[11px] text-paper/50">
          <span>© 2026 I Gusti Bagus Anggas Putra Maheswara · Jakarta, Indonesia</span>
          <div className="flex items-center gap-5 tabular-nums">
            <span>{timeStr || 'UTC+7'}</span>
            <a href="#top" className="text-paper/80 transition-colors hover:text-paper">
              Back to Cover ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
