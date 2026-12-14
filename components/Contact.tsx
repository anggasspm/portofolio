'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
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
    updateTime();
    const id = setInterval(updateTime, 30_000);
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
    <footer
      id="contact"
      className="bg-ink text-stone-canvas px-6 pb-10 pt-24 md:px-12 md:pt-36 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Colossal Closing Statement */}
        <h2 className="text-[clamp(44px,8.6vw,132px)] font-normal leading-[0.94] tracking-[-0.045em] text-stone-canvas">
          Let&apos;s work
          <br />
          together
        </h2>

        {/* Architectural Rule with Sculptural Overlapping Magnetic Circle */}
        <div className="relative mt-16 border-t border-stone-canvas/20 pt-14 md:mt-20 md:pt-16">
          <div className="mb-10 md:absolute md:-top-[72px] md:right-12 md:mb-0">
            <MagneticButton
              href="mailto:anggasspm@gmail.com"
              strength={0.34}
              className="inline-flex h-36 w-36 items-center justify-center rounded-full bg-cobalt text-[14px] font-medium tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-cobalt-hover"
            >
              Get in touch
            </MagneticButton>
          </div>

          {/* Minimal Outline Pill Actions */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 rounded-full border border-stone-canvas/25 px-6 py-3.5 text-[14px] text-stone-canvas transition-colors hover:border-stone-canvas hover:bg-stone-canvas hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied anggasspm@gmail.com
                </>
              ) : (
                <span>anggasspm@gmail.com</span>
              )}
            </button>

            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
              download="CV_Anggas_FullStackDev.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-stone-canvas/25 px-6 py-3.5 text-[14px] text-stone-canvas transition-colors hover:border-stone-canvas hover:bg-stone-canvas hover:text-ink"
            >
              <span>Download CV (PDF)</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Whisper-Quiet Bottom Rail */}
        <div className="mt-24 flex flex-col justify-between gap-8 border-t border-stone-canvas/15 pt-8 text-[13px] sm:flex-row sm:items-end md:mt-32">
          <div className="flex flex-wrap gap-10">
            <div>
              <div className="text-[11px] tracking-[0.06em] text-stone-canvas/45 uppercase">
                Edition
              </div>
              <div className="mt-1.5 text-stone-canvas/90">2026 © Anggas Putra</div>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.06em] text-stone-canvas/45 uppercase">
                Local Time
              </div>
              <div className="mt-1.5 font-mono text-[12.5px] text-stone-canvas/90 tabular-nums">
                {timeStr || 'Jakarta, UTC+7'}
              </div>
            </div>
          </div>

          <div>
            <div className="text-[11px] tracking-[0.06em] text-stone-canvas/45 uppercase">
              Socials
            </div>
            <div className="mt-1.5 flex items-center gap-6 text-stone-canvas">
              <a
                href="https://github.com/anggasspm"
                target="_blank"
                rel="noreferrer"
                className="editorial-link"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/anggasspm"
                target="_blank"
                rel="noreferrer"
                className="editorial-link"
              >
                LinkedIn
              </a>
              <a href="mailto:anggasspm@gmail.com" className="editorial-link">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
