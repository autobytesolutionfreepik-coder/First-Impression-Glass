"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function GlassBlocksForWindowsSection() {
  return (
    <section className="relative py-12 md:py-20 bg-white overflow-hidden w-full select-text">
      <div className="w-full max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-start relative w-full lg:pr-[96px]">
          
          {/* Left Side: Large Image pinned flush to left screen edge (Width 918px, Height 560px) */}
          <div className="relative w-full lg:w-[918px] max-w-[918px] h-[350px] sm:h-[450px] lg:h-[560px] shrink-0 overflow-hidden shadow-lg border border-slate-200/80">
            <Image
              src="/Images/glass-block-for-window.png"
              alt="Glass Blocks For Windows"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 918px"
              priority
            />
          </div>

          {/* Right Side: Overlapping White Floating Card (Width 960px, Height 419px, Overlap 54px) */}
          <div className="w-full lg:w-[820px] max-w-[960px] lg:min-h-[419px] bg-white p-8 sm:p-10 lg:p-12 shadow-[10px_10px_41px_rgba(0,0,0,0.75)] border border-slate-100 -mt-12 lg:-mt-0 lg:-ml-[54px] z-10 shrink-0 flex flex-col justify-center">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-[3.6px] uppercase text-[#666666] block mb-2">
              FROM OUR FACTORY TO YOUR HOME
            </span>

            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[54px] tracking-normal uppercase text-[#004AAD] mb-4">
              GLASS BLOCKS FOR WINDOWS
            </h2>

            <p className="font-['Montserrat'] font-light text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[31.5px] tracking-normal text-[#555555] mb-6 max-w-4xl">
              First Impression Glass offers a stunning range of glass block windows that combine aesthetic appeal with functionality. Each window is crafted from high-quality glass blocks, available in various finishes such as clear, frosted, and textured to suit any design preference. These windows not only enhance the beauty of your space but also provide excellent durability and energy efficiency.
            </p>

            <div>
              <Link
                href="/contact"
                className="inline-block px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-md"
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
