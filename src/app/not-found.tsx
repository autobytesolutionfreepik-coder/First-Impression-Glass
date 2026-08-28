import React from "react";
import Link from "next/link";
import {
  Compass,
  Home,
  Grid,
  Box,
  Layers,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

export const metadata = {
  title: "404 - Page Not Found | First Impression Glass",
  description:
    "The architectural page or specification you requested could not be located. Explore our products, gallery, 3D studio, or contact our master glaziers.",
};

export default function NotFound() {
  return (
    <div className="w-full min-h-[85vh] bg-[#041627] text-white flex items-center justify-center py-20 px-4 sm:px-8 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#004AAD]/20 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-sky-500/10 blur-[100px] pointer-events-none" />

      {/* Main Glass Card */}
      <div className="relative z-10 w-full max-w-3xl bg-white/[0.04] border border-white/10 backdrop-blur-2xl p-8 sm:p-14 text-center space-y-8 shadow-2xl">
        {/* Animated Icon Badge */}
        <div className="w-20 h-20 rounded-full bg-[#004AAD]/20 border border-[#004AAD]/40 mx-auto flex items-center justify-center text-sky-400 shadow-inner">
          <Compass className="w-10 h-10 animate-spin-slow text-sky-300" />
        </div>

        {/* 404 Headline */}
        <div className="space-y-3">
          <span className="font-['Montserrat'] font-bold text-xs uppercase tracking-[4px] text-sky-400 block">
            ERROR 404
          </span>
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl uppercase tracking-normal text-white">
            ARCHITECTURAL SPECIFICATION NOT FOUND
          </h1>
          <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed pt-1">
            The page, product catalog entry, or custom glass configuration you are looking for has been relocated, archived, or is currently undergoing design review.
          </p>
        </div>

        {/* Quick Route Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left">
          <Link
            href="/products"
            className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-sky-500/40 transition group space-y-2 block"
          >
            <Grid className="w-5 h-5 text-sky-400 group-hover:scale-110 transition" />
            <h3 className="font-['Jost'] font-bold text-sm uppercase text-white">
              Product Line
            </h3>
            <p className="font-['Montserrat'] text-[11px] text-slate-400 leading-snug">
              Glass blocks, showers, and structural walls.
            </p>
          </Link>

          <Link
            href="/configurator"
            className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-sky-500/40 transition group space-y-2 block"
          >
            <Box className="w-5 h-5 text-sky-400 group-hover:scale-110 transition" />
            <h3 className="font-['Jost'] font-bold text-sm uppercase text-white">
              3D Glass Studio
            </h3>
            <p className="font-['Montserrat'] text-[11px] text-slate-400 leading-snug">
              Interactive block pattern configurator.
            </p>
          </Link>

          <Link
            href="/gallery"
            className="p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-sky-500/40 transition group space-y-2 block"
          >
            <Layers className="w-5 h-5 text-sky-400 group-hover:scale-110 transition" />
            <h3 className="font-['Jost'] font-bold text-sm uppercase text-white">
              Project Gallery
            </h3>
            <p className="font-['Montserrat'] text-[11px] text-slate-400 leading-snug">
              High-resolution completed installations.
            </p>
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition shadow-lg"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-['Jost'] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
