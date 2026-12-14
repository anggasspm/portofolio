'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Moon, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState<'vivid' | 'mono'>('vivid');
  const [timeStr, setTimeStr] = useState('');
  const [glint, setGlint] = useState({ x: 0, y: 0, active: false });
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('anggas-glass-theme');
    if (saved === 'mono' || saved === 'vivid') {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }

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

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'vivid' ? 'mono' : 'vivid';
    const rect = e.currentTarget.getBoundingClientRect();

    // Radial liquid bloom shockwave expanding from exact click point (v7o signature)
    document.querySelector('.theme-bloom-wave')?.remove();
    const wave = document.createElement('div');
    wave.className = 'theme-bloom-wave';
    wave.style.setProperty('--bloom-x', `${rect.left + rect.width / 2}px`);
    wave.style.setProperty('--bloom-y', `${rect.top + rect.height / 2}px`);
    wave.setAttribute('aria-hidden', 'true');
    document.body.appendChild(wave);
    setTimeout(() => wave.remove(), 620);

    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem('anggas-glass-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGlint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-40 flex justify-center px-3 sm:px-6">
      <div
        ref={barRef}
        onMouseMove={handleMove}
        onMouseLeave={() => setGlint((p) => ({ ...p, active: false }))}
        className="liquid-nav-bar pointer-events-auto flex w-full max-w-[780px] items-center justify-between gap-2 overflow-hidden px-2.5 py-1.5 sm:px-3"
      >
        {/* Cursor-tracking specular glass refraction hotspot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: glint.active ? 1 : 0,
            background: `radial-gradient(170px circle at ${glint.x}px ${glint.y}px, rgba(255, 246, 238, 0.34), transparent 68%)`,
          }}
        />

        {/* Brand Identity */}
        <a
          href="#home"
          className="relative z-10 flex items-center gap-2.5 rounded-full px-2.5 py-1.5 text-[14px] font-light tracking-[0.02em] text-white"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: 'var(--accent-1)',
              boxShadow: '0 0 12px var(--accent-glow)',
            }}
          />
          <span className="font-normal">
            anggas<span className="opacity-50">.dev</span>
          </span>
          {timeStr && (
            <span className="hidden border-l border-white/15 pl-2.5 font-mono text-[10.5px] text-white/55 tabular-nums sm:inline">
              {timeStr}
            </span>
          )}
        </a>

        {/* Quick Section Text Links (Desktop) */}
        <nav aria-label="Quick navigation" className="relative z-10 hidden items-center gap-1 lg:flex">
          {[
            { id: 'home', label: 'Home' },
            { id: 'projects', label: 'Projects' },
            { id: 'about', label: 'About' },
            { id: 'skills', label: 'Stack' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('anggas:travel', { detail: item.id }));
              }}
              className="rounded-full px-3 py-1 text-[12.5px] font-light text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Liquid Glass Controls: Theme Bloom Switch + CV Download */}
        <div className="relative z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle atmospheric glass theme"
            title={theme === 'vivid' ? 'Switch to Obsidian Crystal' : 'Switch to Crimson Velvet'}
            className="glass-shimmer inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 text-[11.5px] font-light text-white/90 transition-all hover:border-white/35 hover:bg-white/[0.14] active:scale-[0.95]"
          >
            {theme === 'vivid' ? (
              <>
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
                <span className="hidden sm:inline">Crimson</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-white/85" />
                <span className="hidden sm:inline">Obsidian</span>
              </>
            )}
          </button>

          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
            download="CV_Anggas_FullStackDev.pdf"
            className="glass-shimmer inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 px-3.5 font-mono text-[11px] font-medium text-[#0c0607] transition-transform hover:scale-[1.03] active:scale-[0.96]"
            style={{
              background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
              boxShadow: '0 6px 20px -6px var(--accent-glow)',
            }}
          >
            <span>CV</span>
            <ArrowDownToLine className="h-3 w-3" />
          </a>
        </div>
      </div>
    </header>
  );
}
