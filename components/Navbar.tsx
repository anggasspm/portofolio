'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Moon, Sparkles } from 'lucide-react';
import { NAV_SECTIONS, type SectionId, travelToSection } from '@/lib/navigation';

export default function Navbar() {
  const [theme, setTheme] = useState<'vivid' | 'mono'>('vivid');
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [timeStr, setTimeStr] = useState('');
  const [glint, setGlint] = useState({ x: 0, y: 0, active: false });
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({ opacity: 0 });

  const barRef = useRef<HTMLDivElement>(null);
  const navRowRef = useRef<HTMLDivElement>(null);

  const measureLens = useCallback((id: SectionId) => {
    const row = navRowRef.current;
    if (!row) return;
    const btn = row.querySelector(`[data-top-nav="${id}"]`) as HTMLElement | null;
    if (!btn) return;
    setLensStyle({
      opacity: 1,
      width: `${btn.offsetWidth}px`,
      transform: `translate3d(${btn.offsetLeft}px, 0, 0)`,
    });
  }, []);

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
    const clockId = setInterval(updateClock, 30_000);

    const onActive = (e: Event) => {
      const id = (e as CustomEvent<SectionId>).detail;
      if (id) setActiveId(id);
    };
    window.addEventListener('anggas:active-section', onActive);

    return () => {
      clearInterval(clockId);
      window.removeEventListener('anggas:active-section', onActive);
    };
  }, []);

  useEffect(() => {
    measureLens(activeId);
    const onResize = () => measureLens(activeId);
    window.addEventListener('resize', onResize);
    const t = setTimeout(() => measureLens(activeId), 140);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(t);
    };
  }, [activeId, measureLens]);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'vivid' ? 'mono' : 'vivid';
    const rect = e.currentTarget.getBoundingClientRect();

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
      // ignore storage failure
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
        className="liquid-nav-bar pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-2 overflow-hidden px-2 py-1.5 sm:px-2.5"
      >
        {/* Cursor-tracking specular light refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: glint.active ? 1 : 0,
            background: `radial-gradient(190px circle at ${glint.x}px ${glint.y}px, rgba(255, 250, 245, 0.42), transparent 68%)`,
          }}
        />

        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            travelToSection('home');
          }}
          className="relative z-10 flex shrink-0 items-center gap-2 rounded-full pl-2.5 pr-1.5 py-1 text-[13.5px] font-light tracking-[0.01em] text-white"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: 'var(--accent-1)',
              boxShadow: '0 0 12px var(--accent-glow)',
            }}
          />
          <span className="font-normal">
            anggas<span className="hidden opacity-50 sm:inline">.dev</span>
          </span>
          {timeStr && (
            <span className="hidden border-l border-white/15 pl-2 font-mono text-[10px] text-white/55 tabular-nums lg:inline">
              {timeStr}
            </span>
          )}
        </a>

        {/* Responsive Center Navigation with Sliding Liquid Crystal Lens */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] sm:flex-none"
        >
          <div ref={navRowRef} className="relative mx-auto flex w-fit items-center gap-0.5 p-0.5">
            <span aria-hidden="true" style={lensStyle} className="nav-top-lens z-0" />

            {NAV_SECTIONS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-top-nav={item.id}
                  onClick={(e) => {
                    e.preventDefault();
                    travelToSection(item.id);
                  }}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] transition-colors sm:px-3.5 sm:text-[12.5px] ${
                    isCurrent
                      ? 'font-normal text-white'
                      : 'font-light text-white/65 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right Controls: Theme Bloom + CV */}
        <div className="relative z-10 flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle atmospheric liquid glass theme"
            title={theme === 'vivid' ? 'Switch to Obsidian Crystal' : 'Switch to Crimson Velvet'}
            className="glass-shimmer inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.1] px-2.5 text-[11.5px] font-light text-white transition-all hover:border-white/45 hover:bg-white/[0.18] active:scale-[0.95] sm:px-3"
          >
            {theme === 'vivid' ? (
              <>
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
                <span className="hidden md:inline">Crimson</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-white/90" />
                <span className="hidden md:inline">Obsidian</span>
              </>
            )}
          </button>

          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
            download="CV_Anggas_FullStackDev.pdf"
            className="glass-shimmer inline-flex h-8 items-center gap-1 rounded-full border border-white/30 px-3 font-mono text-[11px] font-medium text-[#0c0607] transition-transform hover:scale-[1.03] active:scale-[0.96]"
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
