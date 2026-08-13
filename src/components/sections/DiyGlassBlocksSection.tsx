"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function DiyGlassBlocksSection() {
  return (
    <section className="relative py-16 md:py-24 bg-gray-900 text-white overflow-hidden">
      {/* Dark Blurred Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-15 blur-sm"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/80 to-gray-950/90" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content (Figma Screenshot 3) */}
          <div className="space-y-6">
            <span className="block text-xs font-semibold uppercase tracking-widest text-gray-400">
              PERSONALIZE YOUR SPACE
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0066FF] tracking-tight uppercase">
              DIY WITH GLASS BLOCKS
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              First Impression Glass empowers DIY enthusiasts with high-quality glass blocks for creating custom windows. Their easy-to-install glass blocks come in various patterns and sizes, allowing for personalized and creative window designs. Each block is designed for simple installation, making it accessible even for beginners. The variety of patterns ensures a perfect fit for every style and preference.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Detailed guidance and support from their skilled staff help you through every step of the process. Whether you&apos;re looking to add a decorative touch or enhance privacy, these glass block windows offer versatile solutions. The durable construction of the blocks ensures long-lasting beauty and functionality. With First Impression Glass, you can achieve professional-looking results that transform your space.
            </p>

            <div className="pt-2">
              <Link
                href="/configurator"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-[#0055b8] text-white font-medium text-sm hover:bg-[#004294] transition shadow-lg border border-blue-500/20"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Right Column - Image Showcase */}
          <div className="relative h-[360px] sm:h-[460px] lg:h-[500px] rounded-xl overflow-hidden shadow-2xl border border-gray-800 w-full">
            <Image
              src="/Images/diy-glass-blocks.png"
              alt="DIY With Glass Blocks - Console Furniture Showcase"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
