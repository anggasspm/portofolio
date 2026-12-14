'use client';

import { useEffect, useState } from 'react';
import { Command } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'Profile' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [scrollPct, setScrollPct] = useState<number>(0);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));

      if (window.scrollY < 160) {
        setActiveTab('hero');
      } else {
        let bestId = 'projects';
        let bestDist = Infinity;
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const dist = Math.abs(el.getBoundingClientRect().top - 110);
          if (dist < bestDist) {
            bestDist = dist;
            bestId = item.id;
          }
        }
        setActiveTab(bestId);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      {/* Ultra-thin 1px scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[1px] bg-accent transition-[width] duration-75 ease-out"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between border-x border-line px-4 sm:px-6">
        {/* Left Identity Rail */}
        <a
          href="#hero"
          onClick={(e) => jumpTo(e, 'hero')}
          className="group flex items-center gap-2.5 text-ink transition-colors hover:text-white"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-emerald-signal animate-signal" />
          </span>
          <span className="font-mono text-[13px] font-medium tracking-[-0.01em]">
            anggas<span className="text-muted">.dev</span>
          </span>
          <span className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-subtle md:inline-block">
            SWE · JKT
          </span>
        </a>

        {/* Center Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => jumpTo(e, item.id)}
                className={`rounded-[6px] px-3 py-1.5 font-mono text-[12px] tracking-[0.01em] transition-colors ${
                  isActive
                    ? 'bg-white/[0.06] text-ink'
                    : 'text-muted hover:bg-white/[0.03] hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Command Palette Trigger */}
        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
          className="inline-flex items-center gap-2 rounded-[8px] border border-line bg-surface px-2.5 py-1.5 font-mono text-[11.5px] text-muted transition-colors hover:border-line-strong hover:bg-panel hover:text-ink active:scale-[0.98]"
        >
          <Command className="h-3.5 w-3.5 text-accent" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="rounded-[4px] border border-line bg-bg px-1.5 py-0.5 text-[10px] text-subtle">
            Ctrl K
          </kbd>
        </button>
      </div>
    </header>
  );
}
