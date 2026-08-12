"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function GlassBlocksForWindowsSection() {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative h-[380px] sm:h-[460px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl border border-gray-100 w-full">
            <Image
              src="/Images/glass-blocks-window.png"
              alt="Glass Blocks For Windows - Factory to Home"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Right Column - Floating Content Card (Figma Screenshot 2) */}
          <div className="w-full">
            <div className="bg-white p-8 sm:p-10 md:p-12 rounded-2xl shadow-xl border border-gray-100/90">
              <span className="block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
                FROM OUR FACTORY TO YOUR HOME
              </span>
              
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0055b8] uppercase tracking-tight mb-5">
                GLASS BLOCKS FOR WINDOWS
              </h2>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                First Impression Glass offers a stunning range of glass block windows that combine aesthetic appeal with functionality. Each window is crafted from high-quality glass blocks, available in various finishes such as clear, frosted, and textured to suit any design preference. These windows not only enhance the beauty of your space but also provide excellent durability and energy efficiency.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-[#0055b8] text-white font-medium text-sm hover:bg-[#004294] transition shadow-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
