/**
 * Structured product catalogues & specifications for:
 * 1. MYMINIGLASS™ Collection (7 Types + Special Shapes + Physical & Design Data)
 * 2. Horizontal Block & Pavers + Orbis + Fire Resistant Pavers + Historical Pavers
 * 3. LightWise® Architectural Systems (Hurricane, Tornado, Blast-Resistant Panels)
 */
import type { PhysicalDesignRow } from './imperialLine';

/* ===================== MYMINIGLASS™ ===================== */

export const myMiniGlassOverview = {
  title: 'MYMINIGLASS™ Collection',
  description:
    'Compact 6" × 6" × 3" decorative glass blocks in seven distinct style types — Classic, Very Natural, Sophisticated, Romantic, Futuristic, Daredevil, and Vegan — engineered for bathrooms, kitchens, partitions, and DIY KWIK’N-EZ® installations.',
  diyNote:
    'Compatible with the KWIK’N-EZ® Installation System for fast, interchangeable, low-maintenance colored glass block walls, showers, and windows.',
};

export type MiniGlassType = {
  id: string;
  name: string;
  size: string;
  subtitle: string;
  description: string;
  colors: { name: string; hex: string }[];
  note?: string;
};

export const myMiniGlassTypes: MiniGlassType[] = [
  {
    id: 'classic',
    name: 'Classic Type',
    size: '6" × 6" × 3"',
    subtitle: 'Satin Arctic privacy & soft diffused color',
    description:
      'Timeless Arctic satin pattern enhancing privacy while maximizing light and soft diffused color.',
    colors: [
      { name: 'Blueberry', hex: '#2858D8' },
      { name: 'Mint', hex: '#4CD693' },
      { name: 'Licorice', hex: '#1B1D20' },
      { name: 'Cherry', hex: '#D81C58' },
      { name: 'Apricot', hex: '#E38D26' },
      { name: 'Vanilla', hex: '#D4BF78' },
      { name: 'Arctic', hex: '#DCE3E6' },
    ],
  },
  {
    id: 'very-natural',
    name: 'Very Natural Type',
    size: '6" × 6" × 3"',
    subtitle: 'Earthy colors & ocean-wave undulated glass',
    description:
      'Neutral, earthy colors with undulated wave glass ideal for brightening rooms that lack natural light.',
    colors: [
      { name: 'White', hex: '#EAEAD8' },
      { name: 'Bronze', hex: '#8F705D' },
      { name: 'Green', hex: '#C2D94D' },
    ],
    note: 'Interior Use Only | Special Order',
  },
  {
    id: 'sophisticated',
    name: 'Sophisticated Type',
    size: '6" × 6" × 3"',
    subtitle: 'Frosted jewel tones with a cool touch of blue',
    description:
      'Frosted glass accents in three jewel tones framed with a subtle blue edge for refined texture.',
    colors: [
      { name: 'Blue', hex: '#2F6BC4' },
      { name: 'Violet', hex: '#4B28AD' },
      { name: 'Ruby', hex: '#8A2E8C' },
    ],
    note: 'Interior Use Only | Special Order',
  },
  {
    id: 'romantic',
    name: 'Romantic Type',
    size: '6" × 6" × 3"',
    subtitle: 'Vibrant pop-chic color accents',
    description:
      'Bold, energetic diamond-textured blocks designed to bring vibrant color and personality to interior spaces.',
    colors: [
      { name: 'White', hex: '#DFC7C8' },
      { name: 'Pink', hex: '#E3515E' },
      { name: 'Violet', hex: '#76287C' },
      { name: 'Ruby', hex: '#B42E58' },
    ],
    note: 'Interior Use Only | Special Order',
  },
  {
    id: 'futuristic',
    name: 'Futuristic Type',
    size: '6" × 6" × 3"',
    subtitle: 'Minimalist tones with metallic-finished bands',
    description:
      'Sleek modern palette with metallic perimeter bands tailored for contemporary and eclectic interiors.',
    colors: [
      { name: 'White 100%', hex: '#E6E7E8' },
      { name: 'Black 100%', hex: '#141618' },
      { name: 'Black 30%', hex: '#4A4E54' },
      { name: 'Blue', hex: '#2B57C9' },
    ],
    note: 'Interior Use Only | Special Order',
  },
  {
    id: 'daredevil',
    name: 'Daredevil Type',
    size: '6" × 6" × 3"',
    subtitle: 'Lavish primary & bold statement colors',
    description:
      'High-impact statement colors designed to function as architectural art or bold interior accents.',
    colors: [
      { name: 'Black', hex: '#15171A' },
      { name: 'Yellow', hex: '#E0C018' },
      { name: 'Red', hex: '#C61C24' },
      { name: 'Blue', hex: '#2B5CE0' },
    ],
    note: 'Interior Use Only | Special Order',
  },
  {
    id: 'vegan',
    name: 'Vegan Type',
    size: '6" × 6" × 3"',
    subtitle: '100% recyclable eco-inspired glass accents',
    description:
      'Fresh botanical tones crafted from 100% recyclable glass for expressive, light-filled interior walls.',
    colors: [
      { name: 'Green', hex: '#B6C952' },
      { name: 'Yellow', hex: '#E2C93B' },
      { name: 'Emerald', hex: '#2E8B6E' },
    ],
    note: 'Interior Use Only | Special Order',
  },
];

export const myMiniGlassShapes = [
  {
    name: 'Linear End',
    size: '6" × 6" × 3" (5 ¾" × 3 ⅛")',
    description: 'Rounded finishing block ideal for vertical and horizontal panel, wall, and divider terminations.',
  },
  {
    name: 'Curved End',
    size: '6" × 6" × 3" (5 ¾" × 3 ⅛")',
    description: 'Used to transition the Linear End from horizontal to vertical or create a stair-step design.',
  },
  {
    name: '90° Corner - MYMINIGLASS™',
    size: '6" × 6" × 3" (5 ¾" × 5 11/16" × 3 ⅛")',
    description: '90° sharp-edged corner block alternative to the 90° radius corner. Available only in Classic Type.',
  },
];

export const myMiniGlassPhysicalData: PhysicalDesignRow[] = [
  { block: 'Classic', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: '71', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: '45' },
  { block: 'Linear', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.0', installedWeight: '17.2', piecesPerSqFt: '—', uValue: '0.53', rValue: '1.89', vlt: '71', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Curved End', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.0', installedWeight: '17.2', piecesPerSqFt: '—', uValue: '0.53', rValue: '1.89', vlt: '71', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Corner', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '4.0', installedWeight: '17.2', piecesPerSqFt: '—', uValue: '0.53', rValue: '1.89', vlt: '71', shadingCoeff: '.65', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Romantic', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: 'N/A', shadingCoeff: 'N/A', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Vegan', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: 'N/A', shadingCoeff: 'N/A', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Daredevil', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: 'N/A', shadingCoeff: 'N/A', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Very Natural', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: 'N/A', shadingCoeff: 'N/A', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
  { block: 'Futuristic', actualSize: '5 ¾" × 5 ¾" × 3 ⅛"', weightLb: '3.1', installedWeight: '17.2', piecesPerSqFt: '4', uValue: '0.53', rValue: '1.89', vlt: 'N/A', shadingCoeff: 'N/A', stc: '41', shgc: '.66-.68⁵', fireRating: 'N/A' },
];

/* ===================== HORIZONTAL PAVERS & ORBIS ===================== */

export const horizontalPaversOverview = {
  title: 'Horizontal Block, Pavers & Orbis',
  description:
    'Engineered metric paver blocks designed for high-traffic flooring, walkways, skylights, and horizontal structures — including standard Horizontal Pavers, circular Orbis units, EU Fire-Resistant Pavers, and Historical Pavers.',
};

export const horizontalPaversList = [
  { name: 'Clearview Sahara 1S', size: '11cm × 11cm × 6cm' },
  { name: 'Clearview', size: '11cm × 11cm × 6cm' },
  { name: 'Circles', size: '14cm × 14cm × 5cm' },
  { name: 'Circles', size: '19cm × 19cm × 7cm' },
  { name: 'BG Clearview Sahara 1S', size: '19cm × 19cm × 10cm' },
  { name: 'BG Dots Satinated 1S', size: '19cm × 19cm × 8cm' },
  { name: 'BG Clearview Sahara 2S', size: '19cm × 19cm × 10cm' },
  { name: 'BG Circles', size: '14cm × 14cm × 11cm' },
  { name: 'BG Clearview', size: '19cm × 19cm × 10cm' },
  { name: 'BG Circles', size: '19cm × 19cm × 8cm' },
  { name: 'BG Dots', size: '19cm × 19cm × 8cm' },
  { name: 'BG Clearview', size: '19cm × 19cm × 8cm' },
  { name: 'BG Clearview Sahara 1S', size: '19cm × 19cm × 8cm' },
  { name: 'BG Clearview Sahara 2S', size: '19cm × 19cm × 8cm' },
  { name: 'Prisma', size: '16cm × 16cm × 3cm' },
  { name: 'Circles', size: '20cm × 20cm × 2cm' },
  { name: 'Prisma', size: '20cm × 20cm × 2cm' },
];

export const orbisBlocksList = [
  { name: 'BG R19/10', note: 'Circular metric unit for horizontal & vertical design' },
  { name: 'BG R19/10 Sahara 2S', note: 'Two-sided frosted Sahara finish' },
  { name: 'BG R19/10 Sahara 1S', note: 'One-sided frosted Sahara finish' },
  { name: 'BR 19/5', note: '19cm diameter × 5cm profile' },
  { name: 'BR19/5 Sahara 1S', note: 'One-sided frosted Sahara finish' },
  { name: 'BR11/6 Clearview', note: '11cm diameter × 6cm profile' },
  { name: 'BR11/6 Clearview Sahara 1S', note: 'One-sided frosted Sahara finish' },
];

export const fireResistantPaversList = [
  { name: 'BG 1919/8 30F Clearview', rating: '30F (EU Fire Rated)' },
  { name: 'BG 1919/8 30F Clearview Frosted 2S', rating: '30F (EU Fire Rated)' },
  { name: 'BG 1919/8 30F Clearview Frosted 1S', rating: '30F (EU Fire Rated)' },
  { name: 'BG 1919/16 60F Clearview', rating: '60F (EU Fire Rated)' },
  { name: 'BG 1919/16 60F Clearview Frosted 2S', rating: '60F (EU Fire Rated)' },
  { name: 'BG 1919/16 60F Clearview Frosted 1S', rating: '60F (EU Fire Rated)' },
  { name: 'BG 1919/16 90F Clearview', rating: '90F (EU Fire Rated)' },
  { name: 'BG 1919/16 90F Clearview Frosted 2S', rating: '90F (EU Fire Rated)' },
  { name: 'BG 1919/16 90F Clearview Frosted 1S', rating: '90F (EU Fire Rated)' },
];

export const historicalPaversList = [
  { name: 'Historical Vault Paver 9×9×1.9', size: '9cm × 9cm × 1.9cm' },
  { name: 'Historical Vault Paver 9×9×2.5', size: '9cm × 9cm × 2.5cm' },
  { name: 'Historical Vault Paver 7×7×4.8', size: '7cm × 7cm × 4.8cm' },
];

/* ===================== LIGHTWISE® ARCHITECTURAL SYSTEMS ===================== */

export const lightWiseSystems = [
  {
    id: 'hurricane',
    title: 'Hurricane-Resistant Glass Block Windows',
    tagline: 'Holds Back Hurricanes. Dances With Light.',
    summary:
      'Pre-assembled Seves LightWise® Hurricane-Resistant Glass Block Windows framed in a 2-piece aluminum channel (mill finish, anodized clear/bronze, or powder coat). Approved for coastal high-velocity wind zones with no shutters required.',
    patterns: ['NUBIO THICKSET® 90', 'CLARITY THICKSET® 90', 'ENDURA THICKSET® 90'],
    approvals: [
      'Miami / Dade County NOA: 20-1110.06',
      'Florida State Product Approval: FL17313',
      'IBC Large Missile Impact: ASTM E-1886 & ASTM E-1996',
      'Florida / Miami-Dade Protocols: TAS 201, 202, 203',
    ],
    ratings: [
      "6' × 6' = 68 PSF Design Pressure",
      "4' × 8' = 80 PSF Design Pressure",
      "4' × 4' = 100 PSF Design Pressure",
    ],
    features: [
      'Visually stunning, prefabricated panels ready for installation',
      'No need for shutters — protects against flying debris & hurricane-force winds',
      'Custom sizes in 8" increments (6" base increment available in Clarity only)',
      'Graffiti-resistant, damage-resistant, and easy to clean',
    ],
    images: ['/images/catalog/lightwise-hurricane-1.jpg', '/images/catalog/lightwise-hurricane-2.jpg'],
  },
  {
    id: 'tornado',
    title: 'Tornado-Resistant Glass Block Windows',
    tagline: 'Tested to Resist Wind Speeds of 250 MPH',
    summary:
      'Factory-assembled, steel-framed windows utilizing Laminated VISTABRIK® Solid Glass Block (Clear or Stippled). Engineered for Safe Rooms, Community Shelters, Schools, and Government Facilities.',
    patterns: ['Laminated VISTABRIK® Clear', 'Laminated VISTABRIK® Stippled'],
    approvals: [
      'FEMA 361 & FEMA 320 (Two hits: 15 lbs., 2×4 @ 100 mph)',
      'ICC/NSSA 500-2008',
      'ASTM E330-08 & ASTM E283',
      'AAMA 520 & ASTM 2268',
    ],
    ratings: [
      'Passed Air Pressure Tests: +309 / -413 psf (equates to 400+ mph with 1.5 safety factor)',
      'Steel frame & grid with 8" × 8" Laminated VISTABRIK® Solid Glass Block',
    ],
    features: [
      'Allows daylight and exterior visibility while maintaining shelter protection',
      'Steel frame strength & durability with minimal maintenance',
      'Protection from tornado-force winds, flying debris, and UV rays',
      'Factory assembled for consistent quality and reduced on-site labor',
    ],
    images: ['/images/catalog/lightwise-tornado-1.jpg', '/images/catalog/lightwise-tornado-2.jpg'],
  },
  {
    id: 'blast',
    title: 'Blast-Resistant Glass Block Panels',
    tagline: 'Makes Threats Less Threatening by Making Impacts Less Impactful.',
    summary:
      'Engineered and shock-tube tested for military facilities, embassies, courthouses, airports, government offices, correctional facilities, and petrochemical plants. Framed in a 2-piece aluminum channel with no cracking or loss of glass during blast tests.',
    patterns: ['NUBIO THICKSET® 90', 'Clarity THICKSET® 90', 'ENDURA THICKSET® 90'],
    approvals: [
      'ASTM F 1642 (Minimal Hazard)',
      'GSA-TS01-2003 (Level C & Level D · Performance Condition 2 or Better)',
      'DOD UFC 04-010-01 Anti-Terrorism Standards (Type I @ 25m/45m & Type II @ 10m/25m)',
      'Petrochemical longer-duration blast tested',
    ],
    ratings: [
      "Standard tested panel sizes from 4' × 4' to 8' × 8' (smaller & larger available)",
      '2-piece aluminum channel: mill finish, anodized clear/bronze, or powder coat',
    ],
    features: [
      'Reduces hazardous flying glass fragments during blast events',
      'Greater security and durability than conventional or filmed flat glass',
      'Real glass will not yellow or scratch over time',
      'Can be installed from either interior or exterior of a building',
    ],
    images: ['/images/catalog/lightwise-blast-1.jpg', '/images/catalog/lightwise-blast-2.jpg'],
  },
  {
    id: 'security-detention',
    title: 'Security & Detention Windows',
    tagline: "You Can't Escape It — A Security System Made of Glass and Steel",
    summary:
      'Factory-assembled, steel-framed threat-resistant glass block windows utilizing VISTABRIK® Solid Glass Block for prisons, detention centers, holding cells, correctional facilities, police departments, and jails.',
    patterns: [
      'VISTABRIK® 4"×8"×3"',
      'VISTABRIK® 6"×8"×3"',
      'VISTABRIK® 8"×8"×3"',
      'VISTABRIK® 8"×8"×3" Stippled',
      'Laminated VISTABRIK®',
    ],
    approvals: [
      'ASTM F1233-08 & UL-752 Ballistic Resistance (Levels 1, 2 & 6; Laminated Levels 1–6)',
      'SD-STD-01.01 & ANSI Z97.1 & CPSC 16 CFR 1201',
      'ASTM E 283 (Air), E 330 (Structural) & E 547 (Water)',
      'ASTM A1011 (Steel) & ASTM C 920 (Elastomeric Sealants)',
    ],
    ratings: [
      'Steel frame & welded grid with narrow sightlines and pick-proof construction',
      'Available frosted on 1 or 2 faces; Laminated option for UL-752 Levels 1–6',
    ],
    features: [
      'Resists forced entry/exit, scratching, marring, fire, and discoloration',
      'Increases natural daylighting while maintaining maximum detention security',
      'Factory-assembled for consistent quality and reduced on-site labor',
      'Custom-sized windows available',
    ],
    images: ['/images/catalog/lightwise-security-1.jpg', '/images/catalog/lightwise-security-2.jpg'],
  },
];

/* ===================== PRE-ASSEMBLED GLASS BLOCK (LIGHTWISE® RESIDENTIAL) ===================== */

export const preAssembledInfo = {
  title: 'Pre-Assembled Glass Block Windows',
  subtitle: 'LightWise® Residential Series · 100% Real Glass Block',
  description:
    'Full 3" thick real Seves Thinline® glass block windows pre-assembled in powder-coated, thermally enhanced extruded aluminum frames with anti-fungal silicone joints and integrated nailing fins — weather sealed on both sides with over 6,000 window combinations.',
  highlights: [
    'Two-color frames are standard (choose different exterior & interior colors at no extra cost)',
    '79 standard window sizes · Over 6,000 combinations · 190 custom colors available',
    'Maintenance-free real glass — will not scratch, haze, mold, mildew, or yellow',
    'High-performance silicone joints instead of mortar — ideal for showers & baths',
  ],
  frameColors: [
    { name: 'Brick Red', hex: '#7C2018' },
    { name: 'Almond', hex: '#EAE0C8' },
    { name: 'Bronze', hex: '#3B2F27' },
    { name: 'Tan', hex: '#C2B79B' },
    { name: 'Hartford Green', hex: '#1B4B35' },
    { name: 'Stone Gray', hex: '#949398' },
    { name: 'White', hex: '#F3F2EE' },
    { name: 'Black', hex: '#18191B' },
  ],
  patterns: ['Clearview', 'Cross Small', 'Pyramid', 'Savona', 'Wave'],
};

/* ===================== DECOBLOC™ ===================== */

export const decoblocInfo = {
  title: 'DECOBLOC™',
  subtitle: 'The Original Glass Block for Crafting',
  description:
    'Designed as a blank glass canvas for artists, crafters, and interior decor — ideal for holiday displays, illuminated centerpieces, terrarium plant-holders, and custom architectural accents. Optional DECOBLOC™ display stand available.',
  items: [
    { name: 'DECOBLOC™ Wave', size: '7 ½" × 7 ½" × 3"', note: 'Traditional Wave pattern for diffused light and soft visibility.' },
    { name: 'DECOBLOC™ Clearview (Large)', size: '7 ½" × 7 ½" × 3"', note: 'Clear glass with complete visibility for interior crafting.' },
    { name: 'DECOBLOC™ Clearview (Medium)', size: '5 ¾" × 5 ¾" × 3"', note: 'Compact square crafting block with clear visibility.' },
    { name: 'DECOBLOC™ Clearview (Rectangular)', size: '7 ¾" × 3 ¾" × 3"', note: 'Rectangular crafting block for planters, centerpieces, and stands.' },
  ],
  designIdeas: [
    'Candy', 'Flowers', 'Money', 'Sand', 'Soil', 'Lights',
    'Rocks / Shells / Marbles', 'Ribbon', 'Stencil', 'Paint',
    'Glitter / Rhinestones', 'Engraving / Etching', 'Stickers / Decals',
  ],
};
