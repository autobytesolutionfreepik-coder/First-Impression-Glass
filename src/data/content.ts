/** All page copy. Components never contain literal marketing text. */

export const company = {
  name: 'First Impression Glass',
  legalName: 'First Impression Glass, Inc.',
  phone: '+1 (972) 223-7343',
  phoneHref: 'tel:+19722237343',
  whatsappHref: 'https://wa.me/19722237343',
  email: 'info@firstimpressionglass.com',
  address: '302 L&B St, Red Oak, TX 75154, United States',
  mapHref: 'https://maps.google.com/?q=302+L%26B+St,+Red+Oak,+TX+75154',
  socials: {
    facebook: 'https://www.facebook.com/',
    linkedin: 'https://www.linkedin.com/',
    yelp: 'https://www.yelp.com/',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products', hasMenu: true },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const productMenu = [
  { label: 'All Products (268 Blocks)', href: '/products' },
  { label: 'Imperial Line (Thinline® & Premiere™)', href: '/products/imperial-line' },
  { label: 'High Performance Line (THICKSET® & VISTABRIK®)', href: '/products/high-performance' },
  { label: 'Solid Glass Brick (VETROPIENO™)', href: '/products/high-performance#solid-glass-brick' },
  { label: 'Basic Line (Clear, Colors & Janus)', href: '/products/basic-line' },
  { label: 'Design Line (Pegasus & Mendini)', href: '/products/design-line' },
  { label: 'Doric Collection (Q19 & Q30)', href: '/products/doric' },
  { label: 'MYMINIGLASS™ (6"×6"×3" 7 Types)', href: '/products/myminiglass' },
  { label: 'Horizontal Pavers & Orbis', href: '/products/pavers-orbis' },
  { label: 'LightWise® Hurricane, Tornado, Blast & Security', href: '/products/lightwise-systems' },
  { label: 'Pre-Assembled Glass Block For Windows', href: '/products/pre-assembled' },
  { label: 'DECOBLOC™ (Crafting & Decor)', href: '/products/decobloc' },
  { label: 'Fancy Patterns & Colors', href: '#fancy-patterns' },
  { label: 'Accessories & DIY Kits', href: '#accessories' },
  { label: 'Structural Glass Floors', href: '#structural' },
  { label: 'Glass Stairs', href: '#stairs' },
];

export const hero = {
  badge: 'Seves glass block distributor',
  titleTop: 'Welcome to',
  titleAccent: 'First Impression',
  titleBottom: 'Glass',
  intro:
    'First Impression Glass is a supplier of glass block, fabricator of glass block windows and showers. Unsurpassed in sales, service and installation of Glass Block Products.',
  blocks: [
    {
      title: 'Glass Block Stocking Warehouse Now in Red Oak',
      text: 'Thank you for visiting our site. As a full line stocking distributor of glass block we offer numerous patterns, sizes and shapes. Please contact us with any questions.',
    },
    {
      title: 'Delivery Available',
      text: "Don't have time to come to us? Call or email your request. Daily trips to the Dallas and Ft Worth area can make your shopping experience very easy. Expert advice is at your fingertips.",
    },
  ],
};

export const solutions = {
  titleLine1: 'Commercial and Residential',
  titleAccent: 'Glass Block',
  titleEnd: 'Solutions',
  subtitle: 'Residential Glass Blocks Work    Red Oak, TX',
  groups: [
    {
      title: '1. Master Stocking and Distributor of Seves Glass Block',
      items: [
        '4” Commercial grade block with shapes and ends',
        '3” High quality budget friendly glass blocks',
        'Basic Line Euro design patterns and Colors in metric sizes',
      ],
    },
    { title: '2. Glass Block Systems', items: ['Prefabricated Panels and Windows for ease of installation'] },
    {
      title: '3. Structural Glass for floors and stairs',
      items: ['Each job run through an Engineer and personalized to each client'],
    },
  ],
  cta: 'Get Started',
  formCta: 'Get a Quote',
};

export const trusted = {
  eyebrow: 'Over 20 Years of Excellence',
  title: 'Trusted Residential Glass Block Work',
  paragraphs: [
    'First Impression Glass is a Master Distributor of fine Pittsburgh Corning Glass Block, Ultra Glass Block Vinyl Frame Windows, Moulded Glass for Windows, Doors, Cabinets, Showers and Moulded Glass Tiles.',
    'Our Dallas location has been serving the Southwest since 1987 with all their Glass Block Needs. In 1995 with the addition of Ultra Glass Block Windows we now serve from coast to coast with a cost effective REAL GLASS Glass Block Window to better serve Home Builders.',
  ],
  cta: 'Call Today',
  image: { src: '/images/trusted.png', alt: 'Assorted clear glass blocks on a marble counter by a window' },
};

export const features = [
  {
    icon: 'experience',
    title: 'Highly Experienced',
    text: 'Our team at First Impression Glass, Inc. brings decades of highly experienced craftsmanship to every project, ensuring top-quality results that consistently exceed expectations.',
  },
  {
    icon: 'artistic',
    title: 'Artistic Mastery',
    text: 'The talented artists at First Impression Glass, Inc. specialize in a diverse range of techniques, including painting, frosting, etching, staining, forming, bending, and fusing.',
  },
  {
    icon: 'quality',
    title: 'Quality Guaranteed',
    text: 'We guarantee the highest quality in every glass product and installation, backed by rigorous standards and meticulous attention to detail, to ensure your complete satisfaction.',
  },
] as const;

export type Product = { name: string; text: string; image: string };

export const highPerformance = {
  id: 'high-performance',
  title: 'High Performance Line',
  intro:
    'Seves High Performance Glass Block products (THICKSET® 60/90 & VISTABRIK®) are comprised of thicker faced and solid glass block units offering extended 45, 60 & 90-minute fire ratings, reduced sound transmission, increased impact resistance, and hurricane/ballistic protection.',
  products: [
    {
      name: 'Nubio · THICKSET® 60 & 90',
      text: '8"×8"×4" — Provides 60 or 90-minute fire ratings (UL-9 / NFPA 257). Intersecting random wave patterns provide maximum light transmission and subtle visual distortion. THICKSET® 90 is Miami/Dade & Texas Windstorm approved.',
      image: '/images/products/high-performance/nubio-thickset-60.webp',
    },
    {
      name: 'Clarity · THICKSET® 60 & 90',
      text: '8"×8"×4" | 6"×6"×4" — Provides 60 or 90-minute fire ratings. Smooth, undistorted faces transmit the most light and allow ultimate visibility for passive solar collection.',
      image: '/images/products/high-performance/clarity-thickset-60.webp',
    },
    {
      name: 'Spray & Endura · THICKSET®',
      text: '8"×8"×4" — Spray THICKSET® 60 combines frosted and fine-grid privacy; Endura THICKSET® 90 features narrow perpendicular flutes for 90-minute fire resistance and maximum privacy.',
      image: '/images/products/high-performance/endura-thickset-90.webp',
    },
    {
      name: 'VISTABRIK® Solid Glass Block',
      text: '8"×8"×3", 6"×8"×3", 4"×8"×3" & Stippled — 3" solid glass block (45, 60 & 90-min fire rated) engineered for ballistic, hurricane, vandal, and high-impact security applications.',
      image: '/images/products/high-performance/vistabrik-8-x-8-x-3.webp',
    },
  ] as Product[],
};

export const solidGlassBrick = {
  id: 'solid-glass-brick',
  title: 'Solid Glass Brick (VETROPIENO™)',
  intro:
    'Seves Vetropieno™ Solid Glass Brick brings together the appeal of traditional brick and the luminosity of glass (45, 60 & 90-minute fire rated). Available in Neutro (Clear), Blue, Nordica, and Siena, plus Vetropieno Americano™ sized to modular US brick dimensions.',
  products: [
    {
      name: 'Vetropieno™ Rettangolare',
      text: '4.60" × 2.125" × 9.45" — 90-minute fire rating. 100% solid glass bricks in Neutro (Clear) and 3 designer colors (Blue, Nordica, Siena).',
      image: '/images/products/solid-glass-brick/vetropieno-rettangolare-neutro.webp',
    },
    {
      name: 'Vetropieno™ Quadrato',
      text: '4.625" × 2.125" × 4.725" — 90-minute fire rating. 100% solid glass block in Neutro, Blue, Nordica, and Siena. Pairs with Rettangolare for running bond patterns.',
      image: '/images/products/solid-glass-brick/vetropieno-quadrato-neutro.webp',
    },
    {
      name: 'Vetropieno Americano™ Rettangolare',
      text: '3.625" × 2.25" × 7.625" — 90-minute fire rating. 100% solid glass brick in Neutro (Clear), sized to correlate with modular US brick sizes.',
      image: '/images/products/solid-glass-brick/vetropieno-americano-rettangolare-clear.webp',
    },
    {
      name: 'Vetropieno Americano™ Quadrato',
      text: '3.625" × 2.25" × 3.75" — 90-minute fire rating. 100% solid glass block in Neutro (Clear), used with Vetropieno Americano™ Rettangolare for running bond patterns.',
      image: '/images/products/solid-glass-brick/vetropieno-americano-quadrato-clear.webp',
    },
  ] as Product[],
};

export const fancyPatterns = {
  id: 'fancy-patterns',
  title: 'Fancy Patterns and Colors',
  intro:
    'Add visual interest to your space with our collection of elegant patterns and rich colors. Designed in a metric 8" × 8" × 3" format, these glass blocks combine decorative appeal with lasting quality.',
  products: [
    {
      name: 'Cobalt Blue Wave Glass Block 883 in size.',
      text: 'A rich cobalt-blue glass block featuring a flowing wave pattern that adds bold color, texture, and privacy.',
      image: '/images/fp-cobalt.png',
    },
    {
      name: 'Crystal Clear Wave Glass Block 883 in size.',
      text: 'A transparent glass block with an organic wave design that provides decorative texture while allowing light to pass through.',
      image: '/images/fp-clear-wave.png',
    },
    {
      name: 'Crystal Clear Reeded Glass Block 883 in size.',
      text: 'A classic clear glass block with fine vertical ribbed lines that create a sleek textured appearance and enhanced privacy.',
      image: '/images/fp-reeded.png',
    },
    {
      name: 'Emerald Green Wave Glass Block 883 in size.',
      text: 'A vibrant emerald-green glass block with a flowing wave texture, combining colored glass with a distinctive decorative finish.',
      image: '/images/fp-emerald.png',
    },
  ] as Product[],
};

export const imperialSeries = ['3” THINLINE Series', '4” Commercial Series', 'Basic Line Euro Series'];

export const imperialLine = {
  id: 'imperial-line',
  title: 'Imperial Line',
  intro: 'Select your Seves Glass Block Patterns that best suit you and your home.',
  products: [
    { name: 'Alpha', text: 'This new circular pattern gives an exciting new way to bring more light and drama to any project.', image: '/images/products/thinline/thinline-alpha.webp' },
    { name: 'Nubio', text: 'Intersecting random wave pattern that provides an attractive appearance and excellent privacy. Smooth surfaces for easy cleaning.', image: '/images/products/thinline/thinline-nubio.webp' },
    { name: 'Aktis', text: 'Contemporary diamond prismatic design that creates maximum privacy and allows moderate light transmission.', image: '/images/products/thinline/thinline-aktis.webp' },
    { name: 'Clarity', text: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. This is your best choice for passive solar collection and visual clarity.', image: '/images/products/thinline/thinline-clarity.webp' },
  ] as Product[],
};

export const basicLine = {
  id: 'basic-line',
  title: 'Basic Line',
  intro:
    '25+ clear glass patterns in metric sizes (19×19×8cm, 19×9×8cm, 24×24×8cm, 11×11×8cm), Special Shapes, dual-face Janus Collection, Soft Shades, and Brilly injected colors.',
  products: [
    { name: 'Wave · Clearview · Arctic', text: '19×19×8cm & 19×9×8cm — Classic Basic Line clear patterns with 80% visible light transmission and 45-min fire rating.', image: '/images/products/basic-line/basic-line-wave.webp' },
    { name: 'Deco · Maya · Pyramid · Sona', text: '19×19×8cm (7.5"×7.5"×3") — Over 24 architectural clear patterns for light diffusion, privacy, and solar control.', image: '/images/products/basic-line/basic-line-deco.webp' },
    { name: 'Soft Shades (7 Colored Glass)', text: '19×19×8cm — Blue, Azure, Green, Turquoise, Grey, Brown & Pink wave blocks plus matching Linear & Double-End units.', image: '/images/products/basic-line/basic-line-soft-shades-azure.webp' },
    { name: 'Brilly (13 Injected Colors)', text: '19×19×8cm — Vibrant Emerald, Red, Yellow, Violet, Ruby, Orange & Blue blocks for bold interior walls.', image: '/images/products/basic-line/basic-line-brilly-red.webp' },
  ] as Product[],
};

export const designLine = {
  id: 'design-line',
  title: 'Design Line (Pegasus)',
  intro:
    'Featuring the "winged" Pegasus glass block for narrow sightlines and uninterrupted glass continuity — including Pegasus Q19, R09, Metalized, New Color (16 colors), and Mendini (16 colors).',
  products: [
    { name: 'Pegasus Q19 & R09 Neutro', text: '19×19×8cm & 19×9×8cm — Winged Wave & Smooth blocks for sleek, near-continuous glass walls.', image: '/images/products/design-line/pegasus-q19-neutro-wave.webp' },
    { name: 'Pegasus Metalized (Q19 & R09)', text: 'Mirrored metalized outer edge reduces visual gaps across Blue, Nordica, Siena & Neutro.', image: '/images/products/design-line/pegasus-q19-metalized-blue-wave.webp' },
    { name: 'Pegasus Q19 · New Color (16)', text: '19×19×8cm — 16 vibrant injected colors with wave pattern and metalized edges for bold interior spaces.', image: '/images/products/design-line/pegasus-q19-cobalto.webp' },
    { name: 'Pegasus Q19 · Mendini (16)', text: '19×19×8cm — 16 bold smooth-pattern colors with mirror-finish metalized sides for dramatic sparkle.', image: '/images/products/design-line/pegasus-mendini-amethista.webp' },
  ] as Product[],
};

export const doricLine = {
  id: 'doric',
  title: 'Doric Collection',
  intro:
    'Inspired by ancient Greek columns, Doric unites classic and modern style in Q19 (19×19×8cm) and Q30 (30×30×8cm) across Metalized, Frosted, and Transparent finishes — compatible with the Q19 Doric Silicone Spacer.',
  products: [
    { name: 'Doric Q19 Transparent', text: '19×19×8cm (7.5"×7.5"×3") — Crisp vertical or horizontal linear flutes for architectural optical depth.', image: '/images/products/doric/doric-q19-transparent.webp' },
    { name: 'Doric Q19 Frosted', text: '19×19×8cm (7.5"×7.5"×3") — Soft diffused satin finish combining privacy with rhythmic fluted geometry.', image: '/images/products/doric/doric-q19-frosted.webp' },
    { name: 'Doric Q19 Metalized', text: '19×19×8cm (7.5"×7.5"×3") — Mirrored edge finish with Q19 Doric Silicone Spacer compatibility.', image: '/images/products/doric/doric-q19-metalized.webp' },
    { name: 'Doric Q30 (30×30×8cm)', text: '11.75"×11.75"×3" — Large-format Doric module in Metalized, Frosted, and Transparent finishes.', image: '/images/products/doric/doric-q30-transparent.webp' },
  ] as Product[],
};

export const myMiniGlassLine = {
  id: 'myminiglass',
  title: 'MYMINIGLASS™ Collection',
  intro:
    '6" × 6" × 3" decorative glass blocks in 7 expressive style types (Classic, Very Natural, Sophisticated, Romantic, Futuristic, Daredevil & Vegan) plus Linear End, Curved End & 90° Corner shapes.',
  products: [
    { name: 'Classic Type (7 Colors)', text: '6"×6"×3" — Blueberry, Mint, Licorice, Cherry, Apricot, Vanilla & Arctic satin blocks + finishing shapes.', image: '/images/products/myminiglass/myminiglass-classic-blueberry.webp' },
    { name: 'Very Natural & Sophisticated', text: '6"×6"×3" — Earthy ocean-wave White, Bronze & Green plus frosted jewel-tone Blue, Violet & Ruby.', image: '/images/products/myminiglass/myminiglass-sophisticated-violet.webp' },
    { name: 'Romantic & Daredevil Types', text: '6"×6"×3" — Vibrant Pink, Ruby, Red, Yellow, Black & Blue statement blocks for bold interiors.', image: '/images/products/myminiglass/myminiglass-daredevil-yellow.webp' },
    { name: 'Futuristic & Vegan Types', text: '6"×6"×3" — Metallic-banded White/Black/Blue and 100% recyclable Green, Yellow & Emerald glass.', image: '/images/products/myminiglass/myminiglass-vegan-emerald.webp' },
  ] as Product[],
};

export const paversOrbisLine = {
  id: 'pavers-orbis',
  title: 'Horizontal Pavers & Orbis',
  intro:
    'High-traffic metric horizontal pavers, circular Orbis units, EU Fire-Resistant Pavers (30F, 60F, 90F), and Historical sidewalk/vault light pavers.',
  products: [
    { name: 'Horizontal Pavers (17 Sizes)', text: 'Clearview, Sahara 1S/2S, Circles, Dots & Prisma across 11×11×6cm, 14×14×5cm, 19×19×8/10cm & 20×20×2cm.', image: '/images/products/pavers-orbis/paver-bg-clearview-19x19x8cm.webp' },
    { name: 'Orbis Circular Units (7)', text: 'BG R19/10, BR 19/5 & BR11/6 in Clearview and Sahara 1S/2S for horizontal and vertical design.', image: '/images/products/pavers-orbis/orbis-bg-r19-10.webp' },
    { name: 'Fire Resistant Pavers (30F/60F/90F)', text: 'BG 1919/8 30F and BG 1919/16 60F & 90F Clearview / Frosted 1S & 2S pavers.', image: '/images/products/pavers-orbis/bg-1919-16-60f-clearview.webp' },
    { name: 'Historical Vault Pavers', text: '9×9×1.9cm, 9×9×2.5cm & 7×7×4.8cm pavers for historic sidewalk and vault light restoration.', image: '/images/products/pavers-orbis/historical-paver-9cm-x-9cm-x-2-5cm.webp' },
  ] as Product[],
};

export const lightWiseLine = {
  id: 'lightwise-systems',
  title: 'LightWise® Hurricane, Tornado, Blast & Security Systems',
  intro:
    'Pre-assembled Seves LightWise® Architectural Systems engineered for Miami/Dade & Florida coastal hurricanes, 250 MPH FEMA 361 tornado safe rooms, GSA/DOD blast protection, and UL-752 Security & Detention facilities.',
  products: [
    { name: 'Hurricane-Resistant Windows', text: 'Miami/Dade NOA 20-1110.06 & Florida FL17313. Up to 100 PSF design pressure in Nubio, Clarity & Endura THICKSET® 90.', image: '/images/products/lightwise-systems/hurricane-resistant-glass-block-windows.webp' },
    { name: 'Tornado-Resistant Windows (250 MPH)', text: 'FEMA 361/320 & ICC 500 tested (+309/-413 psf) steel-framed windows with Laminated VISTABRIK® Solid Glass Block.', image: '/images/products/lightwise-systems/tornado-resistant-glass-block-windows.webp' },
    { name: 'Blast-Resistant Panels', text: 'ASTM F 1642, GSA-TS01-2003 (Level C/D) & DOD UFC 04-010-01 tested panels in THICKSET® 90 with zero glass loss.', image: '/images/products/lightwise-systems/blast-resistant-glass-block-panels.webp' },
    { name: 'Security & Detention Windows', text: 'Steel-framed VISTABRIK® Solid Glass Block (UL-752 Levels 1–6, ASTM F1233-08) for prisons, jails & correctional facilities.', image: '/images/products/lightwise-systems/security-detention-windows.webp' },
  ] as Product[],
};

export const preAssembledLine = {
  id: 'pre-assembled',
  title: 'Pre-Assembled Glass Block For Windows',
  intro:
    'LightWise® Residential Series — Full 3" thick real glass block pre-assembled in thermally enhanced powder-coated aluminum frames (8 standard two-color options, 79 sizes, 6,000+ combinations, 5 patterns).',
  products: [
    { name: 'Pre-Assembled Aluminum Frame Window', text: 'Full 3" Thinline® glass block pre-assembled in thermally enhanced powder-coated aluminum with nailing fins.', image: '/images/products/pre-assembled/lightwise-residential-window-wave.webp' },
    { name: 'Wave · Clearview · Savona Patterns', text: 'Available in 5 patterns (Clearview, Cross Small, Pyramid, Savona & Wave) with anti-fungal silicone joints.', image: '/images/products/basic-line/basic-line-savona.webp' },
    { name: 'Two-Color Powder Coat Frames', text: '8 standard colors (Brick Red, Almond, Bronze, Tan, Hartford Green, Stone Gray, White, Black) + 190 custom colors.', image: '/images/products/pre-assembled/lightwise-residential-window-wave.webp' },
    { name: '79 Standard Sizes · 6,000+ Combos', text: 'Weather-sealed on both sides — will not scratch, haze, mold, mildew, or yellow.', image: '/images/products/basic-line/basic-line-pyramid.webp' },
  ] as Product[],
};

export const decoblocLine = {
  id: 'decobloc',
  title: 'DECOBLOC™ (Crafting & Interior Decor)',
  intro:
    'The original Seves glass block for crafting, holiday decor, illuminated displays, and terrarium plant-holders — available in Wave and Clearview sizes with optional DECOBLOC™ display stands.',
  products: [
    { name: 'DECOBLOC™ Wave (7½"×7½"×3")', text: 'Traditional Wave pattern offering soft light diffusion for illuminated and decorative displays.', image: '/images/products/decobloc/decobloc-wave-7-5-x-7-5-x-3.webp' },
    { name: 'DECOBLOC™ Clearview Large', text: '7½" × 7½" × 3" — Complete visibility blank glass canvas for terrariums, lights, and holiday decor.', image: '/images/products/decobloc/decobloc-clearview-7-5-x-7-5-x-3.webp' },
    { name: 'DECOBLOC™ Clearview Medium', text: '5¾" × 5¾" × 3" — Compact square crafting block for centerpieces, engraving, and paint.', image: '/images/products/decobloc/decobloc-clearview-5-75-x-5-75-x-3.webp' },
    { name: 'DECOBLOC™ Clearview Rectangular', text: '7¾" × 3¾" × 3" — Rectangular crafting block ideal for floral planters and optional display stands.', image: '/images/products/decobloc/decobloc-clearview-7-75-x-3-75-x-3.webp' },
  ] as Product[],
};

export type Split = {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  cta: string;
  ctaHref: string;
  image: { src: string; alt: string };
  imageSide: 'left' | 'right';
};

export const splits: Record<string, Split> = {
  accessories: {
    id: 'accessories',
    eyebrow: 'We fabricate from blocks',
    title: 'Accessories and DIY Kits',
    paragraphs: [
      'Make your glass block project easier with the right accessories and DIY essentials. From mortar, silicone and spacers to anchors and installation components, we provide the products you need for a clean, secure and professional finish. Whether you’re a DIY homeowner or a professional installer, our team can help you choose the right materials for your project.',
    ],
    cta: 'Explore Accessories',
    ctaHref: '#contact',
    image: { src: '/images/accessories.png', alt: 'Glass block installation kit with frame, silicone tubes and spacers' },
    imageSide: 'right',
  },
  paver: {
    id: 'gallery',
    eyebrow: 'Premier Glass',
    title: 'Glass Blocks Paver',
    paragraphs: [
      'For over 20 years, we have been the premier distributor of Pittsburgh Corning glass blocks in North Texas, meeting the building needs of our clients. Pittsburgh Corning offers a wide range of glass block patterns and sizes, and our expert team is here to help you build with this unique and versatile product. On our website, you can explore various glass block shower layouts, pricing for glass block windows, and other features. You can also view genuine videos of installed glass blocks to see the privacy levels and get an accurate representation of your chosen block pattern.',
    ],
    cta: 'Contact Us',
    ctaHref: '#contact',
    image: { src: '/images/paver.png', alt: 'Collection of patterned glass blocks and pavers' },
    imageSide: 'left',
  },
  thick: {
    id: 'thick-glass',
    eyebrow: 'Innovative Multi-Layered Glass',
    title: 'Thick Glass',
    paragraphs: [
      'We create stunning horizontal glass solutions using fused multi-layered glass. Available in clear, bronze, grey, and starfire (low iron, very clear glass), our textured glass ranges from 1/2" to 3/4" and can be tempered for added strength. For extra thickness, we stack 1/2" glass layers to the desired measurement. All four hues are currently available, with blue and green options potentially coming soon. Each piece is polished to a clean finish for a sleek, professional look.',
    ],
    cta: 'Contact Us',
    ctaHref: '#contact',
    image: { src: '/images/thick-glass.png', alt: 'Close-up of multi-layered textured glass panels' },
    imageSide: 'right',
  },
  structural: {
    id: 'structural',
    eyebrow: 'Premier Glass',
    title: 'Structural Glass Floors and Stairs',
    paragraphs: [
      'First Impression Glass is a supplier and installer of Glass Walk Flooring and Stair systems. This highly engineered system is made of Extruded Aluminum and your choice of a glass floor of laminated glass or glass paving squares. Glass Tread is a system for glass stairways.',
    ],
    cta: 'Contact Us',
    ctaHref: '#contact',
    image: { src: '/images/structural.png', alt: 'Illuminated structural glass floor in a modern lounge' },
    imageSide: 'left',
  },
  diy: {
    id: 'diy',
    eyebrow: 'Personalize your space',
    title: 'DIY with Glass Blocks',
    paragraphs: [
      'First Impression Glass empowers DIY enthusiasts with high-quality glass blocks for creating custom windows. Their easy-to-install glass blocks come in various patterns and sizes, allowing for personalized and creative window designs. Each block is designed for simple installation, making it accessible even for beginners. The variety of patterns ensures a perfect fit for every style and preference.',
      "Detailed guidance and support from their skilled staff help you through every step of the process. Whether you're looking to add a decorative touch or enhance privacy, these glass block windows offer versatile solutions. The durable construction of the blocks ensures long-lasting beauty and functionality. With First Impression Glass, you can achieve professional-looking results that transform your space.",
    ],
    cta: 'Get Started',
    ctaHref: '#visualizer',
    image: { src: '/images/diy.png', alt: 'Pre-assembled glass block window panels ready for install' },
    imageSide: 'right',
  },
};

export const stairs = {
  eyebrow: 'Durable and Stylish Glass',
  title: 'Glass Stairs',
  paragraphs: [
    'First Impression Glass specializes in custom glass flooring and stairs designed to meet your unique project requirements. Our structural glass and glass brick pavers offer endless possibilities for beauty, privacy, and functionality.',
    'Choose from clear, textured, or frosted glass options. For commercial applications, we provide slip-resistant glass frit on the top surface to ensure safety.',
  ],
  cta: 'Free Estimate',
  image: { src: '/images/stairs.png', alt: 'Floating glass stair treads with steel railing' },
};

export type Review = {
  name: string;
  when: string;
  source: 'google' | 'facebook';
  rating: number;
  text: string;
  initials: string;
  color: string;
};

export const reviewsMeta = { title: 'Glowing Customer Testimonials', total: 13, cta: 'Write a Review', ctaHref: 'https://www.google.com/search?q=First+Impression+Glass+Red+Oak+TX+reviews' };

/** TODO(client): replace the last three with the real review text or a live Google feed. */
export const reviews: Review[] = [
  { name: 'Juan Jose Hernandez', when: '9 months ago', source: 'google', rating: 5, text: 'Left a 5-star rating. Excellent!', initials: 'J', color: '#8D6E63' },
  { name: 'J M', when: '1 year ago', source: 'google', rating: 5, text: 'Hunter was super useful. Thank you sir', initials: 'JM', color: '#455A64' },
  { name: 'Alessandro Rodrigues', when: '2 years ago', source: 'google', rating: 5, text: 'Very good selection on stock 👍🏽', initials: 'AR', color: '#2E7D32' },
  { name: 'T. Whitley', when: '2 years ago', source: 'google', rating: 5, text: 'Left a 5-star rating.', initials: 'TW', color: '#6A1B9A' },
  { name: 'Battle Crow', when: '3 years ago', source: 'google', rating: 5, text: 'Left a 5-star rating.', initials: 'BC', color: '#C62828' },
  { name: 'Gary Hawley', when: '3 years ago', source: 'google', rating: 5, text: 'Left a 5-star rating.', initials: 'GH', color: '#00838F' },
];

export const faqs = [
  {
    q: 'Why is First Impression Glass, Inc. so popular?',
    a: 'We have served the Southwest since 1987 as a master stocking distributor, so the blocks, accessories and expert advice you need are on the shelf in Red Oak — not weeks away. Our installers and artists handle everything from DIY kits to fully engineered structural glass.',
  },
  {
    q: 'What services do you offer?',
    a: 'Glass block supply (Seves and Pittsburgh Corning), pre-assembled glass block windows and panels, shower and partition fabrication, structural glass floors and stairs, thick multi-layered glass, accessories and DIY kits, plus delivery across Dallas–Fort Worth.',
  },
  {
    q: 'How can I get in touch with you?',
    a: `Call us at ${company.phone}, email ${company.email}, message us on WhatsApp, or visit the warehouse at ${company.address}. You can also use the form below and we will reply within one business day.`,
  },
];

export const contact = {
  title: 'Send us a message',
  intro: 'Fill out the form below to get in touch with us. We look forward to hearing from you!',
  image: { src: '/images/message.png', alt: 'Bright room with a full glass block wall and lounge chair' },
};

export const footer = {
  blurb:
    'Master stocking distributor of glass block, glass block windows, showers and structural glass — serving Dallas–Fort Worth and the Southwest since 1987.',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#products' },
    { label: 'Services', href: '#visualizer' },
    { label: 'Gallery', href: '#gallery' },
  ],
  resources: [
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
  copyright: '© 2026 Autobyte Solution. All rights reserved.',
};
