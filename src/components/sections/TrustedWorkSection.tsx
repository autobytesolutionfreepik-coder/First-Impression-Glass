"use client";

import React, { useState } from "react";
import { Play, Settings, Maximize2, Airplay, Cast, ListFilter } from "lucide-react";

export function TrustedWorkSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="bg-white py-14 sm:py-20 md:py-24 w-full overflow-hidden">
      {/* Spacious 1760px max-width container with equal left & right margins (px-6 sm:px-12 lg:px-20) */}
      <div className="w-full max-w-[1760px] mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          
          {/* Left Column - Text Content (Exact Figma Typography Specs) */}
          <div className="w-full lg:w-[50%] space-y-6">
            <span className="text-xs sm:text-sm tracking-[0.2em] text-[#777777] uppercase font-medium block">
              OVER 20 YEARS OF EXCELLENCE
            </span>

            {/* Title (Figma Specs: Jost 700 bold, 40px, 54px line height, uppercase) */}
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#0055b8] tracking-normal leading-[38px] sm:leading-[48px] lg:leading-[54px] uppercase font-['Jost']">
              TRUSTED RESIDENTIAL GLASS BLOCK WORK
            </h2>

            {/* Body (Figma Specs: Montserrat 300 Light, 18px font-size, 27px line-height) */}
            <p className="text-[15px] sm:text-[18px] text-[#333333] font-light leading-[24px] sm:leading-[27px] font-['Montserrat'] tracking-normal">
              At First Impression Glass, Inc., we excel in transforming spaces with custom-crafted glass block installations that blend artistic design with practical functionality. With over 20 years of experience in serving both residential and commercial clients, we are committed to delivering exceptional quality and innovative glass block solutions. Whether you want to enhance your home with elegant glass block features or require custom glass block work for your business, our team is ready to bring your vision to life. We are dedicated to our craft and are available by appointment. Please call to schedule!
            </p>

            <div className="pt-2">
              <a
                href="tel:9722437343"
                className="inline-flex items-center justify-center px-9 py-3.5 bg-[#0055b8] hover:bg-[#004294] text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 rounded-sm shadow-md"
              >
                Call Today
              </a>
            </div>
          </div>

          {/* Right Column - Sleek Widescreen Landscape Video Frame */}
          <div className="w-full lg:w-[48%]">
            <div className="relative aspect-[16/8.8] sm:h-[420px] lg:h-[440px] w-full bg-black overflow-hidden shadow-2xl border border-gray-100 group rounded-none">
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
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=80"
                    alt="First Impression Glass Spokesperson Video"
                    className="w-full h-full object-cover object-top filter brightness-95"
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition">
                    <div className="w-14 h-10 bg-black/90 text-white rounded flex items-center justify-center shadow-2xl group-hover:scale-110 transition duration-200">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Bar Overlay Container */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 flex items-end justify-between pointer-events-none">
                    {/* Left Blue Badge Overlay */}
                    <div className="bg-[#0055b8] px-4 py-2.5 text-white shadow-lg pointer-events-auto">
                      <div className="font-bold text-xs sm:text-sm uppercase tracking-wider leading-none mb-1">
                        FIRST IMPRESSION GLASS
                      </div>
                      <div className="font-normal text-xs sm:text-sm tracking-wide opacity-95 leading-none">
                        972-243-7343
                      </div>
                    </div>

                    {/* Right Control Icons Overlay */}
                    <div className="bg-black/90 text-white px-3 py-2 flex items-center space-x-3.5 shadow-lg rounded-xs pointer-events-auto text-white/80">
                      <span className="text-[10px] font-bold border border-white/60 rounded px-1 py-0.5 cursor-pointer hover:text-white leading-none">CC</span>
                      <Settings className="w-4 h-4 cursor-pointer hover:text-white" />
                      <ListFilter className="w-4 h-4 cursor-pointer hover:text-white" />
                      <Cast className="w-4 h-4 cursor-pointer hover:text-white" />
                      <Maximize2 className="w-4 h-4 cursor-pointer hover:text-white" />
                    </div>
                  </div>

                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
