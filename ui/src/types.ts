export type ViewMode = 'network' | 'atlas';
export type EdgeFilterMode = 'all' | 'structural' | 'semantic';

export interface GraphDomain {
  id: string;
  label: string;
  blurb: string;
}

export interface GraphTech {
  id: string;
  label: string;
  kind?: string;
  stack?: string[];
}

export interface GraphNode {
  id: string;
  label: string;
  parent?: string;
  type: 'repo' | 'article' | 'tech' | string;
  kind?: string;
  url?: string;
  homepage?: string;
  desc?: string;
  stars?: number;
  language?: string;
  topics?: string[];
  stack?: string[];
  status?: string;
  draft?: boolean;
  date?: string;
  pushedAt?: string;
  articleType?: string;
  connectivity?: 'connected' | 'standalone' | 'bare' | string;
  linkedApp?: string;
  linkedArticle?: string;
  linkedRepo?: string;
  x?: number;
  y?: number;
  domains?: string[];
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  kind?: 'implements' | 'depends_on' | 'references' | 'related_to' | string;
  weight?: number;
}

export interface GraphDataset {
  generated?: string;
  topic?: string;
  account?: string;
  domains?: GraphDomain[];
  tech?: GraphTech[];
  nodes?: GraphNode[];
  edges?: GraphEdge[];
  stats?: Record<string, number>;
}

export interface ThemePalette {
  isDark: boolean;
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  techNode: string;
  articleNode: string;
  standaloneNode: string;
  edgeDefault: string;
  edgeDepends: string;
  edgeReferences: string;
  edgeSemantic: string;
  dimNode: string;
  dimEdge: string;
  domainColors: string[];
}

const DOMAIN_COLORS_LIGHT = [
  '#2563eb', // blue
  '#059669', // emerald
  '#d97706', // amber
  '#7c3aed', // violet
  '#e11d48', // rose
  '#0891b2', // cyan
  '#4f46e5', // indigo
  '#65a30d', // lime
  '#ea580c', // orange
  '#0d9488'  // teal
];

const DOMAIN_COLORS_DARK = [
  '#38bdf8', // sky
  '#34d399', // emerald
  '#fbbf24', // amber
  '#a78bfa', // violet
  '#fb7185', // rose
  '#22d3ee', // cyan
  '#818cf8', // indigo
  '#a3e635', // lime
  '#fb923c', // orange
  '#2dd4bf'  // teal
];

export function detectThemePalette(host: HTMLElement): ThemePalette {
  const root = document.documentElement;
  const body = document.body;
  const attrTheme = root.getAttribute('data-theme') || body?.getAttribute('data-theme') || '';
  const hasDarkClass = root.classList.contains('dark') || body?.classList.contains('dark');
  let isDark = attrTheme === 'dark' || hasDarkClass;

  if (!attrTheme && !hasDarkClass) {
    const bgStr = getComputedStyle(host).backgroundColor;
    const rgb = bgStr.match(/\d+/g)?.map(Number);
    if (rgb && rgb.length >= 3) {
      const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
      isDark = lum < 0.45;
    } else {
      isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }
  }

  return isDark
    ? {
        isDark: true,
        bg: '#0b1120',
        surface: '#111827',
        text: '#f8fafc',
        textMuted: '#94a3b8',
        border: '#1e293b',
        techNode: '#38bdf8',
        articleNode: '#fbbf24',
        standaloneNode: '#64748b',
        edgeDefault: 'rgba(148, 163, 184, 0.24)',
        edgeDepends: '#34d399',
        edgeReferences: '#fbbf24',
        edgeSemantic: 'rgba(167, 139, 250, 0.22)',
        dimNode: 'rgba(51, 65, 85, 0.35)',
        dimEdge: 'rgba(30, 41, 59, 0.14)',
        domainColors: DOMAIN_COLORS_DARK
      }
    : {
        isDark: false,
        bg: '#f8fafc',
        surface: '#ffffff',
        text: '#0f172a',
        textMuted: '#64748b',
        border: '#e2e8f0',
        techNode: '#0284c7',
        articleNode: '#d97706',
        standaloneNode: '#94a3b8',
        edgeDefault: 'rgba(100, 116, 139, 0.22)',
        edgeDepends: '#059669',
        edgeReferences: '#d97706',
        edgeSemantic: 'rgba(124, 58, 237, 0.18)',
        dimNode: 'rgba(203, 213, 225, 0.55)',
        dimEdge: 'rgba(203, 213, 225, 0.15)',
        domainColors: DOMAIN_COLORS_LIGHT
      };
}

export function normalizeEdgeKind(e: GraphEdge): string {
  if (e.kind) return e.kind;
  if (e.label === 'depends on') return 'depends_on';
  if (e.label === 'references project') return 'references';
  if (e.label === 'related to') return 'related_to';
  return 'implements';
}
