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
  { label: 'Imperial Line (Full Spec & 3D)', href: '/products/imperial-line' },
  { label: 'High Performance Line (THICKSET® & VISTABRIK®)', href: '/products/high-performance' },
  { label: 'Solid Glass Brick (VETROPIENO™)', href: '#solid-glass-brick' },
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
      image: '/images/products/hp-thickset-nubio.jpg',
    },
    {
      name: 'Clarity · THICKSET® 60 & 90',
      text: '8"×8"×4" | 6"×6"×4" — Provides 60 or 90-minute fire ratings. Smooth, undistorted faces transmit the most light and allow ultimate visibility for passive solar collection.',
      image: '/images/products/hp-thickset-clarity.jpg',
    },
    {
      name: 'Spray & Endura · THICKSET®',
      text: '8"×8"×4" — Spray THICKSET® 60 combines frosted and fine-grid privacy; Endura THICKSET® 90 features narrow perpendicular flutes for 90-minute fire resistance and maximum privacy.',
      image: '/images/products/hp-thickset-endura.jpg',
    },
    {
      name: 'VISTABRIK® Solid Glass Block',
      text: '8"×8"×3", 6"×8"×3", 4"×8"×3" & Stippled — 3" solid glass block (45, 60 & 90-min fire rated) engineered for ballistic, hurricane, vandal, and high-impact security applications.',
      image: '/images/products/hp-vistabrik-8x8.jpg',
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
      image: '/images/products/brick-vetropieno-rettangolare.jpg',
    },
    {
      name: 'Vetropieno™ Quadrato',
      text: '4.625" × 2.125" × 4.725" — 90-minute fire rating. 100% solid glass block in Neutro, Blue, Nordica, and Siena. Pairs with Rettangolare for running bond patterns.',
      image: '/images/products/brick-vetropieno-quadrato.jpg',
    },
    {
      name: 'Vetropieno Americano™ Rettangolare',
      text: '3.625" × 2.25" × 7.625" — 90-minute fire rating. 100% solid glass brick in Neutro (Clear), sized to correlate with modular US brick sizes.',
      image: '/images/products/brick-vetropieno-americano-rettangolare.jpg',
    },
    {
      name: 'Vetropieno Americano™ Quadrato',
      text: '3.625" × 2.25" × 3.75" — 90-minute fire rating. 100% solid glass block in Neutro (Clear), used with Vetropieno Americano™ Rettangolare for running bond patterns.',
      image: '/images/products/brick-vetropieno-americano-quadrato.jpg',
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
    { name: 'Alpha', text: 'This new circular pattern gives an exciting new way to bring more light and drama to any project.', image: '/images/products/thin-alpha.jpg' },
    { name: 'Nubio', text: 'Intersecting random wave pattern that provides an attractive appearance and excellent privacy. Smooth surfaces for easy cleaning.', image: '/images/products/thin-nubio.jpg' },
    { name: 'Aktis', text: 'Contemporary diamond prismatic design that creates maximum privacy and allows moderate light transmission.', image: '/images/products/thin-aktis.png' },
    { name: 'Clarity', text: 'Faces are smooth and undistorted to transmit the most light and allow ultimate visibility. This is your best choice for passive solar collection and visual clarity.', image: '/images/products/thin-clarity.jpg' },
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
