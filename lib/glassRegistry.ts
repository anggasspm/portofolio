export interface GlassRegistration {
  element: HTMLElement;
  variant: 'pill' | 'shell';
  radius: number;
  elevated: boolean;
}

const activeGlassElements = new Set<GlassRegistration>();

export function registerGlassElement(entry: GlassRegistration): () => void {
  activeGlassElements.add(entry);
  return () => {
    activeGlassElements.delete(entry);
  };
}

export function getRegisteredGlassElements(): Set<GlassRegistration> {
  return activeGlassElements;
}
