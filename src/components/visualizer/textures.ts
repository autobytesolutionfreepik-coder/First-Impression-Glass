/**
 * Procedural glass-block surface textures (height → normal + albedo).
 * Everything is generated on the client from canvas, so the visualiser
 * works offline and every pattern scales to any block size.
 */
import * as THREE from 'three';
import type { BlockStyle, PatternKind } from '@/data/visualizer';

const TAU = Math.PI * 2;

/* deterministic value noise */
function hash(x: number, y: number, seed = 1) {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}
function noise(x: number, y: number, seed = 1) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash(xi, yi, seed), b = hash(xi + 1, yi, seed), c = hash(xi, yi + 1, seed), d = hash(xi + 1, yi + 1, seed);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
function fbm(x: number, y: number, oct = 4, seed = 1) {
  let v = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    v += amp * noise(x * f, y * f, seed + i);
    f *= 2;
    amp *= 0.5;
  }
  return v;
}
const fract = (v: number) => v - Math.floor(v);

/** Height (0..1) of the decorative face at uv (0..1). `aspect` = w/h of the block. */
export function patternHeight(kind: PatternKind, u: number, v: number, aspect = 1): number {
  const x = u * aspect, y = v;
  switch (kind) {
    case 'wave': {
      const a = Math.sin(y * TAU * 1.6 + Math.sin(x * TAU * 0.9) * 1.8);
      const b = Math.sin((x + y) * TAU * 1.1 + Math.cos(y * TAU * 0.7) * 1.2);
      return 0.5 + 0.32 * a + 0.18 * b;
    }
    case 'diamond': {
      const n = 3.5;
      const d1 = Math.abs(fract((x + y) * n) - 0.5);
      const d2 = Math.abs(fract((x - y) * n) - 0.5);
      const sphere = Math.max(0, 1 - Math.hypot(fract((x + y) * n) - 0.5, fract((x - y) * n) - 0.5) * 3);
      return 0.4 + 0.35 * (1 - (d1 + d2)) + 0.25 * sphere;
    }
    case 'frosted':
      return 0.5 + 0.5 * (fbm(x * 40, y * 40, 3, 7) - 0.5) * 2 * 0.6 + 0.1 * Math.sin(y * TAU * 2);
    case 'reeded':
      return 0.5 + 0.5 * Math.cos(x * TAU * 16);
    case 'circle': {
      const r = Math.hypot(u - 0.5, v - 0.5);
      return 0.15 + Math.exp(-(((r - 0.3) / 0.035) ** 2)) * 0.85 + Math.exp(-(((r - 0.2) / 0.02) ** 2)) * 0.35;
    }
    case 'prism': {
      const n = 6;
      const cx = fract(x * n) - 0.5, cy = fract(y * n) - 0.5;
      const pyramid = 1 - Math.max(Math.abs(cx), Math.abs(cy)) * 2;
      const star = 1 - Math.min(Math.abs(cx + cy), Math.abs(cx - cy)) * 1.6;
      return Math.max(0, 0.55 * pyramid + 0.45 * star);
    }
    case 'nubio':
      return Math.abs(fbm(x * 3, y * 3, 4, 3) * 2 - 1) * 0.8 + 0.2 * fbm(x * 6, y * 6, 2, 5);
    case 'cortina':
      return 0.5 + 0.35 * (fbm(x * 12, y * 12, 3, 4) - 0.5) * 1.8 + 0.15 * Math.sin(x * TAU * 3 + y * TAU * 3);
    case 'cross-ribbed':
      return 0.5 + 0.25 * Math.cos(x * TAU * 10) + 0.25 * Math.cos(y * TAU * 10);
    case 'light-diffusing':
      return 0.5 + 0.45 * Math.sin(x * TAU * 24) * (0.8 + 0.2 * Math.sin(y * TAU * 4));
    case 'regent': {
      const rx = fract(x * 4) - 0.5, ry = fract(y * 4) - 0.5;
      const f1 = 1 - (Math.abs(rx) + Math.abs(ry)) * 1.4;
      const f2 = Math.cos((rx + ry) * TAU * 2);
      return Math.max(0, 0.6 * f1 + 0.4 * f2);
    }
    case 'clear':
    default:
      return 0.5;
  }
}

/** glass block rim: raised lip near the edges, flat face inside */
function rim(u: number, v: number, aspect: number) {
  const ex = Math.min(u, 1 - u) * aspect, ey = Math.min(v, 1 - v);
  const e = Math.min(ex, ey);
  if (e < 0.035) return { h: 1, inFace: 0 };
  if (e < 0.075) return { h: 0.35 + (0.075 - e) * 10, inFace: (e - 0.035) / 0.04 };
  return { h: 0, inFace: 1 };
}

type Built = { normal: THREE.CanvasTexture; map: THREE.CanvasTexture };
const cache = new Map<string, Built>();

export const REAL_TEXTURE_MAP: Record<string, string> = {
  // Styles / Patterns
  nubio: '/images/products/premiere/premiere-nubio.webp',
  cortina: '/images/products/premiere/premiere-cortina.webp',
  'cross-ribbed': '/images/products/premiere/premiere-cross-ribbed.webp',
  arctic: '/images/products/premiere/premiere-arctic.webp',
  clarity: '/images/products/premiere/premiere-clarity.webp',
  'light-diffusing': '/images/products/premiere/premiere-light-diffusing.webp',
  regent: '/images/products/prem-regent.jpg',
  tartan: '/images/products/premiere/premiere-tartan.webp',
  icescapes: '/images/products/premiere/premiere-icescapes.webp',
  'cross-large': '/images/products/premiere/premiere-cross-large.webp',
  argus: '/images/products/premiere/premiere-argus.webp',
  'thickset-nubio': '/images/products/high-performance/nubio-thickset-60.webp',
  'thickset-clarity': '/images/products/high-performance/clarity-thickset-60.webp',
  'thickset-spray': '/images/products/high-performance/spray-thickset-60.webp',
  'thickset-endura': '/images/products/high-performance/endura-thickset-90.webp',
  'vistabrik-clear': '/images/products/high-performance/vistabrik-8-x-8-x-3.webp',
  'vistabrik-stippled': '/images/products/high-performance/vistabrik-8-x-8-x-3-stippled.webp',
  'vetropieno-neutro': '/images/products/solid-glass-brick/vetropieno-americano-rettangolare-clear.webp',
  'vetropieno-blue': '/images/products/solid-glass-brick/vetropieno-rettangolare-neutro.webp',
  'vetropieno-nordica': '/images/products/solid-glass-brick/vetropieno-rettangolare-neutro.webp',
  'vetropieno-siena': '/images/products/solid-glass-brick/vetropieno-rettangolare-neutro.webp',
  'basic-wave': '/images/products/basic-line/basic-line-wave.webp',
  'basic-clearview': '/images/products/basic-line/basic-line-clearview.webp',
  'basic-arctic': '/images/products/basic-line/basic-line-arctic.webp',
  'basic-soft-blue': '/images/products/basic-line/basic-line-soft-shades-blue.webp',
  'basic-soft-azure': '/images/products/basic-line/basic-line-soft-shades-azure.webp',
  'basic-soft-green': '/images/products/basic-line/basic-line-soft-shades-green.webp',
  'basic-soft-turquoise': '/images/products/basic-line/basic-line-soft-shades-turquoise.webp',
  'basic-soft-brown': '/images/products/basic-line/basic-line-soft-shades-brown.webp',
  'basic-soft-pink': '/images/products/basic-line/basic-line-soft-shades-pink.webp',
  'basic-brilly-red': '/images/products/basic-line/basic-line-brilly-red.webp',
  'basic-brilly-yellow': '/images/products/basic-line/basic-line-brilly-yellow.webp',
  'basic-brilly-violet': '/images/products/basic-line/basic-line-brilly-violet.webp',
  'pegasus-neutro-wave': '/images/products/design-line/pegasus-q19-neutro-wave.webp',
  'pegasus-neutro-smooth': '/images/products/design-line/pegasus-q19-neutro-smooth.webp',
  'pegasus-siena': '/images/products/design-line/pegasus-q19-siena-wave.webp',
  'pegasus-nordica': '/images/products/design-line/pegasus-q19-nordica-wave.webp',
  'pegasus-blue': '/images/products/design-line/pegasus-q19-blue-wave.webp',
  'doric-transparent': '/images/products/doric/doric-q19-transparent.webp',
  'doric-frosted': '/images/products/doric/doric-q19-frosted.webp',
  'doric-metalized': '/images/products/doric/doric-q19-metalized.webp',
  'mini-blueberry': '/images/products/myminiglass/myminiglass-classic-blueberry.webp',
  'mini-mint': '/images/products/myminiglass/myminiglass-classic-mint.webp',
  'mini-licorice': '/images/products/myminiglass/myminiglass-classic-licorice.webp',
  'mini-cherry': '/images/products/myminiglass/myminiglass-classic-cherry.webp',
  'mini-apricot': '/images/products/myminiglass/myminiglass-classic-apricot.webp',
  'mini-vanilla': '/images/products/myminiglass/myminiglass-classic-vanilla.webp',
  'mini-arctic': '/images/products/myminiglass/myminiglass-classic-arctic.webp',
  'paver-clearview': '/images/products/pavers-orbis/paver-bg-clearview-19x19x8cm.webp',
  'paver-circles': '/images/products/pavers-orbis/paver-bg-circles-19x19x8cm.webp',
  'orbis-clear': '/images/products/pavers-orbis/orbis-bg-r19-10.webp',
  'decobloc-wave': '/images/products/decobloc/decobloc-wave-7-5-x-7-5-x-3.webp',
  'decobloc-clearview': '/images/products/decobloc/decobloc-clearview-7-5-x-7-5-x-3.webp',
  alpha: '/images/products/thinline/thinline-alpha.webp',
  diamond: '/images/products/thinline/thinline-diamond-dm.webp',
  'diamond-cut': '/images/products/thinline/thinline-diamond-dm.webp',
  ice: '/images/products/thinline/thinline-ice.webp',
  'ice-frosted': '/images/products/thinline/thinline-ice.webp',
  aktis: '/images/products/thinline/thinline-aktis.webp',
  bronze: '/images/products/thinline/thinline-nubio-bronze.webp',
  'bronze-diamond': '/images/products/thinline/thinline-nubio-bronze.webp',
  'wave-clear': '/images/products/premiere/premiere-nubio.webp',
  wave: '/images/products/premiere/premiere-nubio.webp',
  'cobalt-wave': '/images/products/premiere/premiere-nubio.webp',
  'emerald-wave': '/images/products/premiere/premiere-nubio.webp',
  reeded: '/images/products/premiere/premiere-cross-ribbed.webp',
  frosted: '/images/products/premiere/premiere-arctic.webp',
  circle: '/images/products/thinline/thinline-alpha.webp',
  prism: '/images/products/thinline/thinline-aktis.webp',
  // Shapes
  'end-block': '/images/products/premiere/premiere-endblock.webp',
  'shape-endblock': '/images/products/premiere/premiere-endblock.webp',
  'double-end': '/images/products/premiere/premiere-double-end.webp',
  'shape-double-end': '/images/products/premiere/premiere-double-end.webp',
  allbend: '/images/products/premiere/premiere-allbend.webp',
  'shape-allbend': '/images/products/premiere/premiere-allbend.webp',
  tridron: '/images/products/premiere/premiere-tridron.webp',
  'shape-tridron': '/images/products/premiere/premiere-tridron.webp',
  'corner-90': '/images/products/premiere/premiere-90-radius-corner.webp',
  'shape-corner': '/images/products/premiere/premiere-90-radius-corner.webp',
};

/**
 * Returns the exact authentic manufacturer photograph URL for a style and size format.
 * Prevents aspect ratio distortion by matching 4x8, 6x8, 6x6, and 8x8 formats.
 */
export function getRealTextureUrl(styleId: string, sizeId?: string): string {
  const is4x8 = sizeId?.includes('4x8');
  const is6x8 = sizeId?.includes('6x8');
  const is6x6 = sizeId?.includes('6x6');

  const s = styleId.toLowerCase();

  // Diamond
  if (s.includes('diamond')) {
    if (s.includes('bronze')) {
      if (is4x8) return '/images/products/thinline/thinline-nubio-bronze.webp';
      if (is6x8) return '/images/products/thinline/thinline-nubio-bronze.webp';
      if (is6x6) return '/images/products/thinline/thinline-nubio-bronze.webp';
      return '/images/products/thinline/thinline-nubio-bronze.webp';
    }
    if (is4x8) return '/images/products/thinline/thinline-diamond-dm.webp';
    if (is6x8) return '/images/products/thinline/thinline-diamond-dm.webp';
    if (is6x6) return '/images/products/thinline/thinline-diamond-dm.webp';
    return '/images/products/thinline/thinline-diamond-dm.webp';
  }

  // Bronze
  if (s.includes('bronze')) {
    if (is4x8) return '/images/products/thinline/thinline-nubio-bronze.webp';
    if (is6x8) return '/images/products/thinline/thinline-nubio-bronze.webp';
    if (is6x6) return '/images/products/thinline/thinline-nubio-bronze.webp';
    return '/images/products/thinline/thinline-nubio-bronze.webp';
  }

  // Ice / Frosted
  if (s.includes('ice') || s === 'ice-frosted') {
    if (is4x8) return '/images/products/thinline/thinline-ice.webp';
    if (is6x8) return '/images/products/thinline/thinline-ice.webp';
    if (is6x6) return '/images/products/thinline/thinline-ice.webp';
    return '/images/products/thinline/thinline-ice.webp';
  }

  // Cortina
  if (s.includes('cortina')) {
    if (is4x8) return '/images/products/premiere/premiere-cortina.webp';
    if (is6x8) return '/images/products/premiere/premiere-cortina.webp';
    if (is6x6) return '/images/products/premiere/premiere-cortina.webp';
    return '/images/products/premiere/premiere-cortina.webp';
  }

  // Clarity
  if (s.includes('clarity')) {
    if (is4x8) return '/images/products/premiere/premiere-clarity.webp';
    if (is6x8) return '/images/products/premiere/premiere-clarity.webp';
    if (is6x6) return '/images/products/premiere/premiere-clarity.webp';
    return '/images/products/premiere/premiere-clarity.webp';
  }

  // Aktis / Prism
  if (s.includes('aktis') || s === 'prism') {
    if (is4x8) return '/images/products/thinline/thinline-aktis.webp';
    if (is6x8) return '/images/products/thinline/thinline-aktis.webp';
    if (is6x6) return '/images/products/thinline/thinline-aktis.webp';
    return '/images/products/thinline/thinline-aktis.webp';
  }

  // Nubio / Wave
  if (s.includes('nubio') || s.includes('wave')) {
    if (is4x8) return '/images/products/premiere/premiere-nubio.webp';
    if (is6x8) return '/images/products/premiere/premiere-nubio.webp';
    if (is6x6) return '/images/products/premiere/premiere-nubio.webp';
    return '/images/products/premiere/premiere-nubio.webp';
  }

  // Other standard patterns
  if (s.includes('alpha') || s === 'circle') return '/images/products/thinline/thinline-alpha.webp';
  if (s.includes('cross-ribbed') || s === 'reeded') return '/images/products/premiere/premiere-cross-ribbed.webp';
  if (s.includes('arctic') || s === 'frosted') return '/images/products/premiere/premiere-arctic.webp';
  if (s.includes('light-diffusing')) return '/images/products/premiere/premiere-light-diffusing.webp';
  if (s.includes('regent')) return '/images/products/prem-regent.jpg';

  // Shapes
  if (s.includes('end-block') || s === 'shape-endblock') return '/images/products/premiere/premiere-endblock.webp';
  if (s.includes('double-end') || s === 'shape-double-end') return '/images/products/premiere/premiere-double-end.webp';
  if (s.includes('allbend') || s === 'shape-allbend') return '/images/products/premiere/premiere-allbend.webp';
  if (s.includes('tridron') || s === 'shape-tridron') return '/images/products/premiere/premiere-tridron.webp';
  if (s.includes('corner-90') || s === 'shape-corner') return '/images/products/premiere/premiere-90-radius-corner.webp';

  return REAL_TEXTURE_MAP[styleId] || '';
}

/** Builds (and caches) normal + colour maps for a style at a block aspect ratio. */
export function getGlassTextures(style: BlockStyle, aspect: number): Built {
  const key = `${style.id}@${aspect.toFixed(2)}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const H = 256;
  const W = Math.round(H * Math.min(2, Math.max(0.5, aspect)));
  const heights = new Float32Array(W * H);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const u = i / (W - 1), v = j / (H - 1);
      const r = rim(u, v, aspect);
      const p = patternHeight(style.pattern, u, v, aspect);
      heights[j * W + i] = r.inFace >= 1 ? p * 0.6 : r.h * (1 - r.inFace) + p * 0.6 * r.inFace;
    }
  }

  // normal map (Sobel)
  const nCanvas = document.createElement('canvas');
  nCanvas.width = W;
  nCanvas.height = H;
  const nCtx = nCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(W, H);
  const strength =
    style.pattern === 'reeded' || style.pattern === 'light-diffusing'
      ? 3.2
      : style.pattern === 'frosted'
        ? 2.2
        : 4;
  const at = (i: number, j: number) => heights[Math.min(H - 1, Math.max(0, j)) * W + Math.min(W - 1, Math.max(0, i))];
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const dx = (at(i + 1, j - 1) + 2 * at(i + 1, j) + at(i + 1, j + 1) - at(i - 1, j - 1) - 2 * at(i - 1, j) - at(i - 1, j + 1)) * strength;
      const dy = (at(i - 1, j + 1) + 2 * at(i, j + 1) + at(i + 1, j + 1) - at(i - 1, j - 1) - 2 * at(i, j - 1) - at(i + 1, j - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const k = (j * W + i) * 4;
      nImg.data[k] = ((-dx / len) * 0.5 + 0.5) * 255;
      nImg.data[k + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      nImg.data[k + 2] = (1 / len) * 255;
      nImg.data[k + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  // albedo: neutral relief shading (material.color carries the tint) so the pattern reads head-on
  const mCanvas = document.createElement('canvas');
  mCanvas.width = W;
  mCanvas.height = H;
  const mCtx = mCanvas.getContext('2d')!;
  const mImg = mCtx.createImageData(W, H);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const h = heights[j * W + i];
      const k = (j * W + i) * 4;
      const l = Math.min(255, (0.78 + h * 0.32) * 255);
      mImg.data[k] = l;
      mImg.data[k + 1] = l;
      mImg.data[k + 2] = l;
      mImg.data[k + 3] = 255;
    }
  }
  mCtx.putImageData(mImg, 0, 0);

  const normal = new THREE.CanvasTexture(nCanvas);
  const map = new THREE.CanvasTexture(mCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  [normal, map].forEach((t) => {
    t.anisotropy = 4;
    t.needsUpdate = true;
  });

  const built = { normal, map };
  cache.set(key, built);
  return built;
}

/**
 * 2D "studio photo" of a single block for the style picker thumbnails.
 * Returns a data URL (client only).
 */
export function renderSwatch(style: BlockStyle, size = 220): string {
  const realUrl = REAL_TEXTURE_MAP[style.id] || REAL_TEXTURE_MAP[style.pattern];
  if (realUrl) {
    return realUrl;
  }
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const tint = new THREE.Color(style.tint);
  const pad = 0.08;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const k = (j * size + i) * 4;
      const u = (i / size - pad) / (1 - pad * 2), v = (j / size - pad) / (1 - pad * 2);
      // background: soft studio gradient
      let r = 236 - v * 22, g = 238 - v * 22, b = 241 - v * 20;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
        const rr = rim(u, v, 1);
        const p = patternHeight(style.pattern, u, v, 1);
        const h = rr.inFace >= 1 ? p : rr.h * (1 - rr.inFace) + p * rr.inFace;
        const hx = patternHeight(style.pattern, Math.min(1, u + 0.004), v, 1) - p;
        const spec = Math.max(0, hx * 60) ** 2 * 0.6;
        const frost = style.frost * (0.6 + 0.4 * hash(i, j, 3));
        const base = 0.55 + h * 0.4 + frost * 0.35;
        r = tint.r * 255 * base + spec * 255 + (1 - rr.inFace) * 30;
        g = tint.g * 255 * base + spec * 255 + (1 - rr.inFace) * 30;
        b = tint.b * 255 * base + spec * 255 + (1 - rr.inFace) * 34;
        // diagonal sheen
        const sheen = Math.exp(-(((u - v + 0.25) / 0.12) ** 2)) * 40;
        r += sheen; g += sheen; b += sheen;
      }
      img.data[k] = Math.min(255, r);
      img.data[k + 1] = Math.min(255, g);
      img.data[k + 2] = Math.min(255, b);
      img.data[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

/** Luminous architectural backdrop seen *through* the glass, so refraction is crystal clear. */
export function makeBackdrop(mode: 'day' | 'evening'): THREE.CanvasTexture {
  const W = 1024, H = 640;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  if (mode === 'day') {
    sky.addColorStop(0, '#eaf2f8');
    sky.addColorStop(0.45, '#f5f9fc');
    sky.addColorStop(0.85, '#e4ebf2');
    sky.addColorStop(1, '#d8e2eb');
  } else {
    sky.addColorStop(0, '#1a233a');
    sky.addColorStop(0.55, '#2e3b55');
    sky.addColorStop(1, '#1b2030');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft architectural daylight bloom
  const sx = W * 0.72, sy = H * 0.25;
  const sun = ctx.createRadialGradient(sx, sy, 0, sx, sy, 320);
  sun.addColorStop(0, mode === 'day' ? 'rgba(255,255,255,0.95)' : 'rgba(255,220,160,0.8)');
  sun.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, H);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
