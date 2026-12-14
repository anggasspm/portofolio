'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Code2, FolderKanban, Home, Mail, User } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'projects', label: 'Projects', Icon: FolderKanban },
  { id: 'about', label: 'About', Icon: User },
  { id: 'skills', label: 'Stack', Icon: Code2 },
  { id: 'contact', label: 'Contact', Icon: Mail },
] as const;

type SectionId = (typeof DOCK_ITEMS)[number]['id'];

/**
 * v7o.netlify.app signature floating vertical Liquid Glass Side Dock
 * featuring the organic morphing water-droplet lens indicator and
 * vertical page-travel light-wash sweep animation.
 */
export default function LiquidSideDock() {
  const [activeId, setActiveId] = useState<SectionId>('home');
  const [morphing, setMorphing] = useState(false);
  const [dropletOffset, setDropletOffset] = useState<{ x: number; y: number }>({ x: 8, y: 8 });

  const dockRef = useRef<HTMLDivElement>(null);
  const morphTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTravelling = useRef(false);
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
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isTravelling.current) return;
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry;
          }
        }
        if (best && best.intersectionRatio >= 0.35) {
          const id = best.target.id as SectionId;
          if (id && id !== activeRef.current) {
            setActiveId(id);
          }
        }
      },
      { threshold: [0.35, 0.55, 0.75], rootMargin: '-12% 0px -18% 0px' },
    );

    DOCK_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, [positionDroplet]);

  const navigateWithWash = useCallback((id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    const scroller = document.scrollingElement || document.documentElement;
    const startY = scroller.scrollTop;
    const destY = Math.max(0, target.getBoundingClientRect().top + startY - 82);
    const distance = destY - startY;

    // Trigger v7o-style vertical light-wash sweep
    document.querySelector('.travel-light-wash')?.remove();
    const wash = document.createElement('div');
    wash.className = `travel-light-wash ${distance >= 0 ? 'travel-wash-down' : 'travel-wash-up'}`;
    wash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(wash);
    setTimeout(() => wash.remove(), 660);

    setActiveId(id);
    isTravelling.current = true;

    const duration = Math.min(620, Math.max(440, Math.abs(distance) * 0.25 + 420));
    const started = performance.now();
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const step = (now: number) => {
      const p = Math.min(1, (now - started) / duration);
      scroller.scrollTop = startY + distance * easeOutQuart(p);
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        isTravelling.current = false;
        target.animate?.(
          [
            { opacity: 0.85, transform: `translate3d(0, ${distance < 0 ? -14 : 14}px, 0)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: 300, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        );
      }
    };

    window.requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const onTravel = (e: Event) => {
      const id = (e as CustomEvent<SectionId>).detail;
      if (id) navigateWithWash(id);
    };
    window.addEventListener('anggas:travel', onTravel);
    return () => window.removeEventListener('anggas:travel', onTravel);
  }, [navigateWithWash]);

  return (
    <aside
      aria-label="Floating section dock"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:left-6"
    >
      <div
        ref={dockRef}
        className="liquid-side-dock relative flex flex-col items-center gap-1.5 rounded-full p-2"
      >
        {/* Morphing Liquid Glass Water-Droplet Active Indicator */}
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
              onClick={() => navigateWithWash(id)}
              aria-label={label}
              aria-current={isCurrent ? 'page' : undefined}
              className="group relative z-10 flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
            >
              <Icon
                className={`h-[18px] w-[18px] transition-colors duration-200 ${
                  isCurrent ? 'text-white' : 'text-white/55 group-hover:text-white/90'
                }`}
              />

              {/* Floating Liquid Glass Hover Tooltip */}
              <span className="pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-white/90 backdrop-blur-md opacity-0 transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
