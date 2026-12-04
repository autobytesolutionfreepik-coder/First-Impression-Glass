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
  'thickset-nubio': { id: 'thickset-nubio', name: 'Nubio THICKSET®', pattern: 'nubio', tint: '#EEF4F7', frost: 0.12, privacy: 'High', light: 49 },
  'thickset-clarity': { id: 'thickset-clarity', name: 'Clarity THICKSET®', pattern: 'clear', tint: '#F0F7FA', frost: 0.02, privacy: 'Low', light: 75 },
  'thickset-spray': { id: 'thickset-spray', name: 'Spray THICKSET®', pattern: 'light-diffusing', tint: '#EDF3F6', frost: 0.35, privacy: 'Maximum', light: 45 },
  'thickset-endura': { id: 'thickset-endura', name: 'Endura THICKSET®', pattern: 'cross-ribbed', tint: '#EDF3F6', frost: 0.25, privacy: 'Maximum', light: 38 },
  'vistabrik-clear': { id: 'vistabrik-clear', name: 'VISTABRIK® Clear', pattern: 'clear', tint: '#E6F2F6', frost: 0.02, privacy: 'Low', light: 90 },
  'vistabrik-stippled': { id: 'vistabrik-stippled', name: 'VISTABRIK® Stippled', pattern: 'frosted', tint: '#EDF4F7', frost: 0.45, privacy: 'High', light: 83 },
  'vetropieno-neutro': { id: 'vetropieno-neutro', name: 'Vetropieno™ Neutro', pattern: 'clear', tint: '#EAEFF2', frost: 0.08, privacy: 'Medium', light: 44 },
  'vetropieno-blue': { id: 'vetropieno-blue', name: 'Vetropieno™ Blue', pattern: 'clear', tint: '#1246A8', frost: 0.08, privacy: 'High', light: 7 },
  'vetropieno-nordica': { id: 'vetropieno-nordica', name: 'Vetropieno™ Nordica', pattern: 'clear', tint: '#33383D', frost: 0.1, privacy: 'Maximum', light: 2 },
  'vetropieno-siena': { id: 'vetropieno-siena', name: 'Vetropieno™ Siena', pattern: 'clear', tint: '#9E6B24', frost: 0.08, privacy: 'High', light: 8 },
  'basic-wave': { id: 'basic-wave', name: 'Wave (Basic)', pattern: 'wave', tint: '#E9F3F7', frost: 0.05, privacy: 'Medium', light: 80 },
  'basic-clearview': { id: 'basic-clearview', name: 'Clearview (Basic)', pattern: 'clear', tint: '#F0F7FA', frost: 0.0, privacy: 'Low', light: 80 },
  'basic-arctic': { id: 'basic-arctic', name: 'Arctic (Basic)', pattern: 'frosted', tint: '#F4F7F9', frost: 0.75, privacy: 'Maximum', light: 80 },
  'basic-soft-blue': { id: 'basic-soft-blue', name: 'Soft Blue', pattern: 'wave', tint: '#284B9B', frost: 0.06, privacy: 'Medium', light: 26 },
  'basic-soft-azure': { id: 'basic-soft-azure', name: 'Soft Azure', pattern: 'wave', tint: '#4AA8D8', frost: 0.06, privacy: 'Medium', light: 75 },
  'basic-soft-green': { id: 'basic-soft-green', name: 'Soft Green', pattern: 'wave', tint: '#63B85B', frost: 0.06, privacy: 'Medium', light: 77 },
  'basic-soft-turquoise': { id: 'basic-soft-turquoise', name: 'Soft Turquoise', pattern: 'wave', tint: '#39968E', frost: 0.06, privacy: 'Medium', light: 65 },
  'basic-soft-brown': { id: 'basic-soft-brown', name: 'Soft Brown', pattern: 'wave', tint: '#8B7048', frost: 0.06, privacy: 'Medium', light: 58 },
  'basic-soft-pink': { id: 'basic-soft-pink', name: 'Soft Pink', pattern: 'wave', tint: '#D89282', frost: 0.06, privacy: 'Medium', light: 72 },
  'basic-brilly-red': { id: 'basic-brilly-red', name: 'Brilly Red', pattern: 'wave', tint: '#C61C2C', frost: 0.08, privacy: 'High', light: 13 },
  'basic-brilly-yellow': { id: 'basic-brilly-yellow', name: 'Brilly Yellow', pattern: 'wave', tint: '#E8A80C', frost: 0.06, privacy: 'Medium', light: 61 },
  'basic-brilly-violet': { id: 'basic-brilly-violet', name: 'Brilly Violet', pattern: 'wave', tint: '#3E1E6B', frost: 0.08, privacy: 'High', light: 14 },
  'pegasus-neutro-wave': { id: 'pegasus-neutro-wave', name: 'Pegasus Neutro Wave', pattern: 'wave', tint: '#EAF2F6', frost: 0.05, privacy: 'Medium', light: 80 },
  'pegasus-neutro-smooth': { id: 'pegasus-neutro-smooth', name: 'Pegasus Neutro Smooth', pattern: 'clear', tint: '#F0F7FA', frost: 0.0, privacy: 'Low', light: 80 },
  'pegasus-siena': { id: 'pegasus-siena', name: 'Pegasus Siena', pattern: 'wave', tint: '#8E734B', frost: 0.06, privacy: 'Medium', light: 55 },
  'pegasus-nordica': { id: 'pegasus-nordica', name: 'Pegasus Nordica', pattern: 'wave', tint: '#464C52', frost: 0.06, privacy: 'High', light: 50 },
  'pegasus-blue': { id: 'pegasus-blue', name: 'Pegasus Blue', pattern: 'wave', tint: '#2856A8', frost: 0.06, privacy: 'High', light: 23 },
  'doric-transparent': { id: 'doric-transparent', name: 'Doric Transparent', pattern: 'reeded', tint: '#EDF3F6', frost: 0.04, privacy: 'Medium', light: 80 },
  'doric-frosted': { id: 'doric-frosted', name: 'Doric Frosted', pattern: 'reeded', tint: '#F3F7FA', frost: 0.7, privacy: 'Maximum', light: 65 },
  'doric-metalized': { id: 'doric-metalized', name: 'Doric Metalized', pattern: 'reeded', tint: '#DDE5EC', frost: 0.06, privacy: 'Medium', light: 78 },
  'mini-blueberry': { id: 'mini-blueberry', name: 'Mini Blueberry', pattern: 'frosted', tint: '#2858D8', frost: 0.55, privacy: 'Maximum', light: 55 },
  'mini-mint': { id: 'mini-mint', name: 'Mini Mint', pattern: 'frosted', tint: '#4CD693', frost: 0.55, privacy: 'Maximum', light: 71 },
  'mini-licorice': { id: 'mini-licorice', name: 'Mini Licorice', pattern: 'frosted', tint: '#1B1D20', frost: 0.65, privacy: 'Maximum', light: 20 },
  'mini-cherry': { id: 'mini-cherry', name: 'Mini Cherry', pattern: 'frosted', tint: '#D81C58', frost: 0.55, privacy: 'Maximum', light: 45 },
  'mini-apricot': { id: 'mini-apricot', name: 'Mini Apricot', pattern: 'frosted', tint: '#E38D26', frost: 0.55, privacy: 'Maximum', light: 65 },
  'mini-vanilla': { id: 'mini-vanilla', name: 'Mini Vanilla', pattern: 'frosted', tint: '#D4BF78', frost: 0.55, privacy: 'Maximum', light: 70 },
  'mini-arctic': { id: 'mini-arctic', name: 'Mini Arctic', pattern: 'frosted', tint: '#DCE3E6', frost: 0.7, privacy: 'Maximum', light: 71 },
  'paver-clearview': { id: 'paver-clearview', name: 'Paver Clearview', pattern: 'clear', tint: '#E9F3F7', frost: 0.05, privacy: 'Low', light: 85 },
  'paver-circles': { id: 'paver-circles', name: 'Paver Circles', pattern: 'circle', tint: '#E9F3F7', frost: 0.08, privacy: 'Medium', light: 80 },
  'orbis-clear': { id: 'orbis-clear', name: 'Orbis Clear', pattern: 'circle', tint: '#EDF4F7', frost: 0.05, privacy: 'Low', light: 85 },
  'decobloc-wave': { id: 'decobloc-wave', name: 'DECOBLOC™ Wave', pattern: 'wave', tint: '#E9F3F7', frost: 0.05, privacy: 'Medium', light: 80 },
  'decobloc-clearview': { id: 'decobloc-clearview', name: 'DECOBLOC™ Clearview', pattern: 'clear', tint: '#F0F7FA', frost: 0.0, privacy: 'Low', light: 90 },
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
  '7.5x7.5': { id: '7.5x7.5', label: '7.5×7.5 (19×19cm)', w: 7.5, h: 7.5, depth: 3.125, actualLabel: '7½" × 7½" × 3⅛"' },
  '7.5x3.5': { id: '7.5x3.5', label: '7.5×3.5 (19×9cm)', w: 3.5, h: 7.5, depth: 3.125, actualLabel: '3 9/16" × 7½" × 3⅛"' },
  '9.5x9.5': { id: '9.5x9.5', label: '9.5×9.5 (24×24cm)', w: 9.5, h: 9.5, depth: 3.125, actualLabel: '9 7/16" × 9 7/16" × 3⅛"' },
  '4.5x4.5': { id: '4.5x4.5', label: '4.5×4.5 (11×11cm)', w: 4.5, h: 4.5, depth: 3.125, actualLabel: '4½" × 4½" × 3⅛"' },
  '11.75x11.75': { id: '11.75x11.75', label: '11.75×11.75 (Q30)', w: 11.75, h: 11.75, depth: 3.125, actualLabel: '30cm × 30cm × 8cm' },
  'vetro-rect': { id: 'vetro-rect', label: '9.45×4.60 Brick', w: 9.45, h: 2.125, depth: 4.6, actualLabel: '4.60" × 2.125" × 9.45"' },
  'vetro-sq': { id: 'vetro-sq', label: '4.725×4.625 Half', w: 4.725, h: 2.125, depth: 4.625, actualLabel: '4.625" × 2.125" × 4.725"' },
  'vetro-us-rect': { id: 'vetro-us-rect', label: '7.625×3.625 US Brick', w: 7.625, h: 2.25, depth: 3.625, actualLabel: '3.625" × 2.25" × 7.625"' },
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
    label: 'Basic Line (Clear, Soft Shades & Brilly)',
    description: 'Metric Basic Line patterns in 19×19×8cm, 19×9×8cm, 24×24×8cm & 11×11×8cm — clear patterns, Soft Shades & Brilly colors.',
    styles: ['basic-wave', 'basic-clearview', 'basic-arctic', 'basic-soft-blue', 'basic-soft-azure', 'basic-soft-green', 'basic-soft-turquoise', 'basic-soft-brown', 'basic-soft-pink', 'basic-brilly-red', 'basic-brilly-yellow', 'basic-brilly-violet'],
    sizes: ['7.5x7.5', '7.5x3.5', '9.5x9.5', '4.5x4.5'],
    defaultStyle: 'basic-wave',
    defaultSize: '7.5x7.5',
    frame: 'mortar',
  },
  {
    id: 'design-line',
    label: 'Design Line (Pegasus Q19 & R09)',
    description: 'Winged Pegasus glass blocks for narrow mortar joints across Neutro, Siena, Nordica & Blue.',
    styles: ['pegasus-neutro-wave', 'pegasus-neutro-smooth', 'pegasus-siena', 'pegasus-nordica', 'pegasus-blue'],
    sizes: ['7.5x7.5', '7.5x3.5'],
    defaultStyle: 'pegasus-neutro-wave',
    defaultSize: '7.5x7.5',
    frame: 'mortar',
  },
  {
    id: 'doric',
    label: 'Doric Collection (Q19 & Q30)',
    description: 'Ancient Greek column-inspired fluted glass blocks in Q19 (19×19×8cm) and Q30 (30×30×8cm).',
    styles: ['doric-transparent', 'doric-frosted', 'doric-metalized'],
    sizes: ['7.5x7.5', '11.75x11.75'],
    defaultStyle: 'doric-transparent',
    defaultSize: '7.5x7.5',
    frame: 'vinyl',
  },
  {
    id: 'myminiglass',
    label: 'MYMINIGLASS™ (6"×6"×3")',
    description: 'Compact 6"×6"×3" decorative colored glass blocks in Classic, Very Natural, Sophisticated, Romantic, Futuristic, Daredevil & Vegan.',
    styles: ['mini-blueberry', 'mini-mint', 'mini-licorice', 'mini-cherry', 'mini-apricot', 'mini-vanilla', 'mini-arctic'],
    sizes: ['6x6-3'],
    defaultStyle: 'mini-blueberry',
    defaultSize: '6x6-3',
    frame: 'vinyl',
  },
  {
    id: 'solid-glass-brick',
    label: 'Solid Glass Brick (VETROPIENO™)',
    description: '100% solid glass bricks in Neutro, Blue, Nordica & Siena — 90-minute fire rated.',
    styles: ['vetropieno-neutro', 'vetropieno-blue', 'vetropieno-nordica', 'vetropieno-siena'],
    sizes: ['vetro-rect', 'vetro-sq', 'vetro-us-rect'],
    defaultStyle: 'vetropieno-neutro',
    defaultSize: 'vetro-rect',
    frame: 'mortar',
  },
  {
    id: 'high-performance',
    label: 'High Performance (THICKSET® & VISTABRIK®)',
    description: '60 & 90-minute fire-rated THICKSET® blocks and ballistic/impact VISTABRIK® solid glass blocks.',
    styles: ['thickset-nubio', 'thickset-clarity', 'thickset-spray', 'thickset-endura', 'vistabrik-clear', 'vistabrik-stippled'],
    sizes: ['8x8', '6x8', '6x6', '4x8'],
    defaultStyle: 'thickset-nubio',
    defaultSize: '8x8',
    frame: 'mortar',
  },
  {
    id: 'pavers-orbis',
    label: 'Horizontal Pavers & Orbis',
    description: 'Metric horizontal pavers & circular Orbis units for walkways, floors, and architectural panels.',
    styles: ['paver-clearview', 'paver-circles', 'orbis-clear'],
    sizes: ['7.5x7.5', '4.5x4.5'],
    defaultStyle: 'paver-clearview',
    defaultSize: '7.5x7.5',
    frame: 'mortar',
  },
  {
    id: 'decobloc',
    label: 'DECOBLOC™ & Pre-Assembled',
    description: 'DECOBLOC™ crafting blocks and Pre-Assembled LightWise® Residential 3" glass block windows.',
    styles: ['decobloc-wave', 'decobloc-clearview', 'basic-wave', 'basic-clearview'],
    sizes: ['7.5x7.5', '6x6-3', '7.5x3.5'],
    defaultStyle: 'decobloc-wave',
    defaultSize: '7.5x7.5',
    frame: 'vinyl',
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
