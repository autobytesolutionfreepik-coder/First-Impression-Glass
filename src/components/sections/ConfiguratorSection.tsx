"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Section } from "../layout/Section";
import { Container } from "../layout/Container";
import { siteConfig } from "@/lib/site-config";

const PATTERNS = [
  { id: "wave", name: "Wave Clear", preview: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=300&q=80" },
  { id: "diamond", name: "Diamond Cut", preview: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80" },
  { id: "frosted", name: "Ice Frosted", preview: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80" },
];

const BLOCK_SIZES = [
  { id: "8x8", label: "8×8", val: 8 },
  { id: "6x6", label: "6×6", val: 6 },
  { id: "4x8", label: "4×8", val: 4 },
  { id: "12x12", label: "12×12", val: 12 },
];

export function ConfiguratorSection() {
  const [selectedStyle, setSelectedStyle] = useState(PATTERNS[0].name);
  const [selectedSize, setSelectedSize] = useState(BLOCK_SIZES[1]); // default 6x6 matching Image 3
  const [width, setWidth] = useState(48);
  const [height, setHeight] = useState(72);

  const cols = useMemo(() => Math.max(1, Math.floor(width / selectedSize.val)), [width, selectedSize]);
  const rows = useMemo(() => Math.max(1, Math.floor(height / selectedSize.val)), [height, selectedSize]);

  return (
    <Section className="bg-[#F4F5F7] py-16 sm:py-24 border-t border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Controls Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#004AAD] tracking-tight uppercase">
                DESIGN YOUR PERFECT GLASS BLOCK LAYOUT
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>

            {/* Glass Block Style */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 tracking-wider uppercase block">
                GLASS BLOCK STYLE
              </label>
              <div className="grid grid-cols-3 gap-3">
                {PATTERNS.map((pattern) => {
                  const isSelected = selectedStyle === pattern.name;
                  return (
                    <button
                      key={pattern.id}
                      onClick={() => setSelectedStyle(pattern.name)}
                      className={`p-2 bg-white rounded-md border text-center transition ${
                        isSelected
                          ? "border-[#004AAD] ring-2 ring-[#004AAD]/30 shadow-md"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      <div className="aspect-square rounded overflow-hidden mb-1.5 bg-slate-100">
                        <img
                          src={pattern.preview}
                          alt={pattern.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-700 block">
                        {pattern.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Block Size */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 tracking-wider uppercase block">
                BLOCK SIZE
              </label>
              <div className="flex items-center space-x-3">
                {BLOCK_SIZES.map((size) => {
                  const isSelected = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`px-5 py-2.5 rounded-xs text-xs font-bold transition border ${
                        isSelected
                          ? "bg-[#004AAD] text-white border-[#004AAD] shadow"
                          : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dimensions (Inches) */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 tracking-wider uppercase block">
                DIMENSIONS (INCHES)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                    WIDTH
                  </span>
                  <input
                    type="number"
                    min={12}
                    max={200}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#E2E2E2] border border-slate-300 rounded-xs text-slate-800 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                    HEIGHT
                  </span>
                  <input
                    type="number"
                    min={12}
                    max={200}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#E2E2E2] border border-slate-300 rounded-xs text-slate-800 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Link
                href={`/estimate?style=${encodeURIComponent(selectedStyle)}&size=${selectedSize.id}&width=${width}&height=${height}&blocks=${cols * rows}`}
                className="w-full py-4 bg-[#004AAD] hover:bg-[#003A88] text-white font-bold text-xs uppercase tracking-wider transition rounded-xs shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Start Your Custom Design</span>
              </Link>
            </div>
          </div>

          {/* Right Preview Box matching Image 3 */}
          <div className="lg:col-span-6">
            <div className="bg-[#D8D8D8] p-8 rounded-sm space-y-6 shadow-inner relative">
              {/* Logo Top Left matching Image 3 */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 border-2 border-[#004AAD] grid grid-cols-2 gap-0.5 p-0.5">
                  <div className="bg-[#004AAD]/30" />
                  <div className="bg-[#004AAD]/30" />
                  <div className="bg-[#004AAD]/30" />
                  <div className="bg-[#004AAD]/30" />
                </div>
                <div className="text-left leading-none">
                  <span className="font-bold text-xs text-slate-800 block tracking-wider uppercase">
                    FIRST IMPRESSION
                  </span>
                  <span className="font-light text-[10px] text-slate-600 block tracking-widest uppercase">
                    GLASS
                  </span>
                </div>
              </div>

              {/* White Framed Render Box */}
              <div className="bg-white p-6 rounded-xs shadow-2xl space-y-4">
                <div className="aspect-[4/3] bg-slate-100 rounded overflow-hidden relative border border-slate-200 flex items-center justify-center p-4">
                  {/* Dynamic SVG Grid representation matching Image 3 */}
                  <div
                    className="w-full h-full border-4 border-slate-300 bg-slate-200/50 shadow-inner grid gap-1 p-1"
                    style={{
                      gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                      gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                    }}
                  >
                    {[...Array(cols * rows)].map((_, i) => (
                      <div
                        key={i}
                        className="bg-white/80 border border-slate-300/80 rounded-xs flex items-center justify-center shadow-xs"
                      >
                        <div className="w-full h-full bg-gradient-to-br from-white/90 via-slate-100/50 to-slate-300/40" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Label matching Image 3 */}
                <div className="text-left border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-600 font-medium">
                    Realistic Wall Preview:{" "}
                    <strong className="text-slate-900 font-bold">
                      {cols}×{rows} Grid Configuration ({cols * rows} Units)
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
