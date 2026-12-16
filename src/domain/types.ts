/**
 * Camada de domínio pura — ZERO dependências de Three.js ou DOM.
 */

export interface Coordinates {
  readonly lat: number;
  readonly lon: number;
}

export interface SubRegion {
  readonly code: string;
  readonly name: string;
  readonly leader: string;
  readonly description: string;
}

export interface DomainInfo extends Coordinates {
  readonly id: number;
  readonly name: string;
  readonly baronOrLeader: string;
  readonly inhabitants: readonly string[];
  readonly summary: string;
  readonly highlights: readonly [string, string, string];
  readonly color: string;
  readonly subRegions?: readonly SubRegion[];
}

export interface HoverPayload {
  readonly domain: DomainInfo | null;
  readonly clientX: number;
  readonly clientY: number;
}

export interface ViewportOffsetTarget {
  readonly rightPx: number;
  readonly bottomPx: number;
}

export const SHIELD_DOMAIN_ID = 41;
export const SOUTHERN_QUARANTINE_IDS: readonly number[] = [38, 39, 40];
