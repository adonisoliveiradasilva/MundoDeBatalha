export type TickCallback = (deltaTime: number, elapsedTime: number) => void;

const MAX_DELTA_SECONDS = 0.05;

/**
 * Gerencia o loop de renderização baseado em requestAnimationFrame com deltaTime seguro.
 */
export class Loop {
  private readonly callbacks = new Set<TickCallback>();
  private rafId: number | null = null;
  private isRunning = false;
  private lastTimestamp = 0;
  private elapsedTime = 0;
  private readonly tickBound: (timestamp: number) => void;

  constructor() {
    this.tickBound = this.tick.bind(this);
  }

  public add(callback: TickCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  public start(): void {
    if (this.isRunning) {
      return;
    }
    this.isRunning = true;
    this.lastTimestamp = performance.now();
    this.rafId = window.requestAnimationFrame(this.tickBound);
  }

  public stop(): void {
    if (!this.isRunning) {
      return;
    }
    this.isRunning = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick(timestamp: number): void {
    if (!this.isRunning) {
      return;
    }

    const rawDelta = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;
    const deltaTime = Math.min(Math.max(rawDelta, 0), MAX_DELTA_SECONDS);
    this.elapsedTime += deltaTime;

    for (const callback of this.callbacks) {
      callback(deltaTime, this.elapsedTime);
    }

    this.rafId = window.requestAnimationFrame(this.tickBound);
  }

  public dispose(): void {
    this.stop();
    this.callbacks.clear();
  }
}
