import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ViewportOffsetTarget } from '../domain/types';
import type { Sizes } from './Sizes';

const DEG2RAD = Math.PI / 180;
const DEFAULT_DISTANCE = 4.6;
const FOCUS_DISTANCE = 3.55;
const MIN_DISTANCE = 2.35;
const MAX_DISTANCE = 7.6;
const FOCUS_DURATION_SEC = 0.85;
const VIEW_OFFSET_SPEED = 8.5;

const IDENTITY_QUAT = new THREE.Quaternion();
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * PerspectiveCamera + OrbitControls com inércia/damping, foco suave por (lat, lon)
 * e interpolação de camera.setViewOffset para centralizar o globo no espaço livre.
 * Zero alocações de Vector3/Quaternion no loop de atualização.
 */
export class Camera {
  public readonly instance: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  private viewportWidth: number;
  private viewportHeight: number;

  // Estado de transição orbital (reutilizando instâncias para 0 alocações por frame)
  private isFocusing = false;
  private focusProgress = 1;
  private focusStartDist = DEFAULT_DISTANCE;
  private focusTargetDist = FOCUS_DISTANCE;
  private readonly focusStartDir = new THREE.Vector3();
  private readonly focusTargetDir = new THREE.Vector3();
  private readonly focusTargetQuat = new THREE.Quaternion();
  private readonly workQuat = new THREE.Quaternion();
  private readonly workDir = new THREE.Vector3();

  // Estado de deslocamento suave de viewport (setViewOffset)
  private currentOffsetX = 0;
  private currentOffsetY = 0;
  private targetOffsetX = 0;
  private targetOffsetY = 0;
  private hasActiveViewOffset = false;

  private readonly handleControlStartBound: () => void;

  constructor(sizes: Sizes, canvas: HTMLCanvasElement) {
    this.viewportWidth = sizes.width;
    this.viewportHeight = sizes.height;

    this.instance = new THREE.PerspectiveCamera(
      42,
      sizes.width / Math.max(sizes.height, 1),
      0.1,
      160
    );

    // Posição inicial voltada para Doomstadt (lon = 0°, lat ≈ 12°)
    this.setPositionFromLatLon(12, 0, DEFAULT_DISTANCE);

    this.controls = new OrbitControls(this.instance, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = MIN_DISTANCE;
    this.controls.maxDistance = MAX_DISTANCE;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 0.9;
    this.controls.target.set(0, 0, 0);
    this.controls.update();

    this.handleControlStartBound = this.handleControlStart.bind(this);
    this.controls.addEventListener('start', this.handleControlStartBound);
  }

  private setPositionFromLatLon(lat: number, lon: number, distance: number): void {
    const latRad = lat * DEG2RAD;
    const lonRad = lon * DEG2RAD;
    const cosLat = Math.cos(latRad);

    this.instance.position.set(
      distance * cosLat * Math.cos(lonRad),
      distance * Math.sin(latRad),
      -distance * cosLat * Math.sin(lonRad)
    );
  }

  private handleControlStart(): void {
    // Permite ao usuário assumir o controle imediatamente ao arrastar o globo
    this.isFocusing = false;
  }

  /**
   * Anima suavemente a câmera ao longo de um arco esférico até o domínio (lat, lon).
   */
  public focusOnCoordinates(lat: number, lon: number, distance = FOCUS_DISTANCE): void {
    const latRad = lat * DEG2RAD;
    const lonRad = lon * DEG2RAD;
    const cosLat = Math.cos(latRad);

    this.focusStartDist = this.instance.position.length();
    this.focusStartDir.copy(this.instance.position).normalize();

    this.focusTargetDir
      .set(cosLat * Math.cos(lonRad), Math.sin(latRad), -cosLat * Math.sin(lonRad))
      .normalize();

    const dot = this.focusStartDir.dot(this.focusTargetDir);
    if (dot < -0.999) {
      this.focusTargetQuat.setFromAxisAngle(Y_AXIS, Math.PI);
    } else {
      this.focusTargetQuat.setFromUnitVectors(this.focusStartDir, this.focusTargetDir);
    }

    this.focusTargetDist = THREE.MathUtils.clamp(distance, MIN_DISTANCE, MAX_DISTANCE);
    this.focusProgress = 0;
    this.isFocusing = true;
  }

  public resetView(): void {
    this.focusOnCoordinates(12, 0, DEFAULT_DISTANCE);
    this.setViewportOffset({ rightPx: 0, bottomPx: 0 });
  }

  /**
   * Define o deslocamento alvo da viewport para manter o globo centralizado no espaço livre.
   * rightPx > 0 desloca o planeta para a esquerda (abrindo espaço para o drawer à direita).
   * bottomPx > 0 desloca o planeta para cima (abrindo espaço para o bottom sheet mobile).
   */
  public setViewportOffset(target: ViewportOffsetTarget): void {
    this.targetOffsetX = target.rightPx * 0.5;
    this.targetOffsetY = target.bottomPx * 0.5;
  }

  public resize(width: number, height: number): void {
    this.viewportWidth = width;
    this.viewportHeight = Math.max(height, 1);
    this.instance.aspect = this.viewportWidth / this.viewportHeight;
    this.applyViewOffset();
  }

  public update(deltaTime: number): void {
    // 1) Animação orbital esférica até o domínio selecionado
    if (this.isFocusing) {
      this.focusProgress = Math.min(1, this.focusProgress + deltaTime / FOCUS_DURATION_SEC);
      const eased = easeInOutCubic(this.focusProgress);

      this.workQuat.copy(IDENTITY_QUAT).slerp(this.focusTargetQuat, eased);
      this.workDir.copy(this.focusStartDir).applyQuaternion(this.workQuat).normalize();
      const dist = THREE.MathUtils.lerp(this.focusStartDist, this.focusTargetDist, eased);

      this.instance.position.copy(this.workDir).multiplyScalar(dist);

      if (this.focusProgress >= 1) {
        this.isFocusing = false;
      }
    }

    // 2) Interpolação suave de setViewOffset (independente de FPS)
    const diffX = this.targetOffsetX - this.currentOffsetX;
    const diffY = this.targetOffsetY - this.currentOffsetY;
    const needsOffsetUpdate =
      Math.abs(diffX) > 0.05 || Math.abs(diffY) > 0.05 || this.hasActiveViewOffset;

    if (needsOffsetUpdate) {
      const alpha = 1 - Math.exp(-VIEW_OFFSET_SPEED * deltaTime);
      this.currentOffsetX += diffX * alpha;
      this.currentOffsetY += diffY * alpha;

      if (
        Math.abs(this.targetOffsetX) < 0.05 &&
        Math.abs(this.targetOffsetY) < 0.05 &&
        Math.abs(this.currentOffsetX) < 0.1 &&
        Math.abs(this.currentOffsetY) < 0.1
      ) {
        this.currentOffsetX = 0;
        this.currentOffsetY = 0;
        this.hasActiveViewOffset = false;
        this.instance.clearViewOffset();
      } else {
        this.applyViewOffset();
      }
    }

    this.controls.update();
  }

  private applyViewOffset(): void {
    if (Math.abs(this.currentOffsetX) > 0.05 || Math.abs(this.currentOffsetY) > 0.05) {
      this.hasActiveViewOffset = true;
      this.instance.setViewOffset(
        this.viewportWidth,
        this.viewportHeight,
        this.currentOffsetX,
        this.currentOffsetY,
        this.viewportWidth,
        this.viewportHeight
      );
    } else {
      this.hasActiveViewOffset = false;
      this.instance.clearViewOffset();
      this.instance.updateProjectionMatrix();
    }
  }

  public dispose(): void {
    this.controls.removeEventListener('start', this.handleControlStartBound);
    this.controls.dispose();
  }
}
