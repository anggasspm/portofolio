'use client';

import { useEffect, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';

export default function Navbar() {
  const [timeStr, setTimeStr] = useState<string>('');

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

  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-12 max-w-[1360px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left Dossier File Number */}
        <a
          href="#top"
          className="flex items-center gap-3 font-mono text-[11.5px] tracking-[0.04em] text-ink"
        >
          <span className="font-semibold text-stamp">AP-2026</span>
          <span className="hidden h-3 w-[1px] bg-ink/20 sm:inline-block" />
          <span className="hidden text-ink-muted sm:inline">ANGGAS PUTRA · DOSSIER</span>
        </a>

        {/* Center Printed Index Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#specimens"
            className="ink-link font-mono text-[11.5px] tracking-[0.04em] text-ink-muted hover:text-ink"
          >
            01 Specimens
          </a>
          <a
            href="#record"
            className="ink-link font-mono text-[11.5px] tracking-[0.04em] text-ink-muted hover:text-ink"
          >
            02 Record
          </a>
          <a
            href="#capabilities"
            className="ink-link font-mono text-[11.5px] tracking-[0.04em] text-ink-muted hover:text-ink"
          >
            03 Capabilities
          </a>
          <a
            href="#contact"
            className="ink-link font-mono text-[11.5px] tracking-[0.04em] text-ink-muted hover:text-ink"
          >
            04 Contact
          </a>
        </nav>

        {/* Right Live Clock & Direct CV Stamp Link */}
        <div className="flex items-center gap-4">
          {timeStr && (
            <span className="hidden font-mono text-[11px] text-ink-faint tabular-nums lg:inline">
              JKT · {timeStr}
            </span>
          )}
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
            download="CV_Anggas_FullStackDev.pdf"
            className="inline-flex items-center gap-1.5 border border-stamp/70 bg-stamp/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-stamp transition-colors hover:bg-stamp hover:text-paper-sheet"
          >
            <span>CV.PDF</span>
            <ArrowDownToLine className="h-3 w-3" />
          </a>
        </div>
      </div>
    </header>
  );
}
