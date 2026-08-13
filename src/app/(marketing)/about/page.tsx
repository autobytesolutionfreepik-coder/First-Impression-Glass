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

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-hidden">
      {/* SECTION 1: HERO BANNER (Figma Screenshot 1) */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center py-24 bg-black text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70 filter brightness-90"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60" />

        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 sm:px-12 text-center space-y-6">
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[60px] leading-tight lg:leading-[72px] tracking-wide text-white uppercase max-w-5xl mx-auto drop-shadow-lg">
            OVER 40 YEARS OF GLASS EXCELLENCE
          </h1>
          <p className="font-['Montserrat'] font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed text-white/90 max-w-2xl mx-auto">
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
              href="/contact"
              className="px-8 py-3.5 border border-white/80 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERITAGE / ARTISTRY MEETS INTEGRITY (Figma Screenshot 2) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-[100px] flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-[64px]">
          {/* Left Column: Craftsmanship Image */}
          <div className="w-full lg:w-[650px] h-[400px] sm:h-[500px] lg:h-[580px] relative shrink-0 rounded-sm overflow-hidden shadow-2xl border border-gray-100">
            <Image
              src="/Images/thick.png"
              alt="Artistry Meets Integrity - Master Glaziers at Work"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Right Column: Content */}
          <div className="w-full lg:w-[750px] space-y-6 shrink-0">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base lg:text-[18px] leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              OUR HERITAGE
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight lg:leading-[54px] uppercase text-[#004AAD]">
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

      {/* SECTION 3: THE DIFFERENCE / WHY ARCHITECTS TRUST US (Figma Screenshot 3) */}
      <section className="py-16 lg:py-24 bg-[#F8F9FA]">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-[100px]">
          <div className="text-center mb-12 space-y-2">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              THE DIFFERENCE
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              WHY ARCHITECTS TRUST US
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 flex flex-col justify-between h-[260px]">
              <Clock className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  40+ YEARS EXPERIENCE
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 flex flex-col justify-between h-[260px]">
              <ShieldCheck className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  LICENSED & INSURED
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 flex flex-col justify-between h-[260px]">
              <Palette className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  ARTISTIC GLASS EXPERTS
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 flex flex-col justify-between h-[260px]">
              <CheckCircle2 className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  QUALITY GUARANTEED
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR JOURNEY TIMELINE (Figma Screenshot 4) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-[100px]">
          <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD] text-center mb-16">
            OUR JOURNEY
          </h2>

          <div className="relative max-w-4xl mx-auto">
            {/* Central Vertical Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gray-200 hidden md:block" />

            <div className="space-y-12">
              {TIMELINE.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col md:flex-row items-center ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`w-full md:w-1/2 px-6 ${
                        isEven ? "md:text-right" : "md:text-left"
                      } space-y-2`}
                    >
                      <span className="font-['Jost'] font-bold text-2xl text-gray-300 block">
                        {item.year}
                      </span>
                      <h3 className="font-['Jost'] font-bold text-lg text-[#004AAD] uppercase">
                        {item.title}
                      </h3>
                      <p className="font-['Montserrat'] font-normal text-xs text-gray-500 max-w-xs inline-block">
                        {item.desc}
                      </p>
                    </div>

                    {/* Timeline Node Dot */}
                    <div className="relative z-10 my-4 md:my-0">
                      <div className="w-4 h-4 rounded-full bg-[#004AAD] border-2 border-white shadow-md" />
                    </div>

                    <div className="w-full md:w-1/2 px-6 hidden md:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR METHODOLOGY / PRECISION IN EVERY STEP (Figma Screenshot 5) */}
      <section className="py-16 lg:py-24 bg-[#F8F9FA]">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-[100px]">
          <div className="text-center mb-12 space-y-2">
            <span className="font-['Montserrat'] font-light text-xs sm:text-base leading-relaxed tracking-[3.6px] uppercase text-[#666666] block">
              OUR METHODOLOGY
            </span>
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              PRECISION IN EVERY STEP
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 relative overflow-hidden flex flex-col justify-between h-[250px]">
              <span className="absolute top-4 right-6 font-serif font-bold text-4xl text-gray-200/80 select-none">
                01
              </span>
              <MessageSquare className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  CONSULTATION
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 relative overflow-hidden flex flex-col justify-between h-[250px]">
              <span className="absolute top-4 right-6 font-serif font-bold text-4xl text-gray-200/80 select-none">
                02
              </span>
              <Compass className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  DESIGN
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 relative overflow-hidden flex flex-col justify-between h-[250px]">
              <span className="absolute top-4 right-6 font-serif font-bold text-4xl text-gray-200/80 select-none">
                03
              </span>
              <Factory className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  FABRICATION
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm hover:shadow-xl transition border border-gray-100 relative overflow-hidden flex flex-col justify-between h-[250px]">
              <span className="absolute top-4 right-6 font-serif font-bold text-4xl text-gray-200/80 select-none">
                04
              </span>
              <Wrench className="w-6 h-6 text-[#004AAD]" />
              <div className="space-y-3 relative z-10">
                <h3 className="font-['Jost'] font-bold text-base uppercase text-gray-900">
                  INSTALLATION
                </h3>
                <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: AREAS WE SERVE & CALL TO ACTION (Figma Screenshot 6) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-[100px] space-y-20">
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
          <div className="w-full max-w-5xl mx-auto bg-[#F4F4F4] p-10 sm:p-14 text-center space-y-4 rounded-sm border border-gray-200/80 shadow-sm">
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
