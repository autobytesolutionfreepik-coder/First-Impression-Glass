"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Grid, Sparkles, Layers, Sliders } from "lucide-react";
import { cn } from "@/lib/utils";

const STYLES = [
  {
    id: "Wave Clear",
    name: "Wave Clear",
    tagline: "85% Light Transmission",
    desc: "Classic smooth architectural wave patterns providing optimal natural illumination with privacy.",
    patternSvg: "M 0 10 Q 25 0, 50 10 T 100 10",
  },
  {
    id: "Diamond Cut",
    name: "Diamond Cut",
    tagline: "78% Light Transmission",
    desc: "Facet-cut geometric prism texture casting brilliant refracted light patterns.",
    patternSvg: "M 10 10 L 50 90 L 90 10 Z",
  },
  {
    id: "Ice Frosted",
    name: "Ice Frosted",
    tagline: "72% Light Transmission",
    desc: "Acid-etched frosted matte texture ensuring total maximum privacy.",
    patternSvg: "M 0 0 L 100 100 M 100 0 L 0 100",
  },
];

const BLOCK_SIZES = [
  { id: "8x8", label: '8" × 8"', width: 8, height: 8, baseCost: 18 },
  { id: "6x6", label: '6" × 6"', width: 6, height: 6, baseCost: 14 },
  { id: "4x8", label: '4" × 8"', width: 4, height: 8, baseCost: 16 },
  { id: "12x12", label: '12" × 12"', width: 12, height: 12, baseCost: 32 },
];

export function GlassBlockConfigurator() {
  const [selectedStyle, setSelectedStyle] = useState("Wave Clear");
  const [selectedSize, setSelectedSize] = useState("8x8");
  const [widthInches, setWidthInches] = useState<number>(48);
  const [heightInches, setHeightInches] = useState<number>(72);

  const activeBlockSize = useMemo(
    () => BLOCK_SIZES.find((s) => s.id === selectedSize) || BLOCK_SIZES[0],
    [selectedSize]
  );

  // Grid Calculation
  const columns = useMemo(
    () => Math.max(1, Math.ceil(widthInches / activeBlockSize.width)),
    [widthInches, activeBlockSize]
  );
  const rows = useMemo(
    () => Math.max(1, Math.ceil(heightInches / activeBlockSize.height)),
    [heightInches, activeBlockSize]
  );

  const totalBlocks = columns * rows;
  const estimatedMaterialCost = totalBlocks * activeBlockSize.baseCost;

  // Build link query for estimate page prefill
  const estimateQueryUrl = `/estimate?style=${encodeURIComponent(
    selectedStyle
  )}&size=${encodeURIComponent(
    selectedSize
  )}&width=${widthInches}&height=${heightInches}&blocks=${totalBlocks}`;

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-brand-border shadow-xl">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Controls Column */}
        <div className="flex-1 space-y-8">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-slate text-xs font-semibold mb-3 border border-brand-champagne/30">
              <Sliders className="w-3.5 h-3.5 text-brand-champagne" />
              <span>Interactive Glass Wall Configurator</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-slate">
              Design Your Custom Glass Wall
            </h3>
            <p className="text-xs sm:text-sm text-brand-slate/75 mt-1">
              Select glass block texture patterns, standard dimensions, and instantly calculate material layout.
            </p>
          </div>

          {/* Style Swatches */}
          <div>
            <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-3">
              1. Select Glass Texture Pattern
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STYLES.map((style) => {
                const isSelected = selectedStyle === style.id;
                return (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={cn(
                      "p-3.5 rounded-xl border text-left transition duration-200 flex flex-col justify-between relative",
                      isSelected
                        ? "bg-brand-slate text-brand-sand border-brand-champagne ring-2 ring-brand-champagne/40 shadow-md"
                        : "bg-white/80 border-brand-border text-brand-slate hover:bg-white hover:border-brand-slate/30"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif font-bold text-sm">
                          {style.name}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-brand-champagne" />
                        )}
                      </div>
                      <span className="text-[10px] opacity-75 font-medium block">
                        {style.tagline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Block Size Selection */}
          <div>
            <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-3">
              2. Choose Block Dimensions
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BLOCK_SIZES.map((size) => {
                const isSelected = selectedSize === size.id;
                return (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size.id)}
                    className={cn(
                      "py-2.5 px-3 rounded-lg border text-center text-xs font-medium transition",
                      isSelected
                        ? "bg-brand-champagne text-brand-slate font-bold border-brand-champagne shadow"
                        : "bg-white/80 border-brand-border text-brand-slate hover:bg-white"
                    )}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dimensions Inputs */}
          <div>
            <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-3">
              3. Wall Dimensions (Inches)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-brand-slate/70 block mb-1">
                  Width (Inches)
                </span>
                <input
                  type="number"
                  min="12"
                  max="360"
                  value={widthInches}
                  onChange={(e) =>
                    setWidthInches(Math.max(12, parseInt(e.target.value) || 0))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white border border-brand-border text-sm font-semibold text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
                />
              </div>
              <div>
                <span className="text-xs text-brand-slate/70 block mb-1">
                  Height (Inches)
                </span>
                <input
                  type="number"
                  min="12"
                  max="360"
                  value={heightInches}
                  onChange={(e) =>
                    setHeightInches(Math.max(12, parseInt(e.target.value) || 0))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-white border border-brand-border text-sm font-semibold text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic SVG Visual Preview & Price Summary Column */}
        <div className="w-full lg:w-96 flex flex-col justify-between bg-brand-slate text-brand-sand rounded-xl p-6 border border-brand-champagne/30 shadow-2xl relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne flex items-center space-x-1.5">
                <Grid className="w-4 h-4" />
                <span>Live Architectural Grid</span>
              </span>
              <span className="text-[11px] font-mono bg-white/10 px-2 py-0.5 rounded text-brand-sand/80">
                {columns} Cols × {rows} Rows
              </span>
            </div>

            {/* SVG Visual Grid Representation */}
            <div className="w-full aspect-square rounded-lg bg-black/40 border border-white/15 p-4 flex items-center justify-center relative overflow-hidden">
              <div className="w-full h-full border border-brand-champagne/40 rounded flex flex-col overflow-hidden p-1 bg-white/5">
                <div
                  className="grid w-full h-full gap-1"
                  style={{
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: totalBlocks }).map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.1, delay: (idx % 10) * 0.01 }}
                      className="w-full h-full rounded-[2px] border border-white/30 bg-gradient-to-br from-white/30 via-brand-champagne/20 to-white/10 flex items-center justify-center text-[8px] font-mono text-brand-champagne/60 hover:bg-brand-champagne/40 transition"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Calculations & CTA */}
          <div className="mt-6 pt-4 border-t border-white/10 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-brand-sand/70">Estimated Glass Units:</span>
              <span className="font-mono font-bold text-brand-champagne text-sm">
                {totalBlocks} Blocks
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-brand-sand/70">Est. Material Starting Cost:</span>
              <span className="font-mono font-bold text-brand-sand text-sm">
                ${estimatedMaterialCost.toLocaleString()} USD*
              </span>
            </div>

            <Link
              href={estimateQueryUrl}
              className="w-full py-3.5 px-4 rounded-lg bg-brand-champagne text-brand-slate font-semibold text-xs sm:text-sm hover:bg-brand-champagne-light transition shadow-lg flex items-center justify-center space-x-2 group"
            >
              <span>Start Your Custom Design</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
            <p className="text-[10px] text-brand-sand/50 text-center">
              *Estimate excludes labor, structural engineering seals & delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
