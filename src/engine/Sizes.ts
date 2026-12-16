export type ResizeCallback = (width: number, height: number, pixelRatio: number) => void;

const MAX_PIXEL_RATIO = 2;

/**
 * Gerencia dimensões da viewport e devicePixelRatio (limitado a 2).
 */
export class Sizes {
  public width: number;
  public height: number;
  public pixelRatio: number;

  private readonly listeners = new Set<ResizeCallback>();
  private readonly handleResizeBound: () => void;

  constructor() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);

    this.handleResizeBound = this.handleResize.bind(this);
    window.addEventListener('resize', this.handleResizeBound, { passive: true });
  }

  public onResize(callback: ResizeCallback): () => void {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private handleResize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);

    for (const listener of this.listeners) {
      listener(this.width, this.height, this.pixelRatio);
    }
  }

  public dispose(): void {
    window.removeEventListener('resize', this.handleResizeBound);
    this.listeners.clear();
  }
}
