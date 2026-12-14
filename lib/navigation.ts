export type SectionId = 'home' | 'projects' | 'about' | 'skills' | 'contact';

export const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

/** Exact Y clearance below the floating top navbar (mobile 80px, desktop 94px) */
export function getNavbarScrollOffset(): number {
  if (typeof window === 'undefined') return 94;
  return window.innerWidth < 640 ? 80 : 94;
}

export function getSectionAnchor(id: SectionId): HTMLElement | null {
  const section = document.getElementById(id);
  if (!section) return null;
  return (section.querySelector('[data-scroll-anchor]') as HTMLElement | null) || section;
}

export function scrollToSection(id: SectionId) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const anchor = getSectionAnchor(id);
  if (!anchor) return;
  const top = Math.max(
    0,
    anchor.getBoundingClientRect().top + window.scrollY - getNavbarScrollOffset(),
  );
  window.scrollTo({ top, behavior: 'smooth' });
}

export function scrollToElementId(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const top = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - getNavbarScrollOffset(),
  );
  window.scrollTo({ top, behavior: 'smooth' });
}
