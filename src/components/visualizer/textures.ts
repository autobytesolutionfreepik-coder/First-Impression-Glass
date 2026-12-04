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
  nubio: '/images/products/prem-nubio-4.jpg',
  cortina: '/images/products/prem-cortina-4.jpg',
  'cross-ribbed': '/images/products/prem-cross-ribbed.jpg',
  arctic: '/images/products/prem-arctic.jpg',
  clarity: '/images/products/prem-clarity-4.jpg',
  'light-diffusing': '/images/products/prem-light-diffusing.jpg',
  regent: '/images/products/prem-regent.jpg',
  tartan: '/images/products/prem-tartan.jpg',
  icescapes: '/images/products/prem-icescapes.jpg',
  'cross-large': '/images/products/prem-cross-large.jpg',
  argus: '/images/products/prem-argus.jpg',
  'thickset-nubio': '/images/products/hp-thickset-nubio.jpg',
  'thickset-clarity': '/images/products/hp-thickset-clarity.jpg',
  'thickset-spray': '/images/products/hp-thickset-spray.jpg',
  'thickset-endura': '/images/products/hp-thickset-endura.jpg',
  'vistabrik-clear': '/images/products/hp-vistabrik-8x8.jpg',
  'vistabrik-stippled': '/images/products/hp-vistabrik-stippled.jpg',
  'vetropieno-neutro': '/images/products/brick-vetropieno-americano-rettangolare.jpg',
  'vetropieno-blue': '/images/products/brick-vetropieno-rettangolare.jpg',
  'vetropieno-nordica': '/images/products/brick-vetropieno-rettangolare.jpg',
  'vetropieno-siena': '/images/products/brick-vetropieno-rettangolare.jpg',
  'basic-wave': '/images/products/basic-wave.jpg',
  'basic-clearview': '/images/products/basic-clearview.jpg',
  'basic-arctic': '/images/products/basic-arctic.jpg',
  'basic-soft-blue': '/images/products/basic-soft-blue.jpg',
  'basic-soft-azure': '/images/products/basic-soft-azure.jpg',
  'basic-soft-green': '/images/products/basic-soft-green.jpg',
  'basic-soft-turquoise': '/images/products/basic-soft-turquoise.jpg',
  'basic-soft-brown': '/images/products/basic-soft-brown.jpg',
  'basic-soft-pink': '/images/products/basic-soft-pink.jpg',
  'basic-brilly-red': '/images/products/basic-brilly-red.jpg',
  'basic-brilly-yellow': '/images/products/basic-brilly-yellow.jpg',
  'basic-brilly-violet': '/images/products/basic-brilly-violet.jpg',
  'pegasus-neutro-wave': '/images/products/pegasus-neutro-wave.jpg',
  'pegasus-neutro-smooth': '/images/products/pegasus-neutro-smooth.jpg',
  'pegasus-siena': '/images/products/pegasus-siena-wave.jpg',
  'pegasus-nordica': '/images/products/pegasus-nordica-wave.jpg',
  'pegasus-blue': '/images/products/pegasus-blue-wave.jpg',
  'doric-transparent': '/images/products/doric-q19-transparent.jpg',
  'doric-frosted': '/images/products/doric-q19-frosted.jpg',
  'doric-metalized': '/images/products/doric-q19-metalized.jpg',
  'mini-blueberry': '/images/products/mini-classic-blueberry.jpg',
  'mini-mint': '/images/products/mini-classic-mint.jpg',
  'mini-licorice': '/images/products/mini-classic-licorice.jpg',
  'mini-cherry': '/images/products/mini-classic-cherry.jpg',
  'mini-apricot': '/images/products/mini-classic-apricot.jpg',
  'mini-vanilla': '/images/products/mini-classic-vanilla.jpg',
  'mini-arctic': '/images/products/mini-classic-arctic.jpg',
  'paver-clearview': '/images/products/paver-clearview.jpg',
  'paver-circles': '/images/products/paver-circles.jpg',
  'orbis-clear': '/images/products/orbis-clear.jpg',
  'decobloc-wave': '/images/products/decobloc-wave.jpg',
  'decobloc-clearview': '/images/products/decobloc-clearview-lg.jpg',
  alpha: '/images/products/thin-alpha.jpg',
  diamond: '/images/products/thin-diamond.jpg',
  'diamond-cut': '/images/products/thin-diamond.jpg',
  ice: '/images/products/thin-ice.jpg',
  'ice-frosted': '/images/products/thin-ice.jpg',
  aktis: '/images/products/thin-aktis.png',
  bronze: '/images/products/thin-bronze.jpg',
  'bronze-diamond': '/images/products/thin-bronze.jpg',
  'wave-clear': '/images/products/prem-nubio-4.jpg',
  wave: '/images/products/prem-nubio-4.jpg',
  'cobalt-wave': '/images/products/prem-nubio-4.jpg',
  'emerald-wave': '/images/products/prem-nubio-4.jpg',
  reeded: '/images/products/prem-cross-ribbed.jpg',
  frosted: '/images/products/prem-arctic.jpg',
  circle: '/images/products/thin-alpha.jpg',
  prism: '/images/products/thin-aktis.png',
  // Shapes
  'end-block': '/images/products/shape-end-block.jpg',
  'shape-endblock': '/images/products/shape-end-block.jpg',
  'double-end': '/images/products/shape-double-end.jpg',
  'shape-double-end': '/images/products/shape-double-end.jpg',
  allbend: '/images/products/shape-allbend-22-5.jpg',
  'shape-allbend': '/images/products/shape-allbend-22-5.jpg',
  tridron: '/images/products/shape-tridron-45.jpg',
  'shape-tridron': '/images/products/shape-tridron-45.jpg',
  'corner-90': '/images/products/shape-corner-90.jpg',
  'shape-corner': '/images/products/shape-corner-90.jpg',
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
      if (is4x8) return '/images/products/thin-bronze-4x8.jpg';
      if (is6x8) return '/images/products/thin-bronze-6x8.jpg';
      if (is6x6) return '/images/products/thin-bronze-6x6.jpg';
      return '/images/products/thin-bronze.jpg';
    }
    if (is4x8) return '/images/products/thin-diamond-4x8.jpg';
    if (is6x8) return '/images/products/thin-diamond-6x8.jpg';
    if (is6x6) return '/images/products/thin-diamond-6x6.jpg';
    return '/images/products/thin-diamond.jpg';
  }

  // Bronze
  if (s.includes('bronze')) {
    if (is4x8) return '/images/products/thin-bronze-4x8.jpg';
    if (is6x8) return '/images/products/thin-bronze-6x8.jpg';
    if (is6x6) return '/images/products/thin-bronze-6x6.jpg';
    return '/images/products/thin-bronze.jpg';
  }

  // Ice / Frosted
  if (s.includes('ice') || s === 'ice-frosted') {
    if (is4x8) return '/images/products/thin-ice-4x8.jpg';
    if (is6x8) return '/images/products/thin-ice-6x8.jpg';
    if (is6x6) return '/images/products/thin-ice-6x6.jpg';
    return '/images/products/thin-ice.jpg';
  }

  // Cortina
  if (s.includes('cortina')) {
    if (is4x8) return '/images/products/prem-cortina-4-4x8.jpg';
    if (is6x8) return '/images/products/prem-cortina-4-6x8.jpg';
    if (is6x6) return '/images/products/prem-cortina-4-6x6.jpg';
    return '/images/products/prem-cortina-4.jpg';
  }

  // Clarity
  if (s.includes('clarity')) {
    if (is4x8) return '/images/products/prem-clarity-4-4x8.jpg';
    if (is6x8) return '/images/products/prem-clarity-4-6x8.jpg';
    if (is6x6) return '/images/products/prem-clarity-4-6x6.jpg';
    return '/images/products/prem-clarity-4.jpg';
  }

  // Aktis / Prism
  if (s.includes('aktis') || s === 'prism') {
    if (is4x8) return '/images/products/thin-aktis-4x8.jpg';
    if (is6x8) return '/images/products/thin-aktis-6x8.jpg';
    if (is6x6) return '/images/products/thin-aktis-6x6.jpg';
    return '/images/products/thin-aktis.png';
  }

  // Nubio / Wave
  if (s.includes('nubio') || s.includes('wave')) {
    if (is4x8) return '/images/products/prem-nubio-4-4x8.jpg';
    if (is6x8) return '/images/products/prem-nubio-4-6x8.jpg';
    if (is6x6) return '/images/products/prem-nubio-4-6x6.jpg';
    return '/images/products/prem-nubio-4.jpg';
  }

  // Other standard patterns
  if (s.includes('alpha') || s === 'circle') return '/images/products/thin-alpha.jpg';
  if (s.includes('cross-ribbed') || s === 'reeded') return '/images/products/prem-cross-ribbed.jpg';
  if (s.includes('arctic') || s === 'frosted') return '/images/products/prem-arctic.jpg';
  if (s.includes('light-diffusing')) return '/images/products/prem-light-diffusing.jpg';
  if (s.includes('regent')) return '/images/products/prem-regent.jpg';

  // Shapes
  if (s.includes('end-block') || s === 'shape-endblock') return '/images/products/shape-end-block.jpg';
  if (s.includes('double-end') || s === 'shape-double-end') return '/images/products/shape-double-end.jpg';
  if (s.includes('allbend') || s === 'shape-allbend') return '/images/products/shape-allbend-22-5.jpg';
  if (s.includes('tridron') || s === 'shape-tridron') return '/images/products/shape-tridron-45.jpg';
  if (s.includes('corner-90') || s === 'shape-corner') return '/images/products/shape-corner-90.jpg';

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
