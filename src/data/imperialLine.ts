/**
 * Complete product catalogue & engineering data for the Seves Glass Block Imperial Line.
 * Sourced directly from official Seves Glass Block North America Imperial Line specifications.
 */

export type ImperialPattern = {
  id: string;
  slug: string;
  aliasSlugs?: string[];
  name: string;
  series: '3" THINLINE® Series' | '4" PREMIERE® Series';
  thickness: '3"' | '4"';
  actualThickness: '3⅛"' | '3⅞"';
  description: string;
  privacyLevel: 'Low' | 'Medium' | 'Medium / High' | 'High' | 'Maximum';
  lightTransmission: number; // percentage
  energySavingsAvailable?: boolean;
  fireRatedAvailable?: boolean;
  fireRatings?: ('60 MIN' | '90 MIN')[];
  image: string;
  visualizerStyleId: string;
  sizes: string[];
  actualSizes: string[];
  bestUses: string[];
  features: string[];
  soundRating?: string;
  solarHeatGain?: string;
  uValue?: string;
  sevesUrl?: string;
  sevesSku?: string;
};

export type ImperialShape = {
  id: string;
  slug: string;
  aliasSlugs?: string[];
  name: string;
  degree?: string;
  description: string;
  patternsAvailable: string[];
  image: string;
  dimensions: string;
  actualDimensions: string;
  application: string;
  features: string[];
  sevesUrl?: string;
  sevesSku?: string;
};

export type FireRatedBlock = {
  slug: string;
  pattern: string;
  size: string;
  actualSize: string;
  rating60Min: boolean;
  rating90Min: boolean;
  notes: string;
  image: string;
  visualizerStyleId: string;
  description: string;
};

export type AccessoryItem = {
  name: string;
  system: 'Silicone (ProVantage)' | 'Mortar Assembly';
  description: string;
  role: string;
};

export type ProductFormatInfo = {
  formatCode: string; // e.g. "883", "683", "884", "12124"
  nominal: string; // e.g. '8" × 8" × 3"'
  actual: string; // e.g. '7¾" × 7¾" × 3⅛"'
  metric: string; // e.g. '19.7 × 19.7 × 8.0 cm'
  metricMm: string; // e.g. '197 × 197 × 80 mm'
  weightLbs: number;
  weightKg: number;
  cartonQty: number;
  coveragePerSqFt: number;
  sizeKey3D: string; // matches visualizer blockSizes key
  nominalW: number;
  nominalH: number;
  nominalD: number;
};

export const FORMAT_SPECS: Record<string, ProductFormatInfo> = {
  '8" × 8" × 3"': {
    formatCode: '883',
    nominal: '8" × 8" × 3"',
    actual: '7¾" × 7¾" × 3⅛"',
    metric: '19.7 × 19.7 × 8.0 cm',
    metricMm: '197 × 197 × 80 mm',
    weightLbs: 4.8,
    weightKg: 2.18,
    cartonQty: 8,
    coveragePerSqFt: 2.25,
    sizeKey3D: '8x8-3',
    nominalW: 8,
    nominalH: 8,
    nominalD: 3,
  },
  '6" × 8" × 3"': {
    formatCode: '683',
    nominal: '6" × 8" × 3"',
    actual: '5¾" × 7¾" × 3⅛"',
    metric: '14.6 × 19.7 × 8.0 cm',
    metricMm: '146 × 197 × 80 mm',
    weightLbs: 3.6,
    weightKg: 1.63,
    cartonQty: 10,
    coveragePerSqFt: 3.0,
    sizeKey3D: '6x8-3',
    nominalW: 6,
    nominalH: 8,
    nominalD: 3,
  },
  '6" × 6" × 3"': {
    formatCode: '663',
    nominal: '6" × 6" × 3"',
    actual: '5¾" × 5¾" × 3⅛"',
    metric: '14.6 × 14.6 × 8.0 cm',
    metricMm: '146 × 146 × 80 mm',
    weightLbs: 2.8,
    weightKg: 1.27,
    cartonQty: 10,
    coveragePerSqFt: 4.0,
    sizeKey3D: '6x6-3',
    nominalW: 6,
    nominalH: 6,
    nominalD: 3,
  },
  '4" × 8" × 3"': {
    formatCode: '483',
    nominal: '4" × 8" × 3"',
    actual: '3¾" × 7¾" × 3⅛"',
    metric: '9.8 × 19.7 × 8.0 cm',
    metricMm: '98 × 197 × 80 mm',
    weightLbs: 2.6,
    weightKg: 1.18,
    cartonQty: 12,
    coveragePerSqFt: 4.5,
    sizeKey3D: '4x8-3',
    nominalW: 4,
    nominalH: 8,
    nominalD: 3,
  },
  '8" × 8" × 4"': {
    formatCode: '884',
    nominal: '8" × 8" × 4"',
    actual: '7¾" × 7¾" × 3⅞"',
    metric: '19.7 × 19.7 × 10.0 cm',
    metricMm: '197 × 197 × 100 mm',
    weightLbs: 6.0,
    weightKg: 2.72,
    cartonQty: 6,
    coveragePerSqFt: 2.25,
    sizeKey3D: '8x8',
    nominalW: 8,
    nominalH: 8,
    nominalD: 4,
  },
  '6" × 8" × 4"': {
    formatCode: '684',
    nominal: '6" × 8" × 4"',
    actual: '5¾" × 7¾" × 3⅞"',
    metric: '14.6 × 19.7 × 10.0 cm',
    metricMm: '146 × 197 × 100 mm',
    weightLbs: 4.5,
    weightKg: 2.04,
    cartonQty: 8,
    coveragePerSqFt: 3.0,
    sizeKey3D: '6x8',
    nominalW: 6,
    nominalH: 8,
    nominalD: 4,
  },
  '6" × 6" × 4"': {
    formatCode: '664',
    nominal: '6" × 6" × 4"',
    actual: '5¾" × 5¾" × 3⅞"',
    metric: '14.6 × 14.6 × 10.0 cm',
    metricMm: '146 × 146 × 100 mm',
    weightLbs: 3.5,
    weightKg: 1.59,
    cartonQty: 8,
    coveragePerSqFt: 4.0,
    sizeKey3D: '6x6',
    nominalW: 6,
    nominalH: 6,
    nominalD: 4,
  },
  '4" × 8" × 4"': {
    formatCode: '484',
    nominal: '4" × 8" × 4"',
    actual: '3¾" × 7¾" × 3⅞"',
    metric: '9.8 × 19.7 × 10.0 cm',
    metricMm: '98 × 197 × 100 mm',
    weightLbs: 3.2,
    weightKg: 1.45,
    cartonQty: 10,
    coveragePerSqFt: 4.5,
    sizeKey3D: '4x8',
    nominalW: 4,
    nominalH: 8,
    nominalD: 4,
  },
  '12" × 12" × 4"': {
    formatCode: '12124',
    nominal: '12" × 12" × 4"',
    actual: '11¾" × 11¾" × 3⅞"',
    metric: '29.8 × 29.8 × 10.0 cm',
    metricMm: '298 × 298 × 100 mm',
    weightLbs: 13.5,
    weightKg: 6.12,
    cartonQty: 2,
    coveragePerSqFt: 1.0,
    sizeKey3D: '12x12',
    nominalW: 12,
    nominalH: 12,
    nominalD: 4,
  },
};

export const SHAPE_PATTERN_IMAGES: Record<string, { Cortina: string; Nubio: string }> = {
  'end-block': {
    Cortina: '/images/products/shape-end-block.jpg',
    Nubio: '/images/products/shape-end-block-nubio.jpg',
  },
  'double-end': {
    Cortina: '/images/products/shape-double-end.jpg',
    Nubio: '/images/products/shape-double-end-nubio.jpg',
  },
  allbend: {
    Nubio: '/images/products/shape-allbend-22-5.jpg',
    Cortina: '/images/products/shape-allbend-cortina.jpg',
  },
  tridron: {
    Nubio: '/images/products/shape-tridron-45.jpg',
    Cortina: '/images/products/shape-tridron-cortina.jpg',
  },
  'corner-90': {
    Cortina: '/images/products/shape-corner-90.jpg',
    Nubio: '/images/products/shape-corner-nubio.jpg',
  },
};

/**
 * Returns the format-adapted image URL for a given product image and nominal size.
 * Resolves to the authentic size-specific Seves manufacturer photograph.
 */
export function getProductFormatImage(image: string, sizeNominal: string): string {
  if (!image) return image;
  if (image.includes('shape-')) return image;

  const is4x8 = sizeNominal.includes('4" × 8"') || sizeNominal.includes('4x8');
  const is6x8 = sizeNominal.includes('6" × 8"') || sizeNominal.includes('6x8');
  const is6x6 = sizeNominal.includes('6" × 6"') || sizeNominal.includes('6x6');

  const cleanBase = image.replace(/-(4x8|6x8|6x6|sq)\.(jpg|png|webp)$/, '').replace(/\.(jpg|png|webp)$/, '');

  if (is4x8) {
    return `${cleanBase}-4x8.jpg`;
  }
  if (is6x8) {
    return `${cleanBase}-6x8.jpg`;
  }
  if (is6x6) {
    return `${cleanBase}-6x6.jpg`;
  }
  return image;
}

export function getFormatSpecs(nominal: string): ProductFormatInfo {
  return (
    FORMAT_SPECS[nominal] || {
      formatCode: 'Custom',
      nominal,
      actual: nominal,
      metric: 'Standard Metric',
      metricMm: 'Standard mm',
      weightLbs: 6.0,
      weightKg: 2.7,
      cartonQty: 6,
      coveragePerSqFt: 2.25,
      sizeKey3D: '8x8',
      nominalW: 8,
      nominalH: 8,
      nominalD: 4,
    }
  );
}

/** 3" THINLINE® Series Patterns (3⅛" Actual Depth) */
export const thinlinePatterns: ImperialPattern[] = [
  {
    id: 'thinline-alpha',
    slug: 'alpha',
    aliasSlugs: ['883-alpha'],
    name: 'Alpha',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'This new circular pattern gives an exciting new way to bring more light and drama to any project.',
    privacyLevel: 'Low',
    lightTransmission: 85,
    image: '/images/products/thin-alpha.jpg',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"'],
    bestUses: ['Accent panels', 'Living room partitions', 'Dramatic focal entryways', 'Commercial lobby features'],
    features: ['Concentric circular target lens', 'High natural daylight transmission (~85%)', 'Smooth exterior face for easy cleaning', 'Lightweight 3" thickness reduces structural wall load'],
    soundRating: 'STC 38',
    solarHeatGain: '0.72',
    uValue: '0.51 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/883-alpha/',
    sevesSku: '883-ALPHA',
  },
  {
    id: 'thinline-nubio',
    slug: 'nubio',
    aliasSlugs: ['8x8x3-nubio'],
    name: 'Nubio',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Intersecting random wave pattern that provides an attractive appearance and excellent privacy. Smooth surfaces for easy cleaning.',
    privacyLevel: 'Medium / High',
    lightTransmission: 75,
    energySavingsAvailable: true,
    image: '/images/products/thin-nubio.jpg',
    visualizerStyleId: 'nubio',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Bathroom windows', 'Walk-in shower walls', 'Basement security windows', 'Exterior window replacements'],
    features: ['America’s most popular residential wave pattern', 'Balances generous daylight with dependable silhouette privacy', 'Smooth exterior glass faces make bathroom cleaning effortless', 'Available in Energy Savings thermal insulation in 8×8×3'],
    soundRating: 'STC 39',
    solarHeatGain: '0.68',
    uValue: '0.48 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-nubio/',
    sevesSku: '883-NUBIO',
  },
  {
    id: 'thinline-aktis',
    slug: 'aktis',
    aliasSlugs: ['883-aktis'],
    name: 'Aktis',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Contemporary diamond prismatic design that creates maximum privacy and allows moderate light transmission.',
    privacyLevel: 'Maximum',
    lightTransmission: 55,
    image: '/images/products/thin-aktis.png',
    visualizerStyleId: 'aktis',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Street-facing residential windows', 'Ground level private bathrooms', 'Doctor office partitions', 'Conference rooms'],
    features: ['High-refraction pyramidal diamond prisms', 'Maximum silhouette distortion for full visual security', 'Striking contemporary geometric appearance', 'Ideal for zero-curtain street facing installations'],
    soundRating: 'STC 39',
    solarHeatGain: '0.62',
    uValue: '0.50 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/883-aktis/',
    sevesSku: '883-AKTIS',
  },
  {
    id: 'thinline-clarity',
    slug: 'clarity',
    aliasSlugs: ['8x8x3-clarity'],
    name: 'Clarity',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. This is your best choice for passive solar collection and visual clarity.',
    privacyLevel: 'Low',
    lightTransmission: 92,
    energySavingsAvailable: true,
    image: '/images/products/thin-clarity.jpg',
    visualizerStyleId: 'clarity',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Passive solar sunrooms', 'Kitchen greenhouse windows', 'Display openings requiring glass safety', 'Interior light borrowed transoms'],
    features: ['Optically clear smooth distortion-free faces', 'Highest natural light transmission (~92%)', 'Thermal insulation far superior to single-pane glass', 'Energy Savings thermal barrier available in 8×8×3'],
    soundRating: 'STC 37',
    solarHeatGain: '0.78',
    uValue: '0.46 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-clarity/',
    sevesSku: '883-CLARITY',
  },
  {
    id: 'thinline-ice',
    slug: 'ice',
    aliasSlugs: ['8x8x3-icy', 'icy'],
    name: 'Ice',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Random texture built over the Nubio pattern. More privacy but without a fixed geometric design.',
    privacyLevel: 'Maximum',
    lightTransmission: 62,
    image: '/images/products/thin-ice.jpg',
    visualizerStyleId: 'ice-frosted',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Full-privacy showers', 'Restroom exterior windows', 'Subtle natural light walls', 'Spa enclosures'],
    features: ['Organic ice-crackle stippled face texture', 'Prevents silhouettes from any distance or lighting angle', 'Diffuses harsh direct sunlight into a soft glow', 'Seamless pairing with bathroom tilework'],
    soundRating: 'STC 39',
    solarHeatGain: '0.64',
    uValue: '0.49 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-icy/',
    sevesSku: '883-ICY',
  },
  {
    id: 'thinline-diamond',
    slug: 'diamond',
    aliasSlugs: ['8x8x3-dm', 'dm'],
    name: 'Diamond',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'This repeated diamond pattern features a raised half sphere in each center for a stylish look that also allows for privacy.',
    privacyLevel: 'High',
    lightTransmission: 68,
    image: '/images/products/thin-diamond.jpg',
    visualizerStyleId: 'diamond-cut',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Modern decorative panels', 'Entry sidelites', 'Kitchen dividing counters', 'Architectural dividers'],
    features: ['Raised spherical optical lenses at every diamond intersection', 'Creates sparkling dynamic light play as ambient sun shifts', 'High privacy level suitable for front door surrounds', 'Classic Seves decorative craftsmanship'],
    soundRating: 'STC 38',
    solarHeatGain: '0.66',
    uValue: '0.50 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-dm/',
    sevesSku: '883-DM',
  },
  {
    id: 'thinline-bronze',
    slug: 'bronze',
    aliasSlugs: ['883-bronze', '8x8x3-bronze'],
    name: 'Bronze',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'The wavy undulations of this pattern provides moderate light transmission with a subtle visual distortion in a light brown color.',
    privacyLevel: 'Medium',
    lightTransmission: 45,
    image: '/images/products/thin-bronze.jpg',
    visualizerStyleId: 'bronze-diamond',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"'],
    bestUses: ['Warm earth-tone accents', 'Sunrooms with solar glare control', 'Rustic and contemporary facades'],
    features: ['Rich integral light bronze body glass (not surface painted)', 'Reduces solar glare and heat gain in southern exposures', 'Warm, welcoming ambient interior illumination', 'Available in 8" × 8" × 3" (883) and 6" × 8" × 3" (683) formats'],
    soundRating: 'STC 39',
    solarHeatGain: '0.45',
    uValue: '0.51 BTU/(hr·ft²·°F)',
    sevesSku: '883-BRONZE',
  },
];

/** 4" PREMIERE® Series Patterns (3⅞" Actual Depth) */
export const premierePatterns: ImperialPattern[] = [
  {
    id: 'premiere-nubio',
    slug: 'nubio-4',
    aliasSlugs: ['884-nubio'],
    name: 'Nubio (4" Premiere)',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The wavy undulations of this pattern provides maximum light transmission with subtle visual distortion. Available in THICKSET 60 & 90 minute fire-rated models.',
    privacyLevel: 'Medium / High',
    lightTransmission: 78,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/products/prem-nubio-4.jpg',
    visualizerStyleId: 'nubio',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"', '11¾" × 11¾" × 3⅞"'],
    bestUses: ['Commercial building facades', 'Demising fire separation walls', 'Curved shower enclosures', 'Freestanding partitions'],
    features: ['Heaviest commercial wall structure with 3⅞" actual depth', 'Full compatibility with all 5 Premiere shapes (Allbend, Tridron, Corner, EndBlocks)', 'ThickSet 60 & 90 min fire-rated options for commercial code compliance', 'Superior STC 42 sound deadening for high-noise environments'],
    soundRating: 'STC 42',
    solarHeatGain: '0.65',
    uValue: '0.44 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/884-nubio/',
    sevesSku: '884-NUBIO',
  },
  {
    id: 'premiere-alpha',
    slug: 'alpha-4',
    aliasSlugs: ['884-alpha', '8x8x4-alpha'],
    name: 'Alpha (4" Premiere)',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'This new circular pattern gives an exciting new way to bring more light and drama to any project with full 4" structural stability.',
    privacyLevel: 'Low',
    lightTransmission: 85,
    image: '/images/products/thin-alpha.jpg',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Auditoriums and lobbies', 'Large scale decorative panels', 'Architectural feature walls', 'Commercial entrances'],
    features: ['Dynamic circular bullseye geometry', 'Full 4" structural wind-load resistance for multi-story atrium walls', 'Official 884 format (8" × 8" × 4")', 'Distributes high-volume natural light deep into building floorplates'],
    soundRating: 'STC 41',
    solarHeatGain: '0.70',
    uValue: '0.45 BTU/(hr·ft²·°F)',
    sevesSku: '884-ALPHA',
  },
  {
    id: 'premiere-cortina',
    slug: 'cortina',
    aliasSlugs: ['8x8x4-cortina'],
    name: 'Cortina',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Non-directional pattern lets light in without sacrificing privacy. Maximum light transmission and privacy.',
    privacyLevel: 'High',
    lightTransmission: 78,
    image: '/images/products/prem-cortina-4.jpg',
    visualizerStyleId: 'cortina',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"', '11¾" × 11¾" × 3⅞"'],
    bestUses: ['Medical facilities', 'Executive conference rooms', 'Curved partition walls', 'Upscale master bath suites'],
    features: ['Non-directional stippled crystal texture', 'Pairs with all 5 Premiere Shape blocks (EndBlock, Allbend, Tridron, Corner)', 'Includes 12×12 Icescapes large format unit', 'High privacy protection with substantial daylight transmission'],
    soundRating: 'STC 42',
    solarHeatGain: '0.67',
    uValue: '0.44 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-cortina/',
    sevesSku: '884-CORTINA',
  },
  {
    id: 'premiere-clarity',
    slug: 'clarity-4',
    aliasSlugs: ['8x8x4-clarity'],
    name: 'Clarity (4" Premiere)',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. THICKSET 60 & 90 rated for fire safety.',
    privacyLevel: 'Low',
    lightTransmission: 92,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/products/prem-clarity-4.jpg',
    visualizerStyleId: 'clarity',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"', '11¾" × 11¾" × 3⅞"'],
    bestUses: ['Cleanroom observation windows', 'Passive solar institutional facades', 'Stairway enclosures', 'Commercial display corridors'],
    features: ['Flawless distortion-free clarity with maximum commercial wall thickness', 'UL listed ThickSet 60 & 90 min fire barrier certification', 'Available across all 5 standard nominal sizes including 12×12', 'Substantial thermal and acoustical sound barrier performance'],
    soundRating: 'STC 41',
    solarHeatGain: '0.76',
    uValue: '0.43 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-clarity/',
    sevesSku: '884-CLARITY',
  },
  {
    id: 'premiere-cross-ribbed',
    slug: 'cross-ribbed',
    aliasSlugs: ['8x8x4-cross-ribbed'],
    name: 'Cross Ribbed',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Rounded and perpendicular flutes diffuse light while allowing maximum light transmission and a medium degree of privacy.',
    privacyLevel: 'Medium',
    lightTransmission: 80,
    image: '/images/products/prem-cross-ribbed.jpg',
    visualizerStyleId: 'cross-ribbed',
    sizes: ['8" × 8" × 4"', '12" × 12" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"', '11¾" × 11¾" × 3⅞"'],
    bestUses: ['Mid-century modern renovations', 'Vertical light towers', 'Stairwell illumination', 'Boutique hospitality walls'],
    features: ['Perpendicular fluted linear ribbing on opposing glass faces', 'Creates optical grid diffusion that scatters glare', 'High structural wind load resistance', 'Standard 884 architectural format'],
    soundRating: 'STC 42',
    solarHeatGain: '0.69',
    uValue: '0.44 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-cross-ribbed/',
    sevesSku: '884-CROSS-RIBBED',
  },
  {
    id: 'premiere-light-diffusing',
    slug: 'light-diffusing',
    aliasSlugs: ['884-light-diffusing'],
    name: 'Light Diffusing',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The fine grid design of the closely spaced ridges in this pattern offers moderate light transmission and a maximum degree of privacy.',
    privacyLevel: 'Maximum',
    lightTransmission: 58,
    image: '/images/products/prem-light-diffusing.jpg',
    visualizerStyleId: 'light-diffusing',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['High-security perimeter walls', 'Privacy locker rooms', 'Mechanical equipment screens', 'Industrial perimeter facades'],
    features: ['Ultra-fine micro-ridge grid for maximum obscuration', 'Eliminates shadows and silhouettes under back-lit conditions', 'Heavy 4" commercial glass walls for maximum security', 'Ideal for property-line commercial applications'],
    soundRating: 'STC 43',
    solarHeatGain: '0.58',
    uValue: '0.45 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/884-light-diffusing/',
    sevesSku: '884-LIGHT-DIFFUSING',
  },
  {
    id: 'premiere-arctic',
    slug: 'arctic',
    aliasSlugs: ['8x8x4-arctic'],
    name: 'Arctic',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The frosted glass appearance yields excellent privacy without pattern. Texture on inside of glass for easy cleaning.',
    privacyLevel: 'Maximum',
    lightTransmission: 60,
    image: '/images/products/prem-arctic.jpg',
    visualizerStyleId: 'arctic',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Spa and wellness showers', 'Healthcare consultation spaces', 'Restroom privacy partitions', 'Executive boardrooms'],
    features: ['Frost texture sealed on internal cavity face — smooth exterior surfaces clean easily', 'Provides complete privacy without any visible geometric pattern', 'Diffuses bright sun rays into ambient soft interior lighting', 'Commercial 4" Premiere stability for high-traffic environments'],
    soundRating: 'STC 43',
    solarHeatGain: '0.60',
    uValue: '0.44 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-arctic/',
    sevesSku: '884-ARCTIC',
  },
  {
    id: 'premiere-regent',
    slug: 'regent',
    aliasSlugs: ['8x8x4-regent'],
    name: 'Regent',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Multi-faceted diamond patterns for strong sun dappled shadows and a sparkling effect in bright sunlight and offers moderate light and privacy.',
    privacyLevel: 'Medium / High',
    lightTransmission: 70,
    image: '/images/products/prem-regent.jpg',
    visualizerStyleId: 'regent',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Sunlit entryways', 'Patio and garden walls', 'Decorative residential dividers', 'Feature wine cellar walls'],
    features: ['Multi-faceted diamond crystal face geometry', 'Casts intricate sparkling prismatic shadows in direct sun', 'Substantial 4" Premiere depth and acoustic dampening', 'Striking visual contrast when paired with smooth border glass'],
    soundRating: 'STC 42',
    solarHeatGain: '0.65',
    uValue: '0.45 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-regent/',
    sevesSku: '884-REGENT',
  },
];

/** 4" PREMIERE® Series Shapes & Finishing Units */
export const premiereShapes: ImperialShape[] = [
  {
    id: 'shape-endblock',
    slug: 'end-block',
    aliasSlugs: ['884-cortina-end-block'],
    name: '8" End Block',
    description: 'The rounded, finished surface on one edge makes the block virtually disappear when used on the edge of panels, step-down walls, or free-standing room dividers.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/shape-end-block.jpg',
    dimensions: '8" × 8" × 4"',
    actualDimensions: '7¾" × 7¾" × 3⅞"',
    application: 'Finished vertical and horizontal perimeter edges without needing caps or trim frames.',
    features: ['Smooth radiused rounded finished outer face', 'Eliminates need for metal caps, wood framing, or vinyl channels', 'Pairs with standard 8×8 and 6×8 Premiere blocks', 'Available in both Nubio wave and Cortina non-directional patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/884-cortina-end-block/',
    sevesSku: '884-CORTINA-END-BLOCK',
  },
  {
    id: 'shape-double-end',
    slug: 'double-end',
    aliasSlugs: ['884-cortina-double-end'],
    name: '8" Double End',
    description: 'Arched, soft edges to round out your design options or finish panels. Use with 8" End Block for stepped panels, shower door thresholds, and rounded tops.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/shape-double-end.jpg',
    dimensions: '8" × 8" × 4"',
    actualDimensions: '7¾" × 7¾" × 3⅞"',
    application: 'Stepped wall transitions, corner terminations, and rounded caps.',
    features: ['Two radiused corners forming an arched cap', 'Ideal for cascading stepped wall designs and shower returns', 'Factory molded structural glass corner radius', 'Matches Nubio and Cortina textures perfectly'],
    sevesUrl: 'https://www.sevesglassblock.com/product/884-cortina-double-end/',
    sevesSku: '884-CORTINA-DOUBLE-END',
  },
  {
    id: 'shape-allbend',
    slug: 'allbend',
    aliasSlugs: ['4x8x4-nubio-all-bend-22-5'],
    name: '8" Allbend 22.5°',
    degree: '22.5°',
    description: 'A brilliant way to create smooth graceful curves and columns by forming consistent, tight curves. Ideally suited for freestanding curved walls and rounded shower enclosures.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/shape-allbend-22-5.jpg',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '3¾" × 7¾" × 3⅞" (22.5° Radius)',
    application: '16 blocks create a full 360° circle; 4 blocks create a smooth 90° curve.',
    features: ['Engineered 22.5° angled side faces for continuous curves', 'Constructs freestanding circular shower enclosures and curved partitions', '16 units form an exact 360-degree round column', '4 units form a gradual sweeping 90-degree corner'],
    sevesUrl: 'https://www.sevesglassblock.com/product/4x8x4-nubio-all-bend-22-5/',
    sevesSku: '484-NUBIO-ALL-BEND-22-5',
  },
  {
    id: 'shape-tridron',
    slug: 'tridron',
    aliasSlugs: ['4x8x4-nubio-45-angle'],
    name: '8" Tridron 45°',
    degree: '45°',
    description: 'The unique triangular shape of this block lets you create everything from 45-degree angles to full multi-faceted columns and circular configurations.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/shape-tridron-45.jpg',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '3¾" × 7¾" × 3⅞" (45° Facet)',
    application: '45° wall corners, octagonal enclosures, and serpentine partition walls.',
    features: ['Precise 45-degree angled corner unit', 'Builds octagonal enclosures, corner returns, and faceted serpentine walls', 'Maintains continuous mortar joint alignment with standard blocks', 'Available in both Nubio and Cortina patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/4x8x4-nubio-45-angle/',
    sevesSku: '484-NUBIO-45-ANGLE',
  },
  {
    id: 'shape-corner',
    slug: 'corner-90',
    aliasSlugs: ['484-cortina-90-corner'],
    name: '8" Corner 90°',
    degree: '90°',
    description: 'Radiused corner unit allows you to form seamless 90-degree corners resulting in a gently rounded, continuous, mortar-matched glass face.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/shape-corner-90.jpg',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '3¾" × 7¾" × 3⅞" (90° Corner)',
    application: 'Square shower enclosures, 90° perimeter returns, and cubicle partitions.',
    features: ['Gently radiused 90-degree continuous glass corner', 'Eliminates bulky corner framing or sharp glass edges', 'Structural integrity matches standard 4" Premiere block', 'Matches both Nubio and Cortina texture surfaces'],
    sevesUrl: 'https://www.sevesglassblock.com/product/484-cortina-90-corner/',
    sevesSku: '484-CORTINA-90-CORNER',
  },
];

/** 4" Fire-Rated Glass Blocks (UL Tested) */
export const fireRatedBlocks: FireRatedBlock[] = [
  {
    slug: 'fire-rated-nubio',
    pattern: 'Nubio Fire Block',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: true,
    notes: 'UL listed ThickSet construction for commercial egress corridors and property-line setbacks.',
    image: '/images/products/prem-nubio-4.jpg',
    visualizerStyleId: 'nubio',
    description: 'The industry-standard fire barrier glass block. ThickSet glass face construction provides 60 or 90 minutes of fire containment while allowing 78% natural light transmission.',
  },
  {
    slug: 'fire-rated-clarity',
    pattern: 'Clarity Fire Block (8×8)',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: true,
    notes: 'High visual light transmission combined with 60 or 90-minute fire barrier integrity.',
    image: '/images/products/prem-clarity-4.jpg',
    visualizerStyleId: 'clarity',
    description: 'Optically clear ThickSet glass block certified for 60 and 90-minute fire resistance. Allows clear two-way vision in commercial stairwells and hospital corridors.',
  },
  {
    slug: 'fire-rated-clarity-6x6',
    pattern: 'Clarity Fire Block (6×6)',
    size: '6" × 6" × 4"',
    actualSize: '5¾" × 5¾" × 3⅞"',
    rating60Min: true,
    rating90Min: true,
    notes: 'Compact square format tested and certified for both 60-minute and 90-minute fire separation walls.',
    image: '/images/products/prem-clarity-4.jpg',
    visualizerStyleId: 'clarity',
    description: 'High-density 6" format tested and certified specifically for 60-minute and severe 90-minute fire separation barriers and property boundary restrictions.',
  },
  {
    slug: 'fire-rated-spray',
    pattern: 'Spray Fire Block',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: false,
    notes: 'Diffused textured face providing 60-minute fire resistance and elevated privacy.',
    image: '/images/products/prem-light-diffusing.jpg',
    visualizerStyleId: 'light-diffusing',
    description: 'Textured diffused surface designed for 60-minute fire separations where complete silhouette privacy is required.',
  },
  {
    slug: 'fire-rated-endura',
    pattern: 'Endura Fire Block',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: false,
    rating90Min: true,
    notes: 'Maximum structural heat resistance formulation rated for 90 minutes with hose stream test pass.',
    image: '/images/products/prem-nubio-4.jpg',
    visualizerStyleId: 'nubio',
    description: 'Heavyweight thermal barrier block passing both 90-minute fire endurance and high-pressure thermal shock hose stream tests.',
  },
];

/** Size Availability Matrix (from Brochure) */
export const thinlineSizeMatrix = [
  { pattern: 'Nubio', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: true },
  { pattern: 'Diamond', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Ice', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Clarity', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: true },
  { pattern: 'Aktis', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Alpha', s8x8: true, s6x8: false, s6x6: false, s4x8: false, energySaving: false },
  { pattern: 'Bronze', s8x8: true, s6x8: true, s6x6: true, s4x8: false, energySaving: false },
];

export const premiereSizeMatrix = [
  { pattern: 'Nubio', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Cortina', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true, note: 'ICESCAPES' },
  { pattern: 'Alpha', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Clarity', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Cross Ribbed', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: true },
  { pattern: 'Arctic', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Light Diffusing', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Regent', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
];

/** Installation Systems & Accessories */
export const accessoriesList: AccessoryItem[] = [
  {
    name: 'ProVantage Anchors',
    system: 'Silicone (ProVantage)',
    description: 'Specialized stainless steel framing anchors designed to tie silicone-bonded glass block assemblies rigidly into surrounding perimeter studs.',
    role: 'Perimeter framing connection',
  },
  {
    name: 'ProVantage Horizontal & Vertical Spacers',
    system: 'Silicone (ProVantage)',
    description: 'Precision molded vinyl spacer channels creating seamless, mortarless silicone joint alignments between blocks.',
    role: 'Joint spacing & alignment',
  },
  {
    name: 'Perimeter Channel',
    system: 'Silicone (ProVantage)',
    description: 'Extruded vinyl border channel providing a clean, finished threshold for pre-assembled and DIY glass block panels.',
    role: 'Boundary casing & track',
  },
  {
    name: 'ProVantage Glass Block Silicone',
    system: 'Silicone (ProVantage)',
    description: 'Neutral-cure, mildew-resistant silicone specifically formulated for maximum chemical adhesion to Seves glass block faces.',
    role: 'Mortarless joint adhesion',
  },
  {
    name: 'Panel Reinforcing (Ladder Wire)',
    system: 'Mortar Assembly',
    description: 'Galvanized dual-wire ladder reinforcing embedded into mortar beds every two courses for seismic and wind load resistance.',
    role: 'Structural tension reinforcement',
  },
  {
    name: 'Panel Anchors',
    system: 'Mortar Assembly',
    description: 'Perforated 20-gauge galvanized steel expansion anchors tying mortar joints directly into masonry or wood jambs.',
    role: 'Jamb & head tie-down',
  },
  {
    name: 'Expansion Foam Strips',
    system: 'Mortar Assembly',
    description: 'Closed-cell polyethylene expansion foam installed at head and jamb perimeters to accommodate thermal building movement.',
    role: 'Thermal movement cushion',
  },
  {
    name: 'Mortar Spacers',
    system: 'Mortar Assembly',
    description: 'Heavy-duty engineered cross spacers maintaining consistent ¼" mortar joints while supporting block weight during curing.',
    role: 'Uniform mortar bed control',
  },
];

/** Imperial Line FAQs */
export const imperialFaqs = [
  {
    q: 'What is the practical difference between the 3" THINLINE® and 4" PREMIERE® series?',
    a: 'The 3" THINLINE® series (actual depth 3⅛") weighs approximately 20% less and is engineered primarily for residential window replacements, interior partitions, and retrofit projects where frame depth is constrained. The 4" PREMIERE® series (actual depth 3⅞") is commercial grade, offering superior sound transmission loss (STC ratings up to 45), higher structural wind load capacities, full compatibility with curved corner/shape blocks, and optional 60/90-minute fire ratings.',
  },
  {
    q: 'Can I combine 3" and 4" blocks in the same wall panel?',
    a: 'No. Because 3" THINLINE® (3⅛" actual) and 4" PREMIERE® (3⅞" actual) have different depths, they cannot be mixed within the same planar wall. However, you can use 4" Premiere for freestanding walls requiring rounded EndBlocks or curved Allbend units, and 3" Thinline for exterior window openings.',
  },
  {
    q: 'Should I choose the Silicone ProVantage System or Traditional Mortar?',
    a: 'The Silicone ProVantage System is ideal for DIYers and interior applications (showers, dividers) because it requires no messy mortar mixing, cures quickly, and creates clean, bright joint lines. Traditional mortar assembly is required for all fire-rated walls, high-wind exterior facades, and large commercial walls exceeding 250 square feet.',
  },
  {
    q: 'How do 4" Premiere shapes (End Block, Double End, Allbend, Tridron, Corner) work together?',
    a: 'All 4" Premiere shapes are available in both Nubio and Cortina patterns to match standard rectangular blocks seamlessly. End Blocks cap free vertical edges (such as walk-in shower openings), Double Ends cap top-step transitions, Allbends create smooth gentle curves (16 blocks for a full 360° circle), Tridrons create 45° angled corners, and Corner 90° units create crisp, gently rounded 90° corners.',
  },
  {
    q: 'Are Seves Imperial Line glass blocks available in stock for immediate pickup in Texas?',
    a: 'Yes! First Impression Glass is the master stocking distributor in Red Oak, TX. We keep full inventories of 3" Thinline, 4" Premiere, Premiere Shapes, Fire-Rated blocks, and both silicone and mortar installation hardware on our shelves ready for pickup or same-day dispatch across Dallas-Fort Worth and the Southwest.',
  },
];

/** Lookup helpers for Single Product Page */
export function getAllImperialSlugs(): string[] {
  const pSlugs = [...thinlinePatterns, ...premierePatterns].flatMap((p) => [p.slug, ...(p.aliasSlugs || [])]);
  const sSlugs = premiereShapes.flatMap((s) => [s.slug, ...(s.aliasSlugs || [])]);
  const fSlugs = fireRatedBlocks.map((f) => f.slug);
  return [...new Set([...pSlugs, ...sSlugs, ...fSlugs])];
}

export type UnifiedImperialProduct = {
  slug: string;
  name: string;
  type: 'pattern' | 'shape' | 'fire';
  series: string;
  thickness: string;
  actualThickness: string;
  description: string;
  image: string;
  visualizerStyleId: string;
  sizes: string[];
  actualSizes: string[];
  privacyLevel: string;
  lightTransmission: number;
  features: string[];
  bestUses: string[];
  fireRatings?: string[];
  energySavingsAvailable?: boolean;
  fireRatedAvailable?: boolean;
  soundRating?: string;
  uValue?: string;
  solarHeatGain?: string;
  sevesUrl?: string;
  sevesSku?: string;
};

export function getImperialProductBySlug(slug: string): UnifiedImperialProduct | null {
  // Check standard patterns
  const p = [...thinlinePatterns, ...premierePatterns].find(
    (item) => item.slug === slug || (item.aliasSlugs && item.aliasSlugs.includes(slug))
  );
  if (p) {
    return {
      slug: p.slug,
      name: p.name,
      type: 'pattern',
      series: p.series,
      thickness: p.thickness,
      actualThickness: p.actualThickness,
      description: p.description,
      image: p.image,
      visualizerStyleId: p.visualizerStyleId,
      sizes: p.sizes,
      actualSizes: p.actualSizes,
      privacyLevel: p.privacyLevel,
      lightTransmission: p.lightTransmission,
      features: p.features,
      bestUses: p.bestUses,
      fireRatings: p.fireRatings,
      energySavingsAvailable: p.energySavingsAvailable,
      fireRatedAvailable: p.fireRatedAvailable,
      soundRating: p.soundRating || 'STC 39',
      uValue: p.uValue || '0.48 BTU/(hr·ft²·°F)',
      solarHeatGain: p.solarHeatGain || '0.68',
      sevesUrl: p.sevesUrl,
      sevesSku: p.sevesSku,
    };
  }

  // Check shapes
  const s = premiereShapes.find(
    (item) => item.slug === slug || (item.aliasSlugs && item.aliasSlugs.includes(slug))
  );
  if (s) {
    const isNarrow = s.slug === 'allbend' || s.slug === 'tridron' || s.slug === 'corner-90';
    const nominal = isNarrow ? '4" × 8" × 4"' : '8" × 8" × 4"';
    return {
      slug: s.slug,
      name: s.name,
      type: 'shape',
      series: '4" PREMIERE® Series Shapes',
      thickness: '4"',
      actualThickness: '3⅞"',
      description: s.description,
      image: s.image,
      visualizerStyleId: s.slug,
      sizes: [nominal],
      actualSizes: [s.actualDimensions],
      privacyLevel: 'High (Nubio / Cortina)',
      lightTransmission: 76,
      features: s.features,
      bestUses: [s.application, 'Shower perimeter finish', 'Curved partitions', 'Architectural room dividers'],
      soundRating: 'STC 42',
      uValue: '0.44 BTU/(hr·ft²·°F)',
      solarHeatGain: '0.66',
      sevesUrl: s.sevesUrl,
      sevesSku: s.sevesSku,
    };
  }

  // Check fire-rated blocks
  const f = fireRatedBlocks.find((item) => item.slug === slug);
  if (f) {
    return {
      slug: f.slug,
      name: f.pattern,
      type: 'fire',
      series: '4" Fire-Rated Commercial Series',
      thickness: '4"',
      actualThickness: '3⅞"',
      description: f.description,
      image: f.image,
      visualizerStyleId: f.visualizerStyleId,
      sizes: [f.size],
      actualSizes: [f.actualSize],
      privacyLevel: 'Medium / High',
      lightTransmission: 75,
      features: [f.notes, 'UL listed for 60 / 90 minute fire separation', 'ThickSet heavy glass wall construction', 'Tested under high-pressure thermal shock hose stream'],
      bestUses: ['Commercial stairwells', 'Property line setback walls', 'Elevator shaft enclosures', 'Corridor fire barriers'],
      fireRatings: [f.rating60Min ? '60 MIN' : '', f.rating90Min ? '90 MIN' : ''].filter(Boolean),
      soundRating: 'STC 45',
      uValue: '0.42 BTU/(hr·ft²·°F)',
      solarHeatGain: '0.62',
      sevesSku: f.pattern.toUpperCase().replace(/\s+/g, '-'),
    };
  }

  return null;
}
