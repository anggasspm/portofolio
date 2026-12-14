'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import LiquidGlass from './LiquidGlass';
import {
  getSectionAnchor,
  NAV_SECTIONS,
  type SectionId,
  scrollToSection,
} from '@/lib/navigation';

/**
 * Single Floating Crystal Liquid Glass Top Navbar:
 * - Desktop (>= sm): Full horizontal 5-link capsule with sliding active lens
 * - Mobile (< sm): Zero-overflow clean capsule (brand + active section + CV + menu button)
 *   that opens a matching Liquid Glass navigation sheet with thumb-friendly tap targets.
 */
export default function Navbar() {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const navRowRef = useRef<HTMLDivElement>(null);

  const measureLens = useCallback((id: SectionId) => {
    const row = navRowRef.current;
    if (!row) return;
    const el = row.querySelector(`[data-nav="${id}"]`) as HTMLElement | null;
    if (!el || el.offsetWidth === 0) return;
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
      setScrolled(window.scrollY > 140);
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
    const onResize = () => {
      measureLens(activeId);
      if (window.innerWidth >= 640) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    const t = setTimeout(() => measureLens(activeId), 120);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(t);
    };
  }, [activeId, measureLens]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavigate = (id: SectionId) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  const activeLabel = NAV_SECTIONS.find((s) => s.id === activeId)?.label ?? 'Home';

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-3.5 z-50 flex flex-col items-center px-3 sm:top-5 sm:px-6">
        <LiquidGlass
          variant="pill"
          frost={scrolled ? 'medium' : 'none'}
          className="pointer-events-auto w-full max-w-[720px]"
          contentClassName="flex items-center justify-between gap-2 px-2 py-1.5 sm:px-2.5"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className="flex shrink-0 items-center rounded-full py-1 pl-3 pr-2 text-[13.5px] font-medium tracking-[-0.02em] text-white [text-shadow:0_1px_10px_rgba(3,5,14,0.92)]"
          >
            <span>anggas</span>
            <span className="text-white/60">.dev</span>
          </a>

          {/* Desktop Navigation (>= sm) */}
          <nav aria-label="Primary navigation" className="hidden sm:block">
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
                      handleNavigate(item.id);
                    }}
                    className={`relative z-10 whitespace-nowrap rounded-full px-3.5 py-1 text-[12.5px] transition-colors [text-shadow:0_1px_8px_rgba(3,5,14,0.9)] ${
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

          {/* Right Controls: CV + Mobile Menu Button */}
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
              download="CV_Anggas_FullStackDev.pdf"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#f8fbff] px-3.5 font-mono text-[11px] font-medium text-[#04070f] transition-opacity hover:opacity-90"
            >
              <span>CV</span>
              <ArrowDownToLine className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-[#060a14]/65 px-3 text-[12px] font-medium text-white transition-colors hover:bg-white/15 sm:hidden"
            >
              <span className="max-w-[68px] truncate text-[11.5px] text-white/90">
                {activeLabel}
              </span>
              {mobileMenuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </LiquidGlass>

        {/* Mobile Floating Liquid Glass Drawer Sheet (< sm) */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mt-2.5 w-full max-w-[720px] sm:hidden">
            <LiquidGlass
              variant="shell"
              radius={22}
              elevated
              className="animate-modal-calm w-full"
              contentClassName="p-2"
            >
              <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
                {NAV_SECTIONS.map((item, idx) => {
                  const isCurrent = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      className={`flex h-11 items-center justify-between rounded-[14px] px-4 text-[14px] transition-colors [text-shadow:0_1px_8px_rgba(3,5,14,0.9)] ${
                        isCurrent
                          ? 'border border-white/28 bg-white/14 font-medium text-white'
                          : 'font-normal text-[#dce7f6] hover:bg-white/[0.08]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10.5px] text-[#aebfd8] tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </LiquidGlass>
          </div>
        )}
      </header>

      {/* Tap-outside backdrop for mobile drawer */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Dismiss navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[#03050c]/45 sm:hidden"
        />
      )}
    </>
  );
}
