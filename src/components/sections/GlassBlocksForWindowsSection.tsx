"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function GlassBlocksForWindowsSection() {
  return (
    <section className="relative py-12 md:py-20 bg-white overflow-hidden w-full select-text">
      <div className="w-full max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-start relative w-full lg:pr-8 xl:pr-[96px]">
          
          {/* Left Side: Large Image pinned flush to left screen edge */}
          <div className="relative w-full lg:w-1/2 xl:w-[52%] max-w-[918px] h-[350px] sm:h-[450px] lg:h-[500px] xl:h-[560px] overflow-hidden shadow-lg border border-slate-200/80">
            <Image
              src="/Images/glass-block-for-window.png"
              alt="Glass Blocks For Windows"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 918px"
              priority
            />
          </div>

          {/* Right Side: Overlapping White Floating Card */}
          <div className="w-full lg:w-1/2 xl:w-[55%] max-w-[960px] lg:min-h-[419px] bg-white p-6 sm:p-10 lg:p-10 xl:p-12 shadow-[10px_10px_41px_rgba(0,0,0,0.75)] border border-slate-100 -mt-12 lg:mt-0 lg:-ml-12 xl:-ml-[54px] z-10 flex flex-col justify-center">
            <span className="font-['Montserrat'] font-light text-xs sm:text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed xl:leading-[27px] tracking-[3.6px] uppercase text-[#666666] block mb-2">
              FROM OUR FACTORY TO YOUR HOME
            </span>

            <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[40px] leading-tight lg:leading-[38px] xl:leading-[46px] 2xl:leading-[54px] tracking-normal uppercase text-[#004AAD] mb-4">
              GLASS BLOCKS FOR WINDOWS
            </h2>

            <p className="font-['Montserrat'] font-light text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed lg:leading-[24px] xl:leading-[28px] 2xl:leading-[31.5px] tracking-normal text-[#555555] mb-6 max-w-4xl">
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
