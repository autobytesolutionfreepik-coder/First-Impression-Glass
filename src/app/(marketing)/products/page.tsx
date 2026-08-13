import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Palette,
  Layers,
  Grid3x3,
  ShieldCheck,
} from "lucide-react";

export const metadata = {
  title: "Custom Glass Products & Architectural Glazing | First Impression Glass",
  description:
    "Explore our complete product line of structural glass blocks, frameless shower enclosures, acoustic glass walls, glass stairs, and bespoke architectural glass solutions.",
};

const GLASS_SHADOW =
  "0px 28.8px 57.6px 0px rgba(26, 43, 60, 0.04), 0px 14.4px 28.8px 0px rgba(26, 43, 60, 0.05), 0px 4.8px 14.4px 0px rgba(26, 43, 60, 0.03)";

const CATEGORIES = [
  {
    title: "GLASS BLOCKS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/Glass-block.png",
    slug: "glass-blocks",
  },
  {
    title: "GLASS BLOCK WINDOWS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/glass-blocks-window.png",
    slug: "glass-block-windows",
  },
  {
    title: "GLASS FLOORING",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/glass-stairs.png",
    slug: "glass-flooring",
  },
  {
    title: "GLASS STAIRS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/glass-stairs.png",
    slug: "glass-stairs",
  },
  {
    title: "STRUCTURAL GLASS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/thick.png",
    slug: "structural-glass",
  },
  {
    title: "DECORATIVE GLASS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/Hero-image-2.png",
    slug: "decorative-glass",
  },
  {
    title: "DIY GLASS BLOCKS",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/diy-glass-blocks.png",
    slug: "diy-glass-blocks",
  },
  {
    title: "GLASS ACCESSORIES",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
    image: "/Images/Hero-image-3.png",
    slug: "glass-accessories",
  },
];

export default function ProductsPage() {
  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO BANNER (Figma Screenshot 3) */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center py-20 lg:py-28 bg-black text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75 filter brightness-90"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/70" />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[56px] leading-tight lg:leading-[68px] tracking-wide text-white uppercase max-w-5xl mx-auto drop-shadow-lg">
            CUSTOM GLASS PRODUCTS
          </h1>
          <p className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed text-white/90 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers
          </p>

          <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="#categories"
              className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-xl"
            >
              Explore Products
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 border border-white/80 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: PRECISION ENGINEERED CATEGORIES (Figma Screenshot 2) */}
      <section id="categories" className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-14 space-y-2">
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              PRECISION ENGINEERED CATEGORIES
            </h2>
          </div>

          {/* 8 Product Cards Grid (4x2 layout) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {CATEGORIES.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-between overflow-hidden transition hover:-translate-y-1 group"
                style={{ boxShadow: GLASS_SHADOW }}
              >
                <div>
                  {/* Card Image */}
                  <div className="relative w-full h-[240px] sm:h-[260px] overflow-hidden bg-gray-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 space-y-3">
                    <h3 className="font-['Jost'] font-bold text-lg sm:text-[20px] leading-snug uppercase text-gray-900">
                      {item.title}
                    </h3>
                    <p className="font-['Inter'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="p-6 sm:p-8 pt-0">
                  <Link
                    href={`/products/${item.slug}`}
                    className="inline-flex items-center space-x-1.5 font-['Jost'] font-bold text-xs sm:text-sm text-[#004AAD] uppercase hover:underline transition"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE EDITION / FEATURE HIGHLIGHT (Figma Screenshot 1 Top) */}
      <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Column: Architectural Glaziers Photo */}
          <div className="w-full lg:w-1/2 h-[380px] sm:h-[480px] lg:h-[540px] relative shrink-0 rounded-sm overflow-hidden shadow-2xl border border-gray-100">
            <Image
              src="/Images/Hero-image-1.png"
              alt="Structural Glass Walls Installation"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Right Column: Signature Edition Details */}
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="font-['Montserrat'] font-light text-xs sm:text-sm lg:text-[16px] leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              SIGNATURE EDITION
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              STRUCTURAL GLASS WALLS
            </h2>

            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
            </p>

            {/* Checkmark Bullets */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center space-x-3 text-gray-800 font-['Montserrat'] font-medium text-xs sm:text-sm lg:text-base">
                <CheckCircle2 className="w-5 h-5 text-[#004AAD] shrink-0" />
                <span>Self-supporting monolithic structures up to 6 meters.</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-800 font-['Montserrat'] font-medium text-xs sm:text-sm lg:text-base">
                <CheckCircle2 className="w-5 h-5 text-[#004AAD] shrink-0" />
                <span>Available in heat-strengthened or laminated configurations.</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-800 font-['Montserrat'] font-medium text-xs sm:text-sm lg:text-base">
                <CheckCircle2 className="w-5 h-5 text-[#004AAD] shrink-0" />
                <span>Acoustic attenuation ratings up to 45dB.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BESPOKE CUSTOMIZATION (Figma Screenshot 1 Bottom) */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3]">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
                BESPOKE CUSTOMIZATION
              </h2>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600 max-w-xl">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when
              </p>
            </div>

            {/* Download Catalog Button */}
            <a
              href="/catalog.pdf"
              download
              className="inline-flex items-center space-x-2.5 px-8 py-3.5 border-2 border-[#004AAD] text-[#004AAD] hover:bg-[#004AAD] hover:text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition rounded-none shadow-sm shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Catalog</span>
            </a>
          </div>

          {/* 4 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
            {/* Card 1: GLASS COLORS */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start items-center text-center gap-4 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="w-16 h-16 bg-[#004AAD]/10 flex items-center justify-center shrink-0">
                <Palette className="w-8 h-8 text-[#004AAD]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  GLASS COLORS
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                </p>
              </div>
            </div>

            {/* Card 2: PATTERNS */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start items-center text-center gap-4 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="w-16 h-16 bg-[#004AAD]/10 flex items-center justify-center shrink-0">
                <Layers className="w-8 h-8 text-[#004AAD]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  PATTERNS
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                </p>
              </div>
            </div>

            {/* Card 3: TEXTURES */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start items-center text-center gap-4 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="w-16 h-16 bg-[#004AAD]/10 flex items-center justify-center shrink-0">
                <Grid3x3 className="w-8 h-8 text-[#004AAD]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  TEXTURES
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                </p>
              </div>
            </div>

            {/* Card 4: COATINGS */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start items-center text-center gap-4 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="w-16 h-16 bg-[#004AAD]/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-8 h-8 text-[#004AAD]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  COATINGS
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
