"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function DiyGlassBlocksSection() {
  return (
    <section className="relative w-full min-h-[699px] py-12 lg:py-[70px] bg-[#1a1a1a] text-white overflow-hidden select-text shadow-[0px_3px_11px_0px_rgba(0,0,0,0.25)]">
      {/* Blurred Background Image matching Figma (Screenshot 2) */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-xl scale-110 opacity-70"
        style={{ backgroundImage: `url('/Images/diy.jpg')` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto lg:pl-[100px] lg:pr-[70px] px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-[64px] min-h-[559px]">
        {/* Left Column - Text Content (Width 796px, Left 100px) */}
        <div className="w-full lg:w-[650px] max-w-[796px] space-y-6 shrink-0">
          <span className="font-['Montserrat'] font-light text-xs sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-[3.6px] uppercase text-[#CCCCCC] block">
            PERSONALIZE YOUR SPACE
          </span>

          <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[54px] tracking-normal uppercase text-[#004AAD]">
            DIY WITH GLASS BLOCKS
          </h2>

          <p className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-normal text-[#E0E0E0]">
            First Impression Glass empowers DIY enthusiasts with high-quality glass blocks for creating custom windows. Their easy-to-install glass blocks come in various patterns and sizes, allowing for personalized and creative window designs. Each block is designed for simple installation, making it accessible even for beginners. The variety of patterns ensures a perfect fit for every style and preference.
          </p>

          <p className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[27px] tracking-normal text-[#E0E0E0]">
            Detailed guidance and support from their skilled staff help you through every step of the process. Whether you&apos;re looking to add a decorative touch or enhance privacy, these glass block windows offer versatile solutions. The durable construction of the blocks ensures long-lasting beauty and functionality. With First Impression Glass, you can achieve professional-looking results that transform your space.
          </p>

          <div className="pt-2">
            <Link
              href="/configurator"
              className="inline-block px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Right Column - Image Showcase Container (Width 910px, Height 559px, Left 960px, Right Gap 50px) */}
        <div className="w-full lg:w-[750px] max-w-[910px] h-[350px] sm:h-[450px] lg:h-[559px] shrink-0 relative overflow-hidden shadow-2xl border border-white/20">
          <Image
            src="/Images/diy-glass-blocks.png"
            alt="DIY With Glass Blocks - Console Furniture Showcase"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 910px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
