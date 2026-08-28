"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Layers, Sparkles } from "lucide-react";
import { GLASS_BLOCKS_DATA, GlassBlockItem } from "@/data/glass-blocks-gallery";
import BlockFullViewModal from "@/components/gallery/BlockFullViewModal";

const CATEGORIES = [
  "All Projects",
  "Glass Blocks",
  "Glass Windows",
  "Glass Stairs",
  "Glass Flooring",
  "Commercial",
  "Residential",
];

interface GalleryItemType {
  id: string | number;
  title: string;
  category: string;
  tags: string[];
  image: string;
  aspect: string;
  col: number;
  isInteractiveBlock?: boolean;
  blockData?: GlassBlockItem;
  badge?: string;
}

const BASE_GALLERY_ITEMS: GalleryItemType[] = [
  // GLASS STAIRS
  {
    id: "stairs-1",
    title: "Structural Glass Floating Staircase",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Residential"],
    image: "/Images/gallery.png",
    aspect: "h-[460px] lg:h-[540px]",
    col: 1,
  },
  {
    id: "stairs-2",
    title: "Cantilevered Glass Treads",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Residential"],
    image: "/Images/gallery5.png",
    aspect: "h-[260px] sm:h-[300px]",
    col: 2,
  },
  {
    id: "stairs-3",
    title: "Heavy Glass Floating Steps & Balustrades",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Residential", "Commercial"],
    image: "/Images/glass-stairs.png",
    aspect: "h-[360px] sm:h-[420px]",
    col: 3,
  },
  {
    id: "stairs-4",
    title: "Commercial Atrium Glass Stairwell",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Commercial"],
    image: "/Images/galler3.jpg",
    aspect: "h-[280px] sm:h-[320px]",
    col: 1,
  },

  // GLASS FLOORING
  {
    id: "flooring-1",
    title: "Subterranean Garage Structural Glass Floor",
    category: "Glass Flooring",
    tags: ["Glass Flooring", "Residential", "Commercial"],
    image: "/Full%20view/468500743_1026147415936631_5231965338569688368_n.jpg",
    aspect: "h-[360px] sm:h-[420px]",
    col: 2,
  },
  {
    id: "flooring-2",
    title: "Cantilevered Structural Glass Floor Walkway",
    category: "Glass Flooring",
    tags: ["Glass Flooring", "Residential"],
    image: "/Full%20view/468527346_1026147119269994_960256482555737942_n.jpg",
    aspect: "h-[460px] lg:h-[540px]",
    col: 3,
  },
  {
    id: "flooring-3",
    title: "The Crystal Foundation Villa Glass Floor",
    category: "Glass Flooring",
    tags: ["Glass Flooring", "Residential", "Commercial"],
    image: "/Images/The-Crystal-Foundation-Villa.jpg",
    aspect: "h-[340px] sm:h-[380px]",
    col: 1,
  },
  {
    id: "flooring-4",
    title: "Multi-Layer Laminated Heavy Glass Deck",
    category: "Glass Flooring",
    tags: ["Glass Flooring", "Commercial"],
    image: "/Images/thick.png",
    aspect: "h-[280px] sm:h-[320px]",
    col: 2,
  },

  // GLASS WINDOWS
  {
    id: "window-1",
    title: "Hopper Vent Glass Block Privacy Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Images/gallery2.png",
    aspect: "h-[440px] lg:h-[500px]",
    col: 3,
  },
  {
    id: "window-2",
    title: "Illuminated Perimeter Glass Wall Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Commercial"],
    image: "/Images/gallery6.png",
    aspect: "h-[260px] sm:h-[300px]",
    col: 1,
  },
  {
    id: "window-3",
    title: "Architectural Glass Block Bathroom Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Images/glass-block-for-window.png",
    aspect: "h-[320px] sm:h-[360px]",
    col: 2,
  },
  {
    id: "window-4",
    title: "High-Security Exterior Brick Glass Block Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential", "Commercial"],
    image: "/Full%20view/Resized_FullSizeR.jpeg",
    aspect: "h-[340px] sm:h-[400px]",
    col: 3,
  },
  {
    id: "window-5",
    title: "Floor-to-Ceiling Vertical Fluted Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Full%20view/IMG_1047.png",
    aspect: "h-[460px] lg:h-[520px]",
    col: 1,
  },
  {
    id: "window-6",
    title: "Custom Hardwood-Trimmed Glass Block Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Full%20view/asfsaffffsf.jpg",
    aspect: "h-[300px] sm:h-[340px]",
    col: 2,
  },
  {
    id: "window-7",
    title: "Highland Park Brick Facade Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Full%20view/Resized_IMG_3674.jpeg",
    aspect: "h-[340px] sm:h-[380px]",
    col: 3,
  },
  {
    id: "window-8",
    title: "Panoramic Curved Glass Block Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Full%20view/UltimatePhotoEditor_2025_12_10_10_12_18.png",
    aspect: "h-[360px] sm:h-[420px]",
    col: 1,
  },
  {
    id: "window-9",
    title: "Geometric Soaking Tub Feature Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Full%20view/Resized_IMG_7452.jpeg",
    aspect: "h-[320px] sm:h-[360px]",
    col: 2,
  },

  // COMMERCIAL
  {
    id: "commercial-1",
    title: "Metropolitan Business Hub Multi-Story Atrium",
    category: "Commercial",
    tags: ["Commercial", "Glass Blocks"],
    image: "/Full%20view/743730682_122221989290363774_3516336203604585042_n.jpg",
    aspect: "h-[460px] lg:h-[540px]",
    col: 3,
  },
  {
    id: "commercial-2",
    title: "Curved Cylindrical Exterior Glass Block Tower",
    category: "Commercial",
    tags: ["Commercial", "Glass Blocks"],
    image: "/Full%20view/751549601_122222613098363774_3038091741120048681_n.jpg",
    aspect: "h-[380px] sm:h-[440px]",
    col: 1,
  },
  {
    id: "commercial-3",
    title: "Linear Stacked Glass Brick Design Pavilion",
    category: "Commercial",
    tags: ["Commercial", "Glass Blocks"],
    image: "/Full%20view/IMG_4873.jpeg",
    aspect: "h-[300px] sm:h-[340px]",
    col: 2,
  },
  {
    id: "commercial-4",
    title: "Frameless Structural Glass Partition Walls",
    category: "Commercial",
    tags: ["Commercial"],
    image: "/Images/Structural-Glass-Walls.jpg",
    aspect: "h-[360px] sm:h-[400px]",
    col: 3,
  },
  {
    id: "commercial-5",
    title: "Cobalt Blue Commercial Glass Block Inset",
    category: "Commercial",
    tags: ["Commercial", "Glass Blocks"],
    image: "/Images/gallery1.png",
    aspect: "h-[260px] sm:h-[300px]",
    col: 1,
  },
  {
    id: "commercial-6",
    title: "Textured Heavy Glass Partition",
    category: "Commercial",
    tags: ["Commercial", "Glass Blocks"],
    image: "/Images/gallery4.png",
    aspect: "h-[440px] lg:h-[500px]",
    col: 2,
  },

  // RESIDENTIAL
  {
    id: "residential-1",
    title: "Curved Aqua Wave Walk-In Shower",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_1413.jpeg",
    aspect: "h-[420px] lg:h-[480px]",
    col: 3,
  },
  {
    id: "residential-2",
    title: "Azure Cobalt Blue Curved Shower Enclosure",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/shower1afnlsml.jpg",
    aspect: "h-[400px] lg:h-[460px]",
    col: 1,
  },
  {
    id: "residential-3",
    title: "Diamond Cut Walk-In Shower Partition",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/20221029_111629-1-rotated.jpg",
    aspect: "h-[380px] sm:h-[440px]",
    col: 2,
  },
  {
    id: "residential-4",
    title: "Artisan Mosaic Curb Glass Block Shower",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/b82087c8dc9505e30719c50c20a75b71.jpg",
    aspect: "h-[360px] sm:h-[420px]",
    col: 3,
  },
  {
    id: "residential-5",
    title: "Stepped Walk-In Shower Wall Next to Tub",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Bathroom-remodeling-with-a-glass-block-shower-Columbus-Ohio-SGB_004_082.jpg",
    aspect: "h-[400px] lg:h-[460px]",
    col: 1,
  },
  {
    id: "residential-6",
    title: "Stepped Shower with Bullnose Finishing",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_7093.jpeg",
    aspect: "h-[360px] sm:h-[400px]",
    col: 2,
  },
  {
    id: "residential-7",
    title: "Angled Glass Block Partition Behind Tub",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_1296.jpeg",
    aspect: "h-[340px] sm:h-[380px]",
    col: 3,
  },
  {
    id: "residential-8",
    title: "Pony Wall Walk-In Shower Partition",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_0972.jpeg",
    aspect: "h-[300px] sm:h-[340px]",
    col: 1,
  },
  {
    id: "residential-9",
    title: "Curved Amber Accent Shower Stall",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Shower.jpg",
    aspect: "h-[360px] sm:h-[420px]",
    col: 2,
  },
  {
    id: "residential-10",
    title: "Precision Radius Curve Glass Block Wall",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_0458.jpeg",
    aspect: "h-[380px] sm:h-[440px]",
    col: 3,
  },
  {
    id: "residential-11",
    title: "Modular Geometric Glass Block Wall Inset",
    category: "Residential",
    tags: ["Residential", "Glass Blocks"],
    image: "/Full%20view/Resized_IMG_0222.jpeg",
    aspect: "h-[340px] sm:h-[380px]",
    col: 1,
  },
];

// Client-side animated counter component that handles SSR gracefully
function Counter({ target, suffix = "%" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500; // 1.5s
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-['Jost'] font-bold text-4xl sm:text-5xl lg:text-[54px] leading-tight text-gray-900">
      {count}
      {suffix}
    </span>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedBlockForModal, setSelectedBlockForModal] = useState<GlassBlockItem | null>(null);

  // Convert Glass Blocks into gallery items
  const blockGalleryItems: GalleryItemType[] = GLASS_BLOCKS_DATA.map((block, idx) => ({
    id: `block-${block.id}`,
    title: block.name,
    category: "Glass Blocks",
    tags: ["Glass Blocks", "Residential", "Commercial"],
    image: block.thumbnail,
    aspect: idx % 2 === 0 ? "h-[360px] sm:h-[420px]" : "h-[300px] sm:h-[350px]",
    col: (idx % 3) + 1,
    isInteractiveBlock: true,
    blockData: block,
    badge: `${block.installations.length} Real Installations`,
  }));

  // Filter items based on active category and dynamically balance across 3 columns
  const getFilteredItems = () => {
    let rawItems: GalleryItemType[] = [];
    if (activeCategory === "All Projects") {
      rawItems = [...blockGalleryItems, ...BASE_GALLERY_ITEMS];
    } else if (activeCategory === "Glass Blocks") {
      rawItems = blockGalleryItems;
    } else {
      rawItems = BASE_GALLERY_ITEMS.filter(
        (item) => item.category === activeCategory || item.tags.includes(activeCategory)
      );
    }

    // Re-assign column numbers (1, 2, 3) to ensure perfectly balanced masonry columns in every category
    return rawItems.map((item, index) => ({
      ...item,
      col: (index % 3) + 1,
    }));
  };

  const currentItems = getFilteredItems();

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO BANNER (Figma Screenshot 1) */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center py-20 lg:py-28 bg-black text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-100 filter brightness-100"
          style={{ backgroundImage: `url('/Images/gallery-banner.png')` }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[67px] leading-tight sm:leading-[75px] tracking-normal text-white uppercase w-full max-w-[1175.65px] mx-auto text-center [text-shadow:-2px_0px_2.8px_#000000]">
            ARCHITECTURAL VISION REALIZED
          </h1>
          <p className="font-['Jost'] font-medium text-sm sm:text-md lg:text-[18px] leading-normal sm:leading-[36px] tracking-normal text-white uppercase w-full max-w-[570.22px] mx-auto text-center [text-shadow:0px_0px_2.1px_#000000]">
            Explore our portfolio of engineered glass block installations, architectural partitions, luxury walk-in showers, and structural glass features.
          </p>

          <div className="pt-4">
            <Link
              href="#masonry-gallery"
              className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-xl inline-block"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: FILTER TABS & MASONRY GALLERY (Figma Screenshot 2) */}
      <section id="masonry-gallery" className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center flex-wrap gap-6 sm:gap-10 border-b border-gray-200 pb-4 overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-['Jost'] text-sm sm:text-base transition pb-2 relative whitespace-nowrap ${
                    isSelected
                      ? "font-bold text-gray-900 border-b-2 border-gray-900 -mb-[18px] z-10"
                      : "font-normal text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {cat}
                  {cat === "Glass Blocks" && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-[10px] uppercase font-bold bg-amber-500 text-white rounded-full">
                      5 Styles
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Feature Banner for Glass Blocks */}
          {activeCategory === "Glass Blocks" && (
            <div className="bg-gradient-to-r from-slate-900 via-[#004AAD]/90 to-slate-900 text-white p-6 sm:p-8 rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Interactive Block Lightbox
                </div>
                <h3 className="font-['Jost'] font-bold text-xl sm:text-2xl uppercase tracking-wide">
                  Explore Glass Block Styles & Real Installations
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 max-w-2xl font-['Montserrat']">
                  Click on any glass block pattern below to launch the full-view gallery popup and browse real-world residential and commercial installations with interactive arrow navigation.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/estimate"
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-['Jost'] font-bold text-xs uppercase tracking-wider rounded-lg transition shadow-md"
                >
                  Request Quote
                </Link>
                <Link
                  href="/configurator"
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-['Jost'] font-semibold text-xs uppercase tracking-wider rounded-lg border border-white/20 transition"
                >
                  3D Studio
                </Link>
              </div>
            </div>
          )}

          {/* Masonry / Custom Grid matching Figma Screenshot 2 layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Column 1 */}
            <div className="space-y-6 lg:space-y-8">
              {currentItems
                .filter((item) => item.col === 1)
                .map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.blockData) {
                        setSelectedBlockForModal(item.blockData);
                      }
                    }}
                    className={`relative w-full ${
                      item.aspect
                    } rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-2xl transition duration-500 ${
                      item.isInteractiveBlock ? "cursor-pointer ring-1 ring-black/5 hover:ring-2 hover:ring-amber-500" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />

                    {/* Interactive Block Badge */}
                    {item.badge && (
                      <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/40 text-[11px] font-bold shadow-lg flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400" />
                        <span>{item.badge}</span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                      {item.isInteractiveBlock && (
                        <div className="mb-2 inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                          <Eye className="w-4 h-4" />
                          <span>Click to View All Installations</span>
                        </div>
                      )}
                      <span className="font-['Jost'] font-bold text-white text-lg sm:text-xl uppercase">
                        {item.title}
                      </span>
                      {item.blockData && (
                        <p className="text-xs text-slate-300 line-clamp-2 mt-1 font-['Montserrat']">
                          {item.blockData.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-6 lg:space-y-8">
              {currentItems
                .filter((item) => item.col === 2)
                .map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.blockData) {
                        setSelectedBlockForModal(item.blockData);
                      }
                    }}
                    className={`relative w-full ${
                      item.aspect
                    } rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-2xl transition duration-500 ${
                      item.isInteractiveBlock ? "cursor-pointer ring-1 ring-black/5 hover:ring-2 hover:ring-amber-500" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />

                    {/* Interactive Block Badge */}
                    {item.badge && (
                      <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/40 text-[11px] font-bold shadow-lg flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400" />
                        <span>{item.badge}</span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                      {item.isInteractiveBlock && (
                        <div className="mb-2 inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                          <Eye className="w-4 h-4" />
                          <span>Click to View All Installations</span>
                        </div>
                      )}
                      <span className="font-['Jost'] font-bold text-white text-lg sm:text-xl uppercase">
                        {item.title}
                      </span>
                      {item.blockData && (
                        <p className="text-xs text-slate-300 line-clamp-2 mt-1 font-['Montserrat']">
                          {item.blockData.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>

            {/* Column 3 */}
            <div className="space-y-6 lg:space-y-8">
              {currentItems
                .filter((item) => item.col === 3)
                .map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.blockData) {
                        setSelectedBlockForModal(item.blockData);
                      }
                    }}
                    className={`relative w-full ${
                      item.aspect
                    } rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-2xl transition duration-500 ${
                      item.isInteractiveBlock ? "cursor-pointer ring-1 ring-black/5 hover:ring-2 hover:ring-amber-500" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />

                    {/* Interactive Block Badge */}
                    {item.badge && (
                      <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/40 text-[11px] font-bold shadow-lg flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400" />
                        <span>{item.badge}</span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                      {item.isInteractiveBlock && (
                        <div className="mb-2 inline-flex items-center gap-1.5 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                          <Eye className="w-4 h-4" />
                          <span>Click to View All Installations</span>
                        </div>
                      )}
                      <span className="font-['Jost'] font-bold text-white text-lg sm:text-xl uppercase">
                        {item.title}
                      </span>
                      {item.blockData && (
                        <p className="text-xs text-slate-300 line-clamp-2 mt-1 font-['Montserrat']">
                          {item.blockData.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE TRANSFORMATION & STATS COUNTERS (Figma Screenshot 3 Top) */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3]">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Column: Stats & Description */}
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="font-['Montserrat'] font-light text-xs sm:text-sm lg:text-[16px] leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              THE TRANSFORMATION
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              FROM ENCLOSED TO ENDLESS
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600">
              Transforming conventional walled interiors into luminous, acoustically insulated environments using precision structural glass blocks, custom frameless partitions, and engineered glass flooring.
            </p>

            {/* Counters Row */}
            <div className="pt-4 flex items-center space-x-12 sm:space-x-16">
              <div className="space-y-1">
                <Counter target={40} suffix="%" />
                <span className="font-['Montserrat'] font-medium text-xs sm:text-sm text-gray-600 block">
                  Light Increase
                </span>
              </div>
              <div className="space-y-1">
                <Counter target={15} suffix="%" />
                <span className="font-['Montserrat'] font-medium text-xs sm:text-sm text-gray-600 block">
                  Value Uplift
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Res Glass Partition Photo */}
          <div className="w-full lg:w-1/2 h-[340px] sm:h-[440px] lg:h-[480px] relative shrink-0 rounded-sm overflow-hidden shadow-xl border border-gray-200">
            <Image
              src="/Images/From-Enclosed-to-Endless.jpg"
              alt="Transformed Glass Wall Partition"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED COLLABORATIONS (Figma Screenshot 3 Bottom) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Header */}
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              FEATURED COLLABORATIONS
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600">
              Exemplary architectural collaborations across luxury residential estates and commercial developments.
            </p>
          </div>

          {/* 2 Case Study Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Case Study 1 */}
            <div className="bg-[#F3F3F3] border border-black/10 p-6 sm:p-8 space-y-6 rounded-sm shadow-md">
              {/* Photo */}
              <div className="relative w-full h-[280px] sm:h-[340px] overflow-hidden rounded-sm bg-gray-200">
                <Image
                  src="/Images/about.png"
                  alt="Metropolitan Business Hub"
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* 3 Metadata Boxes */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    LOCATION
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    San Francisco, CA
                  </span>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    SERVICE
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    Custom Blocks
                  </span>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    DURATION
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    3 Months
                  </span>
                </div>
              </div>

              {/* Title & Body */}
              <div className="space-y-3 pt-2">
                <h3 className="font-['Jost'] font-bold text-xl sm:text-[22px] uppercase text-gray-900 leading-snug">
                  METROPOLITAN BUSINESS HUB
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                  High-profile architectural installation integrating vertical fluted glass blocks and structural light walls to enhance natural daylight penetration while exceeding acoustic isolation standards.
                </p>
              </div>

              {/* Link */}
              <div className="pt-2">
                <Link
                  href="/gallery/metropolitan-business-hub"
                  className="inline-flex items-center space-x-1.5 font-['Jost'] font-bold text-xs sm:text-sm text-[#004AAD] uppercase hover:underline transition"
                >
                  <span>View Full Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-[#F3F3F3] border border-black/10 p-6 sm:p-8 space-y-6 rounded-sm shadow-md">
              {/* Photo */}
              <div className="relative w-full h-[280px] sm:h-[340px] overflow-hidden rounded-sm bg-gray-200">
                <Image
                  src="/Images/The-Crystal-Foundation-Villa.jpg"
                  alt="The Crystal Foundation Villa"
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* 3 Metadata Boxes */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    LOCATION
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    Beverly Hills, CA
                  </span>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    SERVICE
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    Glass Flooring
                  </span>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-none shadow-sm space-y-1">
                  <span className="font-['Montserrat'] font-light text-[10px] sm:text-xs text-gray-400 uppercase block">
                    DURATION
                  </span>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block leading-tight">
                    5 Months
                  </span>
                </div>
              </div>

              {/* Title & Body */}
              <div className="space-y-3 pt-2">
                <h3 className="font-['Jost'] font-bold text-xl sm:text-[22px] uppercase text-gray-900 leading-snug">
                  THE CRYSTAL FOUNDATION VILLA
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Engineered multi-layer laminated glass flooring panels installed across multi-level interior galleries, offering anti-slip textures, maximum load capacity, and stunning vertical sightlines.
                </p>
              </div>

              {/* Link */}
              <div className="pt-2">
                <Link
                  href="/gallery/crystal-foundation-villa"
                  className="inline-flex items-center space-x-1.5 font-['Jost'] font-bold text-xs sm:text-sm text-[#004AAD] uppercase hover:underline transition"
                >
                  <span>View Full Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA BANNER (Figma Screenshot 4) */}
      <section className="py-20 lg:py-28 bg-[#F3F3F3] border-t border-gray-200 text-center">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight uppercase text-[#004AAD] max-w-4xl mx-auto">
            READY TO TRANSFORM YOUR SPACE?
          </h2>
          <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-base leading-relaxed text-gray-600 max-w-2xl mx-auto">
            Consult with our structural glass specialists to select the ideal block patterns, calculate custom dimensions, or schedule a certified on-site measurement.
          </p>

          <div className="pt-4">
            <Link
              href="/estimate"
              className="px-10 py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-lg inline-block"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL FOR FULL VIEW INSTALLATIONS */}
      {selectedBlockForModal && (
        <BlockFullViewModal
          block={selectedBlockForModal}
          onClose={() => setSelectedBlockForModal(null)}
        />
      )}
    </div>
  );
}
