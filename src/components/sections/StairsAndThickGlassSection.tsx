"use client";

import React from "react";
import Link from "next/link";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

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

        {/* Content Box Overlay (1067px width, 417px height, 45px left offset, 90px top offset, #0606068C bg) */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-0 py-12 lg:py-0">
          <div className="w-full lg:w-[950px] max-w-[1067px] lg:min-h-[417px] bg-[#0606068C] p-6 sm:p-8 lg:pt-[44px] lg:pb-[44px] lg:px-[50px] lg:ml-[45px] flex flex-col justify-center shadow-2xl">
            {/* Top Sub-heading: Montserrat 400 18px 27px leading 3.6px tracking UPPERCASE */}
            <span className="font-['Montserrat'] font-normal text-xs sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-[3.6px] uppercase text-white block mb-2">
              DURABLE AND STYLISH GLASS
            </span>

            {/* Main Title: Jost 700 40px 54px leading UPPERCASE */}
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[54px] tracking-normal uppercase text-white mb-4">
              GLASS STAIRS
            </h2>

            {/* Description Text: Montserrat 400 18px 27px leading 908px width */}
            <div className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] text-white max-w-[908px] space-y-4 mb-6 sm:mb-8">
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

      {/* Feature Band 3: Thick Glass matching Image 5 */}
      <Section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Overlapping White Card matching Image 5 */}
            <div className="lg:col-span-5 z-10 lg:order-1">
              <div className="bg-white p-8 sm:p-10 rounded-xs shadow-2xl border border-slate-100 space-y-4">
                <span className="text-xs font-mono tracking-[0.2em] text-slate-500 uppercase font-medium block">
                  INNOVATIVE MULTI-LAYERED GLASS
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#004AAD] tracking-tight uppercase">
                  THICK GLASS
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  We create stunning horizontal glass solutions using fused multi-layered glass. Available in clear, bronze, grey, and starfire (low-iron, very clear glass), our textured glass ranges from 1/2&quot; to 3/4&quot; and can be tempered for added strength. For extra thickness, we stack 1/2&quot; glass layers to the desired measurement. All four hues are currently available, with blue and green options potentially coming soon. Each piece is polished to a clean finish for a sleek, professional look.
                </p>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-block px-8 py-3 bg-[#004AAD] hover:bg-[#003A88] text-white font-semibold text-xs tracking-wider uppercase transition rounded-xs shadow-md"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Multi-Layered Stacked Thick Glass Image matching Image 5 */}
            <div className="lg:col-span-7 lg:order-2 lg:-ml-16">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
                  alt="Innovative Multi-layered Stacked Thick Glass"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
