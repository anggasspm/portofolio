'use client';

import { useEffect, useState } from 'react';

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
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="w-full px-6 py-7 md:px-12 lg:px-16">
      <div className="flex items-center justify-between gap-6 text-[14px] text-ink">
        {/* Subtle Dennis Snellenberg inspired shifting wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-normal tracking-[-0.01em]"
        >
          <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[360deg]">
            ©
          </span>
          <span className="relative inline-block h-[20px] overflow-hidden">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              Code by Anggas
            </span>
            <span
              aria-hidden="true"
              className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              Anggas Putra
            </span>
          </span>
        </a>

        {/* Minimal right navigation — pure typography, zero boxes */}
        <div className="flex items-center gap-7 sm:gap-10">
          {timeStr && (
            <span className="hidden font-mono text-[12px] text-ink-muted tabular-nums md:inline">
              Jakarta, {timeStr}
            </span>
          )}
          <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-8">
            <a href="#work" className="editorial-link text-[14px] text-ink">
              Work
            </a>
            <a href="#about" className="editorial-link text-[14px] text-ink">
              About
            </a>
            <a href="#contact" className="editorial-link text-[14px] text-ink">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
