"use client";

import React from "react";
import Link from "next/link";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import Image from "next/image";

export function StairsAndThickGlassSection() {
  return (
    <>
      {/* Feature Band 2: Glass Stairs (100% Exact Figma Specs matching /Images/glass-stairs.png) */}
      <div className="relative w-full max-w-[1920px] mx-auto min-h-[597px] flex items-center justify-start text-white overflow-hidden select-text">
        {/* Background Staircase Image with 50% Black Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Images/glass-stairs.png"
            alt="Custom Glass Stairs and Flooring"
            className="w-full h-full object-cover"
          />
          {/* #000000 overlay with 0.5 opacity */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Content Box Overlay */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-8 xl:px-12 py-12 lg:py-0">
          <div className="w-full lg:w-[90%] xl:w-[950px] max-w-[1067px] lg:min-h-[417px] bg-[#0606068C] p-6 sm:p-8 lg:pt-[44px] lg:pb-[44px] lg:px-[50px] lg:ml-6 xl:ml-[45px] flex flex-col justify-center shadow-2xl">
            {/* Top Sub-heading: Montserrat 400 18px 27px leading 3.6px tracking UPPERCASE */}
            <span className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed xl:leading-[27px] tracking-[3.6px] uppercase text-white block mb-2">
              DURABLE AND STYLISH GLASS
            </span>

            {/* Main Title: Jost 700 40px 54px leading UPPERCASE */}
            <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[40px] leading-tight lg:leading-[38px] xl:leading-[46px] 2xl:leading-[54px] tracking-normal uppercase text-white mb-4">
              GLASS STAIRS
            </h2>

            {/* Description Text: Montserrat 400 18px 27px leading 908px width */}
            <div className="font-['Montserrat'] font-normal text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed lg:leading-[24px] xl:leading-[27px] text-white max-w-[908px] space-y-4 mb-6 sm:mb-8">
              <p>
                First Impression Glass specializes in custom glass flooring and stairs designed to meet your unique project requirements. Our structural glass and glass brick pavers offer endless possibilities for beauty, privacy, and functionality.
              </p>
              <p>
                Choose from clear, textured, or frosted glass options. For commercial applications, we provide slip-resistant glass frit on the top surface to ensure safety.
              </p>
            </div>

            {/* Free Estimate Button */}
            <div>
              <Link
                href="/estimate"
                className="inline-block px-8 py-3 border border-white hover:bg-white hover:text-black text-white font-['Jost'] font-bold text-sm tracking-wider uppercase transition duration-200"
              >
                Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Band 3: Thick Glass (100% Exact Figma Specs with 95px left space, 960px card, 918px image) */}
      <section className="relative py-12 md:py-20 bg-white overflow-hidden w-full select-text">
        <div className="w-full max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between relative w-full lg:pl-8 xl:pl-[95px]">
            {/* Left Overlapping White Card */}
            <div className="w-full lg:w-1/2 xl:w-[55%] max-w-[960px] lg:min-h-[419px] bg-white p-6 sm:p-10 lg:p-10 xl:p-12 shadow-[10px_10px_41px_rgba(0,0,0,0.75)] border border-slate-100 mb-6 lg:mb-0 lg:-mr-12 xl:-mr-[53px] z-10 flex flex-col justify-center">
              <span className="font-['Montserrat'] font-light text-xs sm:text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed xl:leading-[27px] tracking-[3.6px] uppercase text-[#666666] block mb-2">
                INNOVATIVE MULTI-LAYERED GLASS
              </span>

              <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl lg:text-[28px] xl:text-[34px] 2xl:text-[40px] leading-tight lg:leading-[38px] xl:leading-[46px] 2xl:leading-[54px] tracking-normal uppercase text-[#004AAD] mb-4">
                THICK GLASS
              </h2>

              <p className="font-['Montserrat'] font-light text-sm lg:text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed lg:leading-[24px] xl:leading-[27px] tracking-normal text-[#555555] mb-6 max-w-4xl">
                We create stunning horizontal glass solutions using fused multi-layered glass. Available in clear, bronze, grey, and starfire (low-iron, very clear glass), our textured glass ranges from 1/2&quot; to 3/4&quot; and can be tempered for added strength. For extra thickness, we stack 1/2&quot; glass layers to the desired measurement. All four hues are currently available, with blue and green options potentially coming soon. Each piece is polished to a clean finish for a sleek, professional look.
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

            {/* Right Image: Stacked Thick Glass */}
            <div className="w-full lg:w-1/2 xl:w-[52%] max-w-[938px] h-[350px] sm:h-[450px] lg:h-[500px] xl:h-[560px] relative overflow-hidden shadow-lg border border-slate-200/80">
              <Image
                src="/Images/thick.png"
                alt="Innovative Multi-layered Stacked Thick Glass"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 918px"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
