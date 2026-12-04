/**
 * Catalogue for the "Design Your Perfect Glass Block Layout" visualiser.
 * Categories → which styles / sizes / frame they expose.
 */

export type PatternKind =
  | 'wave'
  | 'diamond'
  | 'frosted'
  | 'reeded'
  | 'clear'
  | 'circle'
  | 'prism'
  | 'nubio'
  | 'cortina'
  | 'cross-ribbed'
  | 'light-diffusing'
  | 'regent';

export type BlockStyle = {
  id: string;
  name: string;
  pattern: PatternKind;
  /** glass tint (hex) */
  tint: string;
  /** 0 = crystal clear, 1 = fully frosted */
  frost: number;
  privacy: 'Low' | 'Medium' | 'High' | 'Maximum';
  light: number; // % light transmission (approx.)
  series?: '3" Thinline' | '4" Premiere' | 'Both';
};

export type BlockSize = {
  id: string;
  label: string;
  w: number;
  h: number;
  depth: number;
  actualLabel?: string;
};

export type Category = {
  id: string;
  label: string;
  description: string;
  styles: string[];
  sizes: string[];
  defaultStyle: string;
  defaultSize: string;
  frame: 'vinyl' | 'mortar';
  thickness?: 3 | 4;
};

export const blockStyles: Record<string, BlockStyle> = {
  'wave-clear': { id: 'wave-clear', name: 'Wave Clear', pattern: 'wave', tint: '#E9F3F7', frost: 0.05, privacy: 'Medium', light: 80, series: 'Both' },
  'diamond-cut': { id: 'diamond-cut', name: 'Diamond Cut', pattern: 'diamond', tint: '#EEF4F7', frost: 0.08, privacy: 'High', light: 72, series: '3" Thinline' },
  'ice-frosted': { id: 'ice-frosted', name: 'Ice Frosted', pattern: 'frosted', tint: '#F4F7F9', frost: 0.75, privacy: 'Maximum', light: 60, series: '3" Thinline' },
  'cobalt-wave': { id: 'cobalt-wave', name: 'Cobalt Wave', pattern: 'wave', tint: '#1E4FE0', frost: 0.05, privacy: 'Medium', light: 45, series: 'Both' },
  'emerald-wave': { id: 'emerald-wave', name: 'Emerald Wave', pattern: 'wave', tint: '#34B36E', frost: 0.05, privacy: 'Medium', light: 50, series: 'Both' },
  'bronze-diamond': { id: 'bronze-diamond', name: 'Bronze Wave', pattern: 'wave', tint: '#A0703F', frost: 0.08, privacy: 'Medium', light: 45, series: '3" Thinline' },
  reeded: { id: 'reeded', name: 'Crystal Reeded', pattern: 'reeded', tint: '#EDF3F6', frost: 0.1, privacy: 'High', light: 70, series: 'Both' },
  clarity: { id: 'clarity', name: 'Clarity', pattern: 'clear', tint: '#F0F7FA', frost: 0, privacy: 'Low', light: 92, series: 'Both' },
  alpha: { id: 'alpha', name: 'Alpha', pattern: 'circle', tint: '#EEF5F8', frost: 0.04, privacy: 'Low', light: 85, series: 'Both' },
  aktis: { id: 'aktis', name: 'Aktis', pattern: 'prism', tint: '#EEF3F6', frost: 0.1, privacy: 'Maximum', light: 55, series: '3" Thinline' },
  nubio: { id: 'nubio', name: 'Nubio', pattern: 'nubio', tint: '#F1F5F7', frost: 0.12, privacy: 'High', light: 75, series: 'Both' },
  cortina: { id: 'cortina', name: 'Cortina', pattern: 'cortina', tint: '#F0F5F8', frost: 0.15, privacy: 'High', light: 78, series: '4" Premiere' },
  'cross-ribbed': { id: 'cross-ribbed', name: 'Cross Ribbed', pattern: 'cross-ribbed', tint: '#EEF4F7', frost: 0.1, privacy: 'Medium', light: 80, series: '4" Premiere' },
  'light-diffusing': { id: 'light-diffusing', name: 'Light Diffusing', pattern: 'light-diffusing', tint: '#EDF3F6', frost: 0.22, privacy: 'Maximum', light: 58, series: '4" Premiere' },
  arctic: { id: 'arctic', name: 'Arctic', pattern: 'frosted', tint: '#F3F7FA', frost: 0.8, privacy: 'Maximum', light: 67, series: '4" Premiere' },
  regent: { id: 'regent', name: 'Regent', pattern: 'regent', tint: '#EFF4F8', frost: 0.1, privacy: 'Medium', light: 70, series: '4" Premiere' },
  tartan: { id: 'tartan', name: 'Tartan™', pattern: 'cross-ribbed', tint: '#EEF4F7', frost: 0.12, privacy: 'Medium', light: 67, series: '4" Premiere' },
  icescapes: { id: 'icescapes', name: 'ICESCAPES®', pattern: 'cortina', tint: '#F0F5F8', frost: 0.15, privacy: 'High', light: 67, series: '4" Premiere' },
  'cross-large': { id: 'cross-large', name: 'Cross Large', pattern: 'cross-ribbed', tint: '#EEF4F7', frost: 0.1, privacy: 'Medium', light: 55, series: '4" Premiere' },
  argus: { id: 'argus', name: 'ARGUS®', pattern: 'reeded', tint: '#EDF3F6', frost: 0.08, privacy: 'Medium', light: 92, series: '4" Premiere' },
};

export const blockSizes: Record<string, BlockSize> = {
  '8x8': { id: '8x8', label: '8×8', w: 8, h: 8, depth: 3.875, actualLabel: '7¾" × 7¾"' },
  '6x8': { id: '6x8', label: '6×8', w: 6, h: 8, depth: 3.875, actualLabel: '5¾" × 7¾"' },
  '6x6': { id: '6x6', label: '6×6', w: 6, h: 6, depth: 3.875, actualLabel: '5¾" × 5¾"' },
  '4x8': { id: '4x8', label: '4×8', w: 4, h: 8, depth: 3.875, actualLabel: '3¾" × 7¾"' },
  '12x12': { id: '12x12', label: '12×12', w: 12, h: 12, depth: 3.875, actualLabel: '11¾" × 11¾"' },
  '8x8-3': { id: '8x8-3', label: '8×8 (3")', w: 8, h: 8, depth: 3.125, actualLabel: '7¾" × 7¾" × 3⅛"' },
  '6x8-3': { id: '6x8-3', label: '6×8 (3")', w: 6, h: 8, depth: 3.125, actualLabel: '5¾" × 7¾" × 3⅛"' },
  '6x6-3': { id: '6x6-3', label: '6×6 (3")', w: 6, h: 6, depth: 3.125, actualLabel: '5¾" × 5¾" × 3⅛"' },
  '4x8-3': { id: '4x8-3', label: '4×8 (3")', w: 4, h: 8, depth: 3.125, actualLabel: '3¾" × 7¾" × 3⅛"' },
};

export const categories: Category[] = [
  {
    id: 'seves',
    label: 'Master Stocking and Distributor of Seves Glass Block',
    description: 'Seves glass block in stock now — classic clears, frosts and rich colours for any wall, window or shower.',
    styles: ['wave-clear', 'diamond-cut', 'ice-frosted', 'cobalt-wave', 'emerald-wave', 'bronze-diamond'],
    sizes: ['8x8', '6x6', '4x8', '12x12'],
    defaultStyle: 'wave-clear',
    defaultSize: '6x6',
    frame: 'vinyl',
  },
  {
    id: 'systems',
    label: 'Glass Block Systems',
    description: 'Complete glass block systems with matching ends, corners and accessories that work together as one.',
    styles: ['wave-clear', 'ice-frosted', 'clarity', 'diamond-cut'],
    sizes: ['8x8', '6x6', '4x8'],
    defaultStyle: 'ice-frosted',
    defaultSize: '8x8',
    frame: 'mortar',
  },
  {
    id: 'structural',
    label: 'Structural Glass',
    description: 'Engineered structural glass for floors, walkways and treads — clear, reeded or frosted for privacy.',
    styles: ['clarity', 'ice-frosted', 'reeded'],
    sizes: ['12x12', '8x8'],
    defaultStyle: 'clarity',
    defaultSize: '12x12',
    frame: 'mortar',
  },
  {
    id: 'glass-block',
    label: 'Glass Block',
    description: 'Our full range of patterned glass block — pick a pattern to balance light and privacy.',
    styles: ['wave-clear', 'diamond-cut', 'reeded', 'alpha', 'aktis', 'nubio'],
    sizes: ['8x8', '6x6', '4x8', '12x12'],
    defaultStyle: 'alpha',
    defaultSize: '8x8',
    frame: 'mortar',
  },
  {
    id: 'energy',
    label: 'Energy Block',
    description: 'Insulating energy blocks that cut heat transfer while keeping your space bright.',
    styles: ['clarity', 'wave-clear', 'ice-frosted'],
    sizes: ['8x8', '6x6'],
    defaultStyle: 'clarity',
    defaultSize: '8x8',
    frame: 'vinyl',
  },
  {
    id: 'fire',
    label: 'Fire Rated Blocks',
    description: 'Fire rated glass block assemblies for code-compliant corridors, stairwells and commercial walls.',
    styles: ['clarity', 'wave-clear', 'diamond-cut'],
    sizes: ['8x8', '4x8'],
    defaultStyle: 'wave-clear',
    defaultSize: '8x8',
    frame: 'mortar',
  },
  {
    id: 'hurricane',
    label: 'Hurricane / Impact glass blocks',
    description: 'Impact rated glass block windows built to withstand high winds and debris.',
    styles: ['clarity', 'wave-clear', 'ice-frosted'],
    sizes: ['8x8', '12x12'],
    defaultStyle: 'wave-clear',
    defaultSize: '8x8',
    frame: 'vinyl',
  },
  {
    id: 'basic-line',
    label: 'Basic Line Patterns and Colors',
    description: 'Euro design patterns and colours in metric sizes — bold blues, greens and bronze.',
    styles: ['cobalt-wave', 'emerald-wave', 'bronze-diamond', 'wave-clear', 'reeded', 'diamond-cut'],
    sizes: ['8x8', '6x6'],
    defaultStyle: 'cobalt-wave',
    defaultSize: '8x8',
    frame: 'mortar',
  },
  {
    id: 'panels',
    label: 'Pre assembled Panels / Windows',
    description: 'Pre-assembled vinyl-frame glass block windows — measure, order and install in an afternoon.',
    styles: ['wave-clear', 'ice-frosted', 'diamond-cut'],
    sizes: ['8x8', '6x6'],
    defaultStyle: 'wave-clear',
    defaultSize: '6x6',
    frame: 'vinyl',
  },
  {
    id: 'accessories',
    label: 'Accessories for Glass Blocks',
    description: 'Mortar, spacers, anchors and vinyl frames — preview the finished panel with your chosen accessories.',
    styles: ['wave-clear', 'ice-frosted', 'clarity'],
    sizes: ['8x8', '6x6', '4x8'],
    defaultStyle: 'ice-frosted',
    defaultSize: '8x8',
    frame: 'vinyl',
  },
];

/** Imperial Line dedicated categories for the Imperial Line page visualizer */
export const imperialVisualizerCategories: Category[] = [
  {
    id: 'imperial-thinline-3',
    label: '3" THINLINE® Series (3⅛" Depth)',
    description: 'Lightweight, residential-friendly 3" glass blocks. Ideal for replacement windows, interior partitions, and budget-conscious architectural projects.',
    styles: ['nubio', 'alpha', 'clarity', 'aktis', 'diamond-cut', 'ice-frosted', 'bronze-diamond'],
    sizes: ['8x8-3', '6x8-3', '6x6-3', '4x8-3'],
    defaultStyle: 'nubio',
    defaultSize: '8x8-3',
    frame: 'vinyl',
    thickness: 3,
  },
  {
    id: 'imperial-premiere-4',
    label: '4" PREMIERE® Series (3⅞" Depth)',
    description: 'Commercial-grade 4" glass blocks providing the highest structural stability, sound insulation, and maximum design flexibility with curved corners and shapes.',
    styles: ['nubio', 'alpha', 'cortina', 'clarity', 'cross-ribbed', 'light-diffusing', 'tartan', 'arctic', 'icescapes', 'cross-large', 'argus', 'regent'],
    sizes: ['8x8', '6x8', '6x6', '4x8', '12x12'],
    defaultStyle: 'nubio',
    defaultSize: '8x8',
    frame: 'mortar',
    thickness: 4,
  },
  {
    id: 'imperial-fire-rated',
    label: '4" Fire-Rated Series (60 / 90 Min)',
    description: 'Code-approved fire-resistive glass block assemblies tested up to 90 minutes. Protects life and property in commercial stairwells and property-line walls.',
    styles: ['nubio', 'clarity'],
    sizes: ['8x8', '6x6'],
    defaultStyle: 'nubio',
    defaultSize: '8x8',
    frame: 'mortar',
    thickness: 4,
  },
];

/** Figma defaults */
export const defaultDimensions = { width: 48, height: 72 };
export const dimensionLimits = { min: 12, max: 240 };
export const maxBlocksPerSide = 40;
export const JOINT = 0.25; // inches of mortar/spacer between blocks

export function computeGrid(width: number, height: number, size: BlockSize) {
  const cols = Math.min(maxBlocksPerSide, Math.max(1, Math.floor((width + JOINT) / (size.w + JOINT))));
  const rows = Math.min(maxBlocksPerSide, Math.max(1, Math.floor((height + JOINT) / (size.h + JOINT))));
  const actualW = +(cols * size.w + (cols - 1) * JOINT).toFixed(2);
  const actualH = +(rows * size.h + (rows - 1) * JOINT).toFixed(2);
  return { cols, rows, total: cols * rows, actualW, actualH };
}
