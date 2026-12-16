import * as THREE from 'three';
import type { Sizes } from './Sizes';

/**
 * Configura e gerencia o WebGLRenderer com antialias, toneMapping ACESFilmic e espaço de cor sRGB.
 */
export class Renderer {
  public readonly instance: THREE.WebGLRenderer;

  constructor(canvas: HTMLCanvasElement, sizes: Sizes) {
    this.instance = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });

    this.instance.outputColorSpace = THREE.SRGBColorSpace;
    this.instance.toneMapping = THREE.ACESFilmicToneMapping;
    this.instance.toneMappingExposure = 1.08;
    this.instance.setClearColor(0x04070f, 1);

    this.resize(sizes.width, sizes.height, sizes.pixelRatio);
  }

  public resize(width: number, height: number, pixelRatio: number): void {
    this.instance.setPixelRatio(pixelRatio);
    this.instance.setSize(width, height, false);
  }

  public render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.instance.render(scene, camera);
  }

  public dispose(): void {
    this.instance.dispose();
  }
}
