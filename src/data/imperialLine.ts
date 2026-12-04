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
    Cortina: '/images/products/premiere/premiere-endblock.webp',
    Nubio: '/images/products/premiere/premiere-endblock.webp',
  },
  'double-end': {
    Cortina: '/images/products/premiere/premiere-double-end.webp',
    Nubio: '/images/products/premiere/premiere-double-end.webp',
  },
  allbend: {
    Nubio: '/images/products/premiere/premiere-allbend.webp',
    Cortina: '/images/products/premiere/premiere-allbend.webp',
  },
  tridron: {
    Nubio: '/images/products/premiere/premiere-tridron.webp',
    Cortina: '/images/products/premiere/premiere-tridron.webp',
  },
  'corner-90': {
    Cortina: '/images/products/premiere/premiere-90-radius-corner.webp',
    Nubio: '/images/products/premiere/premiere-90-radius-corner.webp',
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

export type SeriesOverview = {
  title: string;
  description: string;
  options: readonly string[];
};

export const thinlineSeriesInfo: SeriesOverview = {
  title: '3" Thinline® Series',
  description:
    'With its 3" block thickness, the Thinline® Series was designed for use in residential and light commercial applications. This collection comes in a wide array of patterns, sizes, clear and bronze-colored glass, with varying levels of light transmission and privacy. Most block are rated with UL-9 or NFPA 257 standards for a minimum of 45-minute fire rating.',
  options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
};

export const premiereSeriesInfo: SeriesOverview = {
  title: '4" Premiere™ Series',
  description:
    'The Premiere™ Series consists of 4" block and special shapes for both commercial and residential applications. Architects and designers are familiar with this collection as the standard in the glass block industry. Most are clear glass block, in varying sizes, with numerous pattern choices. Patterns are chosen to control variations in light transmission and levels of privacy. These block can offer enhanced resistance to impact, fire, and sound transmission. Most block are rated with UL-9 or NFPA 257 standards for a minimum of 45-minute fire rating.',
  options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
};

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
    description: 'Circular geometric pattern with maximum light transmission and visual clarity.',
    privacyLevel: 'Low',
    lightTransmission: 75,
    image: '/images/products/thinline/thinline-alpha.webp',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"'],
    bestUses: ['Accent panels', 'Living room partitions', 'Dramatic focal entryways', 'Commercial lobby features'],
    features: ['Concentric circular target lens', 'Visible light transmission 75% (±5%)', 'Smooth exterior face for easy cleaning', 'UL-9 / NFPA 257 minimum 45-minute fire rating'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'Intersecting random wave patterns, provide an attractive appearance, providing maximum light transmission and subtle visual distortion.',
    privacyLevel: 'Medium / High',
    lightTransmission: 75,
    energySavingsAvailable: true,
    image: '/images/products/thinline/thinline-nubio.webp',
    visualizerStyleId: 'nubio',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Bathroom windows', 'Walk-in shower walls', 'Basement security windows', 'Exterior window replacements'],
    features: ['America’s most popular residential wave pattern', 'Visible light transmission 75% (83% in 6×6×3)', 'Smooth exterior glass faces make bathroom cleaning effortless', 'Available in Energy Savings thermal insulation & 45-minute fire rating'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'Diamond cut pattern creates a unique pattern of light with maximum light transmission and moderate visibility.',
    privacyLevel: 'Maximum',
    lightTransmission: 75,
    image: '/images/products/thinline/thinline-aktis.webp',
    visualizerStyleId: 'aktis',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Street-facing residential windows', 'Ground level private bathrooms', 'Doctor office partitions', 'Conference rooms'],
    features: ['Diamond cut pyramidal prism faces', 'Visible light transmission 75% (±5%)', 'Striking contemporary geometric appearance', 'UL-9 / NFPA 257 minimum 45-minute fire rating'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'Faces are smooth and undistorted to transmit the most light and ultimate visibility.',
    privacyLevel: 'Low',
    lightTransmission: 84,
    energySavingsAvailable: true,
    image: '/images/products/thinline/thinline-clarity.webp',
    visualizerStyleId: 'clarity',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Passive solar sunrooms', 'Kitchen greenhouse windows', 'Display openings requiring glass safety', 'Interior light borrowed transoms'],
    features: ['Optically clear smooth distortion-free faces', 'Highest Thinline visible light transmission (84%)', 'Thermal insulation far superior to single-pane glass (R-value 1.89)', 'Energy Savings & 45-minute fire rating available'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'Random textures built over the Nubio pattern. Maximum privacy with medium light transmission without a fixed geometric design.',
    privacyLevel: 'Maximum',
    lightTransmission: 75,
    image: '/images/products/thinline/thinline-ice.webp',
    visualizerStyleId: 'ice-frosted',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Full-privacy showers', 'Restroom exterior windows', 'Subtle natural light walls', 'Spa enclosures'],
    features: ['Random textures built over the Nubio pattern', 'Maximum privacy with 75% visible light transmission', 'Diffuses harsh direct sunlight into a soft glow', 'UL-9 / NFPA 257 minimum 45-minute fire rating'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-icy/',
    sevesSku: '883-ICY',
  },
  {
    id: 'thinline-diamond',
    slug: 'diamond',
    aliasSlugs: ['8x8x3-dm', 'dm'],
    name: 'Diamond (DM)',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'This repeating diamond pattern features a raised half sphere in each diamond for a stylish look, allowing for maximum light transmission and a medium degree of privacy.',
    privacyLevel: 'Medium / High',
    lightTransmission: 75,
    image: '/images/products/thinline/thinline-diamond-dm.webp',
    visualizerStyleId: 'diamond-cut',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"', '3¾" × 7¾" × 3⅛"'],
    bestUses: ['Modern decorative panels', 'Entry sidelites', 'Kitchen dividing counters', 'Architectural dividers'],
    features: ['Raised half sphere in each repeating diamond', 'Visible light transmission 75% (±5%)', 'Medium degree of privacy with dynamic light play', 'UL-9 / NFPA 257 minimum 45-minute fire rating'],
    soundRating: 'STC 41',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x3-dm/',
    sevesSku: '883-DM',
  },
  {
    id: 'thinline-bronze',
    slug: 'bronze',
    aliasSlugs: ['883-bronze', '8x8x3-bronze', 'nubio-bronze'],
    name: 'Nubio Bronze',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'The Classic Nubio pattern, made with bronze colored glass.',
    privacyLevel: 'Medium',
    lightTransmission: 52,
    image: '/images/products/thinline/thinline-nubio-bronze.webp',
    visualizerStyleId: 'bronze-diamond',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"'],
    actualSizes: ['7¾" × 7¾" × 3⅛"', '5¾" × 7¾" × 3⅛"', '5¾" × 5¾" × 3⅛"'],
    bestUses: ['Warm earth-tone accents', 'Sunrooms with solar glare control', 'Rustic and contemporary facades'],
    features: ['Classic Nubio wave pattern in bronze-colored glass', 'Visible light transmission 52% · Shading coefficient .52', 'Reduces solar glare in southern exposures', 'Available in 8×8×3, 6×8×3, and 6×6×3 formats (45-min fire rated)'],
    soundRating: 'STC 41',
    solarHeatGain: 'N/A',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'Intersecting random wave patterns, provide an attractive appearance, providing maximum light transmission and subtle visual distortion.',
    privacyLevel: 'Medium / High',
    lightTransmission: 75,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/products/premiere/premiere-nubio.webp',
    visualizerStyleId: 'nubio',
    sizes: ['12" × 12" × 4"', '8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"'],
    actualSizes: ['11¾" × 11¾" × 3⅞"', '7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"'],
    bestUses: ['Commercial building facades', 'Demising fire separation walls', 'Curved shower enclosures', 'Freestanding partitions'],
    features: ['Heaviest commercial wall structure with 3⅞" actual depth', 'Full compatibility with all 5 Premiere shapes (Allbend, Tridron, Corner, EndBlocks)', 'ThickSet 60 & 90 min fire-rated options (45 min standard on 8×8, 6×8, 6×6, 4×8)', 'Sound transmission STC 35–41 dB across sizes'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/884-nubio/',
    sevesSku: '884-NUBIO',
  },
  {
    id: 'premiere-clarity',
    slug: 'clarity-4',
    aliasSlugs: ['8x8x4-clarity'],
    name: 'Clarity (4" Premiere)',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Faces are smooth and undistorted to transmit the most light and ultimate visibility.',
    privacyLevel: 'Low',
    lightTransmission: 91,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/products/premiere/premiere-clarity.webp',
    visualizerStyleId: 'clarity',
    sizes: ['12" × 12" × 4"', '8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"'],
    actualSizes: ['11¾" × 11¾" × 3⅞"', '7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"'],
    bestUses: ['Cleanroom observation windows', 'Passive solar institutional facades', 'Stairway enclosures', 'Commercial display corridors'],
    features: ['Flawless distortion-free clarity (91% visible light transmission)', 'UL listed ThickSet 60 & 90 min fire barrier certification', 'Available across all 5 standard nominal sizes including 12×12×4', 'Substantial thermal (R-value 1.89) and acoustical sound barrier performance'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-clarity/',
    sevesSku: '884-CLARITY',
  },
  {
    id: 'premiere-cortina',
    slug: 'cortina',
    aliasSlugs: ['8x8x4-cortina'],
    name: 'Cortina',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Random textures built over the Nubio pattern. Maximum privacy with medium light transmission without a fixed geometric design.',
    privacyLevel: 'High',
    lightTransmission: 67,
    image: '/images/products/premiere/premiere-cortina.webp',
    visualizerStyleId: 'cortina',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"', '5¾" × 7¾" × 3⅞"', '5¾" × 5¾" × 3⅞"', '3¾" × 7¾" × 3⅞"'],
    bestUses: ['Medical facilities', 'Executive conference rooms', 'Curved partition walls', 'Upscale master bath suites'],
    features: ['Random textures built over the Nubio pattern', 'Pairs with all 5 Premiere Shape blocks (EndBlock, Allbend, Tridron, Corner)', 'Visible light transmission 67% (75% in 6×8×4)', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-cortina/',
    sevesSku: '884-CORTINA',
  },
  {
    id: 'premiere-cross-ribbed',
    slug: 'cross-ribbed',
    aliasSlugs: ['8x8x4-cross-ribbed'],
    name: 'Cross Ribbed',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Vertical ribs on one face and horizontal ribs on the other side. This unique design diffuses light while allowing maximum light transmission and a medium degree of privacy.',
    privacyLevel: 'Medium',
    lightTransmission: 55,
    image: '/images/products/premiere/premiere-cross-ribbed.webp',
    visualizerStyleId: 'cross-ribbed',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Mid-century modern renovations', 'Vertical light towers', 'Stairwell illumination', 'Boutique hospitality walls'],
    features: ['Vertical ribs on one face and horizontal ribs on the other side', 'Creates optical grid diffusion that scatters glare', '45-minute fire rating (UL-9 / NFPA 257)', 'Standard 884 architectural format (7¾" × 7¾" × 3⅞")'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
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
    description: 'The fine grid design of closely spaced ridges helps reduce glare while offering moderate light transmission and maximum privacy.',
    privacyLevel: 'Maximum',
    lightTransmission: 51,
    image: '/images/products/premiere/premiere-light-diffusing.webp',
    visualizerStyleId: 'light-diffusing',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['High-security perimeter walls', 'Privacy locker rooms', 'Mechanical equipment screens', 'Industrial perimeter facades'],
    features: ['Ultra-fine micro-ridge grid for maximum privacy & glare reduction', 'Visible light transmission 51% (±5%)', 'Heavy 4" commercial glass walls for maximum security', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/884-light-diffusing/',
    sevesSku: '884-LIGHT-DIFFUSING',
  },
  {
    id: 'premiere-tartan',
    slug: 'tartan',
    aliasSlugs: ['8x8x4-tartan', '884-tartan'],
    name: 'Tartan™',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'A historic re-creation of the classic pattern from the 1930s. Pattern has concave flutes running vertically on one face and horizontally on the other allowing for maximum light transmission and moderate privacy.',
    privacyLevel: 'Medium',
    lightTransmission: 67,
    image: '/images/products/premiere/premiere-tartan.webp',
    visualizerStyleId: 'tartan',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Art Deco & 1930s restorations', 'Architectural feature walls', 'Hospitality & boutique partitions', 'Stairwell daylighting'],
    features: ['Historic 1930s concave fluted grid pattern re-creation', 'Concave flutes running vertically on one face and horizontally on the other', 'Visible light transmission 67% · STC 39 dB · R-value 1.89', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesSku: '884-TARTAN',
  },
  {
    id: 'premiere-arctic',
    slug: 'arctic',
    aliasSlugs: ['8x8x4-arctic'],
    name: 'Arctic',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Frosted glass appearance yields excellent privacy with no pattern and moderate light transmission.',
    privacyLevel: 'Maximum',
    lightTransmission: 67,
    image: '/images/products/premiere/premiere-arctic.webp',
    visualizerStyleId: 'arctic',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Spa and wellness showers', 'Healthcare consultation spaces', 'Restroom privacy partitions', 'Executive boardrooms'],
    features: ['Frosted glass appearance with no pattern — smooth exterior cleans easily', 'Visible light transmission 67% (±5%)', 'Maximum privacy for high-traffic commercial & spa interiors', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesUrl: 'https://www.sevesglassblock.com/product/8x8x4-arctic/',
    sevesSku: '884-ARCTIC',
  },
  {
    id: 'premiere-alpha',
    slug: 'alpha-4',
    aliasSlugs: ['884-alpha', '8x8x4-alpha'],
    name: 'Alpha (4" Premiere)',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Circular geometric pattern with maximum light transmission and visual clarity.',
    privacyLevel: 'Low',
    lightTransmission: 92,
    image: '/images/products/thinline/thinline-alpha.webp',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 4"'],
    actualSizes: ['7¾" × 7¾" × 3⅞"'],
    bestUses: ['Auditoriums and lobbies', 'Large scale decorative panels', 'Architectural feature walls', 'Commercial entrances'],
    features: ['Circular geometric pattern with 92% visible light transmission', 'Full 4" structural wind-load resistance for multi-story walls', 'Official 884 format (7¾" × 7¾" × 3⅞")', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesSku: '884-ALPHA',
  },
  {
    id: 'premiere-icescapes',
    slug: 'icescapes',
    aliasSlugs: ['12x12x4-icescapes', '12124-icescape', 'icescape'],
    name: 'ICESCAPES®',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Non-directional pattern which allows light in without sacrificing privacy. Maximum light transmission with medium to maximum privacy.',
    privacyLevel: 'High',
    lightTransmission: 67,
    image: '/images/products/premiere/premiere-icescapes.webp',
    visualizerStyleId: 'icescapes',
    sizes: ['12" × 12" × 4"'],
    actualSizes: ['11¾" × 11¾" × 3⅞"'],
    bestUses: ['Large-scale commercial facades', 'Feature lobby walls', 'Modern shower enclosures', 'Architectural room dividers'],
    features: ['Large-format 12" × 12" × 4" unit (1.0 piece / sq. ft.)', 'Non-directional textured crystal face for medium to maximum privacy', 'Visible light transmission 67% · Shading coefficient .63', 'STC 35 dB · Installed weight 23.3 lb/ft²'],
    soundRating: 'STC 35',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesSku: '12124-ICESCAPES',
  },
  {
    id: 'premiere-cross-large',
    slug: 'cross-large',
    aliasSlugs: ['12x12x4-cross-large', '12124-cross-large'],
    name: 'Cross Large',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Large rounded perpendicular flutes diffuse light while allowing maximum light transmission with a medium degree of privacy.',
    privacyLevel: 'Medium',
    lightTransmission: 55,
    image: '/images/products/premiere/premiere-cross-large.webp',
    visualizerStyleId: 'cross-large',
    sizes: ['12" × 12" × 4"'],
    actualSizes: ['11¾" × 11¾" × 3⅞"'],
    bestUses: ['Monumental curtain walls', 'Double-height stairwells', 'Commercial atriums', 'Modern institutional facades'],
    features: ['Large-format 12" × 12" × 4" unit (1.0 piece / sq. ft.)', 'Large rounded perpendicular flutes diffuse direct daylight', 'Visible light transmission 55% · Shading coefficient .63', 'STC 35 dB · Installed weight 23.3 lb/ft²'],
    soundRating: 'STC 35',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesSku: '12124-CROSS-LARGE',
  },
  {
    id: 'premiere-argus',
    slug: 'argus',
    aliasSlugs: ['8x8x4-argus', '6x6x4-argus', 'argus-parallel', '884-argus'],
    name: 'ARGUS®',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Rounded perpendicular flutes diffuse light while allowing maximum light transmission and a medium degree of privacy. Also available in ARGUS® Parallel.',
    privacyLevel: 'Medium',
    lightTransmission: 92,
    image: '/images/products/premiere/premiere-argus.webp',
    visualizerStyleId: 'argus',
    sizes: ['6" × 6" × 4"', '8" × 8" × 4"'],
    actualSizes: ['5¾" × 5¾" × 3⅞"', '7¾" × 7¾" × 3⅞"'],
    bestUses: ['Contemporary office partitions', 'Daylit commercial corridors', 'Retail storefronts', 'Modern residential walls'],
    features: ['Rounded perpendicular flutes (also available in 8×8×4 ARGUS® Parallel)', 'Exceptional 92% visible light transmission (91% in 6×6×4)', 'Available in 8" × 8" × 4" and 6" × 6" × 4" formats', '45-minute fire rating (UL-9 / NFPA 257)'],
    soundRating: 'STC 39',
    solarHeatGain: '.66-.68',
    uValue: '0.53 BTU/(hr·ft²·°F)',
    sevesSku: '884-ARGUS',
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

/** 4" PREMIERE® Series Special Shapes & Finishing Units */
export const premiereShapes: ImperialShape[] = [
  {
    id: 'shape-allbend',
    slug: 'allbend',
    aliasSlugs: ['4x8x4-nubio-all-bend-22-5'],
    name: 'Allbend™',
    degree: '22.5°',
    description: 'With its 22.5° design, this block is a brilliant way to create smooth graceful curves and columns with a consistency of mortar joint spacing.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/premiere/premiere-allbend.webp',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '7¾" × 3⅞" × 4⅛" (22.5° · 3" inner)',
    application: '16 blocks create a full 360° circle; 4 blocks create a smooth 90° curve.',
    features: ['Engineered 22.5° angled design for continuous curves', 'Consistent mortar joint spacing across curved walls', '16 units form an exact 360-degree round column', 'Available in Nubio and Cortina patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/4x8x4-nubio-all-bend-22-5/',
    sevesSku: '484-NUBIO-ALL-BEND-22-5',
  },
  {
    id: 'shape-corner',
    slug: 'corner-90',
    aliasSlugs: ['484-cortina-90-corner', '90-radius-corner'],
    name: '90° Radius Corner',
    degree: '90°',
    description: 'This 90 Radius edged corner block results in a gentle rounded continuous glass face.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/premiere/premiere-90-radius-corner.webp',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '7¾" × 4¾" × 3⅞" (90° Radius)',
    application: 'Square shower enclosures, 90° perimeter returns, and cubicle partitions.',
    features: ['Gently radiused 90-degree continuous glass corner', 'Eliminates bulky corner framing or sharp glass edges', 'Structural integrity matches standard 4" Premiere block', 'Available in Nubio and Cortina patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/484-cortina-90-corner/',
    sevesSku: '484-CORTINA-90-CORNER',
  },
  {
    id: 'shape-endblock',
    slug: 'end-block',
    aliasSlugs: ['884-cortina-end-block'],
    name: 'EndBlock™',
    description: 'Rounded finishing block ideal for vertical and horizontal applications of panels, walls and dividers.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/premiere/premiere-endblock.webp',
    dimensions: '8" × 8" × 4"',
    actualDimensions: '7¾" × 7¾" × 3⅞"',
    application: 'Finished vertical and horizontal perimeter edges without needing caps or trim frames.',
    features: ['Smooth radiused rounded finished outer face', 'Eliminates need for metal caps, wood framing, or vinyl channels', 'Pairs with standard 8×8 and 6×8 Premiere blocks', 'Available in Nubio and Cortina patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/884-cortina-end-block/',
    sevesSku: '884-CORTINA-END-BLOCK',
  },
  {
    id: 'shape-double-end',
    slug: 'double-end',
    aliasSlugs: ['884-cortina-double-end'],
    name: 'Double-End™',
    description: 'Curved block intended to transition EndBlock™ used in horizontal and vertical applications, or for step-down designs. (Used with 8x8x4 EndBlock™)',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/products/premiere/premiere-double-end.webp',
    dimensions: '8" × 8" × 4"',
    actualDimensions: '7¾" × 7¾" × 3⅞"',
    application: 'Stepped wall transitions, corner terminations, and rounded caps (used with 8×8×4 EndBlock™).',
    features: ['Two radiused corners forming a curved transition cap', 'Ideal for cascading stepped wall designs and shower returns', 'Designed to pair directly with 8×8×4 EndBlock™', 'Available in Nubio and Cortina patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/884-cortina-double-end/',
    sevesSku: '884-CORTINA-DOUBLE-END',
  },
  {
    id: 'shape-sharp-corner',
    slug: 'sharp-corner-90',
    aliasSlugs: ['90-sharp-corner', '884-sharp-corner'],
    name: '90° Sharp Corner - 4" Premiere™',
    degree: '90°',
    description: 'The 90° "Sharp" edged corner block is a design alternative to the 90° radius edged corner block. Intended for interior use only.',
    patternsAvailable: ['Nubio', 'Cortina', 'Clarity'],
    image: '/images/products/premiere/premiere-90-sharp-corner-4-premiere.webp',
    dimensions: '5⅝" × 7¾" × 3⅞"',
    actualDimensions: '7¾" × 5⅝" × 3⅞" (1¾" inner leg · Interior Use Only)',
    application: 'Crisp interior 90° mitered-look corners for partitions, showers, and accent walls (interior use only).',
    features: ['Crisp 90° sharp-edged architectural corner profile', 'Design alternative to the 90° radius edged corner block', 'Intended for interior use only', 'Available in Nubio, Cortina, and Clarity patterns'],
    sevesSku: '884-SHARP-CORNER-90',
  },
  {
    id: 'shape-tridron',
    slug: 'tridron',
    aliasSlugs: ['4x8x4-nubio-45-angle'],
    name: 'Tridron®',
    degree: '45°',
    description: 'This unique block lets you design walls with 45° increments. Intended for interior use only.',
    patternsAvailable: ['Nubio', 'Cortina', 'Clarity'],
    image: '/images/products/premiere/premiere-tridron.webp',
    dimensions: '4" × 8" × 4"',
    actualDimensions: '7¾" × 3⅞" × 2¼" (45° Increment · Interior Use Only)',
    application: '45° interior wall corners, octagonal enclosures, and serpentine partition walls (interior use only).',
    features: ['Precise 45° increment corner unit', 'Intended for interior use only', 'Maintains continuous mortar joint alignment with standard blocks', 'Available in Nubio, Cortina, and Clarity patterns'],
    sevesUrl: 'https://www.sevesglassblock.com/product/4x8x4-nubio-45-angle/',
    sevesSku: '484-NUBIO-45-ANGLE',
  },
  {
    id: 'shape-radial-tartan',
    slug: 'radial-tartan',
    aliasSlugs: ['radial', 'tartan-radial'],
    name: 'Radial - Tartan™',
    degree: '12.5°',
    description: 'Made with the same classic historic pattern from the 1930s as the Tartan™. This block’s unique 12.5° design allows it to create a smooth 90° radius corner while utilizing a minimum of 7-block.',
    patternsAvailable: ['Tartan™'],
    image: '/images/products/premiere/premiere-radial-tartan.webp',
    dimensions: '8" × 8" × 4" (12.5° Taper)',
    actualDimensions: '7¾" × 3⅞" (12.5° Radial)',
    application: 'Smooth sweeping 90° radius corners using a minimum of 7 blocks in historic Tartan™ pattern.',
    features: ['Unique 12.5° tapered radial geometry', 'Creates a smooth 90° radius corner with a minimum of 7 blocks', 'Classic 1930s Tartan™ concave fluted pattern', 'Seamless visual match with 8×8×4 Tartan™ blocks'],
    sevesSku: '884-RADIAL-TARTAN',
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
    image: '/images/products/premiere/premiere-nubio.webp',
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
    image: '/images/products/premiere/premiere-clarity.webp',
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
    image: '/images/products/premiere/premiere-clarity.webp',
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
    image: '/images/products/premiere/premiere-light-diffusing.webp',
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
    image: '/images/products/premiere/premiere-nubio.webp',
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
  { pattern: 'Clarity', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Cortina', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: false },
  { pattern: 'ICESCAPES®', s8x8: false, s6x8: false, s6x6: false, s4x8: false, s12x12: true },
  { pattern: 'Cross Ribbed', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Cross Large', s8x8: false, s6x8: false, s6x6: false, s4x8: false, s12x12: true },
  { pattern: 'Light Diffusing', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Tartan™', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Arctic', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Alpha', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'ARGUS®', s8x8: true, s6x8: false, s6x6: true, s4x8: false, s12x12: false, note: 'Incl. Parallel' },
  { pattern: 'Regent', s8x8: true, s6x8: false, s6x6: false, s4x8: false, s12x12: false },
];

export type PhysicalDesignRow = {
  block: string;
  actualSize: string;
  weightLb: string;
  installedWeight: string;
  piecesPerSqFt: string;
  uValue: string;
  rValue: string;
  vlt: string;
  shadingCoeff: string;
  stc: string;
  shgc: string;
  fireRating: string;
};

/** 3" Thinline® Series Physical & Design Data (exact manufacturer table) */
export const thinlinePhysicalData: PhysicalDesignRow[] = [
  { block: '8x8x3 Alpha', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 Aktis', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x3 Aktis', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x3 Aktis', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x3 Aktis', actualSize: '3¾" x 7¾" x 3⅛"', weightLb: '3.1', installedWeight: '18.6', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 Clarity', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '84', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x3 Clarity', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '84', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x3 Clarity', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '84', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x3 Clarity', actualSize: '3¾" x 7¾" x 3⅛"', weightLb: '3.1', installedWeight: '18.6', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '84', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 DM (Diamond)', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x3 DM (Diamond)', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x3 DM (Diamond)', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x3 DM (Diamond)', actualSize: '3¾" x 7¾" x 3⅛"', weightLb: '3.1', installedWeight: '18.6', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 Ice', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x3 Ice', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x3 Ice', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x3 Ice', actualSize: '3¾" x 7¾" x 3⅛"', weightLb: '3.1', installedWeight: '18.6', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 Nubio', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x3 Nubio', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x3 Nubio', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '83', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x3 Nubio', actualSize: '3¾" x 7¾" x 3⅛"', weightLb: '3.1', installedWeight: '18.6', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x3 Bronze', actualSize: '7¾" x 7¾" x 3⅛"', weightLb: '5.3', installedWeight: '15.9', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '52', shadingCoeff: '.52', stc: '41', shgc: 'N/A', fireRating: '45' },
  { block: '6x8x3 Bronze', actualSize: '5¾" x 7¾" x 3⅛"', weightLb: '4.4', installedWeight: '16.4', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '52', shadingCoeff: '.52', stc: '41', shgc: 'N/A', fireRating: '45' },
  { block: '6x6x3 Bronze', actualSize: '5¾" x 5¾" x 3⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '52', shadingCoeff: '.52', stc: '41', shgc: 'N/A', fireRating: '45' },
];

/** 4" Premiere™ Series Physical & Design Data (exact manufacturer table) */
export const premierePhysicalData: PhysicalDesignRow[] = [
  { block: '8x8x4 Alpha', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '92', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 Arctic', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 ARGUS®', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '92', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x4 ARGUS®', actualSize: '5¾" x 5¾" x 3⅞"', weightLb: '3.8', installedWeight: '20.8', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.65', stc: '37', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 ARGUS® Parallel', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '92', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 Clarity', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x4 Clarity', actualSize: '5¾" x 7¾" x 3⅞"', weightLb: '4.9', installedWeight: '20.1', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x4 Clarity', actualSize: '5¾" x 5¾" x 3⅞"', weightLb: '3.8', installedWeight: '20.8', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.65', stc: '37', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x4 Clarity', actualSize: '3¾" x 7¾" x 3⅞"', weightLb: '3.6', installedWeight: '20.8', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '12x12x4 Clarity', actualSize: '11¾" x 11¾" x 3⅞"', weightLb: '15.7', installedWeight: '23.3', piecesPerSqFt: '1.0', uValue: '0.53', rValue: '1.89', vlt: '91', shadingCoeff: '.63', stc: '35', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: '8x8x4 Cortina', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x4 Cortina', actualSize: '5¾" x 7¾" x 3⅞"', weightLb: '4.9', installedWeight: '20.1', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x4 Cortina', actualSize: '5¾" x 5¾" x 3⅞"', weightLb: '3.8', installedWeight: '20.8', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.65', stc: '37', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x4 Cortina', actualSize: '3¾" x 7¾" x 3⅞"', weightLb: '3.6', installedWeight: '20.8', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 Cross Ribbed', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '55', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '12x12x4 Cross Large', actualSize: '11¾" x 11¾" x 3⅞"', weightLb: '15.7', installedWeight: '23.3', piecesPerSqFt: '1.0', uValue: '0.53', rValue: '1.89', vlt: '55', shadingCoeff: '.63', stc: '35', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: '12x12x4 Icescape', actualSize: '11¾" x 11¾" x 3⅞"', weightLb: '15.7', installedWeight: '23.3', piecesPerSqFt: '1.0', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.63', stc: '35', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: '8x8x4 Light Diffusing', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '51', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '8x8x4 Nubio', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x8x4 Nubio', actualSize: '5¾" x 7¾" x 3⅞"', weightLb: '4.9', installedWeight: '20.1', piecesPerSqFt: '3', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '6x6x4 Nubio', actualSize: '5¾" x 5¾" x 3⅞"', weightLb: '3.8', installedWeight: '20.8', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '37', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '4x8x4 Nubio', actualSize: '3¾" x 7¾" x 3⅞"', weightLb: '3.6', installedWeight: '20.8', piecesPerSqFt: '4.5', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: '12x12x4 Nubio', actualSize: '11¾" x 11¾" x 3⅞"', weightLb: '15.7', installedWeight: '23.3', piecesPerSqFt: '1.0', uValue: '0.53', rValue: '1.89', vlt: '75', shadingCoeff: '.63', stc: '35', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: '8x8x4 Tartan™', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '5.7', installedWeight: '19.5', piecesPerSqFt: '2.25', uValue: '0.53', rValue: '1.89', vlt: '67', shadingCoeff: '.65', stc: '39', shgc: '.66-.68⁵', fireRating: '45' },
];

export const physicalDataFootnotes = [
  '1. Size-Block are manufactured to a 1/32" (1mm tolerance).',
  '2. Heat Transmission/Thermal Resistance: Winter night values. To calculate instantaneous heat gain through glass panels, see ASHRAE HANDBOOK OF FUNDAMENTALS.',
  '3. Light Transmission-Values +/-5%.',
  '4. Light Transmission/Shading Coefficient-Estimated figures based on accumulated data.',
  '5. Shading Coefficient-Based on 8"-sq. unit; ratio of heat gain through glass block panels vs. that through a single light of double-strength sheet glass under specific conditions.',
  'NPD = No Performance Data',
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
