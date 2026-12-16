import * as THREE from 'three';
import { Environment } from './Environment';
import { Planet } from './Planet';
import { ProceduralMapGenerator } from './ProceduralMapGenerator';

export interface LoadedMapData {
  readonly idImageData: ImageData;
  readonly width: number;
  readonly height: number;
  readonly source: 'external' | 'procedural';
}

const BASE_URL = import.meta.env.BASE_URL;
const COLOR_TEXTURE_URL = `${BASE_URL}textures/battleworld_color.png`;
const ID_TEXTURE_URL = `${BASE_URL}textures/battleworld_id.png`;

/**
 * Orquestra todas as entidades 3D do Mundo Bélico (ambiente + planeta + texturas).
 * Tenta carregar texturas PNG reais em public/textures/ e utiliza ProceduralMapGenerator como fallback.
 */
export class World {
  private readonly environment: Environment;
  private readonly planet: Planet;
  private isDisposed = false;

  constructor(scene: THREE.Scene) {
    this.environment = new Environment(scene);
    this.planet = new Planet(scene);
  }

  public getPlanet(): Planet {
    return this.planet;
  }

  public async loadTextures(): Promise<LoadedMapData> {
    try {
      const [colorImg, idImg] = await Promise.all([
        this.loadImage(COLOR_TEXTURE_URL),
        this.loadImage(ID_TEXTURE_URL)
      ]);

      if (this.isDisposed) {
        throw new Error('World disposed during texture load');
      }

      const idCanvas = document.createElement('canvas');
      idCanvas.width = idImg.naturalWidth;
      idCanvas.height = idImg.naturalHeight;
      const idCtx = idCanvas.getContext('2d', { willReadFrequently: true });
      if (!idCtx) {
        throw new Error('Falha ao criar contexto 2D para leitura do ID Map externo.');
      }
      idCtx.imageSmoothingEnabled = false;
      idCtx.drawImage(idImg, 0, 0);
      const idImageData = idCtx.getImageData(0, 0, idCanvas.width, idCanvas.height);

      const colorTexture = new THREE.Texture(colorImg);
      const idTexture = new THREE.CanvasTexture(idCanvas);
      this.planet.setTextures(colorTexture, idTexture, idCanvas.width, idCanvas.height);

      return {
        idImageData,
        width: idCanvas.width,
        height: idCanvas.height,
        source: 'external'
      };
    } catch {
      // Fallback automático para o gerador procedural 2048x1024
      const generated = ProceduralMapGenerator.generate();
      if (this.isDisposed) {
        return {
          idImageData: generated.idImageData,
          width: generated.width,
          height: generated.height,
          source: 'procedural'
        };
      }

      const colorTexture = new THREE.CanvasTexture(generated.colorCanvas);
      const idTexture = new THREE.CanvasTexture(generated.idCanvas);
      this.planet.setTextures(colorTexture, idTexture, generated.width, generated.height);

      return {
        idImageData: generated.idImageData,
        width: generated.width,
        height: generated.height,
        source: 'procedural'
      };
    }
  }

  private loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          resolve(img);
        } else {
          reject(new Error(`Imagem inválida: ${url}`));
        }
      };
      img.onerror = () => reject(new Error(`Textura não encontrada: ${url}`));
      img.src = url;
    });
  }

  public update(deltaTime: number, elapsedTime: number): void {
    this.environment.update(deltaTime);
    this.planet.update(elapsedTime);
  }

  public dispose(): void {
    this.isDisposed = true;
    this.environment.dispose();
    this.planet.dispose();
  }
}
