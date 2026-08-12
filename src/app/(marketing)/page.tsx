import React from "react";
import { HeroSliderSection } from "@/components/sections/HeroSliderSection";
import { TrustedWorkSection } from "@/components/sections/TrustedWorkSection";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import { TrustAndGlassBlocksSection } from "@/components/sections/TrustAndGlassBlocksSection";
import { StairsAndThickGlassSection } from "@/components/sections/StairsAndThickGlassSection";
import { GlassBlocksForWindowsSection } from "@/components/sections/GlassBlocksForWindowsSection";
import { DiyGlassBlocksSection } from "@/components/sections/DiyGlassBlocksSection";
import { GlowingTestimonialsSection } from "@/components/sections/GlowingTestimonialsSection";
import { FaqsAccordionSection } from "@/components/sections/FaqsAccordionSection";
import { SendUsAMessageSection } from "@/components/sections/SendUsAMessageSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section Slider with 3 Slide Images & Floating Action Icons */}
      <HeroSliderSection />

      {/* 2. Over 20 Years of Excellence & Video Player */}
      <TrustedWorkSection />

      {/* 3. Design Your Perfect Glass Block Layout Configurator */}
      <ConfiguratorSection />

      {/* 4. Trust Icons Bar + Premier Glass Blocks */}
      <TrustAndGlassBlocksSection />

      {/* 5. Glass Stairs & Thick Glass Feature Bands */}
      <StairsAndThickGlassSection />

      {/* 6. Glass Blocks For Windows (Figma Image 2) */}
      <GlassBlocksForWindowsSection />

      {/* 7. DIY With Glass Blocks (Figma Image 3) */}
      <DiyGlassBlocksSection />

      {/* 8. Glowing Customer Testimonials (Figma Image 4 Top) */}
      <GlowingTestimonialsSection />

      {/* 9. Frequently Asked Questions (Figma Image 4 Bottom) */}
      <FaqsAccordionSection />

      {/* 10. Send Us A Message Form & Showcase Image (Figma Image 5 Top) */}
      <SendUsAMessageSection />
    </>
  );
}
