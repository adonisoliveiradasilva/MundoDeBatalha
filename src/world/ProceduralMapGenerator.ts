import { BATTLEWORLD_DOMAINS } from '../domain/battleworldData';
import { SHIELD_DOMAIN_ID, SOUTHERN_QUARANTINE_IDS } from '../domain/types';

export interface GeneratedMapResult {
  readonly colorCanvas: HTMLCanvasElement;
  readonly idCanvas: HTMLCanvasElement;
  readonly idImageData: ImageData;
  readonly width: number;
  readonly height: number;
}

interface SiteVector {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly isIsland: boolean;
}

const MAP_WIDTH = 2048;
const MAP_HEIGHT = 1024;
const DEG2RAD = Math.PI / 180;

// Domínios insulares que se destacam melhor cercados por oceano
const ISLAND_DOMAIN_IDS = new Set<number>([7, 10, 14, 18, 23, 35]);

// Faixa latitudinal da muralha 41. The Shield
const SHIELD_LAT_NORTH = -39.5;
const SHIELD_LAT_SOUTH = -45.0;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const value = parseInt(clean, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/**
 * Ruído trigonométrico determinístico em 3D sobre a esfera unitária.
 * Evita costuras em lon = ±180° e distorções polares.
 */
function sphericalFbm(x: number, y: number, z: number): number {
  const n1 = Math.sin(x * 3.1 + y * 2.3) * Math.cos(z * 2.9 - y * 1.7);
  const n2 = Math.sin(x * 6.7 - z * 5.4 + 1.2) * Math.cos(y * 6.1 + x * 4.3);
  const n3 = Math.sin(z * 13.3 + y * 11.7 - 0.8) * Math.cos(x * 12.1 - z * 9.8);
  const n4 = Math.sin(x * 25.1 + z * 23.7 + y * 19.3) * 0.5;
  return n1 * 0.5 + n2 * 0.28 + n3 * 0.15 + n4 * 0.07;
}

/**
 * Gera texturas equiretangulares 2048x1024:
 * 1) Mapa visual estilizado com relevo sutil, oceanos, fronteiras e rótulos numéricos.
 * 2) Color ID Map chapado rgb(id, 0, 0) sem antialiasing para UV Picking preciso.
 */
export class ProceduralMapGenerator {
  public static generate(): GeneratedMapResult {
    const width = MAP_WIDTH;
    const height = MAP_HEIGHT;

    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = width;
    colorCanvas.height = height;
    const colorCtx = colorCanvas.getContext('2d');
    if (!colorCtx) {
      throw new Error('Não foi possível criar o contexto 2D para a textura visual.');
    }

    const idCanvas = document.createElement('canvas');
    idCanvas.width = width;
    idCanvas.height = height;
    const idCtx = idCanvas.getContext('2d', { willReadFrequently: true });
    if (!idCtx) {
      throw new Error('Não foi possível criar o contexto 2D para o ID Map.');
    }
    idCtx.imageSmoothingEnabled = false;

    const southernSet = new Set<number>(SOUTHERN_QUARANTINE_IDS);
    const northSites: SiteVector[] = [];
    const southSites: SiteVector[] = [];
    const colorLookup = new Uint8Array(42 * 3);

    for (const domain of BATTLEWORLD_DOMAINS) {
      const [r, g, b] = hexToRgb(domain.color);
      colorLookup[domain.id * 3] = r;
      colorLookup[domain.id * 3 + 1] = g;
      colorLookup[domain.id * 3 + 2] = b;

      if (domain.id === SHIELD_DOMAIN_ID) {
        continue;
      }

      const latRad = domain.lat * DEG2RAD;
      const lonRad = domain.lon * DEG2RAD;
      const cosLat = Math.cos(latRad);
      const site: SiteVector = {
        id: domain.id,
        x: cosLat * Math.cos(lonRad),
        y: Math.sin(latRad),
        z: -cosLat * Math.sin(lonRad),
        r,
        g,
        b,
        isIsland: ISLAND_DOMAIN_IDS.has(domain.id)
      };

      if (southernSet.has(domain.id)) {
        southSites.push(site);
      } else {
        northSites.push(site);
      }
    }

    // Tabelas trigonométricas pré-calculadas para alta velocidade
    const cosLatArr = new Float32Array(height);
    const sinLatArr = new Float32Array(height);
    const latDegArr = new Float32Array(height);
    for (let py = 0; py < height; py++) {
      const v = 1 - (py + 0.5) / height;
      const latDeg = v * 180 - 90;
      const latRad = latDeg * DEG2RAD;
      latDegArr[py] = latDeg;
      cosLatArr[py] = Math.cos(latRad);
      sinLatArr[py] = Math.sin(latRad);
    }

    const cosLonArr = new Float32Array(width);
    const sinLonArr = new Float32Array(width);
    for (let px = 0; px < width; px++) {
      const u = (px + 0.5) / width;
      const lonRad = (u * 360 - 180) * DEG2RAD;
      cosLonArr[px] = Math.cos(lonRad);
      sinLonArr[px] = Math.sin(lonRad);
    }

    // Vetores planos para acelerar o loop interno de Voronoi esférico
    const nCount = northSites.length;
    const nId = new Uint8Array(nCount);
    const nX = new Float32Array(nCount);
    const nY = new Float32Array(nCount);
    const nZ = new Float32Array(nCount);
    const nIsland = new Uint8Array(nCount);
    for (let i = 0; i < nCount; i++) {
      const s = northSites[i]!;
      nId[i] = s.id;
      nX[i] = s.x;
      nY[i] = s.y;
      nZ[i] = s.z;
      nIsland[i] = s.isIsland ? 1 : 0;
    }

    const sCount = southSites.length;
    const sId = new Uint8Array(sCount);
    const sX = new Float32Array(sCount);
    const sY = new Float32Array(sCount);
    const sZ = new Float32Array(sCount);
    for (let i = 0; i < sCount; i++) {
      const s = southSites[i]!;
      sId[i] = s.id;
      sX[i] = s.x;
      sY[i] = s.y;
      sZ[i] = s.z;
    }

    const domainGrid = new Uint8Array(width * height);
    const reliefGrid = new Float32Array(width * height);

    for (let py = 0; py < height; py++) {
      const latDeg = latDegArr[py]!;
      const cLat = cosLatArr[py]!;
      const sLat = sinLatArr[py]!;
      const rowOffset = py * width;

      // Faixa da Muralha: 41. The Shield
      if (latDeg <= SHIELD_LAT_NORTH && latDeg >= SHIELD_LAT_SOUTH) {
        for (let px = 0; px < width; px++) {
          const idx = rowOffset + px;
          domainGrid[idx] = SHIELD_DOMAIN_ID;
          // Textura metálica segmentada da muralha
          const seg = Math.sin((px / width) * Math.PI * 144) * 0.5 + 0.5;
          const crest = 1 - Math.abs((latDeg - -42.25) / 2.75);
          reliefGrid[idx] = crest * 0.35 + seg * 0.12 - 0.1;
        }
        continue;
      }

      // Hemisfério Sul Quarentenado: 38. The Deadlands, 39. Perfection, 40. New Xandar
      if (latDeg < SHIELD_LAT_SOUTH) {
        for (let px = 0; px < width; px++) {
          const ux = cLat * cosLonArr[px]!;
          const uy = sLat;
          const uz = -cLat * sinLonArr[px]!;
          const idx = rowOffset + px;

          const noise = sphericalFbm(ux * 1.4, uy * 1.4, uz * 1.4);
          reliefGrid[idx] = noise;

          // Calota antártica gelada / mar sul bem próximo ao polo sul extremo
          const polarLimit = -83.5 + noise * 3.5;
          if (latDeg < polarLimit) {
            domainGrid[idx] = 0;
            continue;
          }

          // Pequena distorção orgânica nas fronteiras dos 3 domínios do sul
          const wx = ux + noise * 0.055;
          const wy = uy;
          const wz = uz - noise * 0.055;

          let bestDot = -2;
          let bestId = 38;
          for (let i = 0; i < sCount; i++) {
            const dot = wx * sX[i]! + wy * sY[i]! + wz * sZ[i]!;
            if (dot > bestDot) {
              bestDot = dot;
              bestId = sId[i]!;
            }
          }
          domainGrid[idx] = bestId;
        }
        continue;
      }

      // Domínios 1..37 ao norte do Escudo
      for (let px = 0; px < width; px++) {
        const ux = cLat * cosLonArr[px]!;
        const uy = sLat;
        const uz = -cLat * sinLonArr[px]!;
        const idx = rowOffset + px;

        const noise = sphericalFbm(ux * 1.35, uy * 1.35, uz * 1.35);
        const fineNoise = sphericalFbm(ux * 3.2 + 1.7, uy * 3.2 - 0.9, uz * 3.2 + 0.5);
        reliefGrid[idx] = noise * 0.65 + fineNoise * 0.35;

        // Domain warp suave para fronteiras menos geométricas
        const wx = ux + noise * 0.045;
        const wy = uy + fineNoise * 0.025;
        const wz = uz - noise * 0.045;

        let bestDot = -2;
        let bestId = 0;
        let bestIsIsland = 0;

        for (let i = 0; i < nCount; i++) {
          const dot = wx * nX[i]! + wy * nY[i]! + wz * nZ[i]!;
          if (dot > bestDot) {
            bestDot = dot;
            bestId = nId[i]!;
            bestIsIsland = nIsland[i]!;
          }
        }

        // Máscara continental: garante terra ao redor de cada semente + oceanos entre massas continentais
        // Distância angular aproximada: cos(12°) ≈ 0.978, cos(18°) ≈ 0.951, cos(24°) ≈ 0.913
        const coastThreshold = bestIsIsland === 1 ? 0.9815 : 0.946;
        const modulatedDot = bestDot + noise * 0.022 + fineNoise * 0.008;

        // Deixa uma pequena faixa de mar ou baías antes do Escudo e ao redor do polo norte
        const northPolePenalty = latDeg > 78 ? (latDeg - 78) * 0.006 : 0;

        if (modulatedDot - northPolePenalty >= coastThreshold) {
          domainGrid[idx] = bestId;
        } else {
          domainGrid[idx] = 0;
        }
      }
    }

    // Gera os buffers RGBA para o ID Map e para a Textura Visual
    const idImageData = idCtx.createImageData(width, height);
    const idData = idImageData.data;

    const colorImageData = colorCtx.createImageData(width, height);
    const colorData = colorImageData.data;

    for (let py = 0; py < height; py++) {
      const rowOffset = py * width;
      const nextRowOffset = py + 1 < height ? (py + 1) * width : rowOffset;
      const prevRowOffset = py > 0 ? (py - 1) * width : rowOffset;

      for (let px = 0; px < width; px++) {
        const idx = rowOffset + px;
        const p4 = idx * 4;
        const id = domainGrid[idx]!;

        // 1) Color ID Map puro: rgb(id, 0, 0), alpha 255, sem antialiasing
        idData[p4] = id;
        idData[p4 + 1] = 0;
        idData[p4 + 2] = 0;
        idData[p4 + 3] = 255;

        // 2) Textura Visual estilizada
        const rightPx = px + 1 < width ? px + 1 : 0;
        const leftPx = px > 0 ? px - 1 : width - 1;

        const idRight = domainGrid[rowOffset + rightPx]!;
        const idLeft = domainGrid[rowOffset + leftPx]!;
        const idDown = domainGrid[nextRowOffset + px]!;
        const idUp = domainGrid[prevRowOffset + px]!;

        const relief = reliefGrid[idx]!;

        if (id === 0) {
          // Oceano profundo estilizado com leve brilho costeiro próximo a terra
          const nearLand = idRight !== 0 || idLeft !== 0 || idDown !== 0 || idUp !== 0;
          const depth = relief * 10;
          if (nearLand) {
            colorData[p4] = 28;
            colorData[p4 + 1] = 74;
            colorData[p4 + 2] = 108;
          } else {
            colorData[p4] = Math.max(8, Math.min(30, 11 + depth * 0.45));
            colorData[p4 + 1] = Math.max(20, Math.min(58, 28 + depth * 0.9));
            colorData[p4 + 2] = Math.max(38, Math.min(92, 54 + depth * 1.4));
          }
          colorData[p4 + 3] = 255;
        } else {
          const isBorder =
            id !== idRight || id !== idDown || id !== idLeft || id !== idUp;
          const isCoast =
            idRight === 0 || idDown === 0 || idLeft === 0 || idUp === 0;

          if (isCoast) {
            // Linha costeira escura estilo HQ/mapa tático
            colorData[p4] = 14;
            colorData[p4 + 1] = 22;
            colorData[p4 + 2] = 32;
            colorData[p4 + 3] = 255;
          } else if (isBorder) {
            // Fronteira entre domínios
            if (id === SHIELD_DOMAIN_ID || idDown === SHIELD_DOMAIN_ID || idUp === SHIELD_DOMAIN_ID) {
              colorData[p4] = 36;
              colorData[p4 + 1] = 24;
              colorData[p4 + 2] = 10;
            } else {
              colorData[p4] = 20;
              colorData[p4 + 1] = 24;
              colorData[p4 + 2] = 32;
            }
            colorData[p4 + 3] = 255;
          } else {
            const baseR = colorLookup[id * 3]!;
            const baseG = colorLookup[id * 3 + 1]!;
            const baseB = colorLookup[id * 3 + 2]!;
            const shade = 1 + relief * 0.22;

            colorData[p4] = Math.max(0, Math.min(255, baseR * shade));
            colorData[p4 + 1] = Math.max(0, Math.min(255, baseG * shade));
            colorData[p4 + 2] = Math.max(0, Math.min(255, baseB * shade));
            colorData[p4 + 3] = 255;
          }
        }
      }
    }

    idCtx.putImageData(idImageData, 0, 0);
    colorCtx.putImageData(colorImageData, 0, 0);

    // Sobreposições vetoriais na textura visual (grade lat/lon + detalhes do Escudo + números)
    this.drawGraticule(colorCtx, width, height);
    this.drawShieldDetails(colorCtx, width, height);
    this.drawDomainLabels(colorCtx, width, height);

    return {
      colorCanvas,
      idCanvas,
      idImageData,
      width,
      height
    };
  }

  private static drawGraticule(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    ctx.save();
    ctx.strokeStyle = 'rgba(175, 220, 255, 0.08)';
    ctx.lineWidth = 1;

    // Meridianos a cada 15°
    for (let lon = -180; lon <= 180; lon += 15) {
      const x = ((lon + 180) / 360) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Paralelos a cada 15°
    for (let lat = -75; lat <= 75; lat += 15) {
      const y = ((90 - lat) / 180) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Equador sutilmente destacado
    ctx.strokeStyle = 'rgba(120, 210, 255, 0.14)';
    ctx.setLineDash([8, 6]);
    const eqY = height * 0.5;
    ctx.beginPath();
    ctx.moveTo(0, eqY);
    ctx.lineTo(width, eqY);
    ctx.stroke();

    ctx.restore();
  }

  private static drawShieldDetails(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    ctx.save();
    const yNorth = ((90 - SHIELD_LAT_NORTH) / 180) * height;
    const ySouth = ((90 - SHIELD_LAT_SOUTH) / 180) * height;
    const yMid = (yNorth + ySouth) * 0.5;

    // Linha de crista dourada no topo da muralha
    ctx.strokeStyle = 'rgba(255, 232, 145, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, yMid);
    ctx.lineTo(width, yMid);
    ctx.stroke();

    // Torres de vigia / bastiões ao longo de toda a extensão do Escudo
    ctx.fillStyle = 'rgba(35, 24, 10, 0.55)';
    const bastionCount = 48;
    for (let i = 0; i < bastionCount; i++) {
      const x = (i / bastionCount) * width;
      ctx.fillRect(x - 2, yNorth + 2, 4, ySouth - yNorth - 4);
    }

    // Rótulos repetidos ao redor da muralha
    const shieldLongitudes = [-120, 0, 120];
    ctx.font = '700 13px "Orbitron", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const lon of shieldLongitudes) {
      const x = ((lon + 180) / 360) * width;
      const label = '41 · THE SHIELD';
      const metrics = ctx.measureText(label);
      const padX = 10;
      const boxW = metrics.width + padX * 2;
      const boxH = 20;

      ctx.fillStyle = 'rgba(15, 12, 8, 0.82)';
      ctx.beginPath();
      ctx.roundRect(x - boxW * 0.5, yMid - boxH * 0.5, boxW, boxH, 4);
      ctx.fill();

      ctx.strokeStyle = 'rgba(240, 207, 101, 0.85)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#f8e396';
      ctx.fillText(label, x, yMid + 0.5);
    }

    ctx.restore();
  }

  private static drawDomainLabels(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const domain of BATTLEWORLD_DOMAINS) {
      if (domain.id === SHIELD_DOMAIN_ID) {
        continue;
      }

      const px = ((domain.lon + 180) / 360) * width;
      const py = ((90 - domain.lat) / 180) * height;
      const numText = String(domain.id);

      // Distintivo numérico circular tático
      const radius = domain.id === 19 || domain.id === 20 ? 15 : 12;

      ctx.fillStyle = 'rgba(10, 14, 22, 0.78)';
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle =
        domain.id === 19
          ? 'rgba(245, 208, 92, 0.95)'
          : 'rgba(220, 236, 255, 0.75)';
      ctx.lineWidth = domain.id === 19 ? 2 : 1.3;
      ctx.stroke();

      ctx.font =
        domain.id === 19 || domain.id === 20
          ? '700 13px "JetBrains Mono", monospace'
          : '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#f5f9ff';
      ctx.fillText(numText, px, py + 0.5);

      // Nome curto legível abaixo do número
      const shortName = domain.name
        .replace(/^\d+\.\s*/, '')
        .replace(/\s*\([^)]*\)$/, '')
        .toUpperCase();

      ctx.font = '600 9.5px "Inter", sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(8, 12, 20, 0.85)';
      ctx.strokeText(shortName, px, py + radius + 9);
      ctx.fillStyle = 'rgba(240, 246, 255, 0.92)';
      ctx.fillText(shortName, px, py + radius + 9);
    }

    ctx.restore();
  }
}
