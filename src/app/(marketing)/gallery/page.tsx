"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  "All Projects",
  "Glass Blocks",
  "Glass Windows",
  "Glass Stairs",
  "Glass Flooring",
  "Commercial",
  "Residential",
];

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Structural Glass Staircase",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Residential"],
    image: "/Images/glass-stairs.png",
    aspect: "h-[500px] lg:h-[620px]",
    col: 1,
  },
  {
    id: 2,
    title: "Cobalt Blue Glass Block Inset",
    category: "Glass Blocks",
    tags: ["Glass Blocks", "Commercial"],
    image: "/Images/Glass-block.png",
    aspect: "h-[240px] sm:h-[280px]",
    col: 2,
  },
  {
    id: 3,
    title: "Hopper Vent Glass Block Window",
    category: "Glass Windows",
    tags: ["Glass Windows", "Residential"],
    image: "/Images/diy-glass-blocks.png",
    aspect: "h-[240px] sm:h-[280px]",
    col: 3,
  },
  {
    id: 4,
    title: "Atrium Glass Balustrade & Stairwell",
    category: "Commercial",
    tags: ["Commercial", "Glass Flooring"],
    image: "/Images/Hero-image-1.png",
    aspect: "h-[240px] sm:h-[280px]",
    col: 2,
  },
  {
    id: 5,
    title: "Textured Heavy Glass Partition",
    category: "Glass Blocks",
    tags: ["Glass Blocks", "Commercial"],
    image: "/Images/thick.png",
    aspect: "h-[500px] lg:h-[620px]",
    col: 1,
  },
  {
    id: 6,
    title: "Cantilevered Glass Treads",
    category: "Glass Stairs",
    tags: ["Glass Stairs", "Residential"],
    image: "/Images/glass-stairs.png",
    aspect: "h-[240px] sm:h-[260px]",
    col: 2,
  },
  {
    id: 7,
    title: "Illuminated Perimeter Glass Wall",
    category: "Glass Windows",
    tags: ["Glass Windows", "Commercial"],
    image: "/Images/glass-blocks-window.png",
    aspect: "h-[240px] sm:h-[260px]",
    col: 2,
  },
  {
    id: 8,
    title: "Multi-Colored Prism Glass Partition",
    category: "Glass Blocks",
    tags: ["Glass Blocks", "Commercial"],
    image: "/Images/Hero-image-2.png",
    aspect: "h-[500px] lg:h-[620px]",
    col: 3,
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

  const filteredItems =
    activeCategory === "All Projects"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(
          (item) =>
            item.category === activeCategory || item.tags.includes(activeCategory)
        );

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO BANNER (Figma Screenshot 1) */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center py-20 lg:py-28 bg-black text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75 filter brightness-90"
          style={{ backgroundImage: `url('/Images/testimonials.png')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/70" />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[56px] leading-tight lg:leading-[68px] tracking-wide text-white uppercase max-w-5xl mx-auto drop-shadow-lg">
            ARCHITECTURAL VISION REALIZED
          </h1>
          <p className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed text-white/90 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers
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
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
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
                </button>
              );
            })}
          </div>

          {/* Masonry / Custom Grid matching Figma Screenshot 2 layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {/* Column 1 */}
            <div className="space-y-6 lg:space-y-8">
              {filteredItems
                .filter((item) => item.col === 1)
                .map((item) => (
                  <div
                    key={item.id}
                    className={`relative w-full ${item.aspect} rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-xl transition duration-500`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                      <span className="font-['Jost'] font-bold text-white text-lg uppercase">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
            </div>

            {/* Column 2 */}
            <div className="space-y-6 lg:space-y-8">
              {filteredItems
                .filter((item) => item.col === 2)
                .map((item) => (
                  <div
                    key={item.id}
                    className={`relative w-full ${item.aspect} rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-xl transition duration-500`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                      <span className="font-['Jost'] font-bold text-white text-lg uppercase">
                        {item.title}
                      </span>
                    </div>
                  </div>
                ))}
            </div>

            {/* Column 3 */}
            <div className="space-y-6 lg:space-y-8">
              {filteredItems
                .filter((item) => item.col === 3)
                .map((item) => (
                  <div
                    key={item.id}
                    className={`relative w-full ${item.aspect} rounded-sm overflow-hidden bg-gray-100 group shadow-md hover:shadow-xl transition duration-500`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                      <span className="font-['Jost'] font-bold text-white text-lg uppercase">
                        {item.title}
                      </span>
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
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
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
              src="/Images/Hero-image-2.png"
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
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when
            </p>
          </div>

          {/* 2 Case Study Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Case Study 1 */}
            <div className="bg-[#F3F3F3] border border-black/10 p-6 sm:p-8 space-y-6 rounded-sm shadow-md">
              {/* Photo */}
              <div className="relative w-full h-[280px] sm:h-[340px] overflow-hidden rounded-sm bg-gray-200">
                <Image
                  src="/Images/Hero-image-1.png"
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
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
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
                  src="/Images/contact-glass-room.png"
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
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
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
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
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
    </div>
  );
}
