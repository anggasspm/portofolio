'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import { NAV_SECTIONS, type SectionId, scrollToSection } from '@/lib/navigation';

/**
 * Single Floating Crystal Liquid Glass Top Navbar:
 * - True SVG convex bevel + RGB chromatic edge refraction (#liquid-glass-pill)
 * - Clean sliding crystal active lens (zero bounce, zero gradients)
 * - Complete responsive navigation on desktop, tablet, and mobile
 */
export default function Navbar() {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const navRowRef = useRef<HTMLDivElement>(null);

  const measureLens = useCallback((id: SectionId) => {
    const row = navRowRef.current;
    if (!row) return;
    const el = row.querySelector(`[data-nav="${id}"]`) as HTMLElement | null;
    if (!el) return;
    setLensStyle({
      opacity: 1,
      width: `${el.offsetWidth}px`,
      transform: `translate3d(${el.offsetLeft}px, 0, 0)`,
    });
  }, []);

  useEffect(() => {
    let raf = 0;

    const updateActive = () => {
      raf = 0;
      if (window.scrollY < 140) {
        setActiveId('home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      let best: SectionId = 'home';
      let bestDist = Infinity;
      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const dist = Math.abs(el.getBoundingClientRect().top - 140);
        if (dist < bestDist) {
          bestDist = dist;
          best = item.id;
        }
      }
      setActiveId(best);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateActive);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActive();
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

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-5 z-50 flex justify-center px-3 sm:px-6">
      <div className="crystal-glass-pill pointer-events-auto flex w-full max-w-[720px] items-center justify-between gap-2 px-2 py-1.5 sm:px-2.5">
        {/* Left Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveId('home');
            scrollToSection('home');
          }}
          className="flex shrink-0 items-center rounded-full pl-3 pr-2 py-1 text-[13.5px] font-medium tracking-[-0.01em] text-white"
        >
          <span>anggas</span>
          <span className="hidden text-white/45 sm:inline">.dev</span>
        </a>

        {/* Center Sliding Crystal Active Lens Navigation */}
        <nav
          aria-label="Primary navigation"
          className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] sm:flex-none"
        >
          <div ref={navRowRef} className="relative mx-auto flex w-fit items-center gap-0.5 p-0.5">
            <span aria-hidden="true" style={lensStyle} className="nav-active-lens z-0" />

            {NAV_SECTIONS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-nav={item.id}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveId(item.id);
                    scrollToSection(item.id);
                  }}
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] transition-colors sm:px-3.5 ${
                    isCurrent
                      ? 'font-normal text-white'
                      : 'font-light text-white/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right Solid White CV Pill (Zero Gradient) */}
        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
          download="CV_Anggas_FullStackDev.pdf"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 font-mono text-[11px] font-medium text-[#0a0a0b] transition-opacity hover:opacity-90"
        >
          <span>CV</span>
          <ArrowDownToLine className="h-3 w-3" />
        </a>
      </div>
    </header>
  );
}
