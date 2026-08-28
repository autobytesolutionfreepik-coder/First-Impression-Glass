export interface InstallationImage {
  url: string;
  title: string;
  location: string;
  description: string;
  tags?: string[];
}

export interface GlassBlockItem {
  id: string;
  name: string;
  pattern: string;
  color: string;
  category: "Glass Blocks";
  dimensions: string;
  privacyLevel: "High" | "Medium" | "Low" | "Ultra-High";
  lightTransmission: string;
  thumbnail: string;
  description: string;
  specifications: {
    soundReduction: string;
    thermalInsulation: string;
    impactResistance: string;
    applications: string[];
  };
  installations: InstallationImage[];
}

export const GLASS_BLOCKS_DATA: GlassBlockItem[] = [
  {
    id: "block-aqua-wave",
    name: "Emerald Ice & Aqua Wave Block",
    pattern: "Wave with Subtle Aqua Tint",
    color: "Aqua / Emerald Green",
    category: "Glass Blocks",
    dimensions: '8" × 8" × 4" (Standard Architectural)',
    privacyLevel: "High",
    lightTransmission: "78%",
    thumbnail: "/Blocks/sadasf.jpg",
    description:
      "Subtle emerald-tinted wave pattern engineered for soft daylight diffusion, natural light refraction, and ambient architectural accents in luxury bathrooms and exterior facades.",
    specifications: {
      soundReduction: "STC 40 dB",
      thermalInsulation: "U-Value 0.51",
      impactResistance: "ANSI Z97.1 & ASTM C1036 Certified",
      applications: ["Curved Shower Enclosures", "Exterior Windows", "Radius Walls", "Spa Partitions"],
    },
    installations: [
      {
        url: "/Full%20view/Resized_IMG_1413.jpeg",
        title: "Curved Corner Shower Wall with Natural Stone Base",
        location: "Luxury Master Suite Remodel",
        description:
          "Custom curved walk-in shower partition combining aqua wave blocks with a rustic stacked stone half-wall for ultimate privacy and spa atmosphere.",
        tags: ["Shower Wall", "Curved Glass", "Residential"],
      },
      {
        url: "/Full%20view/Resized_IMG_0458.jpeg",
        title: "Curved Radius Glass Block Installation & Framing",
        location: "Custom Residence Bathroom Suite",
        description:
          "Precision-engineered radius curve glass block wall during master bath construction, showcasing specialized curved spacer system.",
        tags: ["Radius Wall", "Framing", "Architecture"],
      },
      {
        url: "/Full%20view/UltimatePhotoEditor_2025_12_10_10_12_18.png",
        title: "Panoramic Curved Glass Block Window System",
        location: "Hill Country Luxury Residence",
        description:
          "Floor-to-ceiling curved glass block window providing unobstructed outdoor daylight while maintaining 100% privacy.",
        tags: ["Window System", "Curved", "Modern"],
      },
      {
        url: "/Full%20view/Resized_IMG_3674.jpeg",
        title: "Exterior Brick Facade Architectural Glass Block Window",
        location: "Highland Park Estate",
        description:
          "Clean vertical glass block window integrated seamlessly into an exterior brick facade, providing secure diffused daylight.",
        tags: ["Exterior Window", "Brick Facade", "Security"],
      },
    ],
  },
  {
    id: "block-cobalt-blue",
    name: "Cobalt Blue Wave Architectural Block",
    pattern: "Deep Wave with Rich Blue Saturation",
    color: "Ocean Cobalt Blue",
    category: "Glass Blocks",
    dimensions: '8" × 8" × 4" (Standard Architectural)',
    privacyLevel: "High",
    lightTransmission: "65%",
    thumbnail: "/Blocks/fsdf.jpg",
    description:
      "Vibrant ocean cobalt blue wave block delivering rich color saturation, dynamic interior light play, and superior acoustic privacy for high-end coastal and commercial projects.",
    specifications: {
      soundReduction: "STC 42 dB",
      thermalInsulation: "U-Value 0.50",
      impactResistance: "High Commercial Grade",
      applications: ["Accent Shower Walls", "Exterior Cylindrical Towers", "Facade Light Insets", "Commercial Features"],
    },
    installations: [
      {
        url: "/Full%20view/shower1afnlsml.jpg",
        title: "Curved Azure Blue Wave Shower Enclosure & Window",
        location: "Coastal Modern Luxury Villa",
        description:
          "Stunning curved walk-in shower featuring a gradient mosaic of cobalt blue and crystal clear wave blocks with matching background glass block window.",
        tags: ["Curved Shower", "Color Accent", "Modern Villa"],
      },
      {
        url: "/Full%20view/751549601_122222613098363774_3038091741120048681_n.jpg",
        title: "Curved Exterior Tower with Cobalt Blue Glass Blocks",
        location: "Contemporary Urban Architectural Complex",
        description:
          "Multi-story curved exterior cylindrical glass block tower utilizing cobalt blue units for signature architectural branding and daylighting.",
        tags: ["Exterior Facade", "Cylindrical Tower", "Commercial"],
      },
      {
        url: "/Blocks/Resized_Resized_20260211_095847.jpeg",
        title: "Color Spectrum Trio: Sky Blue, Cobalt & Emerald",
        location: "Material Design Studio Collection",
        description:
          "Curated trio of colored glass blocks showing chromatic variations under natural lighting.",
        tags: ["Color Palette", "Custom Tints", "Studio"],
      },
    ],
  },
  {
    id: "block-diamond-cut",
    name: "Diamond Cut & Modular Textured Block",
    pattern: "Diagonal Prism Cut & Stipple Frosting",
    color: "Crystal Clear Textured",
    category: "Glass Blocks",
    dimensions: '8" × 8" × 4" & Modular Multi-Sizes',
    privacyLevel: "Ultra-High",
    lightTransmission: "75%",
    thumbnail: "/images/configurator/block_diamond_cut.png",
    description:
      "Architectural textured block with faceted diagonal prisms and micro-stipple frosting for maximum privacy, obscurity, and dynamic sparkling light dispersion.",
    specifications: {
      soundReduction: "STC 43 dB",
      thermalInsulation: "U-Value 0.49",
      impactResistance: "Severe Weather Rated",
      applications: ["Walk-in Showers", "Modular Decorative Windows", "Bathroom Partition Walls", "Privacy Screens"],
    },
    installations: [
      {
        url: "/Full%20view/20221029_111629-1-rotated.jpg",
        title: "Walk-In Shower Partition with Mixed Diamond & Wave Patterns",
        location: "Executive Master Suite Remodel",
        description:
          "Floor-to-ceiling walk-in shower partition wall combining diamond cut prismatic blocks with wave patterns for high-texture privacy.",
        tags: ["Shower Partition", "Diamond Texture", "Remodel"],
      },
      {
        url: "/Full%20view/b82087c8dc9505e30719c50c20a75b71.jpg",
        title: "Artisan Glass Block Partition with Mosaic Tile Curb",
        location: "Custom Residence Bath Design",
        description:
          "Custom walk-in shower enclosure featuring mixed textured glass blocks, mosaic tiled curb base, and curved corner return.",
        tags: ["Mosaic Base", "Artisan Wall", "Walk-In"],
      },
      {
        url: "/Full%20view/asfsaffffsf.jpg",
        title: "Precision Wood-Trimmed Textured Glass Block Window",
        location: "Interior Master Bath Renovation",
        description:
          "Framed glass block privacy window featuring diamond cut stipple textured blocks in a custom hardwood casing.",
        tags: ["Framed Window", "Hardwood Trim", "Privacy"],
      },
      {
        url: "/Full%20view/Resized_IMG_0222.jpeg",
        title: "Modular Multi-Size Geometric Glass Block Wall Inset",
        location: "Modern Residence Interior Design",
        description:
          "Striking geometric layout incorporating multi-dimensional small and large textured glass blocks for an artistic architectural statement.",
        tags: ["Modular Layout", "Geometric Design", "Artistic"],
      },
      {
        url: "/Full%20view/Resized_IMG_7452.jpeg",
        title: "Geometric Modular Glass Block Window Over Soaking Tub",
        location: "Luxury Spa Bathroom",
        description:
          "Oversized multi-size geometric glass block feature window positioned directly above a freestanding soaking bathtub.",
        tags: ["Bathtub Window", "Modular", "Daylighting"],
      },
    ],
  },
  {
    id: "block-vertical-fluted",
    name: "Vertical Reeded / Fluted Linear Block",
    pattern: "Vertical Fluted Ribbed Pattern",
    color: "Low-Iron Ultra Clear",
    category: "Glass Blocks",
    dimensions: '8" × 8" × 4" (Linear Ribbed)',
    privacyLevel: "Medium",
    lightTransmission: "84%",
    thumbnail: "/Blocks/IMG_7894.JPG",
    description:
      "Precision ribbed vertical fluting creating elongated architectural lines, modern mid-century aesthetic, and elegant daylight transmission with directional privacy.",
    specifications: {
      soundReduction: "STC 40 dB",
      thermalInsulation: "U-Value 0.52",
      impactResistance: "Commercial Structural Rated",
      applications: ["Atrium Light Walls", "Floor-to-Ceiling Windows", "Linear Stacks", "Office Partitions"],
    },
    installations: [
      {
        url: "/Full%20view/743730682_122221989290363774_3516336203604585042_n.jpg",
        title: "Multi-Story Commercial Atrium Glass Block Light Walls",
        location: "Metropolitan Business Plaza",
        description:
          "Monumental multi-story glass block walls illuminating a commercial escalator atrium with diffused architectural glow.",
        tags: ["Commercial Atrium", "Multi-Story", "Architectural"],
      },
      {
        url: "/Full%20view/IMG_1047.png",
        title: "Floor-to-Ceiling Vertical Glass Block Bathroom Window",
        location: "Minimalist Master Bathroom Suite",
        description:
          "Full height vertical glass block window next to a freestanding tub and plant accent, creating an airy spa retreat.",
        tags: ["Vertical Window", "Floor-to-Ceiling", "Minimalist"],
      },
      {
        url: "/Full%20view/IMG_4873.jpeg",
        title: "Linear Horizontal Stacked Glass Brick Wall",
        location: "Architectural Design Pavilion",
        description:
          "Precision-laid horizontal linear glass bricks reflecting natural sky and tree canopy with high structural clarity.",
        tags: ["Glass Brick", "Linear Stack", "Contemporary"],
      },
    ],
  },
  {
    id: "block-classic-wave",
    name: "Classic Clear Wave Structural Block",
    pattern: "Timeless Undulating Wave",
    color: "Crystal Clear",
    category: "Glass Blocks",
    dimensions: '8" × 8" × 4" (Industry Standard)',
    privacyLevel: "Medium",
    lightTransmission: "82%",
    thumbnail: "/Images/Glass-block.png",
    description:
      "The timeless undulating wave pattern offering 82% natural daylight transmission, gentle distortion privacy, and unmatched structural durability for showers, walls, and windows.",
    specifications: {
      soundReduction: "STC 40 dB",
      thermalInsulation: "U-Value 0.51",
      impactResistance: "Wind-Load & Impact Certified",
      applications: ["Walk-In Showers", "Stepped Partition Walls", "Pony Walls", "Basement & Bath Windows"],
    },
    installations: [
      {
        url: "/Full%20view/Bathroom-remodeling-with-a-glass-block-shower-Columbus-Ohio-SGB_004_082.jpg",
        title: "Stepped Walk-In Shower Wall Next to Built-In Tub",
        location: "Traditional Master Bath Remodel",
        description:
          "Elegant stepped glass block shower partition wall stepping down alongside a corner soaking tub with mosaic tile flooring.",
        tags: ["Stepped Shower", "Walk-In", "Remodel"],
      },
      {
        url: "/Full%20view/Resized_IMG_7093.jpeg",
        title: "Stepped Walk-In Shower with Curved Bullnose Edge",
        location: "Warm Travertine Bath Suite",
        description:
          "Custom stepped glass block shower partition with rounded bullnose finishing blocks in a rich travertine tile bathroom with corner bench.",
        tags: ["Bullnose Finish", "Travertine", "Stepped Wall"],
      },
      {
        url: "/Full%20view/Resized_IMG_1296.jpeg",
        title: "Angled Glass Block Partition Behind Freestanding Tub",
        location: "Contemporary Spa Bath Suite",
        description:
          "Angled architectural glass block wall providing daylight between a walk-in shower and freestanding oval tub.",
        tags: ["Angled Wall", "Bathtub Enclosure", "Modern"],
      },
      {
        url: "/Full%20view/Resized_IMG_0972.jpeg",
        title: "Walk-In Shower Pony Wall with Bullnose Edge",
        location: "Modern Grey Wood-Grain Tile Bath",
        description:
          "Half-wall pony glass block partition with rain shower system and hexagon mosaic tiled shower pan.",
        tags: ["Pony Wall", "Walk-In", "Grey Tile"],
      },
      {
        url: "/Full%20view/Shower.jpg",
        title: "Curved Walk-In Shower Stall with Amber Accent Insets",
        location: "Luxury Residential Master Bath",
        description:
          "Full walk-in glass block shower stall with curved entry return and decorative amber glass block highlights.",
        tags: ["Curved Stall", "Amber Accent", "Enclosure"],
      },
      {
        url: "/Full%20view/Resized_FullSizeR.jpeg",
        title: "Exterior Brick Wall High-Security Glass Block Window",
        location: "Residential Exterior Facade",
        description:
          "Heavy-duty vinyl-framed clear wave glass block window installed into a residential brick exterior wall for safety and weatherproofing.",
        tags: ["Exterior Window", "Brick Wall", "Security"],
      },
    ],
  },
];
