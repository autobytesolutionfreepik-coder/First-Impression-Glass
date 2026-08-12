export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  heroImage: string;
  galleryImages: string[];
  features: string[];
  specifications: { label: string; value: string }[];
  applications: string[];
  leadTime: string;
  warranty: string;
}

export const productsData: Product[] = [
  {
    slug: "glass-blocks",
    title: "Structural Glass Blocks",
    subtitle: "Thermal Insulation & Architectural Light Diffusion",
    description:
      "Engineered structural glass block units providing superior thermal performance, acoustic dampening, and high security without compromising natural daylight transmission. Available in clear wave, ice frosted, and diamond patterns.",
    category: "Glass Blocks",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "R-value of up to 3.2 for energy conservation",
      "STC rating 38-42 for exceptional acoustic dampening",
      "High impact resistance & vandalism protection",
      "Mortarless thermally broken grid installation options",
      "UV stable architectural clarity",
    ],
    specifications: [
      { label: "Standard Block Sizes", value: "8\"x8\"x4\", 6\"x6\"x4\", 4\"x8\"x4\", 12\"x12\"x4\"" },
      { label: "Compressive Strength", value: "1,200 PSI minimum" },
      { label: "Fire Resistance", value: "45-min, 60-min, and 90-min fire rated variants" },
      { label: "Light Transmission", value: "72% - 85% depending on pattern finish" },
    ],
    applications: [
      "Exterior Privacy Walls",
      "Luxury Bathroom Partitioning",
      "Commercial Atrium Features",
      "Security Windows & Basement Light Wells",
    ],
    leadTime: "2 - 3 Weeks (Custom Patterns Available)",
    warranty: "15-Year Manufacturer Warranty",
  },
  {
    slug: "custom-glass-showers",
    title: "Frameless Glass Shower Enclosures",
    subtitle: "Heavy-Gauge Ultra-Clear Low-Iron Tempered Glass",
    description:
      "Bespoke 3/8\" and 1/2\" heavy glass shower enclosures customized to millimeter precision. Micro-polished edges, concealed heavy-duty brass hinges, and hydrophobic surface coatings for effortless maintenance.",
    category: "Showers",
    heroImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Starphire Ultra-Clear low-iron glass for zero green tint",
      "Precision laser-measured custom angle fitting",
      "Factory-applied EnduroShield anti-limescale protection",
      "Solid forged brass hardware in 8 designer finishes",
      "Soft-close sliding barn door or swing door configurations",
    ],
    specifications: [
      { label: "Glass Thickness", value: "3/8\" (10mm) or 1/2\" (12mm) Tempered Safety Glass" },
      { label: "Hardware Finishes", value: "Brushed Champagne Gold, Matte Black, Polished Chrome, Satin Nickel" },
      { label: "Certification", value: "ANSI Z97.1 & SGCC Certified" },
      { label: "Water Seals", value: "UV-Resistant Clear Magnetic Dual-Lip Seals" },
    ],
    applications: [
      "Master Suite Walk-In Showers",
      "Spa Steam Rooms",
      "Corner Enclosures & Neo-Angle Units",
      "Curbless Wet Rooms",
    ],
    leadTime: "10 - 14 Business Days",
    warranty: "Lifetime Hardware & Glass Installation Guarantee",
  },
  {
    slug: "architectural-glass-walls",
    title: "Architectural Partition Walls",
    subtitle: "Floor-to-Ceiling Structural Acoustic Glass Systems",
    description:
      "Sleek architectural partition wall systems designed for modern executive offices, residential open-concept zoning, and high-end retail divides. Combines acoustic solitude with unobstructed daylight.",
    category: "Structural Walls",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Double-glazed acoustic STC ratings up to 50 dB",
      "Slimline structural aluminum channels",
      "Integrated frameless glass pivot doors with hydraulic floor closers",
      "Smart switchable privacy tinting option available",
    ],
    specifications: [
      { label: "Glass Type", value: "Laminated Acoustic PVB / SentryGlas Interlayer" },
      { label: "Max Panel Height", value: "Up to 14 Feet Continuous Span" },
      { label: "Acoustic Rating", value: "STC 36 to STC 50" },
    ],
    applications: [
      "Corporate Executive Boardrooms",
      "Residential Home Offices & Wine Rooms",
      "Hospitality VIP Lounges",
    ],
    leadTime: "3 - 4 Weeks",
    warranty: "10-Year System Warranty",
  },
  {
    slug: "glass-flooring-steps",
    title: "Structural Glass Flooring & Stair Treads",
    subtitle: "Triple-Laminated High-Load Structural Safety Glass",
    description:
      "State-of-the-art structural floor panels and open-riser stair treads engineered to support heavy dynamic live loads while filtering natural light down through multiple building levels.",
    category: "Flooring & Steps",
    heroImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Triple-layer laminated toughened glass with structural SentryGlas interlayers",
      "Ceramic frit anti-slip textured pattern top layer",
      "Engineered steel embedded supporting channels",
      "Compliant with international structural floor load codes",
    ],
    specifications: [
      { label: "Thickness", value: "1.25\" to 1.75\" Triple Laminated" },
      { label: "Load Capacity", value: "100 lbs/sq.ft uniform live load capacity" },
      { label: "Slip Resistance", value: "ASTM C1028 CoF rating > 0.60 wet" },
    ],
    applications: [
      "Multi-Story Atrium Bridges",
      "Residential Mezzanine Floors",
      "Cantilevered Glass Stairs",
      "Basement Vault Sky Lights",
    ],
    leadTime: "4 - 5 Weeks",
    warranty: "20-Year Structural Integrity Warranty",
  },
  {
    slug: "bullet-resistant-glass",
    title: "Bullet-Resistant & High-Security Glass",
    subtitle: "UL 752 Certified Ballistic Protection Glazing",
    description:
      "Discreet, high-security ballistic glass engineered for financial institutions, luxury estates, diplomatic venues, and government facilities. Provides Level 1 through Level 8 UL 752 protection.",
    category: "Security Glazing",
    heroImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "No-spall inner layer protecting interior occupants",
      "UL 752 Ballistic rating certified levels 1-8",
      "Forced entry and blast resistant composite options",
      "Optically clear non-distorting view layers",
    ],
    specifications: [
      { label: "Ballistic Level", value: "UL 752 Levels 1-8 Available" },
      { label: "Composition", value: "Polycarbonate-Glass Composite Lamination" },
      { label: "Light Transmission", value: "Up to 88%" },
    ],
    applications: [
      "Private Estate Panic Rooms",
      "Bank Teller & Transaction Counters",
      "Embassy & Government Exteriors",
      "High-Value Jewelry Display Glass",
    ],
    leadTime: "3 - 4 Weeks",
    warranty: "10-Year Delamination Warranty",
  },
  {
    slug: "commercial-storefronts",
    title: "Commercial Architectural Storefronts",
    subtitle: "Heavy Commercial Curtain Walls & Entrance Systems",
    description:
      "Custom curtain walls, oversized glazed storefronts, and automated entrance systems crafted for high-end retail boutiques, commercial towers, and automotive showrooms.",
    category: "Commercial",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Thermally broken aluminum mullions with Low-E glass coating",
      "High wind-load structural engineering calculation included",
      "Integrated automatic sliding or swing doors",
    ],
    specifications: [
      { label: "Thermal Rating", value: "NFRC Certified U-Factor < 0.28" },
      { label: "Wind Load", value: "Designed up to 150 MPH wind speeds" },
    ],
    applications: [
      "Corporate Headquarters",
      "Luxury Retail Facades",
      "Automotive Dealership Showrooms",
    ],
    leadTime: "3 - 4 Weeks",
    warranty: "15-Year System Warranty",
  },
  {
    slug: "frameless-glass-railings",
    title: "Frameless Glass Railing Systems",
    subtitle: "Unobstructed Views with SentryGlas Structural Laminate",
    description:
      "Minimalist shoe-mounted or standoff glass railing systems for balconies, decks, and interior floating staircases. Designed for maximum transparency without top cap rails.",
    category: "Railings",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Cap-free continuous glass edge view",
      "Heavy-duty anodized base shoe or solid stainless standoffs",
      "Code-compliant 200 lb concentrated load resistance",
    ],
    specifications: [
      { label: "Glass Composition", value: "1/2\" or 9/16\" SentryGlas Laminated Safety Glass" },
      { label: "Base Hardware", value: "T6 Architectural Aluminum Base Shoe with Cladding" },
    ],
    applications: [
      "Exterior Balconies & Decks",
      "Interior Mezzanines",
      "Floating Staircases",
    ],
    leadTime: "2 - 3 Weeks",
    warranty: "15-Year Guarantee",
  },
  {
    slug: "decorative-textured-glass",
    title: "Artisanal Decorative & Textured Glass",
    subtitle: "Custom Fluted, Reeded, Acid-Etched & Cast Patterns",
    description:
      "Artisan glass panels featuring ribbed, fluted, cast, or acid-etched textures that subtly filter light while concealing private spaces with tactile elegance.",
    category: "Decorative",
    heroImage: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
    ],
    features: [
      "Custom fluting channel widths (1/4\", 1/2\", 1\")",
      "Fingerprint-resistant acid etched matte surfaces",
      "Can be tempered or laminated for safety compliance",
    ],
    specifications: [
      { label: "Textures Available", value: "Reeded, Fluted, Rain, Ice, Acid Frosted, Low-Iron Satin" },
      { label: "Max Panel Size", value: "84\" x 130\"" },
    ],
    applications: [
      "Wine Room Enclosures",
      "Cabinet Door Insets",
      "Executive Office Partitions",
    ],
    leadTime: "2 - 3 Weeks",
    warranty: "10-Year Guarantee",
  },
];
