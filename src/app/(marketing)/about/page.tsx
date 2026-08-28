import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ShieldCheck,
  Palette,
  CheckCircle2,
  MessageSquare,
  Compass,
  Factory,
  Wrench,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About Us | Over 40 Years of Glass Excellence | First Impression Glass",
  description:
    "Learn about First Impression Glass, Inc., our 40-year history, master craftsmen, architectural precision, and glass block installations nationwide.",
};

const TIMELINE = [
  {
    year: "2004",
    title: "THE BEGINNING",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
  },
  {
    year: "2010",
    title: "SCALING UP",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
  },
  {
    year: "2018",
    title: "AWARD WINNING",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
  },
  {
    year: "Today",
    title: "MARKET LEADER",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
  },
];

const GLASS_SHADOW =
  "0px 28.8px 57.6px 0px rgba(26, 43, 60, 0.04), 0px 14.4px 28.8px 0px rgba(26, 43, 60, 0.05), 0px 4.8px 14.4px 0px rgba(26, 43, 60, 0.03)";

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO BANNER (Figma Screenshot 1) */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center py-20 lg:py-28 bg-black text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-100 filter brightness-100"
          style={{ backgroundImage: `url('/Images/about-banner.png')` }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-6">
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[67px] leading-tight sm:leading-[75px] tracking-normal text-white uppercase w-full max-w-[1175.65px] mx-auto text-center [text-shadow:-2px_0px_2.8px_#000000]">
            OVER 40 YEARS OF GLASS EXCELLENCE
          </h1>
          <p className="font-['Jost'] font-medium text-sm sm:text-md lg:text-[18px] leading-normal sm:leading-[36px] tracking-normal text-white uppercase w-full max-w-[570.22px] mx-auto text-center [text-shadow:0px_0px_2.1px_#000000]">
            Crafting premium architectural glass solutions for discerning residential and commercial clients across the nation.
          </p>

          <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/configurator"
              className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-xl"
            >
              Get Free Estimate
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3.5 border border-white/80 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERITAGE / ARTISTRY MEETS INTEGRITY (Figma Screenshot 2) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Column: Craftsmanship Image */}
          <div className="w-full lg:w-1/2 h-[380px] sm:h-[480px] lg:h-[560px] relative shrink-0 rounded-sm overflow-hidden shadow-2xl border border-gray-100">
            <Image
              src="/Images/about.png"
              alt="Artistry Meets Integrity - Master Glaziers at Work"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Right Column: Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="font-['Montserrat'] font-light text-xs sm:text-sm lg:text-[16px] leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              OUR HERITAGE
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[52px] uppercase text-[#004AAD]">
              ARTISTRY MEETS INTEGRITY
            </h2>

            <div className="space-y-3">
              <h3 className="font-['Jost'] font-bold text-base sm:text-lg uppercase text-gray-900">
                OUR STORY
              </h3>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s Body Type sheets. It has survived not only
              </p>
            </div>

            {/* Experience & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#F4F4F4] p-5 rounded-none space-y-2 border-l-4 border-[#004AAD]">
                <h4 className="font-['Jost'] font-bold text-sm sm:text-base uppercase text-gray-900">
                  EXPERIENCE
                </h4>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-600 leading-relaxed">
                  Two decades of refining craftsmanship and mastering complex installations.
                </p>
              </div>
              <div className="bg-[#F4F4F4] p-5 rounded-none space-y-2 border-l-4 border-[#004AAD]">
                <h4 className="font-['Jost'] font-bold text-sm sm:text-base uppercase text-gray-900">
                  MISSION
                </h4>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-600 leading-relaxed">
                  To transform spaces through the intelligent and beautiful use of glass technology.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-['Jost'] font-bold text-base sm:text-lg uppercase text-gray-900">
                COMMITMENT TO QUALITY
              </h3>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s Body Type sheets. It has survived not only
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE DIFFERENCE / WHY ARCHITECTS TRUST US */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3]">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-12 space-y-2">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              THE DIFFERENCE
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              WHY ARCHITECTS TRUST US
            </h2>
          </div>

          {/* Fluid Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
            {/* Card 1 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <Clock className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  40+ YEARS EXPERIENCE
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <ShieldCheck className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  LICENSED & INSURED
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <Palette className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  ARTISTIC GLASS EXPERTS
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <CheckCircle2 className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  QUALITY GUARANTEED
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR JOURNEY TIMELINE */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1415px] mx-auto px-4 sm:px-8 lg:px-12">
          <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD] text-center mb-16">
            OUR JOURNEY
          </h2>

          <div className="relative max-w-4xl mx-auto">
            {/* Continuous Vertical Line Connecting All Dots */}
            <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gray-200 hidden md:block" />

            <div className="space-y-16">
              {TIMELINE.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={cn(
                      "flex flex-col md:flex-row items-center",
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    )}
                  >
                    {/* Content Column */}
                    <div
                      className={cn(
                        "w-full md:w-1/2 px-6 sm:px-10 space-y-2",
                        isEven ? "md:text-right" : "md:text-left"
                      )}
                    >
                      <span className="font-['Jost'] font-medium text-4xl sm:text-[50px] leading-tight text-gray-200/90 block select-none">
                        {item.year}
                      </span>
                      <h3 className="font-['Jost'] font-bold text-lg sm:text-xl text-[#004AAD] uppercase">
                        {item.title}
                      </h3>
                      <p className="font-['Inter'] font-normal text-sm sm:text-base leading-[28px] sm:leading-[30.2px] text-gray-600 max-w-sm inline-block">
                        {item.desc}
                      </p>
                    </div>

                    {/* Timeline Node Dot */}
                    <div className="relative z-10 my-4 md:my-0 flex items-center justify-center shrink-0">
                      <div className="w-4 h-4 rounded-full bg-[#004AAD] border-2 border-white shadow-md ring-4 ring-[#004AAD]/10" />
                    </div>

                    {/* Empty Opposite Column for symmetry */}
                    <div className="w-full md:w-1/2 px-6 hidden md:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR METHODOLOGY / PRECISION IN EVERY STEP */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3]">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center mb-12 space-y-2">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              OUR METHODOLOGY
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              PRECISION IN EVERY STEP
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8">
            {/* Step 01 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 relative overflow-hidden p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <span className="absolute top-4 right-6 font-['Playfair_Display'] font-medium text-[92.6px] leading-[92.6px] tracking-normal text-black/10 select-none pointer-events-none">
                01
              </span>
              <MessageSquare className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  CONSULTATION
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 relative overflow-hidden p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <span className="absolute top-4 right-6 font-['Playfair_Display'] font-medium text-[92.6px] leading-[92.6px] tracking-normal text-black/10 select-none pointer-events-none">
                02
              </span>
              <Compass className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  DESIGN
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Step 03 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 relative overflow-hidden p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <span className="absolute top-4 right-6 font-['Playfair_Display'] font-medium text-[92.6px] leading-[92.6px] tracking-normal text-black/10 select-none pointer-events-none">
                03
              </span>
              <Factory className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  FABRICATION
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            {/* Step 04 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 flex flex-col justify-start gap-6 relative overflow-hidden p-8 sm:p-10 lg:p-[49.38px] min-h-[340px] xl:min-h-[378.88px] transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <span className="absolute top-4 right-6 font-['Playfair_Display'] font-medium text-[92.6px] leading-[92.6px] tracking-normal text-black/10 select-none pointer-events-none">
                04
              </span>
              <Wrench className="w-8 h-8 text-[#004AAD] shrink-0" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-[22px] sm:text-[25px] leading-[32px] sm:leading-[46.15px] tracking-normal uppercase text-gray-900">
                  INSTALLATION
                </h3>
                <p className="font-['Inter'] font-normal text-base sm:text-[18px] leading-[24px] sm:leading-[25.9px] tracking-normal text-gray-600">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: AREAS WE SERVE & CALL TO ACTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-20">
          {/* Areas We Serve Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Locations List */}
            <div className="space-y-8">
              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl uppercase text-[#004AAD]">
                AREAS WE SERVE
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>San Francisco Bay Area</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>Los Angeles & SoCal</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>Seattle Metropolitan</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>Portland & Oregon</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>Phoenix / Scottsdale</span>
                </div>
                <div className="flex items-center space-x-3 text-sm font-medium text-gray-700">
                  <MapPin className="w-4 h-4 text-[#004AAD] shrink-0" />
                  <span>Las Vegas Regional</span>
                </div>
              </div>

              <p className="font-['Montserrat'] italic text-xs text-gray-400">
                Don&apos;t see your city? We take on special architectural projects nationwide.
              </p>
            </div>

            {/* Right Column: Styled Map Graphic Box */}
            <div className="w-full h-[320px] sm:h-[380px] relative rounded-lg overflow-hidden border border-gray-200 shadow-md bg-[#E5EFC1]/40 flex items-center justify-center">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60 filter saturate-150"
                style={{ backgroundImage: `url('/Images/diy.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/40 via-sky-800/20 to-transparent" />

              {/* Location HQ Badge Pin */}
              <div className="relative z-10 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-gray-200 flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-[#004AAD] fill-[#004AAD] text-white" />
                <span className="font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase text-gray-900">
                  MAIN HQ: SAN FRANCISCO, CA
                </span>
              </div>
            </div>
          </div>

          {/* Call To Action Box */}
          <div
            className="w-full max-w-[1728px] mx-auto bg-[#F3F3F3] backdrop-blur-[19.2px] border border-[#34495E1A] p-8 sm:p-14 text-center space-y-4 rounded-sm"
            style={{ boxShadow: GLASS_SHADOW }}
          >
            <h2 className="font-['Jost'] font-bold text-2xl sm:text-4xl uppercase text-[#004AAD]">
              LET&apos;S BUILD SOMETHING BEAUTIFUL TOGETHER
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designer
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-block px-10 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-md"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
