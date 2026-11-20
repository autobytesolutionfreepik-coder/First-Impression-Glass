/**
 * Complete product catalogue & engineering data for the Seves Glass Block Imperial Line.
 * Sourced directly from official Seves Glass Block North America Imperial Line specifications.
 */

export type ImperialPattern = {
  id: string;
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
  bestUses: string[];
};

export type ImperialShape = {
  id: string;
  name: string;
  degree?: string;
  description: string;
  patternsAvailable: string[];
  image: string;
  dimensions: string;
  application: string;
};

export type FireRatedBlock = {
  pattern: string;
  size: string;
  actualSize: string;
  rating60Min: boolean;
  rating90Min: boolean;
  notes: string;
};

export type AccessoryItem = {
  name: string;
  system: 'Silicone (ProVantage)' | 'Mortar Assembly';
  description: string;
  role: string;
};

/** 3" THINLINE® Series Patterns (3⅛" Actual Depth) */
export const thinlinePatterns: ImperialPattern[] = [
  {
    id: 'thinline-alpha',
    name: 'Alpha',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'This new circular pattern gives an exciting new way to bring more light and drama to any project.',
    privacyLevel: 'Low',
    lightTransmission: 85,
    image: '/images/im-alpha.png',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Accent panels', 'Living room partitions', 'Dramatic focal entryways'],
  },
  {
    id: 'thinline-nubio',
    name: 'Nubio',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Intersecting random wave pattern that provides an attractive appearance and excellent privacy. Smooth surfaces for easy cleaning.',
    privacyLevel: 'Medium / High',
    lightTransmission: 75,
    energySavingsAvailable: true,
    image: '/images/im-nubio.png',
    visualizerStyleId: 'nubio',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Bathroom windows', 'Shower walls', 'Basement security windows'],
  },
  {
    id: 'thinline-aktis',
    name: 'Aktis',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Contemporary diamond prismatic design that creates maximum privacy and allows moderate light transmission.',
    privacyLevel: 'Maximum',
    lightTransmission: 55,
    image: '/images/im-aktis.png',
    visualizerStyleId: 'aktis',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Street-facing residential windows', 'Private bathrooms', 'Office partitions'],
  },
  {
    id: 'thinline-clarity',
    name: 'Clarity',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. This is your best choice for passive solar collection and visual clarity.',
    privacyLevel: 'Low',
    lightTransmission: 92,
    energySavingsAvailable: true,
    image: '/images/im-clarity.png',
    visualizerStyleId: 'clarity',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Passive solar rooms', 'Kitchen backsplashes', 'View openings with glass protection'],
  },
  {
    id: 'thinline-ice',
    name: 'Ice',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'Random texture built over the Nubio pattern. More privacy but without a fixed geometric design.',
    privacyLevel: 'Maximum',
    lightTransmission: 62,
    image: '/images/trusted.png',
    visualizerStyleId: 'ice-frosted',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Full-privacy showers', 'Restroom exterior windows', 'Subtle natural light walls'],
  },
  {
    id: 'thinline-diamond',
    name: 'Diamond',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'This repeated diamond pattern features a raised half sphere in each center for a stylish look that also allows for privacy.',
    privacyLevel: 'High',
    lightTransmission: 68,
    image: '/images/accessories.png',
    visualizerStyleId: 'diamond-cut',
    sizes: ['8" × 8" × 3"', '6" × 8" × 3"', '6" × 6" × 3"', '4" × 8" × 3"'],
    bestUses: ['Modern decorative panels', 'Entry sidelites', 'Kitchen dividing counters'],
  },
  {
    id: 'thinline-bronze',
    name: 'Bronze',
    series: '3" THINLINE® Series',
    thickness: '3"',
    actualThickness: '3⅛"',
    description: 'The wavy undulations of this pattern provides moderate light transmission with a subtle visual distortion in a light brown color.',
    privacyLevel: 'Medium',
    lightTransmission: 45,
    image: '/images/fp-cobalt.png',
    visualizerStyleId: 'bronze-diamond',
    sizes: ['8" × 8" × 3"'],
    bestUses: ['Warm earth-tone accents', 'Sunrooms with solar glare control', 'Architectural facades'],
  },
];

/** 4" PREMIERE® Series Patterns (3⅞" Actual Depth) */
export const premierePatterns: ImperialPattern[] = [
  {
    id: 'premiere-nubio',
    name: 'Nubio',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The wavy undulations of this pattern provides maximum light transmission with subtle visual distortion. Available in THICKSET 60 & 90 minute fire-rated models.',
    privacyLevel: 'Medium / High',
    lightTransmission: 78,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/im-nubio.png',
    visualizerStyleId: 'nubio',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    bestUses: ['Commercial building facades', 'Demising fire walls', 'Large exterior curtain walls'],
  },
  {
    id: 'premiere-alpha',
    name: 'Alpha',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'This new circular pattern gives an exciting new way to bring more light and drama to any project with full 4" structural stability.',
    privacyLevel: 'Low',
    lightTransmission: 85,
    image: '/images/im-alpha.png',
    visualizerStyleId: 'alpha',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    bestUses: ['Auditoriums and lobbies', 'Large scale decorative panels', 'Architectural feature walls'],
  },
  {
    id: 'premiere-cortina',
    name: 'Cortina',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Non-directional pattern lets light in without sacrificing privacy. Maximum light transmission and privacy.',
    privacyLevel: 'High',
    lightTransmission: 78,
    image: '/images/fp-clear-wave.png',
    visualizerStyleId: 'cortina',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    bestUses: ['Medical facilities', 'Executive conference rooms', 'Curved partition walls'],
  },
  {
    id: 'premiere-clarity',
    name: 'Clarity',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. THICKSET 60 & 90 rated for fire safety.',
    privacyLevel: 'Low',
    lightTransmission: 92,
    fireRatedAvailable: true,
    fireRatings: ['60 MIN', '90 MIN'],
    image: '/images/im-clarity.png',
    visualizerStyleId: 'clarity',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    bestUses: ['Cleanroom observation windows', 'Passive solar institutional facades', 'Stairway enclosures'],
  },
  {
    id: 'premiere-cross-ribbed',
    name: 'Cross Ribbed',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Rounded and perpendicular flutes diffuse light while allowing maximum light transmission and a medium degree of privacy.',
    privacyLevel: 'Medium',
    lightTransmission: 80,
    image: '/images/fp-reeded.png',
    visualizerStyleId: 'cross-ribbed',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"', '6" × 6" × 4"', '4" × 8" × 4"', '12" × 12" × 4"'],
    bestUses: ['Mid-century modern renovations', 'Vertical light towers', 'Stairwell illumination'],
  },
  {
    id: 'premiere-light-diffusing',
    name: 'Light Diffusing',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The fine grid design of the closely spaced ridges in this pattern offers moderate light transmission and a maximum degree of privacy.',
    privacyLevel: 'Maximum',
    lightTransmission: 58,
    image: '/images/accessories.png',
    visualizerStyleId: 'light-diffusing',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"'],
    bestUses: ['High-security perimeter walls', 'Privacy locker rooms', 'Mechanical equipment screens'],
  },
  {
    id: 'premiere-arctic',
    name: 'Arctic',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'The frosted glass appearance yields excellent privacy without pattern. Texture on inside of glass for easy cleaning.',
    privacyLevel: 'Maximum',
    lightTransmission: 60,
    image: '/images/trusted.png',
    visualizerStyleId: 'arctic',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"'],
    bestUses: ['Spa and wellness showers', 'Healthcare consultation spaces', 'Restroom privacy partitions'],
  },
  {
    id: 'premiere-regent',
    name: 'Regent',
    series: '4" PREMIERE® Series',
    thickness: '4"',
    actualThickness: '3⅞"',
    description: 'Multi-faceted diamond patterns for strong sun dappled shadows and a sparkling effect in bright sunlight and offers moderate light and privacy.',
    privacyLevel: 'Medium / High',
    lightTransmission: 70,
    image: '/images/hp-hedron.png',
    visualizerStyleId: 'regent',
    sizes: ['8" × 8" × 4"', '6" × 8" × 4"'],
    bestUses: ['Sunlit entryways', 'Patio and garden walls', 'Decorative residential dividers'],
  },
];

/** 4" PREMIERE® Series Shapes & Finishing Units */
export const premiereShapes: ImperialShape[] = [
  {
    id: 'shape-endblock',
    name: '8" End Block',
    description: 'The rounded, finished surface on one edge makes the block virtually disappear when used on the edge of panels, step-down walls, or free-standing room dividers.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/hp-endblock.png',
    dimensions: '8" × 8" × 4" (Nominal)',
    application: 'Finished vertical and horizontal perimeter edges without needing caps or trim frames.',
  },
  {
    id: 'shape-double-end',
    name: '8" Double End',
    description: 'Arched, soft edges to round out your design options or finish panels. Use with 8" End Block for stepped panels, shower door thresholds, and rounded tops.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/hp-encurve.png',
    dimensions: '8" × 8" × 4" (Nominal)',
    application: 'Stepped wall transitions, corner terminations, and rounded caps.',
  },
  {
    id: 'shape-allbend',
    name: '8" Allbend 22.5°',
    degree: '22.5°',
    description: 'A brilliant way to create smooth graceful curves and columns by forming consistent, tight curves. Ideally suited for freestanding curved walls and rounded shower enclosures.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/hp-tridron.png',
    dimensions: '8" Height × 4" Thickness',
    application: '16 blocks create a full 360° circle; 4 blocks create a smooth 90° curve.',
  },
  {
    id: 'shape-tridron',
    name: '8" Tridron 45°',
    degree: '45°',
    description: 'The unique triangular shape of this block lets you create everything from 45-degree angles to full multi-faceted columns and circular configurations.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/hp-tridron.png',
    dimensions: '8" Height × 4" Thickness',
    application: '45° wall corners, octagonal enclosures, and serpentine partition walls.',
  },
  {
    id: 'shape-corner',
    name: '8" Corner 90°',
    degree: '90°',
    description: 'Radiused corner unit allows you to form seamless 90-degree corners resulting in a gently rounded, continuous, mortar-matched glass face.',
    patternsAvailable: ['Nubio', 'Cortina'],
    image: '/images/hp-hedron.png',
    dimensions: '8" × 8" × 4" (Nominal)',
    application: 'Square shower enclosures, 90° perimeter returns, and cubicle partitions.',
  },
];

/** 4" Fire-Rated Glass Blocks (UL Tested) */
export const fireRatedBlocks: FireRatedBlock[] = [
  {
    pattern: 'Nubio',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: true,
    notes: 'UL listed ThickSet construction for commercial egress corridors and property-line setbacks.',
  },
  {
    pattern: 'Clarity',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: true,
    notes: 'High visual light transmission combined with 60 or 90-minute fire barrier integrity.',
  },
  {
    pattern: 'Clarity',
    size: '6" × 6" × 4"',
    actualSize: '5¾" × 5¾" × 3⅞"',
    rating60Min: false,
    rating90Min: true,
    notes: 'Compact square format specifically tested for maximum 90-minute fire separation walls.',
  },
  {
    pattern: 'Spray',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: true,
    rating90Min: false,
    notes: 'Diffused textured face providing 60-minute fire resistance and elevated privacy.',
  },
  {
    pattern: 'Endura',
    size: '8" × 8" × 4"',
    actualSize: '7¾" × 7¾" × 3⅞"',
    rating60Min: false,
    rating90Min: true,
    notes: 'Maximum structural heat resistance formulation rated for 90 minutes with hose stream test pass.',
  },
];

/** Size Availability Matrix (from Brochure) */
export const thinlineSizeMatrix = [
  { pattern: 'Nubio', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: true },
  { pattern: 'Diamond', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Ice', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Clarity', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: true },
  { pattern: 'Aktis', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Alpha', s8x8: true, s6x8: true, s6x6: true, s4x8: true, energySaving: false },
  { pattern: 'Bronze', s8x8: true, s6x8: false, s6x6: false, s4x8: false, energySaving: false },
];

export const premiereSizeMatrix = [
  { pattern: 'Nubio', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Cortina', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Alpha', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Clarity', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Cross Ribbed', s8x8: true, s6x8: true, s6x6: true, s4x8: true, s12x12: true },
  { pattern: 'Arctic', s8x8: true, s6x8: true, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Light Diffusing', s8x8: true, s6x8: true, s6x6: false, s4x8: false, s12x12: false },
  { pattern: 'Regent', s8x8: true, s6x8: true, s6x6: false, s4x8: false, s12x12: false },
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

