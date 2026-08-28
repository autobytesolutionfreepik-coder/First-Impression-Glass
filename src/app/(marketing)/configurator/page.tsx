import React from "react";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import Link from "next/link";
import {
  Box,
  Layers,
  Sparkles,
  ShieldCheck,
  Calculator,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

export const metadata = {
  title: "3D Glass Studio & Wall Configurator | First Impression Glass",
  description:
    "Design and configure custom architectural glass block walls, partitions, and windows in real-time 3D with custom patterns, colors, and live dimensional calculations.",
};

export default function ConfiguratorPage() {
  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: 3D STUDIO HERO BANNER */}
      <section className="relative w-full min-h-[520px] lg:min-h-[580px] flex items-center justify-center py-20 lg:py-28 bg-[#041627] text-white overflow-hidden">
        {/* Architectural Glass Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35 scale-105 filter saturate-125"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />
        {/* Luxury Vignette & Deep Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#041627]/85 via-[#041627]/75 to-[#041627] backdrop-blur-[2px]" />

        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#004AAD]/30 blur-[140px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold uppercase tracking-wider rounded-full mx-auto">
            <Box className="w-3.5 h-3.5 text-sky-400" />
            <span>Interactive 3D Architectural Studio</span>
          </div>

          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[56px] leading-tight uppercase text-white max-w-5xl mx-auto">
            DESIGN YOUR CUSTOM GLASS BLOCK WALL
          </h1>

          <p className="font-['Montserrat'] font-normal text-xs sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Customize block textures, prismatic patterns, dimensional spans, and room lighting environments in real-time 3D. Download instant engineering specs or request a certified master glazier estimate.
          </p>

          {/* Quick Studio Features Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-3xl mx-auto text-left">
            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15 flex items-center space-x-3.5">
              <Layers className="w-6 h-6 text-sky-400 shrink-0" />
              <div>
                <span className="font-['Jost'] font-bold text-sm text-white block">
                  6 Prismatic Patterns
                </span>
                <span className="font-['Montserrat'] text-[11px] text-slate-400 block">
                  Ultra-clear, Frosted &amp; Tinted
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15 flex items-center space-x-3.5">
              <Sparkles className="w-6 h-6 text-sky-400 shrink-0" />
              <div>
                <span className="font-['Jost'] font-bold text-sm text-white block">
                  Real-Time 3D Shaders
                </span>
                <span className="font-['Montserrat'] text-[11px] text-slate-400 block">
                  Rotate, Zoom &amp; Inspect
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15 flex items-center space-x-3.5">
              <Calculator className="w-6 h-6 text-sky-400 shrink-0" />
              <div>
                <span className="font-['Jost'] font-bold text-sm text-white block">
                  Live Unit Calculations
                </span>
                <span className="font-['Montserrat'] text-[11px] text-slate-400 block">
                  Instant Dimension Sizing
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE INTERACTIVE CONFIGURATOR */}
      <ConfiguratorSection />

      {/* SECTION 3: ENGINEERING TOLERANCES & CAPABILITIES */}
      <section className="py-16 lg:py-24 bg-white border-t border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-14 space-y-3 max-w-2xl mx-auto">
            <span className="font-['Montserrat'] font-bold text-xs uppercase tracking-widest text-[#004AAD] block">
              ENGINEERED FOR EXCELLENCE
            </span>
            <h2 className="font-['Jost'] font-bold text-2xl sm:text-4xl uppercase text-gray-900">
              CUSTOM FABRICATION CAPABILITIES
            </h2>
            <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600">
              All 3D configurations are directly compatible with our CNC pre-fabrication system for rapid jobsite delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F8F9FA] p-8 border border-gray-200 space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#004AAD]" />
              <h3 className="font-['Jost'] font-bold text-lg uppercase text-gray-900">
                Structural Mortarless Channels
              </h3>
              <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600 leading-relaxed">
                Prefitted silicone or aluminum grid framing systems for clean lines, zero mortar mess, and high seismic resilience.
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-8 border border-gray-200 space-y-4">
              <Box className="w-8 h-8 text-[#004AAD]" />
              <h3 className="font-['Jost'] font-bold text-lg uppercase text-gray-900">
                Radius Curved Walls
              </h3>
              <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600 leading-relaxed">
                Custom corner blocks and curved spacer channels allowing smooth cylindrical or serpentine wall designs.
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-8 border border-gray-200 space-y-4">
              <Layers className="w-8 h-8 text-[#004AAD]" />
              <h3 className="font-['Jost'] font-bold text-lg uppercase text-gray-900">
                Pre-Assembled Modular Panels
              </h3>
              <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600 leading-relaxed">
                Delivered pre-assembled to exact jobsite openings for lightning-fast 1-day installation without contractor downtime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="py-16 lg:py-20 bg-[#041627] text-white text-center">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <h2 className="font-['Jost'] font-bold text-2xl sm:text-4xl uppercase text-white">
            Ready to Turn Your 3D Design Into Reality?
          </h2>
          <p className="font-['Montserrat'] text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Send your customized dimensional parameters to our master glazing team for formal architectural shop drawings and instant project quote.
          </p>
          <div className="pt-4 flex justify-center gap-4 flex-wrap">
            <Link
              href="/estimate"
              className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition shadow-lg"
            >
              <span>Request Formal Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-['Jost'] font-bold text-xs uppercase tracking-wider flex items-center space-x-2 transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Speak With Engineer</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
