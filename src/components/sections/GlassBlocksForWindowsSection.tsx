"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function GlassBlocksForWindowsSection() {
  return (
    <section className="relative py-12 md:py-20 bg-white overflow-hidden w-full">
      <div className="w-full max-w-[1536px] mx-auto flex flex-col lg:flex-row items-center justify-between">
        
        {/* Left Side: Large Image pinned flush to left screen edge */}
        <div className="relative w-full lg:w-[58%] h-[380px] sm:h-[480px] lg:h-[540px] flex-shrink-0 shadow-lg">
          <Image
            src="/Images/glass-blocks-window.png"
            alt="Glass Blocks For Windows"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 58vw"
            priority
          />
        </div>

        {/* Right Side: Overlapping White Floating Card (Matching Screenshot) */}
        <div className="w-full lg:w-[48%] -mt-16 lg:-mt-0 lg:-ml-28 z-20 px-4 sm:px-6 lg:px-0 lg:pr-12">
          <div className="bg-white p-8 sm:p-10 lg:p-14 shadow-2xl rounded-sm border border-gray-100/80">
            <span className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
              FROM OUR FACTORY TO YOUR HOME
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0055b8] uppercase tracking-tight mb-5 leading-tight">
              GLASS BLOCKS FOR WINDOWS
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              First Impression Glass offers a stunning range of glass block windows that combine aesthetic appeal with functionality. Each window is crafted from high-quality glass blocks, available in various finishes such as clear, frosted, and textured to suit any design preference. These windows not only enhance the beauty of your space but also provide excellent durability and energy efficiency.
            </p>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-sm bg-[#0055b8] text-white font-bold text-sm hover:bg-[#004294] transition shadow-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
