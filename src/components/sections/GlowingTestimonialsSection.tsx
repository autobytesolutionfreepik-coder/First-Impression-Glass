"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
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
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const TESTIMONIALS = [
  {
    id: 1,
    name: "Juan Jose Hernandez",
    avatar: "J",
    avatarBg: "bg-[#8B5E3C]",
    time: "9 months ago",
    rating: 5,
    text: "Left a 5-star rating. Excellent!",
    platform: "google",
  },
  {
    id: 2,
    name: "J M",
    avatar: "JM",
    avatarBg: "bg-[#2D3748]",
    time: "1 year ago",
    rating: 5,
    text: "Hunter was super useful. Thank you sir",
    platform: "google",
  },
  {
    id: 3,
    name: "Alessandro Rodrigues",
    avatar: "A",
    avatarBg: "bg-[#4A5568]",
    time: "2 years ago",
    rating: 5,
    text: "Very good selection on stock 👍",
    platform: "google",
  },
  {
    id: 4,
    name: "Michael R.",
    avatar: "M",
    avatarBg: "bg-[#1A365D]",
    time: "3 months ago",
    rating: 5,
    text: "Outstanding service and top quality glass blocks for our bathroom remodel!",
    platform: "facebook",
  },
];

export function GlowingTestimonialsSection() {
  const [activeTab, setActiveTab] = useState<"all" | "google" | "facebook">("all");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredTestimonials = TESTIMONIALS.filter((item) => {
    if (activeTab === "google") return item.platform === "google";
    if (activeTab === "facebook") return item.platform === "facebook";
    return true;
  });

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  return (
    <section className="relative w-full min-h-[704px] py-16 md:py-10 bg-black text-white overflow-hidden select-text shadow-[10px_3px_11px_0px_rgba(0,0,0,0.25)] mt-16">
      {/* Background Image testimonials.png with backdrop-filter blur(4px) */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-100 filter blur-[2px]"
        style={{ backgroundImage: `url('/Images/testimonials.png')` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/65 backdrop-blur-[0px]" />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-8">
        {/* Top Header with 5 White Stars */}
        <div className="text-center mb-8">
          <div className="flex justify-center space-x-1.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-white text-white" />
            ))}
          </div>
          <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl lg:text-[40px] leading-tight tracking-wide text-white uppercase">
            GLOWING CUSTOMER TESTIMONIALS
          </h2>
        </div>

        {/* Top Header Card Box (Width 1310.54px, Height 186.81px, Left 305.96px) */}
        <div className="w-full lg:w-[1310px] max-w-[1310px] lg:h-[186.8px] mx-auto bg-white text-gray-900 shadow-xl rounded-sm border border-[#1111111A] p-6 flex flex-col justify-between mb-7">
          {/* Top Row: Navigation Tabs */}
          <div className="flex items-center space-x-8 border-b border-gray-200 pb-3">
            <button
              onClick={() => setActiveTab("all")}
              className={`text-sm sm:text-base font-semibold pb-2 transition relative ${
                activeTab === "all"
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              All Reviews
            </button>
            <button
              onClick={() => setActiveTab("google")}
              className={`flex items-center space-x-2 text-sm sm:text-base font-semibold pb-2 transition relative ${
                activeTab === "google"
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <GoogleIcon className="w-5 h-5" />
              <span>Google</span>
            </button>
            <button
              onClick={() => setActiveTab("facebook")}
              className={`flex items-center space-x-2 text-sm sm:text-base font-semibold pb-2 transition relative ${
                activeTab === "facebook"
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              <FacebookIcon className="w-5 h-5" />
              <span>Facebook</span>
            </button>
          </div>

          {/* Bottom Row: 13 reviews + Write a Review Button */}
          <div className="flex items-center justify-between pt-3">
            <span className="text-sm text-gray-400 font-normal">
              13 reviews
            </span>
            <a
              href="/contact"
              className="px-8 py-3 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm tracking-wider uppercase transition shadow-md"
            >
              Write a Review
            </a>
          </div>
        </div>

        {/* Bottom Review Cards Container (Width 1310.54px, Height 250.98px, Left 305.96px) */}
        <div className="w-full lg:w-[1310px] max-w-[1310px] mx-auto relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition shadow-2xl border border-white/20"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center transition shadow-2xl border border-white/20"
            aria-label="Next review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {filteredTestimonials.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-sm border border-gray-200/80 shadow-lg flex flex-col justify-between lg:h-[251px]"
              >
                <div>
                  {/* Header Profile Info */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-full ${item.avatarBg} text-white font-bold flex items-center justify-center text-base shadow-inner`}
                      >
                        {item.avatar}
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm border border-gray-100">
                        {item.platform === "facebook" ? (
                          <FacebookIcon className="w-4 h-4" />
                        ) : (
                          <GoogleIcon className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="text-base font-bold text-gray-900 leading-tight">
                          {item.name}
                        </h4>
                        <CheckCircle2 className="w-4 h-4 text-[#1877F2] fill-[#1877F2] text-white" />
                      </div>
                      <p className="text-xs text-gray-400 font-normal">{item.time}</p>
                    </div>
                  </div>

                  {/* 5 Rating Stars */}
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Content Text */}
                  <p className="text-sm text-gray-700 leading-relaxed font-normal">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
