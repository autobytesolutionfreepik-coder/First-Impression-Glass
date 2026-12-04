/**
 * Complete product catalogue & engineering data for:
 * 1. High Performance Products (THICKSET® 60/90 & VISTABRIK® Solid Glass Block)
 * 2. Solid Glass Brick (VETROPIENO™ & VETROPIENO AMERICANO™)
 * Sourced directly from official Seves Glass Block North America specifications.
 */
import type { PhysicalDesignRow } from './imperialLine';

export type HighPerformanceProduct = {
  id: string;
  name: string;
  collection: 'THICKSET®' | 'VISTABRIK®' | 'VETROPIENO™';
  sizes: string[];
  fireRating: string;
  description: string;
  image: string;
  colors?: string[];
  note?: string;
};

export const highPerformanceOverview = {
  title: 'High Performance Products',
  description:
    'Seves High Performance Glass Block products are comprised of thicker faced and solid glass block units. This increase in glass composition enhances the collections performance capabilities and overall benefits compared to standard block in the industry. These thick faced and solid glass block can offer extended fire ratings, reduced sound transmission, increased impact resistance and durability as well as some ballistic and hurricane resistant capabilities.',
};

export const thicksetOverview = {
  title: 'THICKSET® Products',
  standards: 'UL-9 | NFPA 257 | NAMI',
  description:
    'THICKSET® Products extend our 45-minute fire ratings to include 60 and 90-minute rated window assemblies. Products are certified as being tested to UL-9 test standards or NFPA-257. The unique THICKSET® block design also offers reduced sound transmission capabilities, higher levels of impact resistance and is stronger, safer and more secure than standard block. THICKSET® 90 glass block units are also approved for installation in hurricane and high impact applications in coastal areas. These products are also available by special order with color.',
  hurricaneNote:
    'THICKSET® 90 Products are designed, engineered and tested to meet Miami/Dade, State of Florida & Texas Department of Insurance requirements for High Velocity Wind Zones and Impact Resistance.',
  certifications: "Miami/Dade NOA's: 20-1110.07 & 20-1110.08 | State of Florida: FL5357 & FL1363 | Texas Department of Insurance: WIN-62 & WIN-63",
};

export const thicksetProducts: HighPerformanceProduct[] = [
  {
    id: 'nubio-thickset-60',
    name: 'Nubio - THICKSET® 60',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"'],
    fireRating: '60-Minute Fire Rating',
    description:
      'Provides a 60-minute fire rating. Intersecting random wave patterns, provide an attractive appearance, providing maximum light transmission and subtle visual distortion.',
    image: '/images/products/high-performance/nubio-thickset-60.webp',
  },
  {
    id: 'nubio-thickset-90',
    name: 'Nubio - THICKSET® 90',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. Intersecting random wave patterns, provide an attractive appearance, providing maximum light transmission and subtle visual distortion.',
    image: '/images/products/high-performance/nubio-thickset-60.webp',
  },
  {
    id: 'spray-thickset-60',
    name: 'Spray - THICKSET® 60',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"'],
    fireRating: '60-Minute Fire Rating',
    description:
      'Provides a 60-minute fire rating. Pattern is a combination of frosted and a fine grid design of closely spaced ridges. Pattern offers moderate light transmission and maximum degree of privacy.',
    image: '/images/products/high-performance/spray-thickset-60.webp',
  },
  {
    id: 'clarity-thickset-90',
    name: 'Clarity - THICKSET® 90',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"', '6"×6"×4"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. The best choice for passive solar collection and visual clarity.',
    image: '/images/products/high-performance/clarity-thickset-60.webp',
  },
  {
    id: 'clarity-thickset-60',
    name: 'Clarity - THICKSET® 60',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"'],
    fireRating: '60-Minute Fire Rating',
    description:
      'Provides a 60-minute fire rating. Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. The best choice for passive solar collection and visual clarity.',
    image: '/images/products/high-performance/clarity-thickset-60.webp',
  },
  {
    id: 'endura-thickset-90',
    name: 'Endura - THICKSET® 90',
    collection: 'THICKSET®',
    sizes: ['8"×8"×4"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. The pattern has narrow flutes that run vertical on one face and horizontal on the opposite face, providing moderate light transmission and maximum privacy.',
    image: '/images/products/high-performance/endura-thickset-90.webp',
  },
];

export const vistabrikOverview = {
  title: 'VISTABRIK® Solid Glass Block (45, 60 & 90 Minute Fire-Rated)',
  description:
    'Seves VISTABRIK® Solid Glass Block features low distortion transparency for clear observation through sturdy, 3-inch thick glass block partitions, windows, and walls into areas where visual supervision is a must. Plus, VISTABRIK® requires minimal maintenance, reduced replacement costs, is exceptionally durable, and highly resistant to impact, bullets, and fire. In short, it’s ideal for any facility subject to ballistic requirements, vandalism, high noise levels, graffiti, fire, and other security concerns. VISTABRIK® is widely used in institutional environments, commercial settings, schools, transportation terminals, and numerous other public spaces and buildings, including courthouses, embassies, and police stations.',
};

export const vistabrikProducts: HighPerformanceProduct[] = [
  {
    id: 'vistabrik-8x8x3',
    name: 'VISTABRIK® 8" × 8" × 3"',
    collection: 'VISTABRIK®',
    sizes: ['8" × 8" × 3"'],
    fireRating: '45, 60 & 90 Minute Fire-Rated',
    description: '3" solid glass block. Clear visibility, durable, impact and vandal resistant with maximum light transmission.',
    note: '*(Also in 8" × 8" × 1.5" Pavers)',
    image: '/images/products/high-performance/vistabrik-8-x-8-x-3.webp',
  },
  {
    id: 'vistabrik-6x8x3',
    name: 'VISTABRIK® 6" × 8" × 3"',
    collection: 'VISTABRIK®',
    sizes: ['6" × 8" × 3"'],
    fireRating: '45, 60 & 90 Minute Fire-Rated',
    description: '3" solid glass block. Clear visibility, durable, impact and vandal resistant with maximum light transmission.',
    image: '/images/products/high-performance/vistabrik-6-x-8-x-3.webp',
  },
  {
    id: 'vistabrik-8x8x3-stippled',
    name: 'VISTABRIK® 8" × 8" × 3" Stippled Pattern',
    collection: 'VISTABRIK®',
    sizes: ['8" × 8" × 3"'],
    fireRating: '45, 60 & 90 Minute Fire-Rated',
    description: '3" solid glass block with stipple finish to add privacy. Durable, impact and vandal resistant with good light transmission.',
    note: '*(Also in 8" × 8" × 1.5" Pavers)',
    image: '/images/products/high-performance/vistabrik-8-x-8-x-3-stippled.webp',
  },
  {
    id: 'vistabrik-4x8x3',
    name: 'VISTABRIK® 4" × 8" × 3"',
    collection: 'VISTABRIK®',
    sizes: ['4" × 8" × 3"'],
    fireRating: '45, 60 & 90 Minute Fire-Rated',
    description: '3" solid glass block. Clear visibility, durable, impact and vandal resistant with maximum light transmission.',
    image: '/images/products/high-performance/vistabrik-4-x-8-x-3.webp',
  },
];

export const solidGlassBrickOverview = {
  title: 'Solid Glass Brick · VETROPIENO™ (45, 60 & 90 Minute Fire-Rated)',
  description:
    'Seves Vetropieno™ Solid Glass Brick brings together the appeal of traditional brick and the transparency and luminosity of glass. This completely unique design solution can be used in place of traditional bricks to create dramatic interior, exterior, or partition walls that maximize the passage of light — or as a subtle design accent that adds a touch of style, character, and color. Vetropieno™ is a versatile building element that can also be installed in a horizontal application. Vetropieno™ is available in a "clear" version and three designer colors — Nordica, Siena, and Blue. Vetropieno Americano™ is available in the "clear" version, only.',
};

export const solidGlassBrickProducts: HighPerformanceProduct[] = [
  {
    id: 'vetropieno-rettangolare',
    name: 'Vetropieno™ Rettangolare',
    collection: 'VETROPIENO™',
    sizes: ['4.60" × 2.125" × 9.45"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. 100% solid glass bricks in clear and 3-designer colors. Glass bricks deliver a unique visual and light transparency unlike those of standard hollow brick.',
    colors: ['Neutro', 'Blue', 'Nordica', 'Siena'],
    image: '/images/products/solid-glass-brick/vetropieno-rettangolare-neutro.webp',
  },
  {
    id: 'vetropieno-americano-rettangolare',
    name: 'Vetropieno Americano™ Rettangolare',
    collection: 'VETROPIENO™',
    sizes: ['3.625" × 2.25" × 7.625"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. 100% solid glass bricks in clear. Glass bricks deliver a unique visual and light transparency unlike those of standard hollow brick. (Sized to correlate with modular US brick sizes.)',
    colors: ['Neutro (Clear)'],
    image: '/images/products/solid-glass-brick/vetropieno-americano-rettangolare-clear.webp',
  },
  {
    id: 'vetropieno-quadrato',
    name: 'Vetropieno™ Quadrato',
    collection: 'VETROPIENO™',
    sizes: ['4.625" × 2.125" × 4.725"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. 100% solid glass block in clear and 3-designer colors. Can be used in conjunction with Vetropieno™ Rettangolare to create running bond pattern.',
    colors: ['Neutro', 'Blue', 'Nordica', 'Siena'],
    image: '/images/products/solid-glass-brick/vetropieno-quadrato-neutro.webp',
  },
  {
    id: 'vetropieno-americano-quadrato',
    name: 'Vetropieno Americano™ Quadrato',
    collection: 'VETROPIENO™',
    sizes: ['3.625" × 2.25" × 3.75"'],
    fireRating: '90-Minute Fire Rating',
    description:
      'Provides a 90-minute fire rating. 100% solid glass block in clear. Can be used in conjunction with Vetropieno Americano™ Rettangolare to create running bond pattern.',
    colors: ['Neutro (Clear)'],
    image: '/images/products/solid-glass-brick/vetropieno-americano-quadrato-clear.webp',
  },
];

export type HighPerformanceDataGroup = {
  groupTitle: string;
  rows: PhysicalDesignRow[];
};

export const highPerformancePhysicalDataGroups: HighPerformanceDataGroup[] = [
  {
    groupTitle: 'THICKSET® Products',
    rows: [
      { block: '6x6x4 Clarity THICKSET® 90', actualSize: '5¾" x 5¾" x 3⅞"', weightLb: '5.5', installedWeight: '23.7', piecesPerSqFt: '4', uValue: '0.51', rValue: '1.96', vlt: '70', shadingCoeff: '.65', stc: '48', shgc: '.66-.68⁵', fireRating: '90' },
      { block: '8x8x4 Clarity THICKSET® 60', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '7.8', installedWeight: '22.7', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '75', shadingCoeff: '.65', stc: '48', shgc: '.66-.68⁵', fireRating: '60' },
      { block: '8x8x4 Clarity THICKSET® 90', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '10.6', installedWeight: '25.5', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '70', shadingCoeff: '.65', stc: '50', shgc: '.66-.68⁵', fireRating: '90' },
      { block: '8x8x4 Nubio THICKSET® 60', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '7.8', installedWeight: '22.7', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '49', shadingCoeff: '.65', stc: '48', shgc: '.66-.68⁵', fireRating: '60' },
      { block: '8x8x4 Nubio THICKSET® 90', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '10.6', installedWeight: '25.5', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '38', shadingCoeff: '.65', stc: '50', shgc: '.66-.68⁵', fireRating: '90' },
      { block: '8x8x4 Spray THICKSET® 60', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '7.8', installedWeight: '22.7', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '45', shadingCoeff: '.65', stc: '48', shgc: '.66-.68⁵', fireRating: '60' },
      { block: '8x8x4 Endura THICKSET® 90', actualSize: '7¾" x 7¾" x 3⅞"', weightLb: '10.6', installedWeight: '25.5', piecesPerSqFt: '2.25', uValue: '0.51', rValue: '1.96', vlt: '38', shadingCoeff: '.65', stc: '50', shgc: '.66-.68⁵', fireRating: '90' },
    ],
  },
  {
    groupTitle: 'Vistabrik® Products',
    rows: [
      { block: '8x8x3 VISTABRIK®', actualSize: '7⅝" x 7⅝" x 3"', weightLb: '15.4', installedWeight: '40', piecesPerSqFt: '2.25', uValue: '0.7', rValue: '1.42', vlt: '90', shadingCoeff: '49.4', stc: '53', shgc: '.75-.78⁵', fireRating: '90' },
      { block: '8x8x3 VISTABRIK® Stipple', actualSize: '7⅝" x 7⅝" x 3"', weightLb: '15.4', installedWeight: '40', piecesPerSqFt: '2.25', uValue: '0.7', rValue: '1.42', vlt: '83', shadingCoeff: '49.4', stc: '53', shgc: '.75-.78⁵', fireRating: '90' },
      { block: '6x8x3 VISTABRIK®', actualSize: '5⅝" x 7⅝" x 3"', weightLb: '9.9', installedWeight: '40', piecesPerSqFt: '3', uValue: '0.7', rValue: '1.42', vlt: '90', shadingCoeff: '49.4', stc: '53', shgc: '.75-.78⁵', fireRating: '90' },
      { block: '4x8x3 VISTABRIK®', actualSize: '3⅝" x 7⅝" x 3"', weightLb: '7.9', installedWeight: '40', piecesPerSqFt: '4.5', uValue: '0.7', rValue: '1.42', vlt: '90', shadingCoeff: '49.4', stc: '53', shgc: '.75-.78⁵', fireRating: '90' },
    ],
  },
  {
    groupTitle: 'Vetropieno™ Products',
    rows: [
      { block: 'Neutro Rettangolare', actualSize: '4.60" x 2.125" x 9.45"', weightLb: '7.7', installedWeight: '51.8', piecesPerSqFt: '6.5', uValue: '0.62', rValue: '1.61', vlt: '44', shadingCoeff: '58.6', stc: '43', shgc: '51', fireRating: '90' },
      { block: 'Neutro Quadrato', actualSize: '4.625" x 2.125" x 4.725"', weightLb: '3.7', installedWeight: '51.2', piecesPerSqFt: '13', uValue: '0.62', rValue: '1.61', vlt: '44', shadingCoeff: '58.6', stc: '43', shgc: '51', fireRating: '90' },
      { block: 'Blue Rettangolare', actualSize: '4.60" x 2.125" x 9.45"', weightLb: '7.7', installedWeight: '51.8', piecesPerSqFt: '6.5', uValue: '0.62', rValue: '1.61', vlt: '7', shadingCoeff: '42.5', stc: '43', shgc: '37', fireRating: '90' },
      { block: 'Blue Quadrato', actualSize: '4.625" x 2.125" x 4.725"', weightLb: '3.7', installedWeight: '51.2', piecesPerSqFt: '13', uValue: '0.62', rValue: '1.61', vlt: '7', shadingCoeff: '42.5', stc: '43', shgc: '37', fireRating: '90' },
      { block: 'Nordica Rettangolare', actualSize: '4.60" x 2.125" x 9.45"', weightLb: '7.7', installedWeight: '51.8', piecesPerSqFt: '6.5', uValue: '0.62', rValue: '1.61', vlt: '2', shadingCoeff: '39.1', stc: '43', shgc: '34', fireRating: '90' },
      { block: 'Nordica Quadrato', actualSize: '4.625" x 2.125" x 4.725"', weightLb: '3.7', installedWeight: '51.2', piecesPerSqFt: '13', uValue: '0.62', rValue: '1.61', vlt: '2', shadingCoeff: '39.1', stc: '43', shgc: '34', fireRating: '90' },
      { block: 'Siena Rettangolare', actualSize: '4.60" x 2.125" x 9.45"', weightLb: '7.7', installedWeight: '51.8', piecesPerSqFt: '6.5', uValue: '0.62', rValue: '1.61', vlt: '8', shadingCoeff: '40.2', stc: '43', shgc: '35', fireRating: '90' },
      { block: 'Siena Quadrato', actualSize: '4.625" x 2.125" x 4.725"', weightLb: '3.7', installedWeight: '51.2', piecesPerSqFt: '13', uValue: '0.62', rValue: '1.61', vlt: '8', shadingCoeff: '40.2', stc: '43', shgc: '35', fireRating: '90' },
    ],
  },
  {
    groupTitle: 'Vetropieno Americano™ Products',
    rows: [
      { block: 'Neutro Rettangolare', actualSize: '3.625" x 2.250" x 7.675"', weightLb: '5.29', installedWeight: '51.7', piecesPerSqFt: '7', uValue: '0.62', rValue: '1.61', vlt: '44', shadingCoeff: '58.6', stc: '43', shgc: '51', fireRating: '90' },
      { block: 'Neutro Quadrato', actualSize: '3.675" x 2.250" x 3.750"', weightLb: '2.64', installedWeight: '52.5', piecesPerSqFt: '14', uValue: '0.62', rValue: '1.61', vlt: '44', shadingCoeff: '58.6', stc: '43', shgc: '51', fireRating: '90' },
    ],
  },
];

export type FireRatingCodeRow = {
  product: string;
  masonryMaxArea: string;
  masonryMaxDim: string;
  masonry45: boolean;
  masonry60: boolean;
  masonry90: 'yes*' | false;
  nonMasonryMaxArea: string;
  nonMasonryMaxDim: string;
  nonMasonry45: boolean;
  nonMasonry60: boolean;
};

export const fireRatingCodeInfo = {
  title: 'Fire Ratings & Code Information',
  subtitle: 'Fire-Rated Glass Block Window Assemblies',
  intro:
    'Premiere™ Series, THICKSET® 60, THICKSET® 90, VISTABRIK®, and Vetropieno™ Solid Glass Brick units are UL-9 and/or NFPA 257 tested and classified for fire-rated window assemblies subject to the maximum panel areas and dimensions below.',
  footnote:
    '* ¼" steel channel, ¼" thick expansion material at head and jambs, and fire retardant sealant are required.',
  rows: [
    {
      product: 'Thinline® Series',
      masonryMaxArea: '120 sq. ft.',
      masonryMaxDim: '12 ft.',
      masonry45: true,
      masonry60: false,
      masonry90: false,
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: false,
    },
    {
      product: 'Premiere™ Series',
      masonryMaxArea: '120 sq. ft.',
      masonryMaxDim: '12 ft.',
      masonry45: true,
      masonry60: false,
      masonry90: false,
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: false,
    },
    {
      product: 'THICKSET® 60',
      masonryMaxArea: '100 sq. ft.',
      masonryMaxDim: '10 ft.',
      masonry45: true,
      masonry60: true,
      masonry90: false,
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: true,
    },
    {
      product: 'THICKSET® 90',
      masonryMaxArea: '100 sq. ft.',
      masonryMaxDim: '10 ft.',
      masonry45: true,
      masonry60: true,
      masonry90: 'yes*',
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: true,
    },
    {
      product: 'VISTABRIK®',
      masonryMaxArea: '100 sq. ft.',
      masonryMaxDim: '10 ft.',
      masonry45: true,
      masonry60: true,
      masonry90: 'yes*',
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: true,
    },
    {
      product: 'Vetropieno™',
      masonryMaxArea: '100 sq. ft.',
      masonryMaxDim: '10 ft.',
      masonry45: true,
      masonry60: true,
      masonry90: 'yes*',
      nonMasonryMaxArea: '94 sq. ft.',
      nonMasonryMaxDim: '10.75 ft.',
      nonMasonry45: true,
      nonMasonry60: true,
    },
  ] as FireRatingCodeRow[],
  factsTitle: 'Glass Block Fire Rating Facts',
  facts: [
    'Fire-rated glass block assemblies have been tested and certified for over 70 years under UL-9 and NFPA 257 standards as Fire-Rated Window Assemblies (including fire endurance and hose stream tests).',
    'Because UL-9 and NFPA 257 do not measure radiant heat transmission, glass block is classified as Fire Protective glazing and carries IBC area and dimension limits.',
    'In 1-hour fire partitions/corridors, smoke barriers, incidental use areas, and mixed occupancy separations, interior openings are limited to 45 minutes, exterior openings to 90 minutes, and both to 25% of the wall area (with IBC separation distance rules).',
  ],
  wallAssemblyStandard: 'Fire Rated WALL assemblies are tested to ASTM E-119 or UL 263 Standards.',
};
