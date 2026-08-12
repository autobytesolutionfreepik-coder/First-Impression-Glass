import React from "react";
import { HeroSliderSection } from "@/components/sections/HeroSliderSection";
import { TrustedWorkSection } from "@/components/sections/TrustedWorkSection";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import { TrustAndGlassBlocksSection } from "@/components/sections/TrustAndGlassBlocksSection";
import { StairsAndThickGlassSection } from "@/components/sections/StairsAndThickGlassSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section Slider with 3 Slide Images & Floating Action Icons (Figma Image 1) */}
      <HeroSliderSection />

      {/* 2. Over 20 Years of Excellence & Video Player (Figma Image 2) */}
      <TrustedWorkSection />

      {/* 3. Design Your Perfect Glass Block Layout Configurator (Figma Image 3) */}
      <ConfiguratorSection />

      {/* 4. Trust Icons Bar + Premier Glass Blocks (Figma Image 4) */}
      <TrustAndGlassBlocksSection />

      {/* 5. Glass Stairs & Thick Glass Feature Bands (Figma Image 5) */}
      <StairsAndThickGlassSection />
    </>
  );
}
