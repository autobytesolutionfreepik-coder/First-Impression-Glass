"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Play,
  CheckCircle2,
  Camera,
  ChevronRight,
} from "lucide-react";

const GLASS_SHADOW =
  "0px 28.8px 57.6px 0px rgba(26, 43, 60, 0.04), 0px 14.4px 28.8px 0px rgba(26, 43, 60, 0.05), 0px 4.8px 14.4px 0px rgba(26, 43, 60, 0.03)";

// Client-side animated counter component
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
    <span className="font-['Jost'] font-bold text-4xl sm:text-5xl lg:text-[56px] leading-tight text-gray-900 block">
      {formatted}
      {suffix}
    </span>
  );
}

export default function ReviewsPage() {
  const [userRating, setUserRating] = useState(5);
  const [formData, setFormData] = useState({
    fullName: "",
    location: "",
    service: "Structural Glazing",
    review: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO & RATING HIGHLIGHT BANNER (Figma Screenshot 1 Top) */}
      <section className="relative w-full py-20 lg:py-28 bg-[#F8F9FA] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 filter blur-sm"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-8">
          <div className="space-y-3">
            <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[52px] leading-tight uppercase text-[#004AAD] tracking-wide">
              TRUSTED BY HOMEOWNERS & BUSINESSES
            </h1>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600 max-w-xl mx-auto">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers
            </p>
          </div>

          {/* Floating White Rating Box */}
          <div className="max-w-xl mx-auto bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-none shadow-xl border border-gray-200/80 flex items-center justify-around">
            {/* 5 Stars */}
            <div className="flex items-center space-x-1 text-[#004AAD]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#004AAD] stroke-[#004AAD]" />
              ))}
            </div>

            {/* Vertical Divider */}
            <div className="h-10 w-[1px] bg-gray-200" />

            {/* Rating Stat */}
            <div className="text-center">
              <span className="font-['Jost'] font-bold text-2xl sm:text-3xl text-gray-900 block leading-none">
                4.9/5.0
              </span>
              <span className="font-['Montserrat'] font-medium text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest block mt-1">
                AVERAGE CLIENT RATING
              </span>
            </div>

            {/* Vertical Divider */}
            <div className="h-10 w-[1px] bg-gray-200" />

            {/* Total Reviews Stat */}
            <div className="text-center">
              <span className="font-['Jost'] font-bold text-2xl sm:text-3xl text-gray-900 block leading-none">
                500+
              </span>
              <span className="font-['Montserrat'] font-medium text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest block mt-1">
                TOTAL REVIEWS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERO TESTIMONIAL QUOTE CAROUSEL (Figma Screenshot 1 Bottom) */}
      <section className="py-16 lg:py-24 bg-white border-b border-gray-100 text-center">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
          <span className="font-serif text-5xl sm:text-6xl text-[#004AAD] block leading-none select-none">
            &ldquo;&ldquo;
          </span>
          <h2 className="font-['Montserrat'] font-bold italic text-2xl sm:text-3xl lg:text-[34px] leading-relaxed text-gray-900">
            &ldquo;The structural glazing transformed our oceanfront property. The precision and clarity of the glass exceed everything we&apos;ve seen in high-end developments.&rdquo;
          </h2>

          <div className="space-y-1 pt-2">
            <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 uppercase tracking-widest block">
              JULIANNE VANDERCAMP
            </span>
            <span className="font-['Montserrat'] font-normal text-xs text-gray-500 block">
              Private Estate, Malibu CA
            </span>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center items-center space-x-2.5 pt-6">
            <span className="w-3 h-3 rounded-full bg-gray-900 inline-block cursor-pointer" />
            <span className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 inline-block cursor-pointer transition" />
            <span className="w-3 h-3 rounded-full bg-gray-300 hover:bg-gray-400 inline-block cursor-pointer transition" />
          </div>
        </div>
      </section>

      {/* SECTION 3: KEY PERFORMANCE STATS BAR (Figma Screenshot 2 Top) */}
      <section className="py-12 sm:py-16 bg-[#F3F3F3] border-b border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {/* Stat 1 */}
            <div className="space-y-1">
              <Counter target={4000} suffix="+" formatComma={true} />
              <span className="font-['Montserrat'] font-medium text-xs sm:text-sm tracking-[2px] text-gray-500 uppercase block">
                PROJECTS COMPLETED
              </span>
            </div>

            {/* Stat 2 */}
            <div className="space-y-1">
              <Counter target={20} suffix="+" formatComma={false} />
              <span className="font-['Montserrat'] font-medium text-xs sm:text-sm tracking-[2px] text-gray-500 uppercase block">
                YEARS EXPERIENCE
              </span>
            </div>

            {/* Stat 3 */}
            <div className="space-y-1">
              <Counter target={100} suffix="%" formatComma={false} />
              <span className="font-['Montserrat'] font-medium text-xs sm:text-sm tracking-[2px] text-gray-500 uppercase block">
                HAPPY CUSTOMERS
              </span>
            </div>

            {/* Stat 4 */}
            <div className="space-y-1">
              <Counter target={45} suffix="%" formatComma={false} />
              <span className="font-['Montserrat'] font-medium text-xs sm:text-sm tracking-[2px] text-gray-500 uppercase block">
                REPEAT CLIENTS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CINEMATIC PERSPECTIVES / VIDEO CASE STUDIES (Figma Screenshot 2 Middle) */}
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
            <div className="relative w-full h-[240px] sm:h-[260px] rounded-sm overflow-hidden group cursor-pointer shadow-md">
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
            <div className="relative w-full h-[240px] sm:h-[260px] rounded-sm overflow-hidden group cursor-pointer shadow-md">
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
                    CORPORATE HEADQUARTERS
                  </span>
                  <span className="font-['Jost'] font-bold text-base sm:text-lg text-white block">
                    Architectural Transparency
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative w-full h-[240px] sm:h-[260px] rounded-sm overflow-hidden group cursor-pointer shadow-md">
              <Image
                src="/Images/Hero-image-2.png"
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
                    LAKESIDE RETREAT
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

      {/* SECTION 5: VOICES OF EXCELLENCE / CLIENT REVIEWS GRID (Figma Screenshot 2 Bottom) */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3]">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
                VOICES OF EXCELLENCE
              </h2>
              <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
            </div>

            {/* Read Google Reviews Box */}
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-gray-200 px-6 py-3.5 rounded-none shadow-sm flex items-center space-x-3 hover:shadow-md transition shrink-0"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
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
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 uppercase">
                Read Google Reviews
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </a>
          </div>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Review 1 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 p-8 space-y-4 rounded-none transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 relative shrink-0">
                  <Image
                    src="/Images/Hero-image-3.png"
                    alt="Sarah Kensington"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div>
                  <h4 className="font-['Jost'] font-bold text-base text-gray-900 leading-snug">
                    Sarah Kensington
                  </h4>
                  <span className="font-['Montserrat'] text-[10px] text-gray-500 uppercase tracking-wider block">
                    BEVERLY HILLS, CA
                  </span>
                </div>
              </div>

              <div className="flex text-amber-400 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>

              <span className="font-['Jost'] font-bold text-xs text-[#004AAD] uppercase tracking-wider block">
                SERVICE: STRUCTURAL GLAZING
              </span>

              <p className="font-['Inter'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
              </p>
            </div>

            {/* Review 2 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 p-8 space-y-4 rounded-none transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 relative shrink-0">
                  <Image
                    src="/Images/Hero-image-1.png"
                    alt="Marcus Thorne"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div>
                  <h4 className="font-['Jost'] font-bold text-base text-gray-900 leading-snug">
                    Marcus Thorne
                  </h4>
                  <span className="font-['Montserrat'] text-[10px] text-gray-500 uppercase tracking-wider block">
                    ASPEN, CO
                  </span>
                </div>
              </div>

              <div className="flex text-amber-400 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>

              <span className="font-['Jost'] font-bold text-xs text-[#004AAD] uppercase tracking-wider block">
                SERVICE: TRIPLE-PANE INSULATED GLASS
              </span>

              <p className="font-['Inter'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
              </p>
            </div>

            {/* Review 3 */}
            <div
              className="bg-[#F3F3F3] backdrop-blur-[19.2px] border border-black/10 p-8 space-y-4 rounded-none transition hover:-translate-y-1"
              style={{ boxShadow: GLASS_SHADOW }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 relative shrink-0">
                  <Image
                    src="/Images/contact-glass-room.png"
                    alt="Elena Rodriguez"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div>
                  <h4 className="font-['Jost'] font-bold text-base text-gray-900 leading-snug">
                    Elena Rodriguez
                  </h4>
                  <span className="font-['Montserrat'] text-[10px] text-gray-500 uppercase tracking-wider block">
                    MIAMI, FL
                  </span>
                </div>
              </div>

              <div className="flex text-amber-400 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>

              <span className="font-['Jost'] font-bold text-xs text-[#004AAD] uppercase tracking-wider block">
                SERVICE: FRAMELESS GLASS WALLS
              </span>

              <p className="font-['Inter'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed">
                &ldquo;Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset&apos;s popularised thanks to these sheets and more recently with desktop publishing&rdquo;
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <button className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm uppercase tracking-wider transition shadow-md">
              Load More Reviews
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHARE YOUR EXPERIENCE / REVIEW FORM (Figma Screenshot 3 Top) */}
      <section className="py-16 lg:py-24 bg-white border-t border-gray-100">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD]">
              SHARE YOUR EXPERIENCE
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-[15px] leading-relaxed text-gray-600">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#004AAD]/10 flex items-center justify-center text-[#004AAD] shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="font-['Montserrat'] font-medium text-xs sm:text-sm text-gray-800">
                  Verified client submissions only
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-[#004AAD]/10 flex items-center justify-center text-[#004AAD] shrink-0">
                  <Camera className="w-5 h-5" />
                </div>
                <span className="font-['Montserrat'] font-medium text-xs sm:text-sm text-gray-800">
                  Opportunity to feature your project
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Review Submission Form Card */}
          <div className="w-full lg:w-1/2 bg-white p-8 sm:p-10 rounded-none shadow-xl border border-gray-200/80 space-y-5">
            {submitted ? (
              <div className="p-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#004AAD] mx-auto" />
                <h3 className="font-['Jost'] font-bold text-xl uppercase text-gray-900">
                  Thank You for Your Feedback!
                </h3>
                <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600">
                  Your review has been submitted successfully and is pending verification.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-['Montserrat'] font-light text-[10px] text-gray-500 uppercase block tracking-wider">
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
                      className="w-full bg-[#F9F9F9] border border-gray-200 text-sm p-3.5 focus:outline-none focus:border-[#004AAD] transition"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-['Montserrat'] font-light text-[10px] text-gray-500 uppercase block tracking-wider">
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
                      className="w-full bg-[#F9F9F9] border border-gray-200 text-sm p-3.5 focus:outline-none focus:border-[#004AAD] transition"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-['Montserrat'] font-light text-[10px] text-gray-500 uppercase block tracking-wider">
                    SERVICE PROVIDED
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full bg-[#F9F9F9] border border-gray-200 text-sm p-3.5 focus:outline-none focus:border-[#004AAD] transition"
                  >
                    <option value="Structural Glazing">Structural Glazing</option>
                    <option value="Glass Blocks">Glass Blocks</option>
                    <option value="Glass Block Windows">Glass Block Windows</option>
                    <option value="Frameless Shower Enclosures">Frameless Shower Enclosures</option>
                    <option value="Glass Stairs & Flooring">Glass Stairs & Flooring</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-['Montserrat'] font-light text-[10px] text-gray-500 uppercase block tracking-wider">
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
                          className={`w-5 h-5 ${
                            star <= userRating
                              ? "fill-[#004AAD] stroke-[#004AAD]"
                              : "stroke-gray-300 fill-none"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-['Montserrat'] font-light text-[10px] text-gray-500 uppercase block tracking-wider">
                    YOUR REVIEW
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your experience with our team and products..."
                    value={formData.review}
                    onChange={(e) =>
                      setFormData({ ...formData, review: e.target.value })
                    }
                    className="w-full bg-[#F9F9F9] border border-gray-200 text-sm p-3.5 focus:outline-none focus:border-[#004AAD] transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-sm tracking-wider uppercase transition shadow-md"
                >
                  Submit Reviews
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA BANNER (Figma Screenshot 3 Bottom) */}
      <section className="py-20 lg:py-28 bg-[#F3F3F3] border-t border-gray-200 text-center">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight uppercase text-[#004AAD] max-w-4xl mx-auto">
            READY TO TRANSFORM YOUR SPACE?
          </h2>
          <p className="font-['Montserrat'] font-normal text-xs sm:text-sm lg:text-base leading-relaxed text-gray-600 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
          </p>

          <div className="pt-4">
            <Link
              href="/estimate"
              className="px-10 py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-lg inline-block"
            >
              Request Your Estimate
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
