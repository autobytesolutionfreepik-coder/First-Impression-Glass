"use client";

import React from "react";
import Link from "next/link";
import { Settings, PenTool, Award } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

export function TrustAndGlassBlocksSection() {
  return (
    <>
      {/* Trust Icons Bar (100% Exact Figma Specs: Width 1920px, Height 461px, Background Image, 24px Jost Headings, 18px Montserrat Body) */}
      <div className="relative w-full max-w-[1920px] mx-auto min-h-[461px] flex items-center justify-center text-white overflow-hidden py-14 lg:py-20 select-text">
        {/* Background Image uploaded by user (/Images/TrustAndGlassBlocksSection.jpg) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/Images/TrustAndGlassBlocksSection.jpg"
            alt="Glass block background texture"
            className="w-full h-full object-cover filter brightness-[0.7]"
          />
          {/* Subtle dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/40 backdrop-brightness-90" />
        </div>

        <div className="relative z-10 w-full max-w-[1840px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
            {/* Column 1: HIGHLY EXPERIENCED */}
            <div className="px-6 sm:px-10 lg:px-14 py-6 text-center flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/40 flex items-center justify-center mb-2 shadow-xl shrink-0">
                <Settings className="w-8 h-8 text-white stroke-[1.5]" />
              </div>
              <h3 className="font-['Jost'] text-lg sm:text-xl lg:text-[24px] font-bold tracking-normal uppercase text-white leading-normal sm:leading-[36px] text-center">
                HIGHLY EXPERIENCED
              </h3>
              <p className="font-['Montserrat'] text-sm sm:text-base lg:text-[18px] font-light leading-relaxed sm:leading-[27px] text-white/85 text-center max-w-md">
                Our team at First Impression Glass, Inc. brings decades of highly experienced craftsmanship to every project, ensuring top-quality results that consistently exceed expectations.
              </p>
            </div>

            {/* Column 2: ARTISTIC MASTERY (With exact Figma border-left and border-right dividers!) */}
            <div className="px-6 sm:px-10 lg:px-14 py-6 text-center flex flex-col items-center justify-center space-y-4 border-t md:border-t-0 md:border-x border-white/30">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/40 flex items-center justify-center mb-2 shadow-xl shrink-0">
                <PenTool className="w-8 h-8 text-white stroke-[1.5]" />
              </div>
              <h3 className="font-['Jost'] text-lg sm:text-xl lg:text-[24px] font-bold tracking-normal uppercase text-white leading-normal sm:leading-[36px] text-center">
                ARTISTIC MASTERY
              </h3>
              <p className="font-['Montserrat'] text-sm sm:text-base lg:text-[18px] font-light leading-relaxed sm:leading-[27px] text-white/85 text-center max-w-md">
                The talented artists at First Impression Glass, Inc. specialize in a diverse range of techniques, including painting, frosting, etching, staining, forming, bending, and fusing.
              </p>
            </div>

            {/* Column 3: QUALITY GUARANTEED */}
            <div className="px-6 sm:px-10 lg:px-14 py-6 text-center flex flex-col items-center justify-center space-y-4 border-t md:border-t-0 border-white/30 md:border-none">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/40 flex items-center justify-center mb-2 shadow-xl shrink-0">
                <Award className="w-8 h-8 text-white stroke-[1.5]" />
              </div>
              <h3 className="font-['Jost'] text-lg sm:text-xl lg:text-[24px] font-bold tracking-normal uppercase text-white leading-normal sm:leading-[36px] text-center">
                QUALITY GUARANTEED
              </h3>
              <p className="font-['Montserrat'] text-sm sm:text-base lg:text-[18px] font-light leading-relaxed sm:leading-[27px] text-white/85 text-center max-w-md">
                We guarantee the highest quality in every glass product and installation, backed by rigorous standards and meticulous attention to detail, to ensure your complete satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Band 1: Premier Glass Blocks (100% Exact Figma Specs with /Images/Glass-block.png) */}
      <Section className="relative py-12 md:py-20 bg-white overflow-hidden w-full">
        <div className="w-full max-w-[1936px] mx-auto flex flex-col lg:flex-row items-center justify-between">
          <div className="flex flex-col lg:flex-row items-center justify-center relative">
            {/* Left Image: Glass-block.png (Width 918px, Height 560px) */}
            <div className="w-full lg:w-[55%] h-[350px] sm:h-[450px] lg:h-[560px] shrink-0 relative overflow-hidden shadow-lg border border-slate-200/80">
              <img
                src="/Images/Glass-block.png"
                alt="Architectural Glass Block Wall Design"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Overlapping White Card (Width 960px, Height 419px, Shadow 0px 3px 11px rgba(0,0,0,0.25)) */}
            <div className="w-full lg:w-[920px] bg-white p-8 sm:p-10 lg:p-12 shadow-[1px_10px_41px_rgba(0,0,0,0.75)] border border-slate-100 -mt-12 lg:mt-0 lg:-ml-28 z-10 shrink-0">
              <span className="font-['Montserrat'] font-light text-xs sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-[3.6px] uppercase text-[#666666] block mb-2">
                PREMIER GLASS
              </span>

              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[54px] tracking-normal uppercase text-[#004AAD] mb-4">
                GLASS BLOCKS
              </h2>

              <p className="font-['Montserrat'] font-light text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-normal text-[#555555] mb-6 max-w-4xl">
                For over 20 years, we have been the premier distributor of Pittsburgh Corning glass blocks in North Texas, meeting the building needs of our clients. Pittsburgh Corning offers a wide range of glass block patterns and sizes, and our expert team is here to help you build with this unique and versatile product. On our website, you can explore various glass block shower layouts, pricing for glass block windows, and other features. You can also view genuine videos of installed glass blocks to see the privacy levels and get an accurate representation of your chosen block pattern.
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
      </Section>
    </>
  );
}
