'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'Profile' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const navRef = useRef<HTMLElement>(null);

  const updateIndicator = useCallback((tabId: string) => {
    const activeEl = document.querySelector(`[data-target="${tabId}"]`) as HTMLElement | null;
    const navEl = navRef.current;
    if (activeEl && navEl) {
      const elRect = activeEl.getBoundingClientRect();
      const navRect = navEl.getBoundingClientRect();
      setIndicatorStyle({
        width: `${elRect.width}px`,
        transform: `translateX(${elRect.left - navRect.left - 5}px)`,
      });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));

      const sectionEls = navItems.map((item) => document.getElementById(item.id));
      let idx = 0;
      let best = Infinity;
      sectionEls.forEach((el, i) => {
        if (el) {
          const d = Math.abs(el.getBoundingClientRect().top - 110);
          if (d < best) {
            best = d;
            idx = i;
          }
        }
      });

      const nextId = navItems[idx]?.id ?? 'hero';
      setActiveTab((prev) => (prev === nextId ? prev : nextId));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    updateIndicator(activeTab);
    const onResize = () => updateIndicator(activeTab);
    window.addEventListener('resize', onResize);
    const timer = setTimeout(() => updateIndicator(activeTab), 160);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(timer);
    };
  }, [activeTab, updateIndicator]);

  const scrollToSection = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const navBottom = navRef.current?.getBoundingClientRect().bottom || 72;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navBottom - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Filament */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[115] h-[2px] bg-[rgba(255,244,224,0.06)]"
      >
        <div
          className="h-full bg-gradient-to-r from-amber via-gold to-gold-soft shadow-[0_0_12px_rgba(232,168,85,0.65)] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Concentric Floating Obsidian Pill Navbar */}
      <nav
        id="navbar"
        ref={navRef}
        aria-label="Primary navigation"
        className="fixed left-1/2 top-5 z-[100] flex max-w-[94vw] -translate-x-1/2 items-center gap-[2px] overflow-x-auto rounded-full border border-[rgba(255,244,224,0.12)] bg-[rgba(8,10,15,0.74)] p-[5px] shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,244,224,0.10)] backdrop-blur-[18px] [scrollbar-width:none]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[5px] top-[5px] z-0 h-[calc(100%-10px)] rounded-full border border-gold/25 bg-gold/10 transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)]"
          style={indicatorStyle}
        />

        {navItems.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-target={item.id}
            data-hover
            onClick={(e) => scrollToSection(e, item.id)}
            className={`relative z-[1] whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11.5px] tracking-[0.04em] transition-colors duration-200 ${
              idx === 0 ? 'mr-1 pr-4' : ''
            } ${
              activeTab === item.id
                ? 'font-semibold text-[#FFF8EB]'
                : 'text-muted hover:text-ink'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
