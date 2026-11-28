import { GraphDomain, GraphEdge, GraphNode, ThemePalette, normalizeEdgeKind } from './types';

export interface AtlasNode {
  data: GraphNode;
  x: number; // world space [-1.2, 1.2]
  y: number;
  radius: number;
  color: string;
  degree: number;
}

export interface AtlasEdge {
  data: GraphEdge;
  kind: string;
  source: AtlasNode;
  target: AtlasNode;
}

interface ContourSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface DomainContour {
  domain: GraphDomain;
  color: string;
  cx: number;
  cy: number;
  count: number;
  levels: ContourSegment[][];
}

export class AtlasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private palette: ThemePalette;
  private nodes: AtlasNode[] = [];
  private nodeMap = new Map<string, AtlasNode>();
  private edges: AtlasEdge[] = [];
  private contours: DomainContour[] = [];
  private adj = new Map<string, Set<string>>();

  // Camera state (world -> screen: sx = cx + (wx - camX) * scale)
  private camX = 0;
  private camY = 0;
  private targetCamX = 0;
  private targetCamY = 0;
  private zoom = 1;
  private targetZoom = 1;

  private hoveredId: string | null = null;
  private selectedId: string | null = null;
  private dragging = false;
  private dragMoved = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private rafId: number | null = null;
  private dirty = true;

  private onSelect: (node: GraphNode | null) => void;
  private onHover?: (node: GraphNode | null) => void;

  constructor(
    canvas: HTMLCanvasElement,
    palette: ThemePalette,
    onSelect: (node: GraphNode | null) => void,
    onHover?: (node: GraphNode | null) => void
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;
    this.palette = palette;
    this.onSelect = onSelect;
    this.onHover = onHover;

    this._bindEvents();
    this.resize();
    this._startLoop();
  }

  public setPalette(palette: ThemePalette) {
    this.palette = palette;
    this.dirty = true;
  }

  public setData(
    nodes: AtlasNode[],
    edges: AtlasEdge[],
    domains: GraphDomain[],
    domainColorMap: Map<string, string>
  ) {
    this.nodes = nodes;
    this.edges = edges;
    this.nodeMap.clear();
    this.adj.clear();
    for (const n of nodes) {
      this.nodeMap.set(n.data.id, n);
      this.adj.set(n.data.id, new Set());
    }
    for (const e of edges) {
      this.adj.get(e.source.data.id)?.add(e.target.data.id);
      this.adj.get(e.target.data.id)?.add(e.source.data.id);
    }

    this.contours = this._computeTopographicContours(nodes, domains, domainColorMap);
    this.fitView(true);
    this.dirty = true;
  }

  public setSelected(nodeId: string | null) {
    this.selectedId = nodeId;
    this.dirty = true;
  }

  public focusNode(nodeId: string) {
    const n = this.nodeMap.get(nodeId);
    if (!n) return;
    this.selectedId = nodeId;
    this.targetCamX = n.x;
    this.targetCamY = n.y;
    this.targetZoom = Math.max(this.targetZoom, 2.6);
    this.dirty = true;
  }

  public focusDomain(domainId: string) {
    const members = this.nodes.filter(n => n.data.parent === domainId);
    if (members.length === 0) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const m of members) {
      if (m.x < minX) minX = m.x;
      if (m.x > maxX) maxX = m.x;
      if (m.y < minY) minY = m.y;
      if (m.y > maxY) maxY = m.y;
    }
    this.targetCamX = (minX + maxX) / 2;
    this.targetCamY = (minY + maxY) / 2;
    const span = Math.max(maxX - minX, maxY - minY, 0.35);
    this.targetZoom = Math.min(4.0, Math.max(1.2, 1.5 / span));
    this.dirty = true;
  }

  public fitView(instant = false) {
    if (this.nodes.length === 0) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of this.nodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const span = Math.max(maxX - minX, maxY - minY, 0.6);
    const z = Math.min(2.2, Math.max(0.65, 1.85 / span));
    this.targetCamX = cx;
    this.targetCamY = cy;
    this.targetZoom = z;
    if (instant) {
      this.camX = cx;
      this.camY = cy;
      this.zoom = z;
    }
    this.dirty = true;
  }

  public zoomBy(factor: number) {
    this.targetZoom = Math.min(8, Math.max(0.45, this.targetZoom * factor));
    this.dirty = true;
  }

  public resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(rect.width * dpr);
    this.canvas.height = Math.floor(rect.height * dpr);
    this.canvas.style.width = `${rect.width}px`;
    this.canvas.style.height = `${rect.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.dirty = true;
  }

  public destroy() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('wheel', this._onWheel);
  }

  private _worldToScreen(wx: number, wy: number): [number, number] {
    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 600;
    const scale = Math.min(w, h) * 0.4 * this.zoom;
    return [w / 2 + (wx - this.camX) * scale, h / 2 + (wy - this.camY) * scale];
  }

  private _screenToWorld(sx: number, sy: number): [number, number] {
    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 600;
    const scale = Math.min(w, h) * 0.4 * this.zoom;
    return [this.camX + (sx - w / 2) / scale, this.camY + (sy - h / 2) / scale];
  }

  private _hitTest(sx: number, sy: number): AtlasNode | null {
    let best: AtlasNode | null = null;
    let bestDist = Infinity;
    for (const n of this.nodes) {
      const [nx, ny] = this._worldToScreen(n.x, n.y);
      const hitR = Math.max(n.radius + 5, 10);
      const d = Math.hypot(sx - nx, sy - ny);
      if (d <= hitR && d < bestDist) {
        bestDist = d;
        best = n;
      }
    }
    return best;
  }

  private _bindEvents() {
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('wheel', this._onWheel, { passive: false });
  }

  private _onPointerDown = (e: PointerEvent) => {
    this.dragging = true;
    this.dragMoved = false;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.canvas.style.cursor = 'grabbing';
  };

  private _onPointerMove = (e: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (this.dragging) {
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      if (Math.hypot(dx, dy) > 2) this.dragMoved = true;
      const w = this.canvas.clientWidth || 800;
      const h = this.canvas.clientHeight || 600;
      const scale = Math.min(w, h) * 0.4 * this.zoom;
      this.camX -= dx / scale;
      this.camY -= dy / scale;
      this.targetCamX = this.camX;
      this.targetCamY = this.camY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.dirty = true;
      return;
    }

    if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
      const hit = this._hitTest(sx, sy);
      const nextId = hit ? hit.data.id : null;
      if (nextId !== this.hoveredId) {
        this.hoveredId = nextId;
        this.canvas.style.cursor = hit ? 'pointer' : 'grab';
        this.onHover?.(hit ? hit.data : null);
        this.dirty = true;
      }
    }
  };

  private _onPointerUp = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.dragging = false;
    this.canvas.style.cursor = this.hoveredId ? 'pointer' : 'grab';
    if (!this.dragMoved) {
      const rect = this.canvas.getBoundingClientRect();
      const hit = this._hitTest(e.clientX - rect.left, e.clientY - rect.top);
      this.selectedId = hit ? hit.data.id : null;
      this.onSelect(hit ? hit.data : null);
      this.dirty = true;
    }
  };

  private _onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [wxBefore, wyBefore] = this._screenToWorld(sx, sy);
    const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
    this.targetZoom = Math.min(8, Math.max(0.45, this.targetZoom * factor));
    this.zoom = this.targetZoom;
    const [wxAfter, wyAfter] = this._screenToWorld(sx, sy);
    this.camX += wxBefore - wxAfter;
    this.camY += wyBefore - wyAfter;
    this.targetCamX = this.camX;
    this.targetCamY = this.camY;
    this.dirty = true;
  };

  private _startLoop() {
    const tick = () => {
      const dx = this.targetCamX - this.camX;
      const dy = this.targetCamY - this.camY;
      const dz = this.targetZoom - this.zoom;
      if (Math.abs(dx) > 1e-4 || Math.abs(dy) > 1e-4 || Math.abs(dz) > 1e-4) {
        this.camX += dx * 0.16;
        this.camY += dy * 0.16;
        this.zoom += dz * 0.16;
        this.dirty = true;
      }
      if (this.dirty) {
        this._draw();
        this.dirty = false;
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private _draw() {
    const ctx = this.ctx;
    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 600;
    const p = this.palette;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    // 1. Subtle cartographic coordinate grid
    this._drawCartographicGrid(ctx, w, h);

    // 2. Topographic KDE contour isolines per domain
    for (const c of this.contours) {
      c.levels.forEach((segs, lvlIdx) => {
        ctx.beginPath();
        ctx.strokeStyle = c.color;
        ctx.globalAlpha = p.isDark ? 0.14 + lvlIdx * 0.08 : 0.12 + lvlIdx * 0.07;
        ctx.lineWidth = lvlIdx === 0 ? 1 : 1.35;
        for (const s of segs) {
          const [x1, y1] = this._worldToScreen(s.x1, s.y1);
          const [x2, y2] = this._worldToScreen(s.x2, s.y2);
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      });
    }
    ctx.globalAlpha = 1;

    const focusId = this.hoveredId || this.selectedId;
    const focusNeighbors = focusId ? this.adj.get(focusId) : null;

    // 3. Edges (curved lineage arcs; semantic LOD reveals more edges as you zoom or focus)
    for (const e of this.edges) {
      const isFocusedEdge =
        focusId !== null && (e.source.data.id === focusId || e.target.data.id === focusId);

      // At macro zoom without focus, keep semantic edges very subtle to preserve topographic clarity
      if (!isFocusedEdge && e.kind === 'related_to' && this.zoom < 1.35) {
        continue;
      }

      const [x1, y1] = this._worldToScreen(e.source.x, e.source.y);
      const [x2, y2] = this._worldToScreen(e.target.x, e.target.y);
      const mx = (x1 + x2) / 2 - (y2 - y1) * 0.1;
      const my = (y1 + y2) / 2 + (x2 - x1) * 0.1;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);

      if (focusId && !isFocusedEdge) {
        ctx.strokeStyle = p.dimEdge;
        ctx.lineWidth = 0.7;
        ctx.setLineDash([]);
      } else if (e.kind === 'depends_on') {
        ctx.strokeStyle = p.edgeDepends;
        ctx.lineWidth = isFocusedEdge ? 2.2 : 1.5;
        ctx.setLineDash([]);
      } else if (e.kind === 'references') {
        ctx.strokeStyle = p.edgeReferences;
        ctx.lineWidth = isFocusedEdge ? 2.0 : 1.3;
        ctx.setLineDash([4, 3]);
      } else if (e.kind === 'related_to') {
        ctx.strokeStyle = isFocusedEdge ? p.domainColors[3] : p.edgeSemantic;
        ctx.lineWidth = isFocusedEdge ? 1.5 : 0.9;
        ctx.setLineDash([2, 3]);
      } else {
        ctx.strokeStyle = isFocusedEdge ? p.techNode : p.edgeDefault;
        ctx.lineWidth = isFocusedEdge ? 1.6 : 0.9;
        ctx.setLineDash([]);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // 4. Nodes
    for (const n of this.nodes) {
      const [sx, sy] = this._worldToScreen(n.x, n.y);
      if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) continue;

      const isFocus = n.data.id === focusId;
      const isNbr = focusNeighbors?.has(n.data.id) ?? false;
      const dimmed = focusId !== null && !isFocus && !isNbr;
      const r = n.radius * Math.min(1.45, Math.max(0.85, Math.sqrt(this.zoom)));

      ctx.beginPath();
      if (n.data.type === 'tech') {
        // Diamond marker for tech hubs
        ctx.moveTo(sx, sy - r * 1.25);
        ctx.lineTo(sx + r * 1.25, sy);
        ctx.lineTo(sx, sy + r * 1.25);
        ctx.lineTo(sx - r * 1.25, sy);
        ctx.closePath();
      } else if (n.data.type === 'article') {
        // Rounded square marker for essays
        ctx.roundRect(sx - r, sy - r, r * 2, r * 2, 3);
      } else {
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
      }

      ctx.fillStyle = dimmed ? p.dimNode : n.color;
      ctx.fill();

      if (isFocus || isNbr || n.data.type === 'tech') {
        ctx.lineWidth = isFocus ? 2.5 : 1.2;
        ctx.strokeStyle = isFocus ? p.text : p.bg;
        ctx.stroke();
      }
    }

    // 5. Semantic Zoom LOD Labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Domain continent labels (strong at macro zoom, subtle watermark when zoomed in)
    for (const c of this.contours) {
      const [cx, cy] = this._worldToScreen(c.cx, c.cy);
      if (cx < -120 || cx > w + 120 || cy < -60 || cy > h + 60) continue;
      ctx.font = `700 ${this.zoom < 1.3 ? 12 : 11}px system-ui, -apple-system, sans-serif`;
      ctx.globalAlpha = focusId ? 0.25 : this.zoom < 1.6 ? 0.85 : 0.35;
      ctx.fillStyle = c.color;
      ctx.fillText(c.domain.label.toUpperCase(), cx, cy - 14);
    }
    ctx.globalAlpha = 1;

    // Node labels with simple screen-space collision avoidance
    const placedBoxes: Array<[number, number, number, number]> = [];
    const sortedForLabels = [...this.nodes].sort((a, b) => {
      if (a.data.id === focusId) return -1;
      if (b.data.id === focusId) return 1;
      if (focusNeighbors?.has(a.data.id) && !focusNeighbors?.has(b.data.id)) return -1;
      if (!focusNeighbors?.has(a.data.id) && focusNeighbors?.has(b.data.id)) return 1;
      return b.degree - a.degree;
    });

    for (const n of sortedForLabels) {
      const isFocus = n.data.id === focusId;
      const isNbr = focusNeighbors?.has(n.data.id) ?? false;
      const showByLOD =
        isFocus ||
        isNbr ||
        n.data.type === 'tech' ||
        this.zoom >= 1.9 ||
        (this.zoom >= 1.2 && n.degree >= 5);

      if (!showByLOD) continue;

      const [sx, sy] = this._worldToScreen(n.x, n.y);
      if (sx < 20 || sx > w - 20 || sy < 20 || sy > h - 20) continue;

      const label = n.data.label.length > 26 ? n.data.label.slice(0, 25) + '…' : n.data.label;
      ctx.font = `${isFocus ? '600 12px' : '500 10.5px'} system-ui, -apple-system, sans-serif`;
      const tw = ctx.measureText(label).width + 10;
      const th = 16;
      const lx = sx - tw / 2;
      const ly = sy + n.radius + 5;

      if (!isFocus) {
        const collides = placedBoxes.some(
          ([bx, by, bw, bh]) => lx < bx + bw && lx + tw > bx && ly < by + bh && ly + th > by
        );
        if (collides) continue;
      }
      placedBoxes.push([lx, ly, tw, th]);

      // Pill backing for crisp legibility
      ctx.fillStyle = p.isDark ? 'rgba(11, 17, 32, 0.82)' : 'rgba(248, 250, 252, 0.88)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, tw, th, 4);
      ctx.fill();

      ctx.fillStyle = isFocus ? p.text : p.textMuted;
      ctx.fillText(label, sx, ly + th / 2);
    }
  }

  private _drawCartographicGrid(ctx: CanvasRenderingContext2D, w: number, h: number) {
    ctx.strokeStyle = this.palette.isDark ? 'rgba(148, 163, 184, 0.06)' : 'rgba(15, 23, 42, 0.05)';
    ctx.lineWidth = 1;
    const step = 0.25;
    for (let gx = -2; gx <= 2; gx += step) {
      const [sx] = this._worldToScreen(gx, 0);
      if (sx < 0 || sx > w) continue;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, h);
      ctx.stroke();
    }
    for (let gy = -2; gy <= 2; gy += step) {
      const [, sy] = this._worldToScreen(0, gy);
      if (sy < 0 || sy > h) continue;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(w, sy);
      ctx.stroke();
    }
  }

  // Compute Gaussian KDE marching-squares contour rings per domain
  private _computeTopographicContours(
    nodes: AtlasNode[],
    domains: GraphDomain[],
    domainColorMap: Map<string, string>
  ): DomainContour[] {
    const res = 44;
    const minC = -1.35;
    const maxC = 1.35;
    const step = (maxC - minC) / res;
    const sigma = 0.22;
    const inv2Sig2 = 1 / (2 * sigma * sigma);

    const out: DomainContour[] = [];
    for (const domain of domains) {
      const pts = nodes.filter(n => n.data.parent === domain.id);
      if (pts.length === 0) continue;

      let cx = 0, cy = 0;
      for (const pt of pts) {
        cx += pt.x;
        cy += pt.y;
      }
      cx /= pts.length;
      cy /= pts.length;

      const grid: number[][] = Array.from({ length: res + 1 }, () => new Array(res + 1).fill(0));
      let maxVal = 0;
      for (let iy = 0; iy <= res; iy++) {
        const wy = minC + iy * step;
        for (let ix = 0; ix <= res; ix++) {
          const wx = minC + ix * step;
          let v = 0;
          for (const pt of pts) {
            const d2 = (wx - pt.x) ** 2 + (wy - pt.y) ** 2;
            v += Math.exp(-d2 * inv2Sig2);
          }
          grid[iy][ix] = v;
          if (v > maxVal) maxVal = v;
        }
      }
      if (maxVal <= 0) continue;

      const thresholds = [maxVal * 0.24, maxVal * 0.48, maxVal * 0.74];
      const levels = thresholds.map(th => marchingSquares(grid, res, minC, step, th));

      out.push({
        domain,
        color: domainColorMap.get(domain.id) || this.palette.domainColors[0],
        cx,
        cy,
        count: pts.length,
        levels
      });
    }
    return out;
  }
}

function marchingSquares(
  grid: number[][],
  res: number,
  minC: number,
  step: number,
  threshold: number
): ContourSegment[] {
  const segs: ContourSegment[] = [];
  const interp = (a: number, b: number, va: number, vb: number) => {
    const denom = vb - va;
    if (Math.abs(denom) < 1e-9) return (a + b) / 2;
    return a + ((threshold - va) / denom) * (b - a);
  };

  for (let iy = 0; iy < res; iy++) {
    const y0 = minC + iy * step;
    const y1 = y0 + step;
    for (let ix = 0; ix < res; ix++) {
      const x0 = minC + ix * step;
      const x1 = x0 + step;
      const v00 = grid[iy][ix];
      const v10 = grid[iy][ix + 1];
      const v11 = grid[iy + 1][ix + 1];
      const v01 = grid[iy + 1][ix];

      const crossings: Array<[number, number]> = [];
      if ((v00 >= threshold) !== (v10 >= threshold)) crossings.push([interp(x0, x1, v00, v10), y0]);
      if ((v10 >= threshold) !== (v11 >= threshold)) crossings.push([x1, interp(y0, y1, v10, v11)]);
      if ((v11 >= threshold) !== (v01 >= threshold)) crossings.push([interp(x1, x0, v11, v01), y1]);
      if ((v01 >= threshold) !== (v00 >= threshold)) crossings.push([x0, interp(y1, y0, v01, v00)]);

      if (crossings.length === 2) {
        segs.push({ x1: crossings[0][0], y1: crossings[0][1], x2: crossings[1][0], y2: crossings[1][1] });
      } else if (crossings.length === 4) {
        segs.push({ x1: crossings[0][0], y1: crossings[0][1], x2: crossings[1][0], y2: crossings[1][1] });
        segs.push({ x1: crossings[2][0], y1: crossings[2][1], x2: crossings[3][0], y2: crossings[3][1] });
      }
    }
  }
  return segs;
}
