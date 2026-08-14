"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Section } from "../layout/Section";
import { Container } from "../layout/Container";
import { GlassBlock3DViewer } from "./GlassBlock3DViewer";
import { Camera, Box, Building2 } from "lucide-react";

const PATTERNS = [
  {
    id: "wave-clear",
    name: "Wave Clear",
    preview: "/images/configurator/block_wave_clear.png",
    studioRender: "/images/configurator/studio_wave_clear.png",
    roomRender: "/images/configurator/room_wave_clear.png",
    colorTag: "#E2F1FF",
  },
  {
    id: "cobalt-wave",
    name: "Cobalt Wave",
    preview: "/images/configurator/block_cobalt_wave.png",
    studioRender: "/images/configurator/studio_cobalt_wave.png",
    roomRender: "/images/configurator/room_cobalt_wave.png",
    colorTag: "#004AAD",
  },
  {
    id: "diamond-cut",
    name: "Diamond Cut",
    preview: "/images/configurator/block_diamond_cut.png",
    studioRender: "/images/configurator/studio_diamond_cut.png",
    roomRender: "/images/configurator/room_diamond_cut.png",
    colorTag: "#D9EBFF",
  },
  {
    id: "ice-frosted",
    name: "Ice Frosted",
    preview: "/images/configurator/block_ice_frosted.png",
    studioRender: "/images/configurator/studio_ice_frosted.png",
    roomRender: "/images/configurator/room_ice_frosted.png",
    colorTag: "#F0F8FF",
  },
  {
    id: "emerald-ice",
    name: "Emerald Ice",
    preview: "/images/configurator/block_emerald_ice.png",
    studioRender: "/images/configurator/studio_emerald_ice.png",
    roomRender: "/images/configurator/room_emerald_ice.png",
    colorTag: "#00A86B",
  },
  {
    id: "bronze-diamond",
    name: "Bronze Diamond",
    preview: "/images/configurator/block_bronze_diamond.png",
    studioRender: "/images/configurator/studio_bronze_diamond.png",
    roomRender: "/images/configurator/room_bronze_diamond.png",
    colorTag: "#8B5A2B",
  },
];


const BLOCK_SIZES = [
  { id: "8x8", label: "8×8", val: 8, defaultW: 48, defaultH: 48 },
  { id: "6x6", label: "6×6", val: 6, defaultW: 36, defaultH: 36 },
  { id: "4x8", label: "4×8", val: 4, defaultW: 32, defaultH: 48 },
  { id: "12x12", label: "12×12", val: 12, defaultW: 48, defaultH: 48 },
];

export function ConfiguratorSection() {
  const [selectedStyleObj, setSelectedStyleObj] = useState(PATTERNS[0]);
  const [selectedSize, setSelectedSize] = useState(BLOCK_SIZES[1]); // default 6x6
  const [width, setWidth] = useState(36);
  const [height, setHeight] = useState(36);
  const [viewMode, setViewMode] = useState<"real" | "3d" | "room">("real");

  const handleSelectSize = (size: typeof BLOCK_SIZES[number]) => {
    setSelectedSize(size);
    setWidth(size.defaultW);
    setHeight(size.defaultH);
  };

  const cols = useMemo(() => Math.max(1, Math.floor(width / selectedSize.val)), [width, selectedSize]);
  const rows = useMemo(() => Math.max(1, Math.floor(height / selectedSize.val)), [height, selectedSize]);

  return (
    <Section className="bg-[#F4F5F7] py-16 sm:py-24 border-t border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Controls Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl text-[#004AAD] tracking-tight uppercase">
                DESIGN YOUR PERFECT GLASS BLOCK LAYOUT
              </h2>
              <p className="font-['Montserrat'] text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                Select your architectural block pattern, color, and wall dimensions to generate a studio render, interactive 3D model, or full room preview in real time.
              </p>
            </div>

            {/* Glass Block Style Grid */}
            <div className="space-y-2">
              <label className="font-['Jost'] font-bold text-xs text-slate-700 tracking-wider uppercase block">
                GLASS BLOCK STYLE
              </label>
              <div className="grid grid-cols-3 gap-3">
                {PATTERNS.map((pattern) => {
                  const isSelected = selectedStyleObj.name === pattern.name;
                  return (
                    <button
                      key={pattern.id}
                      onClick={() => setSelectedStyleObj(pattern)}
                      className={`p-2.5 bg-white rounded-md border text-center transition flex flex-col items-center ${
                        isSelected
                          ? "border-[#004AAD] ring-2 ring-[#004AAD]/30 shadow-md translate-y-[-1px]"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      <div className="w-full aspect-square rounded overflow-hidden mb-2 bg-slate-50 relative group p-1 border border-slate-100 flex items-center justify-center">
                        <img
                          src={pattern.preview}
                          alt={pattern.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition"
                        />
                        <div
                          className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                          style={{ backgroundColor: pattern.colorTag }}
                        />
                      </div>
                      <span className="font-['Jost'] font-bold text-[11px] text-slate-800 block">
                        {pattern.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Block Size Options */}
            <div className="space-y-2">
              <label className="font-['Jost'] font-bold text-xs text-slate-700 tracking-wider uppercase block">
                BLOCK SIZE
              </label>
              <div className="flex items-center space-x-3">
                {BLOCK_SIZES.map((size) => {
                  const isSelected = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      onClick={() => handleSelectSize(size)}
                      className={`px-5 py-2.5 rounded-xs font-['Jost'] font-bold text-xs transition border ${
                        isSelected
                          ? "bg-[#004AAD] text-white border-[#004AAD] shadow-md"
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
              <label className="font-['Jost'] font-bold text-xs text-slate-700 tracking-wider uppercase block">
                DIMENSIONS (INCHES)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-['Montserrat'] text-[10px] uppercase font-bold text-slate-500 block mb-1">
                    WIDTH
                  </span>
                  <input
                    type="number"
                    min={12}
                    max={200}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#E2E2E2] border border-slate-300 rounded-xs text-slate-800 font-['Jost'] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
                <div>
                  <span className="font-['Montserrat'] text-[10px] uppercase font-bold text-slate-500 block mb-1">
                    HEIGHT
                  </span>
                  <input
                    type="number"
                    min={12}
                    max={200}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#E2E2E2] border border-slate-300 rounded-xs text-slate-800 font-['Jost'] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                </div>
              </div>
            </div>

            {/* Start Your Custom Design Button */}
            <div className="pt-2">
              <Link
                href={`/estimate?style=${encodeURIComponent(selectedStyleObj.name)}&size=${selectedSize.id}&width=${width}&height=${height}&blocks=${cols * rows}&cols=${cols}&rows=${rows}`}
                className="w-full py-4 bg-[#004AAD] hover:bg-[#003A88] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider transition rounded-xs shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Start Your Custom Design</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Preview Box matching User Screenshot 100% */}
          <div className="lg:col-span-6">
            <div className="bg-[#D8D8D8] p-6 sm:p-8 rounded-sm space-y-4 shadow-inner relative border border-slate-300">
              {/* Top Row: Logo & View Mode Switchers */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 border-2 border-[#004AAD] grid grid-cols-2 gap-0.5 p-0.5 bg-white">
                    <div className="bg-[#004AAD]/20" />
                    <div className="bg-[#004AAD]/20" />
                    <div className="bg-[#004AAD]/20" />
                    <div className="bg-[#004AAD]/20" />
                  </div>
                  <div className="text-left leading-none">
                    <span className="font-['Jost'] font-bold text-xs text-slate-900 block tracking-wider uppercase">
                      FIRST IMPRESSION
                    </span>
                    <span className="font-['Montserrat'] font-light text-[10px] text-slate-600 block tracking-widest uppercase">
                      GLASS
                    </span>
                  </div>
                </div>

                {/* View Switcher Buttons: Real Studio | 3D Rotate | Full Room View */}
                <div className="flex items-center bg-white border border-slate-300 p-0.5 rounded-full shadow-xs">
                  <button
                    onClick={() => setViewMode("real")}
                    className={`px-2.5 py-1 rounded-full font-['Jost'] text-[11px] font-bold transition flex items-center space-x-1 ${
                      viewMode === "real"
                        ? "bg-[#004AAD] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Camera className="w-3 h-3" />
                    <span>Real Studio</span>
                  </button>

                  <button
                    onClick={() => setViewMode("3d")}
                    className={`px-2.5 py-1 rounded-full font-['Jost'] text-[11px] font-bold transition flex items-center space-x-1 ${
                      viewMode === "3d"
                        ? "bg-[#004AAD] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Box className="w-3 h-3" />
                    <span>3D Rotate</span>
                  </button>

                  <button
                    onClick={() => setViewMode("room")}
                    className={`px-2.5 py-1 rounded-full font-['Jost'] text-[11px] font-bold transition flex items-center space-x-1 ${
                      viewMode === "room"
                        ? "bg-[#004AAD] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Building2 className="w-3 h-3 text-amber-300" />
                    <span>Full Room View</span>
                  </button>
                </div>
              </div>

              {/* White Framed Render Box matching User Screenshot */}
              <div className="bg-white p-4 sm:p-6 rounded-xs shadow-2xl space-y-4">
                {viewMode === "real" && (
                  <div className="aspect-[4/3] min-h-[380px] bg-slate-100 rounded overflow-hidden relative border border-slate-200 flex items-center justify-center p-2">
                    <img
                      src={selectedStyleObj.studioRender}
                      alt={selectedStyleObj.name}
                      className="w-full h-full object-contain mx-auto shadow-sm transition-all duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-['Jost'] font-semibold tracking-wider uppercase">
                      {selectedStyleObj.name} Studio Render
                    </div>
                  </div>
                )}

                {viewMode === "3d" && (
                  <GlassBlock3DViewer
                    cols={cols}
                    rows={rows}
                    selectedStyle={selectedStyleObj.name}
                  />
                )}

                {viewMode === "room" && (
                  <div className="aspect-[4/3] min-h-[380px] bg-slate-900 rounded overflow-hidden relative border border-slate-200 flex items-center justify-center">
                    <img
                      src={selectedStyleObj.roomRender}
                      alt={`${selectedStyleObj.name} Office Interior`}
                      className="w-full h-full object-cover transition-opacity duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-['Jost'] font-semibold tracking-wider uppercase flex items-center space-x-1.5">
                      <Building2 className="w-3 h-3 text-amber-400" />
                      <span>Corporate Office Suite Installation</span>
                    </div>
                  </div>
                )}

                {/* Footer Label matching User Screenshot word-for-word */}
                <div className="text-left border-t border-slate-100 pt-3">
                  <span className="font-['Montserrat'] text-xs text-slate-600 font-normal">
                    {viewMode === "room" ? "Architectural Office Installation: " : "Realistic Wall Preview: "}
                    <strong className="text-slate-900 font-bold font-['Jost'] text-sm">
                      {cols}×{rows} Grid Configuration ({width}"×{height}" Wall • {selectedSize.label} Blocks)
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
