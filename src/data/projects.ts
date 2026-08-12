export interface ProjectItem {
  id: string;
  title: string;
  category: "Glass Blocks" | "Windows" | "Stairs" | "Flooring" | "Commercial" | "Residential";
  location: string;
  description: string;
  afterImage: string;
  beforeImage?: string;
  featured?: boolean;
  blockStyle?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "p1",
    title: "Hill Country Luxury Estate Glass Block Facade",
    category: "Glass Blocks",
    location: "Westlake Hills, Austin, TX",
    description: "Full height 18-foot Wave Clear glass block entrance wall providing daylight and zero privacy compromise.",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1000&q=80",
    featured: true,
    blockStyle: "Wave Clear 8x8",
  },
  {
    id: "p2",
    title: "Minimalist Frameless Spa Shower Suite",
    category: "Residential",
    location: "River Oaks, Houston, TX",
    description: "Floor-to-ceiling 1/2\" low-iron Starphire shower wall with champagne brass concealed floor hinges.",
    afterImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    beforeImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "p3",
    title: "Cantilevered Glass Staircase & Balustrade",
    category: "Stairs",
    location: "Highland Park, Dallas, TX",
    description: "Triple-laminated SentryGlas stair treads with frameless structural glass balustrades.",
    afterImage: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "p4",
    title: "Corporate HQ Acoustic Partition Wall",
    category: "Commercial",
    location: "Downtown Austin, TX",
    description: "STC-48 rated glass office wall system with matte black hardware and integrated smart tinting glass.",
    afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    featured: false,
  },
  {
    id: "p5",
    title: "Atrium Glass Bridge & Light Floor",
    category: "Flooring",
    location: "Domain Northside, Austin, TX",
    description: "Anti-slip acid textured structural glass floor panel spanning a 24-foot retail atrium.",
    afterImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "p6",
    title: "Historic Renovated Glass Block Basement Windows",
    category: "Windows",
    location: "Alamo Heights, San Antonio, TX",
    description: "Replacement of deteriorated metal frame windows with high-efficiency Diamond Cut security glass block units.",
    afterImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    beforeImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    featured: false,
    blockStyle: "Diamond Cut 8x8",
  },
];
