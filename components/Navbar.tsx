'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import LiquidGlass from './LiquidGlass';
import {
  getSectionAnchor,
  NAV_SECTIONS,
  type SectionId,
  scrollToSection,
} from '@/lib/navigation';

/**
 * Single Floating Crystal Liquid Glass Top Navbar:
 * - Inward-sampling SVG convex bevel + RGB chromatic edge refraction (zero bottom cut)
 * - Exact scroll-anchor tracking so every clicked section title lands cleanly below the navbar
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
      if (window.scrollY < 120) {
        setActiveId('home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      let current: SectionId = 'home';
      for (const item of NAV_SECTIONS) {
        const anchor = getSectionAnchor(item.id);
        if (!anchor) continue;
        if (anchor.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveId(current);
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
      <LiquidGlass
        variant="pill"
        className="pointer-events-auto w-full max-w-[720px]"
        contentClassName="flex items-center justify-between gap-2 px-2 py-1.5 sm:px-2.5"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveId('home');
            scrollToSection('home');
          }}
          className="flex shrink-0 items-center rounded-full py-1 pl-3 pr-2 text-[13.5px] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_10px_rgba(3,5,14,0.92)]"
        >
          <span>anggas</span>
          <span className="hidden text-white/60 sm:inline">.dev</span>
        </a>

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
                  className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] transition-colors [text-shadow:0_1px_8px_rgba(3,5,14,0.9)] sm:px-3.5 ${
                    isCurrent
                      ? 'font-medium text-white'
                      : 'font-normal text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
          download="CV_Anggas_FullStackDev.pdf"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 font-mono text-[11px] font-medium text-[#09090b] transition-opacity hover:opacity-90"
        >
          <span>CV</span>
          <ArrowDownToLine className="h-3 w-3" />
        </a>
      </LiquidGlass>
    </header>
  );
}
