"use client";

import React from "react";
import Link from "next/link";
import { Settings, PenTool, Award } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

export function TrustAndGlassBlocksSection() {
  return (
    <>
      {/* Trust Icons Bar (Top dark band over glass texture background matching Image 4) */}
      <div className="relative bg-slate-950 text-white border-y border-slate-800 py-12 overflow-hidden">
        {/* Glass texture background with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
            alt="Glass texture overlay"
            className="w-full h-full object-cover opacity-15 filter brightness-75"
          />
          <div className="absolute inset-0 bg-slate-950/85" />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800 gap-8 md:gap-0">
            {/* Column 1 */}
            <div className="md:px-8 first:pl-0 last:pr-0 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-white/10 text-white mx-auto flex items-center justify-center border border-white/20 shadow-md">
                <Settings className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="font-sans font-bold text-sm sm:text-base tracking-wider uppercase text-white">
                HIGHLY EXPERIENCED
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                Our team at First Impression Glass, Inc. brings decades of highly experienced craftsmanship to every project, ensuring top-quality results that consistently exceed expectations.
              </p>
            </div>

            {/* Column 2 */}
            <div className="md:px-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-white/10 text-white mx-auto flex items-center justify-center border border-white/20 shadow-md">
                <PenTool className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="font-sans font-bold text-sm sm:text-base tracking-wider uppercase text-white">
                ARTISTIC MASTERY
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                The talented artists at First Impression Glass, Inc. specialize in a diverse range of techniques, including painting, frosting, etching, staining, forming, bending, and fusing.
              </p>
            </div>

            {/* Column 3 */}
            <div className="md:px-8 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-white/10 text-white mx-auto flex items-center justify-center border border-white/20 shadow-md">
                <Award className="w-6 h-6 stroke-[1.5]" />
              </div>
              <h3 className="font-sans font-bold text-sm sm:text-base tracking-wider uppercase text-white">
                QUALITY GUARANTEED
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                We guarantee the highest quality in every glass product and installation, backed by rigorous standards and meticulous attention to detail to ensure your complete satisfaction.
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* Feature Band 1: Premier Glass Blocks matching Image 4 */}
      <Section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Amber Golden Glass Wall Image matching Image 4 */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden shadow-2xl border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                  alt="Amber Glass Blocks Wall Facade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Overlapping White Card matching Image 4 */}
            <div className="lg:col-span-5 lg:-ml-16 z-10">
              <div className="bg-white p-8 sm:p-10 rounded-xs shadow-2xl border border-slate-100 space-y-4">
                <span className="text-xs font-mono tracking-[0.2em] text-slate-500 uppercase font-medium block">
                  PREMIER GLASS
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#004AAD] tracking-tight uppercase">
                  GLASS BLOCKS
                </h2>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  For over 20 years, we have been the premier distributor of Pittsburgh Corning glass blocks in North Texas, meeting the building needs of our clients. Pittsburgh Corning offers a wide range of glass block patterns and sizes, and our expert team is here to help you build with this unique and versatile product. On our website, you can explore various glass block shower layouts, pricing for glass block windows, and other features. You can also view genuine videos of installed glass blocks to see the privacy levels and get an accurate representation of your chosen block pattern.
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
          </div>
        </Container>
      </Section>
    </>
  );
}
