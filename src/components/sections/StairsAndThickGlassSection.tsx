"use client";

import React from "react";
import Link from "next/link";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

export function StairsAndThickGlassSection() {
  return (
    <>
      {/* Feature Band 2: Glass Stairs matching Image 5 */}
      <div className="relative w-full py-24 sm:py-32 bg-slate-900 text-white overflow-hidden">
        {/* Background Staircase Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=80"
            alt="Custom Glass Stairs and Flooring"
            className="w-full h-full object-cover filter brightness-75"
          />
          <div className="absolute inset-0 bg-slate-950/40" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-xl">
            {/* Dark Translucent Card Overlay matching Image 5 */}
            <div className="bg-slate-950/80 backdrop-blur-md p-8 sm:p-10 rounded-xs border border-white/10 space-y-4 shadow-2xl">
              <span className="text-xs font-mono tracking-[0.2em] text-slate-300 uppercase font-medium block">
                DURABLE AND STYLISH GLASS
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
                GLASS STAIRS
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed font-light">
                First Impression Glass specializes in custom glass flooring and stairs designed to meet your unique project requirements. Our structural glass and glass brick pavers offer endless possibilities for beauty, privacy, and functionality. Choose from clear, textured, or frosted glass options. For commercial applications, we provide slip-resistant glass frit on the top surface to ensure safety.
              </p>

              <div className="pt-2">
                <Link
                  href="/estimate"
                  className="inline-block px-8 py-3 border border-white/60 hover:bg-white hover:text-slate-950 text-white font-semibold text-xs tracking-wider uppercase transition duration-200 rounded-xs"
                >
                  Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </Container>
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
