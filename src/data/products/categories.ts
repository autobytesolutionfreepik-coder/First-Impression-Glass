import type { Category, CategoryId } from './types';

/**
 * The 12 product categories, in the order of the Seves design guide.
 * Copy is taken from the guide's section introductions.
 */
export const categories: Category[] = [
  {
    id: 'thinline',
    order: 1,
    title: '3” Thinline® Series',
    shortTitle: 'Thinline®',
    route: '/products/imperial-line',
    anchor: 'thinline',
    intro:
      'With its 3” block thickness, the Thinline® Series was designed for use in residential and light commercial applications. This collection comes in a wide array of patterns, sizes, clear and bronze-colored glass, with varying levels of light transmission and privacy. Most block are rated with UL-9 or NFPA 257 standards for a minimum of 45-minute fire rating.',
    options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
  },
  {
    id: 'premiere',
    order: 2,
    title: '4” Premiere™ Series & Special Shapes',
    shortTitle: 'Premiere™',
    route: '/products/imperial-line',
    anchor: 'premiere',
    intro:
      'The Premiere™ Series consists of 4” block and special shapes for both commercial and residential applications. Architects and designers are familiar with this collection as the standard in the glass block industry. Most are clear glass block, in varying sizes, with numerous pattern choices. Patterns are chosen to control variations in light transmission and levels of privacy. Most block are rated with UL-9 or NFPA 257 standards for a minimum of 45-minute fire rating.',
    options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
    notes: [
      'Special shapes such as Corners (90º), Allbend™ (22.5º), Tridron® (45º) and Radial (12.5º) create movement with glass block; Finishing Units like EndBlock™ and Double-End™ terminate walls with like materials and patterns.',
    ],
  },
  {
    id: 'high-performance',
    order: 3,
    title: 'High Performance Line',
    shortTitle: 'High Performance',
    route: '/products/high-performance',
    anchor: 'high-performance',
    intro:
      'Seves High Performance Glass Block products are comprised of thicker faced and solid glass block units. This increase in glass composition enhances the collections performance capabilities and overall benefits compared to standard block in the industry. These thick faced and solid glass block can offer extended fire ratings, reduced sound transmission, increased impact resistance and durability as well as some ballistic and hurricane resistant capabilities.',
    highlights: ['UL-9 | NFPA 257 | NAMI', 'Miami/Dade NOA’s: 20-1110.07 & 20-1110.08', 'State of Florida: FL5357 & FL1363', 'Texas Department of Insurance: WIN-62 & WIN-63'],
  },
  {
    id: 'solid-glass-brick',
    order: 4,
    title: 'Solid Glass Brick · Vetropieno™',
    shortTitle: 'Solid Glass Brick',
    route: '/products/high-performance',
    anchor: 'solid-glass-brick',
    intro:
      'Seves Vetropieno™ Solid Glass Brick brings together the appeal of traditional brick and the transparency and luminosity of glass. It can be used in place of traditional bricks to create dramatic interior, exterior, or partition walls that maximize the passage of light — or as a subtle design accent. Vetropieno™ is available in a ‘clear’ version and three designer colors - Nordica, Siena, and Blue. Vetropieno Americano™ is available in the ‘clear’ version only.',
    highlights: ['45, 60 & 90 minute fire-rated', 'VetroKWiK™ mortarless installation system available'],
  },
  {
    id: 'basic-line',
    order: 5,
    title: 'Basic Line',
    shortTitle: 'Basic Line',
    route: '/products/basic-line',
    anchor: 'basic-line',
    intro:
      'The Basic Line is ideal for applications where glass block are chosen mainly for their prime function in design – the passage of light. With over 25+ patterns to choose from, this line offers the most diversity of any collection in the Seves Lines, with additional sizes, shapes and finishing units, and an extensive array of soft and vibrant color options.',
    options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
    notes: ['Soft Shades and Brilly colors are also available in Sahara Finish (light sandblasted) on one face or two (special order).', '90º Sharp Corner available by special order. Limited availability / minimum quantities.'],
  },
  {
    id: 'design-line',
    order: 6,
    title: 'Design Line · Pegasus',
    shortTitle: 'Design Line',
    route: '/products/design-line',
    anchor: 'design-line',
    intro:
      'The Design Line was developed with leading figures in contemporary architecture and design to create a new concept of glass block inspired by creativity, style, functionality, and innovation — leading to the ‘winged’ Pegasus glass block. This unique block design allows for a narrow sight line by reducing the mortar joint size, creating an uninterrupted continuity of glass.',
    options: ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'],
  },
  {
    id: 'doric',
    order: 7,
    title: 'Doric Collection',
    shortTitle: 'Doric',
    route: '/products/doric',
    anchor: 'doric',
    intro:
      'Inspired by the ancient Greek columns of the same name, Doric unites classic and modern styles into one exclusive design element. Ideal for creating dramatic linear patterns and optical illusions that play upon the depths of space, Doric is available in transparent, metalized, and frosted finish and can be combined both vertically and horizontally.',
    highlights: ['New Q19 Doric spacer available for silicone installation'],
  },
  {
    id: 'myminiglass',
    order: 8,
    title: 'MYMINIGLASS™ Collection',
    shortTitle: 'MYMINIGLASS™',
    route: '/products/myminiglass',
    anchor: 'myminiglass',
    intro:
      'Choose from seven styles or types to create a mood for every room: Classic, Natural, Romantic, Vegan, Sophisticated, Futuristic, and Daredevil. Use MYMINIGLASS™ to add light and modern flair to bathrooms and kitchens, for statement pieces throughout your home.',
    highlights: ['6” x 6” x 3”', 'KWiK’N-EZ® / MYMINIGLASS™ silicone installation system'],
  },
  {
    id: 'pavers-orbis',
    order: 9,
    title: 'Horizontal Pavers & Orbis',
    shortTitle: 'Pavers & Orbis',
    route: '/products/pavers-orbis',
    anchor: 'pavers-orbis',
    intro:
      'These paver block are designed for durability and high traffic while still delivering the passage of light if desired. Seves has engineered block capable of being featured in flooring, walkway, and other design structures where maximum strength is a requirement. Sizes are in metric measurements. (All pavers are tested to EU standards only.)',
  },
  {
    id: 'lightwise-systems',
    order: 10,
    title: 'LightWise® Architectural Systems',
    shortTitle: 'LightWise® Systems',
    route: '/products/lightwise-systems',
    anchor: 'lightwise-systems',
    intro:
      'Seves LightWise® Architectural Systems are engineered, prefabricated systems utilizing Seves glass block components which provide both aesthetic and high performance characteristics.',
  },
  {
    id: 'pre-assembled',
    order: 11,
    title: 'Pre-Assembled Glass Block For Windows',
    shortTitle: 'Pre-Assembled For Windows',
    route: '/products/pre-assembled',
    anchor: 'pre-assembled',
    intro:
      'Seves LightWise® Residential Series Windows — 100% real glass block from Seves. Full 3” thick real glass block windows with powder-coated, thermally enhanced aluminum frames. Two-color frames are standard, they are maintenance-free with no mold or mildew, and over 6,000 window combinations are available.',
    highlights: ['8 standard two-color frame finishes', '79 standard window sizes', '190 custom colors (additional cost)', 'Integrated nailing fins for easy installation'],
  },
  {
    id: 'decobloc',
    order: 12,
    title: 'DECOBLOC™',
    shortTitle: 'DECOBLOC™',
    route: '/products/decobloc',
    anchor: 'decobloc',
    intro:
      'The original glass block for crafting. Seves DECOBLOC™ is a wonderful outlet for artists and crafters to showcase their creative expression — holiday decor, centerpieces, terrarium plant-holders and other interior decoration. DECOBLOC™ Clearview is clear glass with complete visibility; the traditional Wave pattern offers more light diffusion and lower visibility.',
    highlights: ['A DECOBLOC™ display stand is also available'],
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;

/** Powder-coat frame finishes for LightWise® Residential windows (shown as swatches). */
export const frameColors = [
  { name: 'Brick Red', hex: '#7A1F1F' },
  { name: 'Almond', hex: '#EBDDC3' },
  { name: 'Bronze', hex: '#3B3328' },
  { name: 'Tan', hex: '#D9C9A8' },
  { name: 'Hartford Green', hex: '#1F4A36' },
  { name: 'Stone Gray', hex: '#9C9893' },
  { name: 'White', hex: '#F4F1EA' },
  { name: 'Black', hex: '#111111' },
];
