export interface GlassRegistration {
  element: HTMLElement;
  canvas: HTMLCanvasElement;
  variant: 'pill' | 'shell';
  radius: number;
  elevated: boolean;
  frost: 'none' | 'subtle' | 'medium';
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
