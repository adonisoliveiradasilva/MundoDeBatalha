import * as THREE from 'three';

/**
 * Gerencia iluminação (direcional, preenchimento, ambiente) e campo estelar 3D (Points).
 */
export class Environment {
  private readonly scene: THREE.Scene;
  private readonly group: THREE.Group;
  private readonly ambientLight: THREE.HemisphereLight;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly starField: THREE.Points;
  private readonly starGeometry: THREE.BufferGeometry;
  private readonly starMaterial: THREE.PointsMaterial;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'BattleworldEnvironment';

    // Iluminação hemisférica suave para garantir boa leitura de todos os territórios
    this.ambientLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.35);
    this.group.add(this.ambientLight);

    // Luz direcional principal (o "Sol" artificial de Doom / Tocha Humana)
    this.sunLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
    this.sunLight.position.set(6, 3.5, 4.5);
    this.group.add(this.sunLight);

    // Luz de contorno fria no lado oposto para profundidade cinematográfica
    this.rimLight = new THREE.DirectionalLight(0x4ea8de, 0.95);
    this.rimLight.position.set(-5.5, -2.5, -5);
    this.group.add(this.rimLight);

    // Campo de estrelas em camada esférica distante
    const starCount = 2600;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    const colorCool = new THREE.Color(0xbfdbfe);
    const colorWarm = new THREE.Color(0xfef3c7);
    const colorWhite = new THREE.Color(0xffffff);
    const tempColor = new THREE.Color();

    for (let i = 0; i < starCount; i++) {
      // Distribuição uniforme sobre casca esférica entre r = 28 e r = 68
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const radius = 28 + Math.random() * 40;

      const sinPhi = Math.sin(phi);
      positions[i * 3] = radius * sinPhi * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * sinPhi * Math.sin(theta);

      const tint = Math.random();
      if (tint < 0.25) {
        tempColor.copy(colorCool);
      } else if (tint < 0.42) {
        tempColor.copy(colorWarm);
      } else {
        tempColor.copy(colorWhite);
      }
      const brightness = 0.55 + Math.random() * 0.45;
      colors[i * 3] = tempColor.r * brightness;
      colors[i * 3 + 1] = tempColor.g * brightness;
      colors[i * 3 + 2] = tempColor.b * brightness;
    }

    this.starGeometry = new THREE.BufferGeometry();
    this.starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.starMaterial = new THREE.PointsMaterial({
      size: 0.14,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });

    this.starField = new THREE.Points(this.starGeometry, this.starMaterial);
    this.starField.name = 'StarField';
    this.group.add(this.starField);

    this.scene.add(this.group);
  }

  public update(deltaTime: number): void {
    // Rotação imperceptível do fundo estelar para sensação de espaço vivo
    this.starField.rotation.y += deltaTime * 0.004;
  }

  public dispose(): void {
    this.starGeometry.dispose();
    this.starMaterial.dispose();
    this.scene.remove(this.group);
  }
}
