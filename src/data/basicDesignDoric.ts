/**
 * Structured product catalogues & technical specifications for:
 * 1. Basic Line (Clear Glass, More Shapes & Sizes, Special Shapes, Janus Collection, Soft Shades, Brilly)
 * 2. Design Line (Pegasus Q19/R09, Special Shapes, Pegasus Metalized, New Color Collection, Mendini Collection)
 * 3. Doric Collection (Q30 & Q19 in Metalized, Frosted, Transparent)
 */
import type { PhysicalDesignRow } from './imperialLine';

/* ===================== BASIC LINE ===================== */

export const basicLineOverview = {
  title: 'Basic Line',
  subtitle: 'Clear Glass, Colors & Shapes',
  description:
    'Ideal for applications focused on natural daylight transmission, offering 25+ clear patterns, additional metric sizes, finishing shapes, the dual-face Janus Collection, Soft Shades colored glass, and vibrant Brilly injected colors.',
  options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'] as const,
};

export const basicClear19x19Patterns = [
  'Arctic', 'Alpha', 'Clearview', 'Maya', 'Cross Large', 'Cross Small',
  'Cuneis', 'Deco', 'Digona', 'Inca', 'Light Directing', 'Light Diffusing',
  'Lozenge', 'Marina', 'Midarc', 'Optical', 'Paralline', 'Pyramid',
  'Samba', 'Savona', 'Sponge', 'Stella', 'Wave', 'Sona',
] as const;

export const basicClear19x9Patterns = ['Clearview', 'Wave', 'Arctic'] as const;

export const basicMoreSizes = [
  { pattern: 'Cortina', metric: '19cm × 19cm × 5cm', imperial: '7.5" × 7.5" × 2"' },
  { pattern: 'Wave', metric: '19cm × 19cm × 5cm', imperial: '7.5" × 7.5" × 2"' },
  { pattern: 'Wave', metric: '24cm × 24cm × 8cm', imperial: '9.5" × 9.5" × 3"' },
  { pattern: 'Clearview', metric: '24cm × 24cm × 8cm', imperial: '9.5" × 9.5" × 3"' },
  { pattern: 'Cross Small', metric: '24cm × 24cm × 8cm', imperial: '9.5" × 9.5" × 3"' },
  { pattern: 'Wave', metric: '11cm × 11cm × 8cm', imperial: '4.5" × 4.5" × 3"' },
  { pattern: 'Clearview', metric: '11cm × 11cm × 8cm', imperial: '4.5" × 4.5" × 3"' },
  { pattern: 'Clearview', metric: '11cm × 24cm × 8cm', imperial: '4.5" × 9.5" × 3"' },
  { pattern: 'Wave', metric: '11cm × 24cm × 8cm', imperial: '4.5" × 9.5" × 3"' },
];

export const basicSpecialShapes = [
  {
    name: 'Allbend™',
    patterns: 'Wave / Arctic',
    size: '8cm × 19cm × 8cm (3" × 7.5" × 3")',
    degree: '22.5°',
    note: 'Creates smooth curves and columns with consistent mortar joints.',
  },
  {
    name: '90° Radius Corner',
    patterns: 'Wave / Arctic',
    size: '8cm × 19cm × 8cm (3" × 7.5" × 3")',
    degree: '90°',
    note: 'Gentle rounded continuous glass face for 90° corners.',
  },
  {
    name: 'Linear End',
    patterns: 'Wave / Arctic',
    size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
    note: 'Rounded finishing block for vertical and horizontal wall terminations.',
  },
  {
    name: 'Double-End™ Block',
    patterns: 'Wave / Arctic',
    size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
    note: 'Curved transition block used with EndBlock™ for horizontal, vertical, or step-down designs.',
  },
  {
    name: '90° Sharp Corner - Basic',
    patterns: 'Wave / Arctic / Clearview',
    size: '13cm × 19cm × 8cm (5-3/16" × 7.5" × 3")',
    degree: '90°',
    note: 'Sharp-edged 90° corner alternative. Intended for interior use only; limited availability.',
  },
];

export const janusCollection = [
  { name: 'Cloudy', size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")', description: 'One face in Wave pattern, opposite face in Clearview.' },
  { name: 'Storty', size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")', description: 'One face in Optical pattern, opposite face in Wave.' },
  { name: 'Frozen', size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")', description: 'One face in Arctic pattern, opposite face in Wave.' },
];

export const basicSoftShades = {
  size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
  note: '7 gentle colors in the Wave pattern for interior and exterior applications.',
  colors: [
    { name: 'Blue', hex: '#284B9B' },
    { name: 'Azure', hex: '#4AA8D8' },
    { name: 'Green', hex: '#63B85B' },
    { name: 'Turquoise', hex: '#39968E' },
    { name: 'Grey', hex: '#5D6560' },
    { name: 'Brown', hex: '#8B7048' },
    { name: 'Pink', hex: '#D89282' },
  ],
  finishingUnits: {
    linearEnd: ['Azure', 'Green', 'Brown'],
    doubleEnd: ['Azure', 'Green', 'Brown'],
    note: '90° Sharp Corner available by special order (limited availability / minimum quantities).',
  },
};

export const basicBrillyColors = {
  size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
  note: '12 bright/bold colors in Wave pattern + 1 color in Clearview. Recommended for interior applications only. Available in Sahara Finish (light sandblasted on 1 or 2 faces) by special order.',
  colors: [
    { name: 'Emerald', hex: '#1C7C3E' },
    { name: 'Bronze', hex: '#7A5638' },
    { name: 'Blue', hex: '#1D74C6' },
    { name: 'Red', hex: '#C61C2C' },
    { name: 'Yellow', hex: '#E8A80C' },
    { name: 'Violet', hex: '#3E1E6B' },
    { name: 'Turquoise', hex: '#009E96' },
    { name: 'Orange', hex: '#E36B19' },
    { name: 'Ruby', hex: '#7D0B54' },
    { name: 'White Clearview 100', hex: '#E6E9EC' },
    { name: 'Yellow 100', hex: '#E5CE17' },
    { name: 'Red 100', hex: '#B40C38' },
    { name: 'Blue 100', hex: '#0047D1' },
  ],
};

export const basicClearPhysicalData: PhysicalDesignRow[] = [
  { block: '1919/8 Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '80', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1909/8 Wave', actualSize: '7 ½" × 3 9/16" × 3 ⅛"', weightLb: '3.1', installedWeight: '20.1', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '79', shadingCoeff: '88.5', stc: '41', shgc: '77', fireRating: '45' },
  { block: '2424/8 Wave', actualSize: '9 7/16" × 9 7/16" × 3 ⅛"', weightLb: '8.8', installedWeight: '16.2', piecesPerSqFt: '1.5', uValue: '0.53', rValue: '1.89', vlt: '78', shadingCoeff: '88.5', stc: '36', shgc: '77', fireRating: '45' },
  { block: '2411/8 Wave', actualSize: '9 7/16" × 4 ½" × 3 ⅛"', weightLb: '4.9', installedWeight: '19.1', piecesPerSqFt: '3.3', uValue: '0.55', rValue: '1.82', vlt: '78', shadingCoeff: '87.4', stc: '37', shgc: '76', fireRating: '45' },
  { block: '1111/8 Wave', actualSize: '4 ½" × 4 ½" × 3 ⅛"', weightLb: '2.4', installedWeight: '20.5', piecesPerSqFt: '7.2', uValue: '0.49', rValue: '2.04', vlt: '78', shadingCoeff: '85.1', stc: '42', shgc: '74', fireRating: '45' },
  { block: '1919/5 Wave', actualSize: '7 ½" × 7 ½" × 2"', weightLb: '3.6', installedWeight: '11.3', piecesPerSqFt: '2.3', uValue: '0.51', rValue: '1.96', vlt: '77', shadingCoeff: '90.8', stc: '34', shgc: '79', fireRating: 'N/A' },
  { block: '1919/8 Arctic', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '80', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1909/8 Arctic', actualSize: '7 ½" × 3 9/16" × 3 ⅛"', weightLb: '3.1', installedWeight: '20.1', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '79', shadingCoeff: '88.5', stc: '41', shgc: '77', fireRating: '45' },
  { block: '1919/8 Clearview', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '80', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1909/8 Clearview', actualSize: '7 ½" × 3 9/16" × 3 ⅛"', weightLb: '3.1', installedWeight: '20.1', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '79', shadingCoeff: '88.5', stc: '41', shgc: '77', fireRating: '45' },
  { block: '2424/8 Clearview', actualSize: '9 7/16" × 9 7/16" × 3 ⅛"', weightLb: '8.8', installedWeight: '16.2', piecesPerSqFt: '1.5', uValue: '0.53', rValue: '1.89', vlt: '78', shadingCoeff: '88.5', stc: '36', shgc: '77', fireRating: '45' },
  { block: '2411/8 Clearview', actualSize: '9 7/16" × 4 ½" × 3 ⅛"', weightLb: '4.9', installedWeight: '19.1', piecesPerSqFt: '3.3', uValue: '0.55', rValue: '1.82', vlt: '78', shadingCoeff: '87.4', stc: '37', shgc: '76', fireRating: '45' },
  { block: '1111/8 Clearview', actualSize: '4 ½" × 4 ½" × 3 ⅛"', weightLb: '2.4', installedWeight: '20.5', piecesPerSqFt: '7.2', uValue: '0.49', rValue: '2.04', vlt: '78', shadingCoeff: '85.1', stc: '42', shgc: '74', fireRating: '45' },
  { block: '1919/8 Alpha', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '80', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1919/5 Cortina', actualSize: '7 ½" × 7 ½" × 2"', weightLb: '3.6', installedWeight: '11.3', piecesPerSqFt: '2.3', uValue: '0.51', rValue: '1.96', vlt: '77', shadingCoeff: '90.8', stc: '34', shgc: '79', fireRating: 'N/A' },
  { block: '1919/8 Light Directing', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '61', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1919/8 Light Diffusing', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '63', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1919/8 Standard Clear Patterns (Cross Large/Small, Cuneis, Deco, Digona, Inca, Lozenge, Marina, Maya, Midarc, Optical, Paralline, Pyramid, Samba, Savona, Sona, Sponge, Stella)', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '80', shadingCoeff: '90.8', stc: '37', shgc: '79', fireRating: '45' },
  { block: '1919/8 Frozen', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '79', shadingCoeff: '88.5', stc: '37', shgc: '77', fireRating: '45' },
  { block: '1919/8 Cloudy', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '60', shadingCoeff: '80.5', stc: '37', shgc: '70', fireRating: '45' },
  { block: '1919/8 Storty', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '79', shadingCoeff: '88.5', stc: '37', shgc: '79', fireRating: '45' },
];

export const basicColorPhysicalData = {
  softShades: [
    { block: '1919/8 Azure Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '87.4', stc: '37', shgc: '76', fireRating: '45' },
    { block: '1919/8 Blue Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '26', shadingCoeff: '74.7', stc: '37', shgc: '65', fireRating: '45' },
    { block: '1919/8 Brown Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '58', shadingCoeff: '81.6', stc: '37', shgc: '71', fireRating: '45' },
    { block: '1919/8 Green Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '77', shadingCoeff: '79.3', stc: '37', shgc: '69', fireRating: '45' },
    { block: '1919/8 Gray Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '53', shadingCoeff: '79.3', stc: '37', shgc: '69', fireRating: '45' },
    { block: '1919/8 Pink Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '72', shadingCoeff: '87.4', stc: '37', shgc: '76', fireRating: '45' },
    { block: '1919/8 Turquoise Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '65', shadingCoeff: '86.2', stc: '37', shgc: '75', fireRating: '45' },
  ] as PhysicalDesignRow[],
  brilly: [
    { block: '1919/8 Brilly Yellow Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '61', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Orange Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '38', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Red Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '13', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Blue Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '22', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Bronze Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '29', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Emerald Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '19', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Ruby Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '16', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Violet Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '14', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
    { block: '1919/8 Brilly Turquoise Wave', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '15.8', piecesPerSqFt: '2.4', uValue: '0.53', rValue: '1.89', vlt: '22', shadingCoeff: '—', stc: '37', shgc: '—', fireRating: 'N/A' },
  ] as PhysicalDesignRow[],
};

/* ===================== DESIGN LINE (PEGASUS) ===================== */

export const designLineOverview = {
  title: 'Design Line · Pegasus Collection',
  description:
    'The Design Line features the "winged" Pegasus glass block engineered for narrow sightlines and reduced mortar joints, creating an uninterrupted glass continuity across interior and exterior architectural walls.',
  options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'] as const,
};

export const pegasusFormats = [
  {
    name: 'Pegasus Q19',
    size: '19cm × 19cm × 8cm | 7.5" × 7.5" × 3"',
    description: 'Winged design technology reduces spacing between blocks for a sleek, near-continuous glass wall. Available in Wave and Smooth patterns across Neutro, Siena, Nordica, and Blue.',
    variants: ['Neutro Wave', 'Neutro Smooth', 'Siena Wave', 'Siena Smooth', 'Nordica Wave', 'Nordica Smooth', 'Blue Wave', 'Blue Smooth'],
  },
  {
    name: 'Pegasus R09',
    size: '19cm × 9cm × 8cm | 7.5" × 3.5" × 3"',
    description: 'Half-size modular companion to Pegasus Q19 for custom running-bond and architectural layouts.',
    variants: ['Blue Wave', 'Nordica Wave', 'Siena Wave', 'Neutro Wave', 'Neutro Smooth'],
  },
  {
    name: 'Pegasus Q19 - Metalized',
    size: '19cm × 19cm × 8cm | 7.5" × 7.5" × 3"',
    description: 'Combines Pegasus winged geometry with a reflective metalized outer edge that minimizes visual joints and adds sparkle.',
    variants: ['Blue Wave', 'Nordica Wave', 'Siena Wave', 'Neutro Wave', 'Neutro Smooth'],
  },
  {
    name: 'Pegasus R09 - Metalized',
    size: '19cm × 9cm × 8cm | 7.5" × 3.5" × 3"',
    description: 'Half-block metalized companion to Pegasus Q19 Metalized for interior and exterior installations.',
    variants: ['Blue Wave', 'Nordica Wave', 'Siena Wave', 'Neutro Wave', 'Neutro Smooth'],
  },
];

export const pegasusSpecialShapes = [
  {
    name: 'Terminal Lineare',
    size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
    description: 'Rounded finishing block ideal for vertical and horizontal panel, wall, and divider terminations. Available in Standard and Metalized.',
  },
  {
    name: 'Terminal Curvo',
    size: '19cm × 19cm × 8cm (7.5" × 7.5" × 3")',
    description: 'Curved transition unit connecting Terminal Lineare in horizontal, vertical, or step-down layouts. Available in Standard and Metalized.',
  },
  {
    name: '90° Sharp Corner - Pegasus',
    size: '13cm × 19cm × 8cm (5-3/16" × 7.5" × 3")',
    description: 'Sharp-edged 90° corner alternative. Intended for interior use only; limited availability. Available in Standard and Metalized.',
  },
  {
    name: 'Angolare Corner',
    size: '10cm × 19cm × 8cm (4" × 7.5" × 3")',
    description: '90° radius-edged corner block creating a gentle rounded continuous glass face. Available in Standard and Metalized.',
  },
];

export const pegasusNewColorCollection = {
  title: 'Pegasus Q19 - New Color Collection',
  size: '19cm × 19cm × 8cm | 7.5" × 7.5" × 3"',
  note: 'Vibrant injected colors with wave pattern and metalized edges. Recommended for interior use only (special order / limited availability).',
  colors: [
    { name: 'Nero', hex: '#3A3A3A' },
    { name: 'Ardesia', hex: '#6F7277' },
    { name: 'Bianco', hex: '#D8D6CF' },
    { name: 'Cedro', hex: '#E6DC4D' },
    { name: 'Scarlatto', hex: '#D81E28' },
    { name: 'Indaco', hex: '#4B2A99' },
    { name: 'Cobalto', hex: '#2B6EDB' },
    { name: 'Tortora', hex: '#A88E7A' },
    { name: 'Avorio', hex: '#EAE5D9' },
    { name: 'Ocra', hex: '#E28A33' },
    { name: 'Oro', hex: '#D9A726' },
    { name: 'Magenta', hex: '#DB508C' },
    { name: 'Kiwi', hex: '#C6D463' },
    { name: 'Muschio', hex: '#88C46D' },
    { name: 'Smeraldo', hex: '#237A54' },
    { name: 'Malva', hex: '#C282B8' },
  ],
};

export const pegasusMendiniCollection = {
  title: 'Pegasus Q19 - Mendini Collection',
  size: '19cm × 19cm × 8cm | 7.5" × 7.5" × 3"',
  note: '16 bold and sharp colors in Pegasus winged smooth pattern with mirror-finish metalized edges. Recommended for interior use only (special order / limited availability).',
  colors: [
    { name: 'Agata', hex: '#B9ABA3' },
    { name: 'Ambra', hex: '#F38938' },
    { name: 'Amethista', hex: '#7428D1' },
    { name: 'Berillo', hex: '#A7C45F' },
    { name: 'Black 30%', hex: '#4A4E54' },
    { name: 'Black 100%', hex: '#141618' },
    { name: 'Citrino', hex: '#D8CC46' },
    { name: 'Corallo', hex: '#EB5298' },
    { name: 'Giada', hex: '#28895A' },
    { name: 'Malachite', hex: '#78C280' },
    { name: 'Rubino', hex: '#A5272E' },
    { name: 'Topazio', hex: '#E3AA08' },
    { name: 'Tormalina', hex: '#A848A5' },
    { name: 'White 30%', hex: '#E6E7E8' },
    { name: 'White 100%', hex: '#CFCFD1' },
    { name: 'Zaffro', hex: '#3885E0' },
  ],
};

export const pegasusPhysicalDataGroups: { groupTitle: string; rows: PhysicalDesignRow[] }[] = [
  {
    groupTitle: 'Neutro · Wave (Q19 O / R09 O / 1S / 2S)',
    rows: [
      { block: 'Neutro Q19 O', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '80', shadingCoeff: '89.7', stc: '39', shgc: '78', fireRating: '45' },
      { block: 'Neutro R09 O', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '80', shadingCoeff: '92.0', stc: '41', shgc: '80', fireRating: '45' },
      { block: 'Neutro Q19 O 1S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '70', shadingCoeff: '81.6', stc: '39', shgc: '71', fireRating: '45' },
      { block: 'Neutro Q19 O 2S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '61', shadingCoeff: '78.2', stc: '39', shgc: '68', fireRating: '45' },
      { block: 'Neutro R09 O 1S', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '78', shadingCoeff: '90.8', stc: '41', shgc: '79', fireRating: '45' },
      { block: 'Neutro R09 O 2S', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '76', shadingCoeff: '89.7', stc: '41', shgc: '78', fireRating: '45' },
    ],
  },
  {
    groupTitle: 'Neutro · Smooth (Q19 T / R09 T / 1S / 2S)',
    rows: [
      { block: 'Neutro Q19 T', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '80', shadingCoeff: '89.7', stc: '39', shgc: '78', fireRating: '45' },
      { block: 'Neutro R09 T', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '80', shadingCoeff: '92.0', stc: '41', shgc: '80', fireRating: '45' },
      { block: 'Neutro Q19 T 1S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '70', shadingCoeff: '81.6', stc: '39', shgc: '71', fireRating: '45' },
      { block: 'Neutro Q19 T 2S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '61', shadingCoeff: '78.2', stc: '39', shgc: '68', fireRating: '45' },
      { block: 'Neutro R09 T 1S', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '78', shadingCoeff: '90.8', stc: '41', shgc: '79', fireRating: '45' },
      { block: 'Neutro R09 T 2S', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '76', shadingCoeff: '89.7', stc: '41', shgc: '78', fireRating: '45' },
    ],
  },
  {
    groupTitle: 'Blue · Wave & Smooth',
    rows: [
      { block: 'Blue Q19 O (Wave)', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '23', shadingCoeff: '72.4', stc: '39', shgc: '63', fireRating: '45' },
      { block: 'Blue Q19 O 1S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '20', shadingCoeff: '66.7', stc: '39', shgc: '58', fireRating: '45' },
      { block: 'Blue Q19 O 2S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '17', shadingCoeff: '64.4', stc: '39', shgc: '56', fireRating: '45' },
      { block: 'Blue Q19 T (Smooth)', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '23', shadingCoeff: '72.4', stc: '39', shgc: '63', fireRating: '45' },
      { block: 'Blue R09 O (Wave)', actualSize: '7 ½" × 3 11/16" × 3 ⅛"', weightLb: '2.9', installedWeight: '16.6', piecesPerSqFt: '4.9', uValue: '0.56', rValue: '1.79', vlt: '—', shadingCoeff: '—', stc: '41', shgc: '—', fireRating: '45' },
    ],
  },
  {
    groupTitle: 'Siena & Nordica · Wave & Smooth',
    rows: [
      { block: 'Siena Q19 O / T', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '55', shadingCoeff: '79.3', stc: '39', shgc: '69', fireRating: '45' },
      { block: 'Siena Q19 O / T 1S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '45', shadingCoeff: '70.1', stc: '39', shgc: '61', fireRating: '45' },
      { block: 'Siena Q19 O / T 2S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '37', shadingCoeff: '69.0', stc: '39', shgc: '60', fireRating: '45' },
      { block: 'Nordica Q19 O / T', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '50', shadingCoeff: '77.0', stc: '39', shgc: '67', fireRating: '45' },
      { block: 'Nordica Q19 O / T 1S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '41', shadingCoeff: '67.8', stc: '39', shgc: '59', fireRating: '45' },
      { block: 'Nordica Q19 O / T 2S', actualSize: '7 ½" × 7 ½" × 3 ⅛"', weightLb: '5.1', installedWeight: '14.5', piecesPerSqFt: '2.4', uValue: '0.46', rValue: '2.17', vlt: '33', shadingCoeff: '65.5', stc: '39', shgc: '57', fireRating: '45' },
    ],
  },
];

/* ===================== DORIC COLLECTION ===================== */

export const doricOverview = {
  title: 'Doric Collection',
  subtitle: 'Creativity, Style, Functionality & Innovation',
  description:
    'Inspired by ancient Greek columns, Doric unites classic and modern architectural geometry into dramatic linear patterns and optical depth. Available in Metalized, Frosted, and Transparent finishes, Doric can be installed vertically for a uniform fluted column effect or horizontally for rhythmic texture.',
  spacerHighlight: 'NEW Q19 DORIC SPACER AVAILABLE FOR SILICONE INSTALLATION.',
  formats: [
    {
      name: 'Doric Q19',
      size: '19cm × 19cm × 8cm | 7.5" × 7.5" × 3"',
      finishes: ['Metalized', 'Frosted', 'Transparent'],
      note: 'Compatible with the new Q19 Doric Spacer for fast, clean silicone installation.',
    },
    {
      name: 'Doric Q30',
      size: '30cm × 30cm × 8cm | 11.75" × 11.75" × 3"',
      finishes: ['Metalized', 'Frosted', 'Transparent'],
      note: 'Large-format 30×30cm architectural module for bold vertical columns or horizontal facades.',
    },
  ],
};
