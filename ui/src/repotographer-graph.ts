import { LitElement, html, css, PropertyValues } from 'lit';
import Graph from 'graphology';
import forceAtlas2 from 'graphology-layout-forceatlas2';
import Sigma from 'sigma';
import {
  EdgeFilterMode,
  GraphDataset,
  GraphDomain,
  GraphEdge,
  GraphNode,
  ThemePalette,
  ViewMode,
  detectThemePalette,
  normalizeEdgeKind
} from './types';
import { AtlasEdge, AtlasNode, AtlasRenderer } from './atlas-renderer';

export class RepotographerGraph extends LitElement {
  static properties = {
    dataset: { type: Object },
    activeFilter: { type: String },
    hideStandalone: { type: Boolean },
    defaultHideStandalone: { type: Boolean },
    viewMode: { type: String },
    edgeMode: { type: String },
    showLegend: { type: Boolean, state: true },
    hoveredLabel: { type: String, state: true }
  };

  static styles = css`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 580px;
      background: var(--bg-surface, #f8fafc);
      border-radius: var(--radius-3, 12px);
      overflow: hidden;
      box-sizing: border-box;
      font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    }

    .stage {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      isolation: isolate;
    }

    .stage.hidden {
      visibility: hidden;
      pointer-events: none;
    }

    .top-bar {
      position: absolute;
      top: 14px;
      left: 16px;
      right: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      pointer-events: none;
      z-index: 50;
      flex-wrap: wrap;
    }

    .pill-group {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      background: var(--bg-main, rgba(255, 255, 255, 0.92));
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 10px;
      padding: 3px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      gap: 2px;
    }

    .mode-btn {
      border: none;
      background: transparent;
      color: var(--text-muted, #64748b);
      font-size: 11.5px;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
    }

    .mode-btn:hover {
      color: var(--text-main, #0f172a);
    }

    .mode-btn.active {
      background: var(--brand-primary, #2563eb);
      color: #ffffff;
    }

    .controls-overlay {
      position: absolute;
      bottom: 16px;
      right: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 50;
    }

    .ctrl-btn {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-main, #ffffff);
      color: var(--text-main, #18181b);
      border: 1px solid var(--border-main, #e4e4e7);
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      font-size: 14px;
      font-weight: 600;
      transition: all 0.15s ease;
      user-select: none;
    }

    .ctrl-btn:hover {
      border-color: var(--brand-primary, #3b82f6);
    }

    .legend-container {
      position: absolute;
      bottom: 16px;
      left: 16px;
      z-index: 50;
    }

    .legend-toggle-btn {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 10px;
      background: var(--bg-main, #ffffff);
      color: var(--text-muted, #64748b);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 8px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    }

    .legend-popover {
      position: absolute;
      bottom: 38px;
      left: 0;
      background: var(--bg-main, #ffffff);
      border: 1px solid var(--border-main, #e2e8f0);
      border-radius: 10px;
      padding: 10px 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
      display: flex;
      flex-direction: column;
      gap: 6px;
      width: 195px;
      font-size: 11px;
      color: var(--text-main, #0f172a);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .swatch-line {
      width: 16px;
      height: 2px;
      flex-shrink: 0;
    }

    .hover-pill {
      position: absolute;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.88);
      color: #f8fafc;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 500;
      pointer-events: none;
      z-index: 20;
      white-space: nowrap;
      max-width: 70%;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;

  // Shadow HTMLElement.dataset for backwards compatibility with ghc-concept-graph consumers
  declare dataset: any;
  private get _data(): GraphDataset | null {
    return (this.dataset as GraphDataset) || null;
  }
  activeFilter = 'all';
  hideStandalone = false;
  defaultHideStandalone = false;
  viewMode: ViewMode = 'atlas';
  edgeMode: EdgeFilterMode = 'all';
  showLegend = false;
  hoveredLabel = '';

  private sigma: Sigma | null = null;
  private graph: Graph | null = null;
  private atlas: AtlasRenderer | null = null;
  private palette: ThemePalette = detectThemePalette(this);
  private domainColorMap = new Map<string, string>();
  private nodeById = new Map<string, GraphNode>();
  private visibleEdges: GraphEdge[] = [];
  private selectedNodeId: string | null = null;
  private hoveredNodeId: string | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;

  firstUpdated() {
    this.palette = detectThemePalette(this);
    this._setupObservers();
    if (this.dataset) {
      this._rebuild();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._destroyRenderers();
    this.resizeObserver?.disconnect();
    this.themeObserver?.disconnect();
  }

  updated(changed: PropertyValues) {
    if (
      changed.has('dataset') ||
      changed.has('activeFilter') ||
      changed.has('hideStandalone') ||
      changed.has('edgeMode')
    ) {
      this._rebuild();
    } else if (changed.has('viewMode')) {
      this._syncActiveView();
    }
  }

  // --- Public API (100% compatible with concept-graph-init.js) ---

  public applyFilter(tag: string) {
    this.activeFilter = tag || 'all';
  }

  public setHideStandalone(hide: boolean) {
    this.hideStandalone = !!hide;
  }

  public setViewMode(mode: ViewMode) {
    if (mode !== 'network' && mode !== 'atlas') return;
    this.viewMode = mode;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('view', mode);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore in sandboxed/file:// contexts
    }
  }

  public setEdgeMode(mode: EdgeFilterMode) {
    this.edgeMode = mode;
  }

  public fitView() {
    if (this.viewMode === 'network' && this.sigma) {
      this.sigma.getCamera().animatedReset({ duration: 350 });
    } else if (this.atlas) {
      this.atlas.fitView();
    }
  }

  public zoomIn() {
    if (this.viewMode === 'network' && this.sigma) {
      this.sigma.getCamera().animatedZoom({ factor: 1.35, duration: 220 });
    } else if (this.atlas) {
      this.atlas.zoomBy(1.35);
    }
  }

  public zoomOut() {
    if (this.viewMode === 'network' && this.sigma) {
      this.sigma.getCamera().animatedUnzoom({ factor: 1.35, duration: 220 });
    } else if (this.atlas) {
      this.atlas.zoomBy(1 / 1.35);
    }
  }

  public clearSelection() {
    this.selectedNodeId = null;
    this.atlas?.setSelected(null);
    this.sigma?.refresh();
  }

  public focusNode(nodeId: string) {
    const node = this.nodeById.get(nodeId);
    if (!node) return;
    this.selectedNodeId = nodeId;
    if (this.viewMode === 'network' && this.sigma && this.graph?.hasNode(nodeId)) {
      const display = this.sigma.getNodeDisplayData(nodeId);
      if (display) {
        this.sigma.getCamera().animate({ x: display.x, y: display.y, ratio: 0.35 }, { duration: 400 });
      }
      this.sigma.refresh();
    } else if (this.atlas) {
      this.atlas.focusNode(nodeId);
    }
    this._emitSelect(node);
  }

  public focusDomain(domainId: string) {
    if (this.viewMode === 'atlas' && this.atlas) {
      this.atlas.focusDomain(domainId);
      return;
    }
    if (!this.sigma || !this.graph) return;
    let sumX = 0, sumY = 0, count = 0;
    this.graph.forEachNode((id, attrs) => {
      if (attrs.nodeData?.parent === domainId) {
        const d = this.sigma?.getNodeDisplayData(id);
        if (d) {
          sumX += d.x;
          sumY += d.y;
          count++;
        }
      }
    });
    if (count > 0) {
      this.sigma.getCamera().animate({ x: sumX / count, y: sumY / count, ratio: 0.5 }, { duration: 400 });
    }
  }

  public getConnectedNeighbors(nodeId: string): GraphNode[] {
    const nbrIds = new Set<string>();
    for (const e of this.visibleEdges) {
      if (e.source === nodeId) nbrIds.add(e.target);
      else if (e.target === nodeId) nbrIds.add(e.source);
    }
    const out: GraphNode[] = [];
    for (const id of nbrIds) {
      const n = this.nodeById.get(id);
      if (n) out.push(n);
    }
    return out;
  }

  public getSearchIndex() {
    const domains = (this._data?.domains || []).map(d => ({
      id: d.id,
      label: d.label,
      desc: d.blurb || ''
    }));
    const techHubs: Array<{ id: string; label: string; desc: string }> = [];
    const items: Array<{ id: string; label: string; desc: string; type: string; stack: string[] }> = [];
    for (const n of this.nodeById.values()) {
      if (n.type === 'tech') {
        techHubs.push({ id: n.id, label: n.label, desc: (n.stack || []).join(', ') });
      } else {
        items.push({
          id: n.id,
          label: n.label,
          desc: n.desc || '',
          type: n.type,
          stack: n.stack || []
        });
      }
    }
    return { items, domains, techHubs };
  }

  public resetView() {
    this.activeFilter = 'all';
    this.hideStandalone = this.defaultHideStandalone;
    this.selectedNodeId = null;
    this.fitView();
    this.dispatchEvent(
      new CustomEvent('view-reset', {
        detail: { hideStandalone: this.hideStandalone },
        bubbles: true,
        composed: true
      })
    );
  }

  public refreshBounds() {
    this.sigma?.resize();
    this.atlas?.resize();
  }

  // --- Internal Pipeline ---

  private _setupObservers() {
    this.resizeObserver = new ResizeObserver(() => this.refreshBounds());
    this.resizeObserver.observe(this);

    this.themeObserver = new MutationObserver(() => {
      this.palette = detectThemePalette(this);
      this.atlas?.setPalette(this.palette);
      this._rebuild();
    });
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class']
    });

    // Respect ?view=atlas|network on initial load
    try {
      const v = new URLSearchParams(window.location.search).get('view');
      if (v === 'atlas' || v === 'network') this.viewMode = v;
    } catch {
      // ignore
    }
  }

  private _destroyRenderers() {
    if (this.sigma) {
      this.sigma.kill();
      this.sigma = null;
    }
    if (this.atlas) {
      this.atlas.destroy();
      this.atlas = null;
    }
  }

  private _rebuild() {
    const data = this._data;
    if (!data) return;
    const sigmaHost = this.shadowRoot?.querySelector<HTMLElement>('#sigma-stage');
    const atlasCanvas = this.shadowRoot?.querySelector<HTMLCanvasElement>('#atlas-canvas');
    if (!sigmaHost || !atlasCanvas) return;

    this.palette = detectThemePalette(this);
    const domains: GraphDomain[] = data.domains || [];
    this.domainColorMap.clear();
    domains.forEach((d, idx) => {
      this.domainColorMap.set(d.id, this.palette.domainColors[idx % this.palette.domainColors.length]);
    });

    const rawNodes: GraphNode[] = (data.nodes || []).filter(n => n.status !== 'draft');
    const rawEdges: GraphEdge[] = data.edges || [];

    // Filter edges by edgeMode
    const modeEdges = rawEdges.filter(e => {
      const k = normalizeEdgeKind(e);
      if (this.edgeMode === 'structural') return k !== 'related_to';
      if (this.edgeMode === 'semantic') return k === 'related_to' || k === 'depends_on' || k === 'references';
      return true;
    });

    // Compute degree on modeEdges
    const degreeMap = new Map<string, number>();
    for (const e of modeEdges) {
      degreeMap.set(e.source, (degreeMap.get(e.source) || 0) + 1);
      degreeMap.set(e.target, (degreeMap.get(e.target) || 0) + 1);
    }

    // Filter nodes by activeFilter & hideStandalone
    const filteredNodes = rawNodes.filter(n => {
      if (this.hideStandalone && n.type !== 'tech' && (degreeMap.get(n.id) || 0) === 0 && n.connectivity !== 'connected') {
        return false;
      }
      if (this.activeFilter !== 'all') {
        const stack = (n.stack || []).map(s => s.toLowerCase());
        return stack.includes(this.activeFilter.toLowerCase());
      }
      return true;
    });

    this.nodeById.clear();
    for (const n of filteredNodes) this.nodeById.set(n.id, n);

    this.visibleEdges = modeEdges.filter(e => this.nodeById.has(e.source) && this.nodeById.has(e.target));

    // Recompute degree on visibleEdges
    const visDeg = new Map<string, number>();
    for (const e of this.visibleEdges) {
      visDeg.set(e.source, (visDeg.get(e.source) || 0) + 1);
      visDeg.set(e.target, (visDeg.get(e.target) || 0) + 1);
    }

    // Compute deterministic 2D coordinates (preferring pre-computed PCA x,y)
    const domainCenters = new Map<string, [number, number]>();
    domains.forEach((d, idx) => {
      const angle = (idx / Math.max(domains.length, 1)) * Math.PI * 2 - Math.PI / 2;
      domainCenters.set(d.id, [Math.cos(angle) * 0.65, Math.sin(angle) * 0.65]);
    });

    const posMap = new Map<string, [number, number]>();
    // Pass 1: nodes with pre-computed PCA (x,y)
    for (const n of filteredNodes) {
      if (typeof n.x === 'number' && typeof n.y === 'number') {
        posMap.set(n.id, [n.x, n.y]);
      }
    }
    // Pass 2: nodes without (x,y) -> centroid of positioned neighbors or domain sector
    filteredNodes.forEach((n, idx) => {
      if (posMap.has(n.id)) return;
      let sx = 0, sy = 0, cnt = 0;
      for (const e of this.visibleEdges) {
        const other = e.source === n.id ? e.target : e.target === n.id ? e.source : null;
        if (other && posMap.has(other)) {
          const [ox, oy] = posMap.get(other)!;
          sx += ox;
          sy += oy;
          cnt++;
        }
      }
      if (cnt > 0) {
        const jitterA = ((idx * 137.5) % 360) * (Math.PI / 180);
        posMap.set(n.id, [sx / cnt + Math.cos(jitterA) * 0.08, sy / cnt + Math.sin(jitterA) * 0.08]);
      } else {
        const [dcx, dcy] = domainCenters.get(n.parent || '') || [0, 0];
        const angle = ((idx * 137.508) % 360) * (Math.PI / 180);
        const rad = 0.12 + ((idx % 7) / 7) * 0.28;
        posMap.set(n.id, [dcx + Math.cos(angle) * rad, dcy + Math.sin(angle) * rad]);
      }
    });

    // Build Graphology instance for Sigma.js v3 WebGL2
    const g = new Graph({ multi: false, allowSelfLoops: false });
    for (const n of filteredNodes) {
      const deg = visDeg.get(n.id) || 0;
      const [px, py] = posMap.get(n.id) || [0, 0];
      const color = this._nodeColor(n);
      const size =
        n.type === 'tech'
          ? Math.min(18, 9 + Math.sqrt(deg) * 1.4)
          : Math.min(13, 4.5 + Math.sqrt(deg) * 1.2 + Math.min(3, (n.stars || 0) * 0.15));

      g.addNode(n.id, {
        label: n.label,
        x: px * 100,
        y: py * 100,
        size,
        color,
        nodeData: n
      });
    }

    for (const e of this.visibleEdges) {
      if (e.source === e.target || g.hasEdge(e.source, e.target)) continue;
      const kind = normalizeEdgeKind(e);
      const color =
        kind === 'depends_on'
          ? this.palette.edgeDepends
          : kind === 'references'
            ? this.palette.edgeReferences
            : kind === 'related_to'
              ? this.palette.edgeSemantic
              : this.palette.edgeDefault;
      const size = kind === 'depends_on' ? 2.2 : kind === 'references' ? 1.8 : 0.8;
      g.addEdge(e.source, e.target, {
        color,
        size,
        kind,
        edgeData: e
      });
    }

    // Refine Network layout quickly with ForceAtlas2 (seeded from PCA/domain positions)
    if (g.order > 1 && g.size > 0) {
      const settings = forceAtlas2.inferSettings(g);
      forceAtlas2.assign(g, {
        iterations: 60,
        settings: {
          ...settings,
          gravity: 0.8,
          scalingRatio: 4,
          barnesHutOptimize: g.order > 100
        }
      });
    }

    this.graph = g;

    // Mount / Remount Sigma.js v3 WebGL2 renderer
    if (this.sigma) {
      this.sigma.kill();
      this.sigma = null;
    }
    this.sigma = new Sigma(g, sigmaHost, {
      renderEdgeLabels: false,
      labelColor: { color: this.palette.text },
      labelDensity: 0.12,
      labelGridCellSize: 70,
      labelRenderedSizeThreshold: 6,
      defaultEdgeType: 'line',
      zIndex: true,
      nodeReducer: (node, data) => {
        const focus = this.hoveredNodeId || this.selectedNodeId;
        if (!focus) return data;
        if (node === focus || g.areNeighbors(node, focus)) {
          return { ...data, highlighted: node === focus, zIndex: 2 };
        }
        return { ...data, color: this.palette.dimNode, label: '', zIndex: 0 };
      },
      edgeReducer: (edge, data) => {
        const focus = this.hoveredNodeId || this.selectedNodeId;
        if (!focus) return data;
        if (g.hasExtremity(edge, focus)) {
          return { ...data, size: Math.max(data.size || 1, 2), zIndex: 2 };
        }
        return { ...data, hidden: true };
      }
    });

    this.sigma.on('clickNode', ({ node }) => {
      this.selectedNodeId = node;
      this.atlas?.setSelected(node);
      this.sigma?.refresh();
      const nd = this.nodeById.get(node);
      if (nd) this._emitSelect(nd);
    });

    this.sigma.on('clickStage', () => {
      this.selectedNodeId = null;
      this.atlas?.setSelected(null);
      this.sigma?.refresh();
      this._emitDeselect();
    });

    this.sigma.on('enterNode', ({ node }) => {
      this.hoveredNodeId = node;
      const nd = this.nodeById.get(node);
      this.hoveredLabel = nd ? `${nd.label}${nd.desc ? ' · ' + nd.desc : ''}` : '';
      this.sigma?.refresh();
    });

    this.sigma.on('leaveNode', () => {
      this.hoveredNodeId = null;
      this.hoveredLabel = '';
      this.sigma?.refresh();
    });

    // Mount / Update Topographic Atlas renderer
    if (!this.atlas) {
      this.atlas = new AtlasRenderer(
        atlasCanvas,
        this.palette,
        node => {
          this.selectedNodeId = node ? node.id : null;
          this.sigma?.refresh();
          if (node) this._emitSelect(node);
          else this._emitDeselect();
        },
        node => {
          this.hoveredLabel = node ? `${node.label}${node.desc ? ' · ' + node.desc : ''}` : '';
        }
      );
    } else {
      this.atlas.setPalette(this.palette);
    }

    const atlasNodeMap = new Map<string, AtlasNode>();
    const atlasNodes: AtlasNode[] = filteredNodes.map(n => {
      const deg = visDeg.get(n.id) || 0;
      const [px, py] = posMap.get(n.id) || [0, 0];
      const an: AtlasNode = {
        data: n,
        x: px,
        y: py,
        radius: n.type === 'tech' ? 8 : Math.min(9.5, 4 + Math.sqrt(deg) * 0.9),
        color: this._nodeColor(n),
        degree: deg
      };
      atlasNodeMap.set(n.id, an);
      return an;
    });

    const atlasEdges: AtlasEdge[] = [];
    for (const e of this.visibleEdges) {
      const s = atlasNodeMap.get(e.source);
      const t = atlasNodeMap.get(e.target);
      if (s && t) {
        atlasEdges.push({ data: e, kind: normalizeEdgeKind(e), source: s, target: t });
      }
    }

    this.atlas.setData(atlasNodes, atlasEdges, domains, this.domainColorMap);
    this._syncActiveView();
  }

  private _nodeColor(n: GraphNode): string {
    if (n.type === 'tech') return this.palette.techNode;
    if (n.parent && this.domainColorMap.has(n.parent)) {
      return this.domainColorMap.get(n.parent)!;
    }
    if (n.type === 'article') return this.palette.articleNode;
    return this.palette.standaloneNode;
  }

  private _syncActiveView() {
    requestAnimationFrame(() => {
      this.refreshBounds();
    });
  }

  private _emitSelect(node: GraphNode) {
    this.dispatchEvent(
      new CustomEvent('node-selected', { detail: node, bubbles: true, composed: true })
    );
  }

  private _emitDeselect() {
    this.dispatchEvent(new CustomEvent('node-deselected', { bubbles: true, composed: true }));
  }

  render() {
    return html`
      <div id="sigma-stage" class="stage ${this.viewMode !== 'network' ? 'hidden' : ''}"></div>
      <div class="stage ${this.viewMode !== 'atlas' ? 'hidden' : ''}">
        <canvas id="atlas-canvas" style="width:100%;height:100%;display:block;cursor:grab;"></canvas>
      </div>

      <div class="top-bar">
        <div class="pill-group" role="tablist" aria-label="Graph Visualization Mode">
          <button
            class="mode-btn ${this.viewMode === 'atlas' ? 'active' : ''}"
            @click=${() => this.setViewMode('atlas')}
            title="Semantic 2D Topographic Atlas with KDE Domain Contours"
          >
            <span>🗺️ Topographic Atlas</span>
          </button>
          <button
            class="mode-btn ${this.viewMode === 'network' ? 'active' : ''}"
            @click=${() => this.setViewMode('network')}
            title="GPU-accelerated WebGL2 ForceAtlas2 Network (Sigma.js v3)"
          >
            <span>🕸️ Network</span>
          </button>
        </div>

        <div class="pill-group" role="group" aria-label="Edge Layer Filter">
          <button
            class="mode-btn ${this.edgeMode === 'all' ? 'active' : ''}"
            @click=${() => this.setEdgeMode('all')}
          >All Links</button>
          <button
            class="mode-btn ${this.edgeMode === 'structural' ? 'active' : ''}"
            @click=${() => this.setEdgeMode('structural')}
          >Deps & Tech</button>
          <button
            class="mode-btn ${this.edgeMode === 'semantic' ? 'active' : ''}"
            @click=${() => this.setEdgeMode('semantic')}
          >Semantic</button>
        </div>
      </div>

      ${this.hoveredLabel ? html`<div class="hover-pill">${this.hoveredLabel}</div>` : ''}

      <div class="legend-container">
        ${this.showLegend
          ? html`
              <div class="legend-popover">
                <div class="legend-item"><span class="swatch" style="background:#38bdf8;border-radius:2px;transform:rotate(45deg)"></span> Tech Hub</div>
                <div class="legend-item"><span class="swatch" style="background:#2563eb"></span> Repository (by Domain)</div>
                <div class="legend-item"><span class="swatch" style="background:#d97706;border-radius:3px"></span> Article / Essay</div>
                <div class="legend-item"><span class="swatch-line" style="background:#059669"></span> Manifest Dependency</div>
                <div class="legend-item"><span class="swatch-line" style="background:#d97706"></span> Article → Repo Link</div>
                <div class="legend-item"><span class="swatch-line" style="background:#7c3aed"></span> Semantic Similarity</div>
              </div>
            `
          : ''}
        <button class="legend-toggle-btn" @click=${() => (this.showLegend = !this.showLegend)}>
          <span>${this.showLegend ? '✕ Legend' : 'ⓘ Legend'}</span>
        </button>
      </div>

      <div class="controls-overlay">
        <button class="ctrl-btn" title="Zoom In" @click=${() => this.zoomIn()}>+</button>
        <button class="ctrl-btn" title="Zoom Out" @click=${() => this.zoomOut()}>−</button>
        <button class="ctrl-btn" title="Fit to View" @click=${() => this.fitView()}>⊡</button>
        <button class="ctrl-btn" title="Reset Filters" @click=${() => this.resetView()}>↺</button>
      </div>
    `;
  }
}

if (!customElements.get('repotographer-graph')) {
  customElements.define('repotographer-graph', RepotographerGraph);
}
if (!customElements.get('ghc-concept-graph')) {
  customElements.define('ghc-concept-graph', class extends RepotographerGraph {});
}
