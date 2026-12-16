import * as THREE from 'three';

export const PLANET_RADIUS = 1.65;

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirWorld = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;

  void main() {
    float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDirWorld)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.6);
    gl_FragColor = vec4(uColor, fresnel * 0.62);
  }
`;

const HIGHLIGHT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HIGHLIGHT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uIdMap;
  uniform float uHoveredId;
  uniform float uSelectedId;
  uniform float uTime;
  uniform vec2 uTexelSize;

  varying vec2 vUv;

  float readId(vec2 uv) {
    return floor(texture2D(uIdMap, uv).r * 255.0 + 0.5);
  }

  void main() {
    float id = readId(vUv);
    if (id < 0.5) {
      discard;
    }

    bool isSelected = abs(id - uSelectedId) < 0.25 && uSelectedId > 0.5;
    bool isHovered = abs(id - uHoveredId) < 0.25 && uHoveredId > 0.5;

    if (!isSelected && !isHovered) {
      discard;
    }

    // Detecção simples de borda para contorno luminoso do domínio ativo
    float idR = readId(vUv + vec2(uTexelSize.x * 2.0, 0.0));
    float idL = readId(vUv - vec2(uTexelSize.x * 2.0, 0.0));
    float idU = readId(vUv + vec2(0.0, uTexelSize.y * 2.0));
    float idD = readId(vUv - vec2(0.0, uTexelSize.y * 2.0));
    bool isEdge = (abs(id - idR) > 0.25) || (abs(id - idL) > 0.25) ||
                  (abs(id - idU) > 0.25) || (abs(id - idD) > 0.25);

    if (isSelected) {
      float pulse = 0.5 + 0.5 * sin(uTime * 3.4);
      vec3 fillCol = vec3(1.0, 0.84, 0.35);
      vec3 edgeCol = vec3(1.0, 0.95, 0.65);
      vec3 col = isEdge ? edgeCol : fillCol;
      float alpha = isEdge ? (0.72 + pulse * 0.22) : (0.16 + pulse * 0.08);
      gl_FragColor = vec4(col, alpha);
      return;
    }

    // Hover sutil
    vec3 hoverFill = vec3(0.45, 0.88, 1.0);
    vec3 hoverEdge = vec3(0.85, 0.98, 1.0);
    vec3 col = isEdge ? hoverEdge : hoverFill;
    float alpha = isEdge ? 0.65 : 0.14;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Representa a esfera do Mundo Bélico com:
 * - Malha principal UV texturizada (suporta PNG real ou fallback procedural)
 * - Camada shader de highlight dinâmico para hover e seleção via ID Map
 * - Camada atmosférica Fresnel sutil
 */
export class Planet {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;
  private readonly surfaceGeometry: THREE.SphereGeometry;
  private readonly surfaceMaterial: THREE.MeshStandardMaterial;
  private readonly surfaceMesh: THREE.Mesh;

  private readonly highlightGeometry: THREE.SphereGeometry;
  private readonly highlightMaterial: THREE.ShaderMaterial;
  private readonly highlightMesh: THREE.Mesh;

  private readonly atmosphereGeometry: THREE.SphereGeometry;
  private readonly atmosphereMaterial: THREE.ShaderMaterial;
  private readonly atmosphereMesh: THREE.Mesh;

  private colorTexture: THREE.Texture | null = null;
  private idTexture: THREE.Texture | null = null;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'BattleworldPlanet';

    // 1) Esfera principal do planeta
    this.surfaceGeometry = new THREE.SphereGeometry(PLANET_RADIUS, 96, 64);
    this.surfaceMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.78,
      metalness: 0.08
    });
    this.surfaceMesh = new THREE.Mesh(this.surfaceGeometry, this.surfaceMaterial);
    this.surfaceMesh.name = 'BattleworldSurface';
    this.group.add(this.surfaceMesh);

    // 2) Camada de highlight via ID Map (hover / domínio selecionado)
    this.highlightGeometry = new THREE.SphereGeometry(PLANET_RADIUS * 1.003, 96, 64);
    this.highlightMaterial = new THREE.ShaderMaterial({
      vertexShader: HIGHLIGHT_VERTEX_SHADER,
      fragmentShader: HIGHLIGHT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uIdMap: { value: null },
        uHoveredId: { value: 0 },
        uSelectedId: { value: 0 },
        uTime: { value: 0 },
        uTexelSize: { value: new THREE.Vector2(1 / 2048, 1 / 1024) }
      }
    });
    this.highlightMesh = new THREE.Mesh(this.highlightGeometry, this.highlightMaterial);
    this.highlightMesh.name = 'BattleworldHighlight';
    this.highlightMesh.visible = false;
    this.group.add(this.highlightMesh);

    // 3) Halo atmosférico sutil com shader Fresnel
    this.atmosphereGeometry = new THREE.SphereGeometry(PLANET_RADIUS * 1.045, 64, 48);
    this.atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
      uniforms: {
        uColor: { value: new THREE.Color(0x38bdf8) }
      }
    });
    this.atmosphereMesh = new THREE.Mesh(this.atmosphereGeometry, this.atmosphereMaterial);
    this.atmosphereMesh.name = 'BattleworldAtmosphere';
    this.group.add(this.atmosphereMesh);

    this.scene.add(this.group);
  }

  public getSurfaceMesh(): THREE.Mesh {
    return this.surfaceMesh;
  }

  public setTextures(
    colorTexture: THREE.Texture,
    idTexture: THREE.Texture,
    idWidth: number,
    idHeight: number
  ): void {
    if (this.colorTexture) {
      this.colorTexture.dispose();
    }
    if (this.idTexture) {
      this.idTexture.dispose();
    }

    colorTexture.colorSpace = THREE.SRGBColorSpace;
    colorTexture.anisotropy = 8;
    colorTexture.wrapS = THREE.RepeatWrapping;
    colorTexture.wrapT = THREE.ClampToEdgeWrapping;
    colorTexture.needsUpdate = true;

    idTexture.colorSpace = THREE.NoColorSpace;
    idTexture.minFilter = THREE.NearestFilter;
    idTexture.magFilter = THREE.NearestFilter;
    idTexture.generateMipmaps = false;
    idTexture.wrapS = THREE.RepeatWrapping;
    idTexture.wrapT = THREE.ClampToEdgeWrapping;
    idTexture.needsUpdate = true;

    this.colorTexture = colorTexture;
    this.idTexture = idTexture;

    this.surfaceMaterial.map = colorTexture;
    this.surfaceMaterial.needsUpdate = true;

    const uIdMap = this.highlightMaterial.uniforms['uIdMap'];
    const uTexelSize = this.highlightMaterial.uniforms['uTexelSize'];
    if (uIdMap) {
      uIdMap.value = idTexture;
    }
    if (uTexelSize) {
      (uTexelSize.value as THREE.Vector2).set(1 / idWidth, 1 / idHeight);
    }
    this.highlightMesh.visible = true;
  }

  public setHoveredDomain(domainId: number | null): void {
    const uniform = this.highlightMaterial.uniforms['uHoveredId'];
    if (uniform) {
      uniform.value = domainId ?? 0;
    }
  }

  public setSelectedDomain(domainId: number | null): void {
    const uniform = this.highlightMaterial.uniforms['uSelectedId'];
    if (uniform) {
      uniform.value = domainId ?? 0;
    }
  }

  public update(elapsedTime: number): void {
    const uTime = this.highlightMaterial.uniforms['uTime'];
    if (uTime) {
      uTime.value = elapsedTime;
    }
  }

  public dispose(): void {
    this.colorTexture?.dispose();
    this.idTexture?.dispose();
    this.surfaceGeometry.dispose();
    this.surfaceMaterial.dispose();
    this.highlightGeometry.dispose();
    this.highlightMaterial.dispose();
    this.atmosphereGeometry.dispose();
    this.atmosphereMaterial.dispose();
    this.scene.remove(this.group);
  }
}
