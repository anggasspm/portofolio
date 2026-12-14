export type SectionId = 'home' | 'projects' | 'about' | 'skills' | 'contact';

export const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

let activeFrame = 0;
let activeToken = 0;
let travelling = false;

export function isPageTravelling() {
  return travelling;
}

export function stopPageTravel() {
  activeToken += 1;
  if (activeFrame) {
    window.cancelAnimationFrame(activeFrame);
    activeFrame = 0;
  }
  travelling = false;
}

/**
 * Smooth quartic section travel with vertical light-wash sweep
 * synchronized across Top Liquid Glass Navbar, Left Morphing Dock, and Hero CTAs.
 */
export function travelToSection(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;

  stopPageTravel();
  const token = activeToken;
  travelling = true;

  window.dispatchEvent(new CustomEvent<SectionId>('anggas:active-section', { detail: id }));

  const scroller = document.scrollingElement || document.documentElement;
  const startY = scroller.scrollTop;
  const destY = id === 'home' ? 0 : Math.max(0, target.getBoundingClientRect().top + startY - 88);
  const distance = destY - startY;

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && Math.abs(distance) > 80) {
    document.querySelector('.travel-light-wash')?.remove();
    const wash = document.createElement('div');
    wash.className = `travel-light-wash ${distance >= 0 ? 'travel-wash-down' : 'travel-wash-up'}`;
    wash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(wash);
    setTimeout(() => wash.remove(), 660);
  }

  const duration = Math.min(620, Math.max(420, Math.abs(distance) * 0.24 + 400));
  const started = performance.now();
  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

  const step = (now: number) => {
    if (token !== activeToken) return;
    const progress = Math.min(1, (now - started) / duration);
    scroller.scrollTop = startY + distance * easeOutQuart(progress);

    if (progress < 1) {
      activeFrame = window.requestAnimationFrame(step);
    } else {
      activeFrame = 0;
      travelling = false;
      scroller.scrollTop = destY;
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.animate?.(
          [
            { opacity: 0.88, transform: `translate3d(0, ${distance < 0 ? -12 : 12}px, 0)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: 280, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        );
      }
    }
  };

  activeFrame = window.requestAnimationFrame(step);
}
