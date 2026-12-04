/** Product catalog types — every glass block from the Seves North American Design Guide. */

export type CategoryId =
  | 'thinline'
  | 'premiere'
  | 'high-performance'
  | 'solid-glass-brick'
  | 'basic-line'
  | 'design-line'
  | 'doric'
  | 'myminiglass'
  | 'pavers-orbis'
  | 'lightwise-systems'
  | 'pre-assembled'
  | 'decobloc';

/** One size the 3D visualizer can build a wall from (inches). */
export type VizSize = { id: string; label: string; w: number; h: number; depth: number };

/** Procedural fallback look + wall settings for the 3D visualizer. */
export type VizData = {
  sizes: VizSize[];
  style: {
    pattern: 'wave' | 'clear' | 'frosted' | 'light-diffusing' | 'reeded' | 'cross-ribbed' | 'diamond' | 'prism' | 'circle' | 'nubio' | 'cortina';
    tint: string;
    frost: number;
    privacy: 'Low' | 'Medium' | 'High' | 'Maximum';
    light: number;
  };
  frame: 'vinyl' | 'mortar';
  /** front-face texture shown on every block of the 3D wall */
  face?: string;
};

export type Product = {
  /** unique, URL-safe — also used as the detail page slug */
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  /** sub-collection inside the category (e.g. "Soft Shades (colored glass)") — drives the filter chips */
  group: string;
  /** main photo, square webp on white */
  image: string;
  /** dimension drawing (special shapes only) */
  diagram?: string;
  /** extra photos */
  gallery?: string[];
  /** e.g. ["19cm x 19cm x 8cm", "7.5” x 7.5” x 3”"] */
  sizes?: string[];
  description?: string;
  tagline?: string;
  /** patterns a special shape is made in, e.g. "Nubio / Cortina" */
  availableIn?: string;
  color?: string;
  finish?: string;
  pattern?: string;
  fireRating?: string;
  rating?: string;
  interiorOnly?: boolean;
  options?: string[];
  certifications?: string[];
  patterns?: string[];
  designPressure?: string[];
  frameColors?: string[];
  note?: string;
  /** front-face crop used as the 3D visualizer texture */
  face?: string;
  /** 3D visualizer data (sizes, fallback style, frame) */
  viz: VizData;
  /** page in the Seves design guide PDF this block came from */
  sourcePage: number;
};

export type Category = {
  id: CategoryId;
  /** display order 1–12 */
  order: number;
  title: string;
  shortTitle: string;
  /** existing inner page this category lives on + in-page anchor */
  route: string;
  anchor: string;
  intro: string;
  options?: string[];
  highlights?: string[];
  notes?: string[];
};
