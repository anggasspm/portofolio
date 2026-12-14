export interface GlassRegistration {
  element: HTMLElement;
  canvas: HTMLCanvasElement;
  variant: 'pill' | 'shell';
  radius: number;
  /** true = only render translucent outer Fresnel/prismatic rim (lets real HTML cards shine through center) */
  rimOnly: boolean;
}

const activeGlassElements = new Set<GlassRegistration>();

export function isMobileGlassDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS/i.test(ua)) return true;
  return Boolean(window.matchMedia?.('(pointer: coarse)').matches && window.innerWidth < 1024);
}

export function registerGlassElement(entry: GlassRegistration): () => void {
  activeGlassElements.add(entry);
  return () => {
    activeGlassElements.delete(entry);
  };
}

export function getRegisteredGlassElements(): Set<GlassRegistration> {
  return activeGlassElements;
}
