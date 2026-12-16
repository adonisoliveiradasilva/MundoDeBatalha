import * as THREE from 'three';
import { getDomainById } from '../domain/battleworldData';
import type { DomainInfo, HoverPayload, ViewportOffsetTarget } from '../domain/types';
import { World } from '../world/World';
import { Camera } from './Camera';
import { Loop } from './Loop';
import { Picker } from './Picker';
import { Renderer } from './Renderer';
import { Sizes } from './Sizes';

export type SelectionListener = (domain: DomainInfo | null) => void;
export type HoverListener = (payload: HoverPayload) => void;
export type ReadyListener = (source: 'external' | 'procedural') => void;

/**
 * Facade principal do simulador 3D do Mundo Bélico.
 * Coordena cena, câmera, loop, raycasting/picking e estado de seleção.
 */
export class BattleworldEngine {
  private readonly scene: THREE.Scene;
  private readonly sizes: Sizes;
  private readonly camera: Camera;
  private readonly renderer: Renderer;
  private readonly loop: Loop;
  private readonly world: World;
  private readonly picker: Picker;

  private selectedDomainId: number | null = null;
  private isDisposed = false;

  private readonly selectionListeners = new Set<SelectionListener>();
  private readonly hoverListeners = new Set<HoverListener>();
  private readonly readyListeners = new Set<ReadyListener>();

  private readonly unsubscribeResize: () => void;
  private readonly unsubscribeLoop: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.sizes = new Sizes();
    this.camera = new Camera(this.sizes, canvas);
    this.renderer = new Renderer(canvas, this.sizes);
    this.loop = new Loop();
    this.world = new World(this.scene);

    this.picker = new Picker(
      canvas,
      this.camera.instance,
      this.world.getPlanet().getSurfaceMesh(),
      {
        onHover: (domainId, clientX, clientY) => this.handleHover(domainId, clientX, clientY),
        onClick: (domainId) => this.handleClick(domainId)
      }
    );

    this.unsubscribeResize = this.sizes.onResize((width, height, pixelRatio) => {
      this.camera.resize(width, height);
      this.renderer.resize(width, height, pixelRatio);
    });

    this.unsubscribeLoop = this.loop.add((deltaTime, elapsedTime) => {
      this.update(deltaTime, elapsedTime);
    });

    this.loop.start();
    void this.initializeWorldTextures();
  }

  private async initializeWorldTextures(): Promise<void> {
    const mapData = await this.world.loadTextures();
    if (this.isDisposed) {
      return;
    }

    this.picker.setIdMap(mapData.idImageData);
    for (const listener of this.readyListeners) {
      listener(mapData.source);
    }
  }

  public onDomainSelect(listener: SelectionListener): () => void {
    this.selectionListeners.add(listener);
    return () => {
      this.selectionListeners.delete(listener);
    };
  }

  public onDomainHover(listener: HoverListener): () => void {
    this.hoverListeners.add(listener);
    return () => {
      this.hoverListeners.delete(listener);
    };
  }

  public onReady(listener: ReadyListener): () => void {
    this.readyListeners.add(listener);
    return () => {
      this.readyListeners.delete(listener);
    };
  }

  public selectDomainById(id: number): void {
    const domain = getDomainById(id);
    if (!domain) {
      return;
    }

    this.selectedDomainId = domain.id;
    this.world.getPlanet().setSelectedDomain(domain.id);
    this.camera.focusOnCoordinates(domain.lat, domain.lon);

    for (const listener of this.selectionListeners) {
      listener(domain);
    }
  }

  public clearSelection(): void {
    if (this.selectedDomainId === null) {
      return;
    }

    this.selectedDomainId = null;
    this.world.getPlanet().setSelectedDomain(null);
    this.camera.setViewportOffset({ rightPx: 0, bottomPx: 0 });

    for (const listener of this.selectionListeners) {
      listener(null);
    }
  }

  public resetView(): void {
    this.clearSelection();
    this.camera.resetView();
  }

  public setViewportOffset(offset: ViewportOffsetTarget): void {
    this.camera.setViewportOffset(offset);
  }

  public getSelectedDomainId(): number | null {
    return this.selectedDomainId;
  }

  private handleHover(domainId: number | null, clientX: number, clientY: number): void {
    this.world.getPlanet().setHoveredDomain(domainId);
    const domain = domainId !== null ? (getDomainById(domainId) ?? null) : null;

    for (const listener of this.hoverListeners) {
      listener({ domain, clientX, clientY });
    }
  }

  private handleClick(domainId: number | null): void {
    if (domainId === null) {
      this.clearSelection();
      return;
    }
    this.selectDomainById(domainId);
  }

  private update(deltaTime: number, elapsedTime: number): void {
    this.camera.update(deltaTime);
    this.world.update(deltaTime, elapsedTime);
    this.renderer.render(this.scene, this.camera.instance);
  }

  public dispose(): void {
    if (this.isDisposed) {
      return;
    }
    this.isDisposed = true;

    this.unsubscribeLoop();
    this.unsubscribeResize();
    this.loop.dispose();
    this.picker.dispose();
    this.world.dispose();
    this.camera.dispose();
    this.renderer.dispose();
    this.sizes.dispose();

    this.selectionListeners.clear();
    this.hoverListeners.clear();
    this.readyListeners.clear();
  }
}
