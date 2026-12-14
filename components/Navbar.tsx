'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'top', label: 'Cover' },
  { id: 'specimens', label: 'Specimens' },
  { id: 'record', label: 'Record' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('top');
  const [overDark, setOverDark] = useState(false);
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const [glint, setGlint] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const navWrapRef = useRef<HTMLDivElement>(null);
  const linksRowRef = useRef<HTMLDivElement>(null);

  const measureLens = useCallback((targetId: string) => {
    const row = linksRowRef.current;
    if (!row) return;
    const activeEl = row.querySelector(`[data-nav="${targetId}"]`) as HTMLElement | null;
    if (!activeEl) return;

    const rowRect = row.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();

    setLensStyle({
      opacity: 1,
      width: `${elRect.width}px`,
      transform: `translate3d(${elRect.left - rowRect.left}px, 0, 0)`,
    });
  }, []);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;

        // Detect when dark carbon #contact footer passes behind the glass capsule
        const footer = document.getElementById('contact');
        if (footer) {
          setOverDark(footer.getBoundingClientRect().top <= 68);
        }

        if (window.scrollY < 140) {
          setActiveId('top');
          return;
        }

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
        if (nearBottom) {
          setActiveId('contact');
          return;
        }

        let best = 'specimens';
        let bestDist = Infinity;
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const dist = Math.abs(el.getBoundingClientRect().top - 120);
          if (dist < bestDist) {
            bestDist = dist;
            best = item.id;
          }
        }
        setActiveId(best);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    measureLens(activeId);
    const onResize = () => measureLens(activeId);
    window.addEventListener('resize', onResize);
    const t = setTimeout(() => measureLens(activeId), 120);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(t);
    };
  }, [activeId, measureLens]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = navWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGlint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-40 flex justify-center px-3 sm:px-6">
      <div
        ref={navWrapRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlint((prev) => ({ ...prev, active: false }))}
        className={`liquid-glass-nav pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-2 overflow-hidden p-1.5 ${
          overDark ? 'liquid-glass-nav--dark text-paper' : 'text-ink'
        }`}
      >
        {/* Cursor-tracking specular light refraction sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: glint.active ? 1 : 0,
            background: overDark
              ? `radial-gradient(150px circle at ${glint.x}px ${glint.y}px, rgba(255,255,255,0.20), transparent 70%)`
              : `radial-gradient(160px circle at ${glint.x}px ${glint.y}px, rgba(255,255,255,0.72), transparent 70%)`,
          }}
        />

        {/* Left Dossier Identifier */}
        <a
          href="#top"
          onClick={(e) => scrollTo(e, 'top')}
          className="relative z-10 flex shrink-0 items-center gap-2 rounded-full pl-3 pr-2 py-1.5 font-mono text-[11px] tracking-[0.04em]"
        >
          <span className={`font-semibold ${overDark ? 'text-[#F17A6D]' : 'text-stamp'}`}>
            AP-26
          </span>
          <span
            className={`hidden h-3 w-[1px] sm:inline-block ${
              overDark ? 'bg-paper/20' : 'bg-ink/20'
            }`}
          />
          <span
            className={`hidden font-sans text-[12.5px] font-medium sm:inline ${
              overDark ? 'text-paper/90' : 'text-ink'
            }`}
          >
            Anggas
          </span>
        </a>

        {/* Center Sliding Liquid Glass Lens Navigation */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 flex min-w-0 items-center overflow-x-auto [scrollbar-width:none]"
        >
          <div ref={linksRowRef} className="relative flex items-center gap-0.5">
            {/* Sliding refractive glass lens behind active link */}
            <span
              aria-hidden="true"
              style={lensStyle}
              className={`pointer-events-none absolute bottom-0 left-0 top-0 z-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                overDark ? 'liquid-glass-lens--dark' : 'liquid-glass-lens'
              }`}
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-nav={item.id}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[11px] tracking-[0.02em] transition-colors sm:px-3.5 ${
                    isActive
                      ? overDark
                        ? 'font-medium text-white'
                        : 'font-medium text-ink'
                      : overDark
                        ? 'text-paper/65 hover:text-paper'
                        : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right Concentric Pill CV CTA */}
        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
          download="CV_Anggas_FullStackDev.pdf"
          className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] transition-all active:scale-[0.97] ${
            overDark
              ? 'bg-[#C23424] text-paper-sheet hover:bg-[#D63F2E]'
              : 'bg-ink text-paper-sheet hover:bg-stamp'
          }`}
        >
          <span>CV</span>
          <ArrowDownToLine className="h-3 w-3" />
        </a>
      </div>
    </header>
  );
}
