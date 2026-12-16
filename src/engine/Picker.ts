import * as THREE from 'three';

export interface PickerCallbacks {
  readonly onHover: (domainId: number | null, clientX: number, clientY: number) => void;
  readonly onClick: (domainId: number | null) => void;
}

const DRAG_THRESHOLD_PX = 5;
const MAX_DOMAIN_ID = 41;

/**
 * Raycaster + UV Picking via Color ID Map mantido em memória.
 * Diferencia clique (< 5px) de arraste orbital e reutiliza instâncias para evitar alocações.
 */
export class Picker {
  private readonly canvas: HTMLCanvasElement;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly targetMesh: THREE.Mesh;
  private readonly callbacks: PickerCallbacks;

  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly intersections: THREE.Intersection[] = [];

  private idData: Uint8ClampedArray | null = null;
  private idWidth = 0;
  private idHeight = 0;

  private isPointerDown = false;
  private hasDragged = false;
  private pointerDownX = 0;
  private pointerDownY = 0;
  private lastHoveredId: number | null = null;

  private readonly onPointerDownBound: (event: PointerEvent) => void;
  private readonly onPointerMoveBound: (event: PointerEvent) => void;
  private readonly onPointerUpBound: (event: PointerEvent) => void;
  private readonly onPointerLeaveBound: () => void;

  constructor(
    canvas: HTMLCanvasElement,
    camera: THREE.PerspectiveCamera,
    targetMesh: THREE.Mesh,
    callbacks: PickerCallbacks
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.targetMesh = targetMesh;
    this.callbacks = callbacks;

    this.onPointerDownBound = this.handlePointerDown.bind(this);
    this.onPointerMoveBound = this.handlePointerMove.bind(this);
    this.onPointerUpBound = this.handlePointerUp.bind(this);
    this.onPointerLeaveBound = this.handlePointerLeave.bind(this);

    this.canvas.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound, { passive: true });
    window.addEventListener('pointerup', this.onPointerUpBound);
    this.canvas.addEventListener('pointerleave', this.onPointerLeaveBound);
  }

  public setIdMap(imageData: ImageData): void {
    this.idData = imageData.data;
    this.idWidth = imageData.width;
    this.idHeight = imageData.height;
  }

  private handlePointerDown(event: PointerEvent): void {
    if (event.button !== 0) {
      return;
    }
    this.isPointerDown = true;
    this.hasDragged = false;
    this.pointerDownX = event.clientX;
    this.pointerDownY = event.clientY;
  }

  private handlePointerMove(event: PointerEvent): void {
    if (this.isPointerDown) {
      const dx = event.clientX - this.pointerDownX;
      const dy = event.clientY - this.pointerDownY;
      if (dx * dx + dy * dy >= DRAG_THRESHOLD_PX * DRAG_THRESHOLD_PX) {
        if (!this.hasDragged) {
          this.hasDragged = true;
          this.clearHover();
        }
        this.canvas.style.cursor = 'grabbing';
      }
      return;
    }

    // Só realiza hover quando o ponteiro estiver sobre o próprio canvas 3D
    if (event.target !== this.canvas) {
      this.clearHover();
      return;
    }

    const domainId = this.pickDomainIdAt(event.clientX, event.clientY);
    this.canvas.style.cursor = domainId !== null ? 'pointer' : 'grab';

    if (domainId !== null || this.lastHoveredId !== null) {
      this.lastHoveredId = domainId;
      this.callbacks.onHover(domainId, event.clientX, event.clientY);
    }
  }

  private handlePointerUp(event: PointerEvent): void {
    if (!this.isPointerDown) {
      return;
    }
    const wasDrag = this.hasDragged;
    this.isPointerDown = false;
    this.hasDragged = false;

    const dx = event.clientX - this.pointerDownX;
    const dy = event.clientY - this.pointerDownY;
    const movedTooMuch = dx * dx + dy * dy >= DRAG_THRESHOLD_PX * DRAG_THRESHOLD_PX;

    if (!wasDrag && !movedTooMuch && event.target === this.canvas) {
      const domainId = this.pickDomainIdAt(event.clientX, event.clientY);
      this.callbacks.onClick(domainId);
    }

    // Restaura cursor após soltar o botão
    if (event.target === this.canvas) {
      const domainId = this.pickDomainIdAt(event.clientX, event.clientY);
      this.canvas.style.cursor = domainId !== null ? 'pointer' : 'grab';
    }
  }

  private handlePointerLeave(): void {
    if (!this.isPointerDown) {
      this.clearHover();
    }
  }

  private clearHover(): void {
    if (this.lastHoveredId !== null) {
      this.lastHoveredId = null;
      this.callbacks.onHover(null, 0, 0);
    }
  }

  private pickDomainIdAt(clientX: number, clientY: number): number | null {
    if (!this.idData || this.idWidth === 0 || this.idHeight === 0) {
      return null;
    }

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return null;
    }

    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.ndc, this.camera);
    this.intersections.length = 0;
    this.raycaster.intersectObject(this.targetMesh, false, this.intersections);

    const hit = this.intersections[0];
    if (!hit || !hit.uv) {
      return null;
    }

    const u = hit.uv.x;
    const v = hit.uv.y;

    const px = Math.min(this.idWidth - 1, Math.max(0, Math.floor(u * this.idWidth)));
    const py = Math.min(this.idHeight - 1, Math.max(0, Math.floor((1 - v) * this.idHeight)));

    const offset = (py * this.idWidth + px) * 4;
    const redChannel = this.idData[offset] ?? 0;

    if (redChannel >= 1 && redChannel <= MAX_DOMAIN_ID) {
      return redChannel;
    }
    return null;
  }

  public dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeaveBound);
    this.idData = null;
  }
}
