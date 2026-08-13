"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Star,
  Play,
  CheckCircle2,
  Send,
  Quote,
  ShieldCheck,
  Camera,
  ChevronDown,
} from "lucide-react";

const GLASS_SHADOW =
  "0px 28.8px 57.6px 0px rgba(26, 43, 60, 0.04), 0px 14.4px 28.8px 0px rgba(26, 43, 60, 0.05), 0px 4.8px 14.4px 0px rgba(26, 43, 60, 0.03)";

// Client-side animated counter component with Jost 400, 90px styling
function Counter({
  target,
  suffix = "",
  formatComma = false,
  duration = 1500,
}: {
  target: number;
  suffix?: string;
  formatComma?: boolean;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * target);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [target, duration]);

  const formatted = formatComma ? count.toLocaleString() : count.toString();

  return (
    <span className="font-['Jost'] font-semibold text-4xl sm:text-6xl lg:text-[72px] xl:text-[80px] leading-none text-gray-900 text-center block">
      {formatted}
      {suffix}
    </span>
  );
}

const FEATURED_REVIEWS = [
  {
    id: 1,
    quote:
      "“The structural glazing transformed our oceanfront property. The precision and clarity of the glass exceed everything we've seen in high-end developments.”",
    author: "JULIANNE VANDERCAMP",
    role: "Private Estate, Malibu CA",
  },
  {
    id: 2,
    quote:
      "“First Impression Glass delivered beyond our strict architectural tolerances. Their custom glass block walls are the centerpiece of our flagship studio.”",
    author: "MARCUS THORNE",
    role: "Lead Architect, Studio Luxe",
  },
  {
    id: 3,
    quote:
      "“From initial field measurements to final installation, the engineering rigour was impeccable. Our frameless shower enclosures look phenomenal.”",
    author: "ELENA RODRIGUEZ",
    role: "Custom Home Builder, Austin TX",
  },
];

export default function ReviewsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userRating, setUserRating] = useState(5);
  const [formData, setFormData] = useState({
    fullName: "",
    location: "",
    service: "Structural Glazing",
    review: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Auto-slide carousel every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FEATURED_REVIEWS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO & RATING BANNER (Figma specs: 1968x1005px outer, 1920x412px wrapper, px: 120px) */}
      <section className="relative w-full h-[900px] lg:h-[780px] flex items-center justify-center bg-[#F8F9FA] overflow-hidden px-4 sm:px-12 lg:px-[120px]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 filter blur-sm scale-105"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[2160px] lg:w-[1920px] min-h-[412px] mx-auto flex flex-col justify-center items-center text-center gap-[15px]">
          {/* Title (Figma: width 1377px, height 106px, Jost 700 67px / 105.6px, letter-spacing: -1.92px) */}
          <h1
            className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[67px] leading-tight lg:leading-[105.6px] tracking-[-1.92px] uppercase text-[#004AAD] text-center max-w-[1377px] mx-auto"
            style={{ width: "100%", maxWidth: "1377px" }}
          >
            TRUSTED BY HOMEOWNERS &amp; BUSINESSES
          </h1>

          {/* Subtitle Container (Figma: width 1008px, max-width 1008px, pb: 26.69px) */}
          <div className="w-full max-w-[1008px] pb-[26.69px] flex justify-center items-center">
            {/* Paragraph (Figma: width 827px, Montserrat Medium 500, 18px / 28.8px) */}
            <p className="font-['Montserrat'] font-medium text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[28.8px] text-gray-600 text-center max-w-[827px] mx-auto">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers
            </p>
          </div>

          {/* Floating Glass Rating Card (Figma: width 1045.83px, height 191.38px, padding: 48px, gap: 48px, background: #FFFFFFBF, border: 1.5px solid #34495E1A, box-shadow: 0 18px 36px #1A2B3C0D, 0 6px 18px #1A2B3C08, backdrop-filter: blur(24px)) */}
          <div
            className="w-full max-w-[1045.83px] lg:h-[191.38px] p-6 sm:p-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-[48px] rounded-none"
            style={{
              background: "rgba(255, 255, 255, 0.75)",
              border: "1.5px solid rgba(52, 73, 94, 0.1)",
              boxShadow:
                "0px 18px 36px 0px rgba(26, 43, 60, 0.08), 0px 6px 18px 0px rgba(26, 43, 60, 0.03)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            {/* 5 Stars */}
            <div className="flex items-center space-x-1.5 text-[#004AAD]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[#004AAD] stroke-[#004AAD]" />
              ))}
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block h-12 w-[1.5px] bg-[#34495E]/20" />

            {/* Rating Stat */}
            <div className="text-center">
              <span className="font-['Jost'] font-bold text-3xl sm:text-4xl text-gray-900 block leading-none">
                4.9/5.0
              </span>
              <span className="font-['Montserrat'] font-medium text-xs text-gray-500 uppercase tracking-widest block mt-2">
                AVERAGE CLIENT RATING
              </span>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block h-12 w-[1.5px] bg-[#34495E]/20" />

            {/* Total Reviews Stat */}
            <div className="text-center">
              <span className="font-['Jost'] font-bold text-3xl sm:text-4xl text-gray-900 block leading-none">
                500+
              </span>
              <span className="font-['Montserrat'] font-medium text-xs text-gray-500 uppercase tracking-widest block mt-2">
                TOTAL REVIEWS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TESTIMONIAL QUOTE CAROUSEL (Figma specs: 1515x630.55px outer, min-w: 1344px, px: 48px, gap: 34.8px, inner: 1419x433.18px, text: Montserrat 600 Italic 72px / 86.4px) */}
      <section className="w-full max-w-[1515px] min-w-[1344px] min-h-[630.55px] mx-auto py-12 lg:py-16 px-[48px] bg-white border-b border-gray-100 text-center flex flex-col justify-center items-center gap-[34.8px]">
        <div className="w-full max-w-[1419px] min-h-[433.18px] pb-[1.18px] mx-auto flex flex-col justify-center items-center space-y-6">
          <Quote className="w-16 h-16 text-[#004AAD] mx-auto opacity-80" />

          {/* Dynamic Review Carousel Item (Figma: width 1419px, height 432px, Montserrat 600 Italic 72px / 86.4px) */}
          <div className="w-full max-w-[1419px] min-h-[320px] flex flex-col justify-center items-center">
            <h2 className="font-['Montserrat'] font-semibold italic text-2xl sm:text-4xl lg:text-[72px] leading-tight lg:leading-[86.4px] text-gray-900 text-center max-w-[1419px] mx-auto transition-opacity duration-500">
              {FEATURED_REVIEWS[currentSlide].quote}
            </h2>

            <div className="space-y-1 pt-6">
              <span className="font-['Jost'] font-bold text-sm sm:text-base text-gray-900 uppercase tracking-widest block">
                {FEATURED_REVIEWS[currentSlide].author}
              </span>
              <span className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-500 block">
                {FEATURED_REVIEWS[currentSlide].role}
              </span>
            </div>
          </div>

          {/* Interactive Carousel Navigation Dots */}
          <div className="flex justify-center items-center space-x-3 pt-4">
            {FEATURED_REVIEWS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? "w-4 h-4 bg-[#004AAD]"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: KEY PERFORMANCE STATS BAR */}
      <section className="w-full py-12 sm:py-16 lg:py-[60px] px-4 sm:px-12 lg:px-[120px] bg-[#F3F3F3] border-b border-gray-200">
        <div className="w-full max-w-[1680px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[48px] text-center items-center">
            {/* Stat 1 */}
            <div className="space-y-2 text-center">
              <Counter target={4000} suffix="+" formatComma={true} />
              <span className="font-['Inter'] font-medium text-xs sm:text-sm lg:text-[14px] tracking-[2.5px] text-gray-400 uppercase block text-center whitespace-nowrap">
                PROJECTS COMPLETED
              </span>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2 text-center">
              <Counter target={20} suffix="+" formatComma={false} />
              <span className="font-['Inter'] font-medium text-xs sm:text-sm lg:text-[14px] tracking-[2.5px] text-gray-400 uppercase block text-center whitespace-nowrap">
                YEARS EXPERIENCE
              </span>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2 text-center">
              <Counter target={100} suffix="%" formatComma={false} />
              <span className="font-['Inter'] font-medium text-xs sm:text-sm lg:text-[14px] tracking-[2.5px] text-gray-400 uppercase block text-center whitespace-nowrap">
                HAPPY CUSTOMERS
              </span>
            </div>

            {/* Stat 4 */}
            <div className="space-y-2 text-center">
              <Counter target={45} suffix="%" formatComma={false} />
              <span className="font-['Inter'] font-medium text-xs sm:text-sm lg:text-[14px] tracking-[2.5px] text-gray-400 uppercase block text-center whitespace-nowrap">
                REPEAT CLIENTS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CINEMATIC PERSPECTIVES / VIDEO CASE STUDIES */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Header */}
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              CINEMATIC PERSPECTIVES
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when
            </p>
          </div>

          {/* 3 Video Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="relative w-full h-[260px] sm:h-[300px] rounded-none overflow-hidden group cursor-pointer shadow-md">
              <Image
                src="/Images/Hero-image-1.png"
                alt="The Sky Residence Case Study"
                fill
                className="object-cover object-center group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition flex flex-col justify-between p-6">
                <div className="flex justify-center items-center h-full">
                  <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[#004AAD] group-hover:text-white text-[#004AAD] flex items-center justify-center transition shadow-lg">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </div>
                </div>
                <div>
                  <span className="font-['Montserrat'] font-light text-[10px] tracking-widest text-white/80 uppercase block">
                    MODERN HIGH-RISE
                  </span>
                  <span className="font-['Jost'] font-bold text-base sm:text-lg text-white block">
                    The Sky Residence Case Study
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative w-full h-[260px] sm:h-[300px] rounded-none overflow-hidden group cursor-pointer shadow-md">
              <Image
                src="/Images/contact-glass-room.png"
                alt="Architectural Transparency"
                fill
                className="object-cover object-center group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition flex flex-col justify-between p-6">
                <div className="flex justify-center items-center h-full">
                  <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[#004AAD] group-hover:text-white text-[#004AAD] flex items-center justify-center transition shadow-lg">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </div>
                </div>
                <div>
                  <span className="font-['Montserrat'] font-light text-[10px] tracking-widest text-white/80 uppercase block">
                    STRUCTURAL WALLS
                  </span>
                  <span className="font-['Jost'] font-bold text-base sm:text-lg text-white block">
                    Architectural Transparency
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative w-full h-[260px] sm:h-[300px] rounded-none overflow-hidden group cursor-pointer shadow-md">
              <Image
                src="/Images/Hero-image-1.png"
                alt="Seamless Transitions"
                fill
                className="object-cover object-center group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition flex flex-col justify-between p-6">
                <div className="flex justify-center items-center h-full">
                  <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[#004AAD] group-hover:text-white text-[#004AAD] flex items-center justify-center transition shadow-lg">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </div>
                </div>
                <div>
                  <span className="font-['Montserrat'] font-light text-[10px] tracking-widest text-white/80 uppercase block">
                    INTERIOR GLASS
                  </span>
                  <span className="font-['Jost'] font-bold text-base sm:text-lg text-white block">
                    Seamless Transitions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: VOICES OF EXCELLENCE (REVIEWS GRID) */}
      <section className="py-16 lg:py-24 bg-[#F8F9FA] border-t border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Header Row: Title & Subtitle on Left, Google Reviews Card on Right */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
                VOICES OF EXCELLENCE
              </h2>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-500">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>

            {/* Google Reviews Floating Card */}
            <div className="bg-white p-4 sm:p-5 shadow-lg border border-gray-100 flex items-center space-x-4 shrink-0 cursor-pointer hover:shadow-xl transition">
              {/* Google G Logo SVG */}
              <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>

              <div className="space-y-1">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>
                <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 block">
                  Read Google Reviews
                </span>
              </div>

              <span className="text-gray-400 text-lg pl-2">→</span>
            </div>
          </div>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1 */}
            <div
              className="bg-white p-8 space-y-5 rounded-none border border-gray-100/80 flex flex-col justify-between"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="space-y-4">
                {/* User Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-200">
                    <Image
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
                      alt="Sarah Kensington"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Jost'] font-bold text-base text-gray-900 leading-tight">
                      Sarah Kensington
                    </h3>
                    <span className="font-['Montserrat'] font-medium text-[10px] tracking-wider text-gray-400 uppercase block mt-0.5">
                      BEVERLY HILLS, CA
                    </span>
                  </div>
                </div>

                {/* 5 Stars */}
                <div className="flex space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Service Label */}
                <h4 className="font-['Jost'] font-semibold text-xs tracking-wider text-[#004AAD] uppercase">
                  SERVICE: STRUCTURAL GLAZING
                </h4>

                {/* Review Text */}
                <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="bg-white p-8 space-y-5 rounded-none border border-gray-100/80 flex flex-col justify-between"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="space-y-4">
                {/* User Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-200">
                    <Image
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
                      alt="Marcus Thorne"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Jost'] font-bold text-base text-gray-900 leading-tight">
                      Marcus Thorne
                    </h3>
                    <span className="font-['Montserrat'] font-medium text-[10px] tracking-wider text-gray-400 uppercase block mt-0.5">
                      ASPEN, CO
                    </span>
                  </div>
                </div>

                {/* 5 Stars */}
                <div className="flex space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Service Label */}
                <h4 className="font-['Jost'] font-semibold text-xs tracking-wider text-[#004AAD] uppercase">
                  SERVICE: TRIPLE-PANE INSULATED GLASS
                </h4>

                {/* Review Text */}
                <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="bg-white p-8 space-y-5 rounded-none border border-gray-100/80 flex flex-col justify-between"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="space-y-4">
                {/* User Info */}
                <div className="flex items-center space-x-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-200">
                    <Image
                      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
                      alt="Elena Rodriguez"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Jost'] font-bold text-base text-gray-900 leading-tight">
                      Elena Rodriguez
                    </h3>
                    <span className="font-['Montserrat'] font-medium text-[10px] tracking-wider text-gray-400 uppercase block mt-0.5">
                      MIAMI, FL
                    </span>
                  </div>
                </div>

                {/* 5 Stars */}
                <div className="flex space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>

                {/* Service Label */}
                <h4 className="font-['Jost'] font-semibold text-xs tracking-wider text-[#004AAD] uppercase">
                  SERVICE: FRAMELESS GLASS WALLS
                </h4>

                {/* Review Text */}
                <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Centered Solid Blue Load More Button */}
          <div className="text-center pt-4">
            <button className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider transition shadow-md inline-block">
              Load More Reviews
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHARE YOUR EXPERIENCE FORM (Figma specs: inner: 1680x961.5px, pt: 2px, pb: 8px, gap: 144px, content: 768x425.88px, gap: 17px, form: 768x951.5px, p: 60px, bg: #FFFFFFBF, border: 1.5px #34495E1A, blur: 24px) */}
      <section className="w-full min-h-[961.5px] pt-[2px] pb-[8px] px-4 sm:px-12 lg:px-[120px] bg-[#FAFAFA] border-t border-gray-200 flex items-center">
        <div className="w-full max-w-[2160px] xl:w-[1680px] min-h-[961.5px] mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-[144px]">
          {/* Left Content Column (768px width, 425.88px height, 17px gap) */}
          <div className="w-full max-w-[768px] min-h-[425.88px] flex flex-col justify-center gap-[17px]">
            <div className="space-y-4">
              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight uppercase text-[#004AAD]">
                SHARE YOUR EXPERIENCE
              </h2>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
              </p>
            </div>

            {/* 2 Circular Badge Points */}
            <div className="space-y-5 pt-2">
              {/* Badge 1 */}
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF2FF] flex items-center justify-center text-[#004AAD] shrink-0">
                  <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="font-['Jost'] font-bold text-sm sm:text-base text-gray-800">
                  Verified client submissions only
                </span>
              </div>

              {/* Badge 2 */}
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-[#EAF2FF] flex items-center justify-center text-[#004AAD] shrink-0">
                  <Camera className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="font-['Jost'] font-bold text-sm sm:text-base text-gray-800">
                  Opportunity to feature your project
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Card (768px width, 951.5px height, 60px padding, #FFFFFFBF bg, 1.5px border, 24px blur) */}
          <div
            className="w-full max-w-[768px] min-h-[751.5px] p-6 sm:p-[60px] bg-[#FFFFFFBF] border-[1.5px] border-[#34495E1A] backdrop-blur-[24px] rounded-none flex flex-col justify-center"
            style={{
              boxShadow:
                "0px 18px 36px 0px rgba(26, 43, 60, 0.05), 0px 6px 18px 0px rgba(26, 43, 60, 0.03)",
            }}
          >
              {submitted ? (
                <div className="p-8 text-center space-y-3 bg-emerald-50 border border-emerald-200">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-['Jost'] font-bold text-xl uppercase text-emerald-900">
                    Thank You For Your Review!
                  </h3>
                  <p className="font-['Montserrat'] text-xs text-emerald-700">
                    Your feedback has been submitted successfully and will be published after verification.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Row 1: Full Name & Project Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-gray-500 uppercase block tracking-wider">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full bg-[#F8F9FA] border border-transparent text-sm p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-gray-500 uppercase block tracking-wider">
                        PROJECT LOCATION
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="City, State"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="w-full bg-[#F8F9FA] border border-transparent text-sm p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition"
                      />
                    </div>
                  </div>

                  {/* Row 2: Service Provided Dropdown */}
                  <div className="space-y-2">
                    <label className="font-['Montserrat'] font-semibold text-[11px] text-gray-500 uppercase block tracking-wider">
                      SERVICE PROVIDED
                    </label>
                    <div className="relative">
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full bg-[#F8F9FA] border border-transparent text-sm p-4 pr-10 text-gray-800 appearance-none focus:outline-none focus:bg-white focus:border-[#004AAD] transition cursor-pointer"
                      >
                        <option value="Structural Glazing">Structural Glazing</option>
                        <option value="Triple-Pane Insulated Glass">Triple-Pane Insulated Glass</option>
                        <option value="Frameless Glass Walls">Frameless Glass Walls</option>
                        <option value="Glass Steps & Flooring">Glass Steps & Flooring</option>
                        <option value="Custom Shower Enclosures">Custom Shower Enclosures</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Row 3: Rating Star Picker */}
                  <div className="space-y-2">
                    <label className="font-['Montserrat'] font-semibold text-[11px] text-gray-500 uppercase block tracking-wider">
                      RATING
                    </label>
                    <div className="flex items-center space-x-2 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setUserRating(star)}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-5 h-5 transition ${
                              star <= userRating
                                ? "fill-[#004AAD] text-[#004AAD]"
                                : "text-[#004AAD] fill-none stroke-[1.5]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Row 4: Your Review Textarea */}
                  <div className="space-y-2">
                    <label className="font-['Montserrat'] font-semibold text-[11px] text-gray-500 uppercase block tracking-wider">
                      YOUR REVIEW
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Describe your experience with our team and products..."
                      value={formData.review}
                      onChange={(e) =>
                        setFormData({ ...formData, review: e.target.value })
                      }
                      className="w-full bg-[#F8F9FA] border border-transparent text-sm p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-sm tracking-wider uppercase transition shadow-md block text-center"
                  >
                    Submit Reviews
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
    </div>
  );
}
