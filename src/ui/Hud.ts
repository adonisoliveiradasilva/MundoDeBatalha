import { BATTLEWORLD_DOMAINS, searchDomains } from '../domain/battleworldData';
import {
  SHIELD_DOMAIN_ID,
  SOUTHERN_QUARANTINE_IDS,
  type DomainInfo,
  type HoverPayload,
  type ViewportOffsetTarget
} from '../domain/types';
import type { BattleworldEngine } from '../engine/BattleworldEngine';

const DESKTOP_DRAWER_WIDTH = 400;
const MOBILE_BREAKPOINT_PX = 768;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCoord(lat: number, lon: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'L' : 'O';
  return `${Math.abs(lat).toFixed(1)}° ${latDir} · ${Math.abs(lon).toFixed(1)}° ${lonDir}`;
}

/**
 * Interface 2D sobreposta ao canvas WebGL:
 * - Busca rápida de domínios (1–41) no canto superior esquerdo
 * - Tooltip discreto de hover (transform GPU, sem reflow)
 * - Painel lateral não-obstrutivo à direita (desktop) / bottom sheet (mobile)
 */
export class Hud {
  private readonly engine: BattleworldEngine;
  private readonly root: HTMLElement;

  private readonly tooltipEl: HTMLDivElement;
  private readonly tooltipDotEl: HTMLSpanElement;
  private readonly tooltipNameEl: HTMLSpanElement;

  private readonly searchInputEl: HTMLInputElement;
  private readonly searchResultsEl: HTMLUListElement;
  private readonly resetBtnEl: HTMLButtonElement;

  private readonly drawerEl: HTMLElement;
  private readonly drawerBodyEl: HTMLDivElement;
  private readonly drawerAccentEl: HTMLDivElement;
  private readonly drawerIdEl: HTMLSpanElement;
  private readonly drawerTitleEl: HTMLHeadingElement;
  private readonly drawerCoordsEl: HTMLSpanElement;
  private readonly closeBtnEl: HTMLButtonElement;
  private readonly prevBtnEl: HTMLButtonElement;
  private readonly nextBtnEl: HTMLButtonElement;

  private currentDomain: DomainInfo | null = null;
  private currentSearchResults: readonly DomainInfo[] = [];
  private activeSearchIndex = -1;
  private isTooltipVisible = false;

  private readonly unsubscribeSelect: () => void;
  private readonly unsubscribeHover: () => void;

  private readonly onKeyDownBound: (event: KeyboardEvent) => void;
  private readonly onWindowResizeBound: () => void;
  private readonly onDocumentClickBound: (event: MouseEvent) => void;
  private readonly onSearchInputBound: () => void;
  private readonly onSearchFocusBound: () => void;
  private readonly onSearchKeyDownBound: (event: KeyboardEvent) => void;

  constructor(engine: BattleworldEngine, container: HTMLElement) {
    this.engine = engine;
    this.root = document.createElement('div');
    this.root.className = 'hud-root';

    this.root.innerHTML = `
      <header class="hud-topbar" aria-label="Controles do Mundo Bélico">
        <div class="hud-brand">
          <div class="hud-brand-badge">BW</div>
          <div class="hud-brand-text">
            <span class="hud-brand-title">BATTLEWORLD</span>
            <span class="hud-brand-sub">SECRET WARS · 41 DOMÍNIOS</span>
          </div>
          <button type="button" class="hud-icon-btn" data-action="reset" title="Resetar visão do globo" aria-label="Resetar visão do globo">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>

        <div class="hud-search-wrap">
          <div class="hud-search-field">
            <svg class="hud-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              class="hud-search-input"
              placeholder="Ir para domínio (ex: 19, Doomstadt, Manhattan...)"
              autocomplete="off"
              spellcheck="false"
              aria-label="Buscar domínio por nome ou número"
            />
          </div>
          <ul class="hud-search-results" role="listbox" hidden></ul>
        </div>
      </header>

      <div class="hud-hint" aria-hidden="true">
        Arraste para girar · Scroll para zoom · Clique em um território
      </div>

      <div class="hud-tooltip" role="status" aria-live="polite" aria-hidden="true">
        <span class="hud-tooltip-dot"></span>
        <span class="hud-tooltip-name"></span>
      </div>

      <aside class="hud-drawer" aria-label="Detalhes do domínio" aria-hidden="true">
        <div class="hud-drawer-accent"></div>
        <div class="hud-drawer-header">
          <div class="hud-drawer-meta">
            <span class="hud-drawer-id">DOMÍNIO</span>
            <span class="hud-drawer-coords"></span>
          </div>
          <button type="button" class="hud-close-btn" data-action="close" title="Fechar painel (ESC)" aria-label="Fechar painel">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <h2 class="hud-drawer-title"></h2>

        <div class="hud-drawer-body"></div>

        <footer class="hud-drawer-footer">
          <button type="button" class="hud-nav-btn" data-action="prev">← Anterior</button>
          <button type="button" class="hud-nav-btn" data-action="next">Próximo →</button>
        </footer>
      </aside>
    `;

    container.appendChild(this.root);

    this.tooltipEl = this.query('.hud-tooltip');
    this.tooltipDotEl = this.query('.hud-tooltip-dot');
    this.tooltipNameEl = this.query('.hud-tooltip-name');

    this.searchInputEl = this.query('.hud-search-input');
    this.searchResultsEl = this.query('.hud-search-results');
    this.resetBtnEl = this.query('[data-action="reset"]');

    this.drawerEl = this.query('.hud-drawer');
    this.drawerAccentEl = this.query('.hud-drawer-accent');
    this.drawerIdEl = this.query('.hud-drawer-id');
    this.drawerCoordsEl = this.query('.hud-drawer-coords');
    this.drawerTitleEl = this.query('.hud-drawer-title');
    this.drawerBodyEl = this.query('.hud-drawer-body');
    this.closeBtnEl = this.query('[data-action="close"]');
    this.prevBtnEl = this.query('[data-action="prev"]');
    this.nextBtnEl = this.query('[data-action="next"]');

    this.onKeyDownBound = this.handleGlobalKeyDown.bind(this);
    this.onWindowResizeBound = this.handleResize.bind(this);
    this.onDocumentClickBound = this.handleDocumentClick.bind(this);
    this.onSearchInputBound = this.handleSearchInput.bind(this);
    this.onSearchFocusBound = this.handleSearchFocus.bind(this);
    this.onSearchKeyDownBound = this.handleSearchKeyDown.bind(this);

    this.bindEvents();

    this.unsubscribeSelect = this.engine.onDomainSelect((domain) => this.renderSelection(domain));
    this.unsubscribeHover = this.engine.onDomainHover((payload) => this.renderTooltip(payload));
  }

  private query<T extends Element>(selector: string): T {
    const el = this.root.querySelector<T>(selector);
    if (!el) {
      throw new Error(`Elemento HUD ausente: ${selector}`);
    }
    return el;
  }

  private bindEvents(): void {
    this.resetBtnEl.addEventListener('click', this.handleResetClick);
    this.closeBtnEl.addEventListener('click', this.handleCloseClick);
    this.prevBtnEl.addEventListener('click', this.handlePrevClick);
    this.nextBtnEl.addEventListener('click', this.handleNextClick);

    this.searchInputEl.addEventListener('input', this.onSearchInputBound);
    this.searchInputEl.addEventListener('focus', this.onSearchFocusBound);
    this.searchInputEl.addEventListener('keydown', this.onSearchKeyDownBound);

    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('resize', this.onWindowResizeBound, { passive: true });
    document.addEventListener('click', this.onDocumentClickBound);
  }

  private readonly handleResetClick = (): void => {
    this.engine.resetView();
  };

  private readonly handleCloseClick = (): void => {
    this.engine.clearSelection();
  };

  private readonly handlePrevClick = (): void => {
    if (!this.currentDomain) {
      return;
    }
    const prevId =
      this.currentDomain.id <= 1 ? BATTLEWORLD_DOMAINS.length : this.currentDomain.id - 1;
    this.engine.selectDomainById(prevId);
  };

  private readonly handleNextClick = (): void => {
    if (!this.currentDomain) {
      return;
    }
    const nextId =
      this.currentDomain.id >= BATTLEWORLD_DOMAINS.length ? 1 : this.currentDomain.id + 1;
    this.engine.selectDomainById(nextId);
  };

  private handleGlobalKeyDown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
      return;
    }
    if (!this.searchResultsEl.hidden) {
      this.closeSearchResults();
      this.searchInputEl.blur();
      return;
    }
    if (this.currentDomain) {
      this.engine.clearSelection();
    }
  }

  private handleResize(): void {
    if (this.currentDomain) {
      this.engine.setViewportOffset(this.computeOpenViewportOffset());
    }
  }

  private handleDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (target && !this.root.querySelector('.hud-search-wrap')?.contains(target)) {
      this.closeSearchResults();
    }
  }

  private handleSearchInput(): void {
    this.updateSearchDropdown(this.searchInputEl.value);
  }

  private handleSearchFocus(): void {
    this.updateSearchDropdown(this.searchInputEl.value);
  }

  private handleSearchKeyDown(event: KeyboardEvent): void {
    if (this.searchResultsEl.hidden || this.currentSearchResults.length === 0) {
      if (event.key === 'Enter') {
        const matches = searchDomains(this.searchInputEl.value);
        if (matches[0]) {
          this.selectFromSearch(matches[0]);
        }
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeSearchIndex =
        (this.activeSearchIndex + 1) % this.currentSearchResults.length;
      this.highlightActiveSearchItem();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeSearchIndex =
        (this.activeSearchIndex - 1 + this.currentSearchResults.length) %
        this.currentSearchResults.length;
      this.highlightActiveSearchItem();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen =
        this.currentSearchResults[this.activeSearchIndex] ?? this.currentSearchResults[0];
      if (chosen) {
        this.selectFromSearch(chosen);
      }
    }
  }

  private updateSearchDropdown(query: string): void {
    const matches = searchDomains(query).slice(0, 10);
    this.currentSearchResults = matches;
    this.activeSearchIndex = matches.length > 0 ? 0 : -1;

    if (matches.length === 0) {
      this.searchResultsEl.innerHTML =
        '<li class="hud-search-empty">Nenhum domínio encontrado</li>';
      this.searchResultsEl.hidden = false;
      return;
    }

    this.searchResultsEl.innerHTML = matches
      .map(
        (domain, idx) => `
          <li
            class="hud-search-item ${idx === 0 ? 'is-active' : ''}"
            role="option"
            data-domain-id="${domain.id}"
          >
            <span class="hud-search-swatch" style="background:${escapeHtml(domain.color)}"></span>
            <span class="hud-search-label">${escapeHtml(domain.name)}</span>
          </li>
        `
      )
      .join('');

    this.searchResultsEl.querySelectorAll<HTMLLIElement>('.hud-search-item').forEach((item) => {
      item.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        const id = Number(item.dataset['domainId']);
        const found = BATTLEWORLD_DOMAINS.find((d) => d.id === id);
        if (found) {
          this.selectFromSearch(found);
        }
      });
    });

    this.searchResultsEl.hidden = false;
  }

  private highlightActiveSearchItem(): void {
    const items = this.searchResultsEl.querySelectorAll<HTMLLIElement>('.hud-search-item');
    items.forEach((item, index) => {
      item.classList.toggle('is-active', index === this.activeSearchIndex);
      if (index === this.activeSearchIndex) {
        item.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  private selectFromSearch(domain: DomainInfo): void {
    this.searchInputEl.value = '';
    this.closeSearchResults();
    this.searchInputEl.blur();
    this.engine.selectDomainById(domain.id);
  }

  private closeSearchResults(): void {
    this.searchResultsEl.hidden = true;
    this.currentSearchResults = [];
    this.activeSearchIndex = -1;
  }

  private computeOpenViewportOffset(): ViewportOffsetTarget {
    if (window.innerWidth <= MOBILE_BREAKPOINT_PX) {
      return {
        rightPx: 0,
        bottomPx: Math.round(window.innerHeight * 0.46)
      };
    }
    return {
      rightPx: DESKTOP_DRAWER_WIDTH,
      bottomPx: 0
    };
  }

  private renderTooltip(payload: HoverPayload): void {
    if (!payload.domain) {
      if (this.isTooltipVisible) {
        this.isTooltipVisible = false;
        this.tooltipEl.classList.remove('is-visible');
        this.tooltipEl.setAttribute('aria-hidden', 'true');
      }
      return;
    }

    const offset = 16;
    const maxX = window.innerWidth - 240;
    const maxY = window.innerHeight - 48;
    const x = Math.min(Math.max(12, payload.clientX + offset), maxX);
    const y = Math.min(Math.max(12, payload.clientY + offset), maxY);

    this.tooltipDotEl.style.backgroundColor = payload.domain.color;
    this.tooltipNameEl.textContent = payload.domain.name;
    this.tooltipEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    if (!this.isTooltipVisible) {
      this.isTooltipVisible = true;
      this.tooltipEl.classList.add('is-visible');
      this.tooltipEl.setAttribute('aria-hidden', 'false');
    }
  }

  private renderSelection(domain: DomainInfo | null): void {
    this.currentDomain = domain;

    if (!domain) {
      this.drawerEl.classList.remove('is-open');
      this.drawerEl.setAttribute('aria-hidden', 'true');
      this.engine.setViewportOffset({ rightPx: 0, bottomPx: 0 });
      return;
    }

    this.engine.setViewportOffset(this.computeOpenViewportOffset());

    this.drawerAccentEl.style.background = `linear-gradient(90deg, ${domain.color}, rgba(56, 189, 248, 0.7))`;
    this.drawerIdEl.textContent = `DOMÍNIO #${String(domain.id).padStart(2, '0')}`;
    this.drawerCoordsEl.textContent = formatCoord(domain.lat, domain.lon);
    this.drawerTitleEl.textContent = domain.name;

    const statusTagHtml = this.buildStatusTag(domain.id);

    const highlightsHtml = domain.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const inhabitantsHtml = domain.inhabitants
      .map((name) => `<span class="hud-chip">${escapeHtml(name)}</span>`)
      .join('');

    const subRegionsHtml = domain.subRegions
      ? `
        <section class="hud-section">
          <h3 class="hud-section-label">SUB-REGIÕES OFICIAIS</h3>
          <div class="hud-subregions">
            ${domain.subRegions
              .map(
                (sub) => `
                  <article class="hud-subregion-card">
                    <div class="hud-subregion-head">
                      <strong>${escapeHtml(sub.name)}</strong>
                      <span class="hud-subregion-leader">${escapeHtml(sub.leader)}</span>
                    </div>
                    <p>${escapeHtml(sub.description)}</p>
                  </article>
                `
              )
              .join('')}
          </div>
        </section>
      `
      : '';

    this.drawerBodyEl.innerHTML = `
      ${statusTagHtml}

      <section class="hud-baron-card">
        <span class="hud-section-label">BARÃO / LÍDER GOVERNANTE</span>
        <p class="hud-baron-name">${escapeHtml(domain.baronOrLeader)}</p>
      </section>

      <section class="hud-section">
        <h3 class="hud-section-label">DOSSIÊ TERRITORIAL</h3>
        <p class="hud-summary">${escapeHtml(domain.summary)}</p>
      </section>

      <section class="hud-section">
        <h3 class="hud-section-label">PONTOS-CHAVE &amp; CURIOSIDADES</h3>
        <ul class="hud-highlights">
          ${highlightsHtml}
        </ul>
      </section>

      ${subRegionsHtml}

      <section class="hud-section">
        <h3 class="hud-section-label">HABITANTES &amp; FACÇÕES</h3>
        <div class="hud-chips">
          ${inhabitantsHtml}
        </div>
      </section>
    `;

    this.drawerBodyEl.scrollTop = 0;
    this.drawerEl.classList.add('is-open');
    this.drawerEl.setAttribute('aria-hidden', 'false');
  }

  private buildStatusTag(domainId: number): string {
    if (domainId === 19) {
      return '<div class="hud-status-banner is-imperial">★ CAPITAL IMPERIAL DE DEUS IMPERADOR DOOM</div>';
    }
    if (domainId === SHIELD_DOMAIN_ID) {
      return '<div class="hud-status-banner is-shield">⛨ MURALHA DEFENSIVA CONTINENTAL</div>';
    }
    if (SOUTHERN_QUARANTINE_IDS.includes(domainId)) {
      return '<div class="hud-status-banner is-danger">⚠ ZONA EM QUARENTENA · SUL DO ESCUDO</div>';
    }
    return '';
  }

  public dispose(): void {
    this.unsubscribeSelect();
    this.unsubscribeHover();

    this.resetBtnEl.removeEventListener('click', this.handleResetClick);
    this.closeBtnEl.removeEventListener('click', this.handleCloseClick);
    this.prevBtnEl.removeEventListener('click', this.handlePrevClick);
    this.nextBtnEl.removeEventListener('click', this.handleNextClick);

    this.searchInputEl.removeEventListener('input', this.onSearchInputBound);
    this.searchInputEl.removeEventListener('focus', this.onSearchFocusBound);
    this.searchInputEl.removeEventListener('keydown', this.onSearchKeyDownBound);

    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('resize', this.onWindowResizeBound);
    document.removeEventListener('click', this.onDocumentClickBound);

    this.root.remove();
  }
}
