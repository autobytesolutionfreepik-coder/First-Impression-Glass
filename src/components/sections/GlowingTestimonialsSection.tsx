"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Juan Jose Hernandez",
    avatar: "J",
    avatarBg: "bg-amber-700",
    time: "9 months ago",
    rating: 5,
    text: "Left a 5-star rating. Excellent!",
    platform: "google",
  },
  {
    id: 2,
    name: "J M",
    avatar: "JM",
    avatarBg: "bg-emerald-700",
    time: "1 year ago",
    rating: 5,
    text: "Hunter was super useful. Thank you sir",
    platform: "google",
  },
  {
    id: 3,
    name: "Alessandro Rodrigues",
    avatar: "A",
    avatarBg: "bg-blue-700",
    time: "2 years ago",
    rating: 5,
    text: "Very good selection on stock 👍",
    platform: "google",
  },
  {
    id: 4,
    name: "Michael R.",
    avatar: "M",
    avatarBg: "bg-indigo-700",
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
    <section className="relative py-16 md:py-20 bg-gray-950 text-white overflow-hidden">
      {/* Dark Pattern Glass Texture Overlay */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 blur-xs"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900/90 to-gray-950" />

      <Container className="relative z-10">
        {/* Top Header with 5 Stars */}
        <div className="text-center mb-10">
          <div className="flex justify-center space-x-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase">
            GLOWING CUSTOMER TESTIMONIALS
          </h2>
        </div>

        {/* Floating White Review Container (Figma Screenshot 4) */}
        <div className="bg-white text-gray-900 rounded-lg shadow-2xl overflow-hidden max-w-5xl mx-auto border border-gray-100">
          {/* Header Bar with Tabs & Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-4">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setActiveTab("all")}
                className={`text-sm font-semibold pb-1 transition relative ${
                  activeTab === "all"
                    ? "text-[#0055b8] border-b-2 border-[#0055b8]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                All Reviews
              </button>
              <button
                onClick={() => setActiveTab("google")}
                className={`flex items-center space-x-1.5 text-sm font-semibold pb-1 transition relative ${
                  activeTab === "google"
                    ? "text-[#0055b8] border-b-2 border-[#0055b8]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <span className="text-red-500 font-bold">G</span>
                <span>Google</span>
              </button>
              <button
                onClick={() => setActiveTab("facebook")}
                className={`flex items-center space-x-1.5 text-sm font-semibold pb-1 transition relative ${
                  activeTab === "facebook"
                    ? "text-[#0055b8] border-b-2 border-[#0055b8]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <span className="text-blue-600 font-bold">f</span>
                <span>Facebook</span>
              </button>
            </div>

            <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-gray-500 font-medium">
                {filteredTestimonials.length} reviews
              </span>
              <a
                href="/reviews"
                className="px-5 py-2 rounded bg-[#0055b8] text-white font-medium text-xs hover:bg-[#004294] transition shadow-sm"
              >
                Write a Review
              </a>
            </div>
          </div>

          {/* Cards Carousel Container */}
          <div className="relative p-6 sm:p-8 bg-gray-50/50">
            {/* Nav Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition opacity-80 hover:opacity-100"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition opacity-80 hover:opacity-100"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Testimonials Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredTestimonials.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {/* Header profile info */}
                    <div className="flex items-center space-x-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-full ${item.avatarBg} text-white font-bold flex items-center justify-center text-sm shadow-inner relative`}
                      >
                        {item.avatar}
                        <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow">
                          <span className="text-[10px] text-red-500 font-bold leading-none block">G</span>
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-1">
                          <h4 className="text-sm font-bold text-gray-900 leading-tight">
                            {item.name}
                          </h4>
                          <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500 text-white" />
                        </div>
                        <p className="text-[11px] text-gray-400">{item.time}</p>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center space-x-1 mb-3">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Content text */}
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
