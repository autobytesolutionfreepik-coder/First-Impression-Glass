"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, Settings, Maximize2, Subtitles, Volume2 } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

export function TrustedWorkSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Section className="bg-white py-16 sm:py-24 border-t-4 border-[#004AAD]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs sm:text-sm font-mono tracking-[0.2em] text-slate-500 uppercase font-medium block">
              OVER 20 YEARS OF EXCELLENCE
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#004AAD] tracking-tight leading-tight uppercase">
              TRUSTED RESIDENTIAL GLASS BLOCK WORK
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              At First Impression Glass, Inc., we excel in transforming spaces with custom-crafted glass block installations that blend artistic design with practical functionality. With over 20 years of experience in serving both residential and commercial clients, we are committed to delivering exceptional quality and innovative glass block solutions. Whether you want to enhance your home with elegant glass block features or require custom glass block work for your business, our team is ready to bring your vision to life. We are dedicated to our craft and are available by appointment. Please call to schedule!
            </p>

            <div className="pt-3">
              <a
                href="tel:9722437343"
                className="inline-block px-8 py-3 bg-[#004AAD] hover:bg-[#003A88] text-white font-semibold text-xs tracking-wider uppercase transition duration-200 rounded-xs shadow-md"
              >
                Call Today
              </a>
            </div>
          </div>

          {/* Right Column Video Frame matching Image 2 */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] bg-slate-900 rounded-sm overflow-hidden shadow-2xl border border-slate-200 group">
              {isPlaying ? (
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="First Impression Glass Video Tour"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div
                  onClick={() => setIsPlaying(true)}
                  className="relative w-full h-full cursor-pointer"
                >
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                    alt="First Impression Glass Spokesperson Video"
                    className="w-full h-full object-cover filter brightness-95"
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-md bg-black/80 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition duration-200">
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </div>
                  </div>

                  {/* Bottom Video Banner Overlay matching Image 2 */}
                  <div className="absolute bottom-0 left-0 right-0 bg-slate-950/90 text-white p-3 flex items-center justify-between text-xs border-t border-slate-800">
                    {/* Blue Title & Phone Badge */}
                    <div className="bg-[#004AAD] px-4 py-1.5 text-white font-bold text-xs uppercase tracking-wide flex items-center space-x-3">
                      <span>FIRST IMPRESSION GLASS</span>
                      <span className="text-white/80 font-normal">972-243-7343</span>
                    </div>

                    {/* Mock Video Control Icons */}
                    <div className="flex items-center space-x-3 text-white/70 text-[10px]">
                      <Subtitles className="w-4 h-4 hover:text-white" />
                      <Settings className="w-4 h-4 hover:text-white" />
                      <Maximize2 className="w-4 h-4 hover:text-white" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
