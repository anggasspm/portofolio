'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Code2, FolderKanban, Home, Mail, User } from 'lucide-react';
import {
  isPageTravelling,
  type SectionId,
  stopPageTravel,
  travelToSection,
} from '@/lib/navigation';

const DOCK_ITEMS: { id: SectionId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'about', label: 'About', Icon: User },
  { id: 'skills', label: 'Stack', Icon: Code2 },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

/**
 * Floating vertical Liquid Glass Side Dock (v7o-inspired)
 * featuring the organic morphing water-droplet lens indicator synchronized
 * with the Top Liquid Glass Navbar.
 */
export default function LiquidSideDock() {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [morphing, setMorphing] = useState(false);
  const [dropletOffset, setDropletOffset] = useState<{ x: number; y: number }>({ x: 8, y: 8 });

  const dockRef = useRef<HTMLDivElement>(null);
  const morphTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRef = useRef<SectionId>('home');

  const positionDroplet = useCallback((id: SectionId, animate: boolean) => {
    const dock = dockRef.current;
    if (!dock) return;
    const btn = dock.querySelector(`[data-dock="${id}"]`) as HTMLElement | null;
    if (!btn) return;

    const x = btn.offsetLeft + (btn.offsetWidth - 44) / 2;
    const y = btn.offsetTop + (btn.offsetHeight - 44) / 2;
    setDropletOffset({ x, y });

    if (animate) {
      setMorphing(false);
      window.requestAnimationFrame(() => {
        setMorphing(true);
        if (morphTimer.current) clearTimeout(morphTimer.current);
        morphTimer.current = setTimeout(() => setMorphing(false), 540);
      });
    }
  }, []);

  useEffect(() => {
    activeRef.current = activeId;
    positionDroplet(activeId, true);
  }, [activeId, positionDroplet]);

  useEffect(() => {
    positionDroplet('home', false);
    const onResize = () => positionDroplet(activeRef.current, false);
    const onActive = (e: Event) => {
      const id = (e as CustomEvent<SectionId>).detail;
      if (id && id !== activeRef.current) {
        setActiveId(id);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('anggas:active-section', onActive);
    window.addEventListener('wheel', stopPageTravel, { passive: true });
    window.addEventListener('touchstart', stopPageTravel, { passive: true });

    // Clean scrollspy synchronizing BOTH Top Liquid Glass Navbar & Side Dock
    let scrollRaf = 0;
    const onScroll = () => {
      if (isPageTravelling() || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (window.scrollY < 140) {
          if (activeRef.current !== 'home') {
            setActiveId('home');
            window.dispatchEvent(new CustomEvent<SectionId>('anggas:active-section', { detail: 'home' }));
          }
          return;
        }

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
        if (nearBottom) {
          if (activeRef.current !== 'contact') {
            setActiveId('contact');
            window.dispatchEvent(
              new CustomEvent<SectionId>('anggas:active-section', { detail: 'contact' }),
            );
          }
          return;
        }

        let best: SectionId = 'home';
        let bestDist = Infinity;
        for (const item of DOCK_ITEMS) {
          const el = document.getElementById(item.id);
          if (!el) continue;
          const dist = Math.abs(el.getBoundingClientRect().top - 140);
          if (dist < bestDist) {
            bestDist = dist;
            best = item.id;
          }
        }

        if (best !== activeRef.current) {
          setActiveId(best);
          window.dispatchEvent(new CustomEvent<SectionId>('anggas:active-section', { detail: best }));
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('anggas:active-section', onActive);
      window.removeEventListener('wheel', stopPageTravel);
      window.removeEventListener('touchstart', stopPageTravel);
      window.removeEventListener('scroll', onScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (morphTimer.current) clearTimeout(morphTimer.current);
    };
  }, [positionDroplet]);

  return (
    <aside
      aria-label="Floating section dock"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:left-5"
    >
      <div
        ref={dockRef}
        className="liquid-side-dock relative flex flex-col items-center gap-1.5 rounded-full p-2"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${dropletOffset.x}px, ${dropletOffset.y}px, 0)`,
          }}
          className={`nav-liquid-droplet ${morphing ? 'is-morphing' : ''}`}
        />

        {DOCK_ITEMS.map(({ id, label, Icon }) => {
          const isCurrent = activeId === id;
          return (
            <button
              key={id}
              type="button"
              data-dock={id}
              onClick={() => travelToSection(id)}
              aria-label={label}
              aria-current={isCurrent ? 'page' : undefined}
              className="group relative z-10 flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
            >
              <Icon
                className={`h-[18px] w-[18px] transition-colors duration-200 ${
                  isCurrent ? 'text-white' : 'text-white/55 group-hover:text-white/95'
                }`}
              />

              <span className="pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full border border-white/25 bg-black/75 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-white backdrop-blur-md opacity-0 transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
