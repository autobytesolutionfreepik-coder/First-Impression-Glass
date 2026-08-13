"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, Phone } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80",
    badge: "SEVES GLASS BLOCK DISTRIBUTOR",
    title: "COMMERCIAL AND RESIDENTIAL GLASS BLOCK SOLUTIONS",
    subtitle: "RESIDENTIAL GLASS BLOCKS WORK · RED OAK, TX",
    buttonText: "Get Started",
    buttonLink: "/estimate",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80",
    badge: "SEVES GLASS BLOCK DISTRIBUTOR",
    title: "CUSTOM ARCHITECTURAL GLASS BLOCK WINDOWS",
    subtitle: "COMMERCIAL GLASS INSTALLATIONS · DALLAS, TX",
    buttonText: "Get Started",
    buttonLink: "/estimate",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=2000&q=80",
    badge: "SEVES GLASS BLOCK DISTRIBUTOR",
    title: "BESPOKE GLASS BLOCK SHOWER & PARTITION WALLS",
    subtitle: "CUSTOM RESIDENTIAL GLAZING · AUSTIN, TX",
    buttonText: "Get Started",
    buttonLink: "/estimate",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=2000&q=80",
    badge: "SEVES GLASS BLOCK DISTRIBUTOR",
    title: "PREMIUM STRUCTURAL GLASS BLOCK INSTALLATIONS",
    subtitle: "LUXURY ARCHITECTURAL GLAZING · HOUSTON, TX",
    buttonText: "Get Started",
    buttonLink: "/estimate",
  },
];

export function HeroSliderSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const active = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[85vh] min-h-[620px] max-h-[880px] bg-black text-white overflow-hidden select-text">
      {/* Background Clean Slider Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={active.image}
            alt={active.title}
            className="w-full h-full object-cover filter brightness-[0.65]"
          />
          {/* Subtle gradient overlay to enhance text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Top Left Real Transparent Glassmorphism Badge */}
      <div className="absolute top-8 left-6 sm:left-12 lg:left-16 z-20 pointer-events-auto">
        <div className="px-6 py-2.5 bg-black/30 backdrop-blur-md border border-white/40 text-xs sm:text-sm font-bold tracking-[0.18em] text-white uppercase rounded-none shadow-xl inline-block select-text">
          {active.badge}
        </div>
      </div>

      {/* Center Real HTML Selectable Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 sm:px-8 max-w-6xl mx-auto space-y-6">
        <motion.h1
          key={`title-${active.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-['Jost'] text-3xl sm:text-5xl lg:text-[67px] font-bold tracking-normal text-white uppercase leading-tight sm:leading-[75px] max-w-5xl text-center drop-shadow-lg select-text"
        >
          {active.title}
        </motion.h1>

        <motion.p
          key={`sub-${active.id}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-['Jost'] text-sm sm:text-xl lg:text-[24px] font-medium tracking-normal text-white/95 uppercase leading-normal sm:leading-[36px] max-w-3xl text-center drop-shadow select-text"
        >
          {active.subtitle}
        </motion.p>

        <motion.div
          key={`btn-${active.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-3"
        >
          <Link
            href={active.buttonLink}
            className="inline-block px-10 py-3.5 bg-[#0055b8] hover:bg-[#004294] text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 shadow-xl hover:shadow-2xl rounded-xs active:scale-95 cursor-pointer"
          >
            {active.buttonText}
          </Link>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white transition backdrop-blur-sm border border-white/20 cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white transition backdrop-blur-sm border border-white/20 cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2.5">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === idx ? "w-8 bg-[#0055b8]" : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Floating Action Icons */}
      <div className="fixed right-5 bottom-24 z-50 flex flex-col space-y-3">
        <a
          href="/contact"
          aria-label="Live Chat"
          className="w-11 h-11 rounded-full bg-[#0B84FE] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition duration-200 border border-white/20"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
        </a>
        <a
          href="https://wa.me/19722437343"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Contact"
          className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition duration-200 border border-white/20"
        >
          <Phone className="w-5 h-5 fill-white" />
        </a>
      </div>
    </section>
  );
}
