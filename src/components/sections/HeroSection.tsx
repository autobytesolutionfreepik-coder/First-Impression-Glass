"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Sparkles, Phone, Calculator } from "lucide-react";
import { Container } from "../layout/Container";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-brand-slate text-brand-sand overflow-hidden py-20">
      {/* Background Architectural Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Architectural Glass Block Wall Design"
          className="w-full h-full object-cover opacity-25 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-slate via-brand-slate/80 to-transparent" />
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-champagne/15 border border-brand-champagne/40 text-brand-champagne text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Texas Premier Structural Glazing Studio</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-brand-sand">
              Crafting Light into <br />
              <span className="gold-gradient-text">Architectural Artistry</span>
            </h1>

            <p className="text-sm sm:text-base text-brand-sand/80 max-w-xl leading-relaxed font-light">
              Engineering high-performance glass block structures, frameless spa enclosures, and acoustic architectural glass walls for Texas modern residences and landmark commercial developments.
            </p>

            {/* Direct CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <Link
                href="/estimate"
                className="px-7 py-4 rounded-xl bg-brand-champagne text-brand-slate font-bold text-sm hover:bg-brand-champagne-light transition duration-200 shadow-xl flex items-center justify-center space-x-2 group border border-brand-champagne-light"
              >
                <Calculator className="w-4 h-4 text-brand-slate" />
                <span>Get Instant Estimate</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>

              <Link
                href="/contact"
                className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-brand-sand font-semibold text-sm transition duration-200 backdrop-blur-md border border-white/20 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-brand-champagne" />
                <span>Book On-Site Survey</span>
              </Link>
            </div>

            {/* Key Value Pill Indicators */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-brand-sand/75">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-champagne" />
                <span>15-Year Structural Guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-brand-champagne" />
                <span>Licensed Master Glaziers</span>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Glass Overlay Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="glass-card-dark rounded-2xl p-6 sm:p-8 space-y-6 border border-brand-champagne/40 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-champagne">
                    Featured Craftsmanship
                  </span>
                  <h3 className="font-serif text-lg font-bold text-brand-sand">
                    Glass Block Engineering
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded bg-brand-champagne/20 text-brand-champagne text-[11px] font-mono font-semibold">
                  R-Value 3.2
                </span>
              </div>

              <div className="aspect-[4/3] rounded-xl overflow-hidden relative border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                  alt="Glass Block Interior Facade"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-slate via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-xs text-brand-sand">
                  <p className="font-semibold">Wave Clear Privacy Panel</p>
                  <p className="text-[10px] text-brand-sand/70">Westlake Hills Residence • Austin, TX</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-brand-champagne font-mono font-bold block text-sm">38-42 STC</span>
                  <span className="text-brand-sand/70 text-[10px]">Acoustic Dampening</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-brand-champagne font-mono font-bold block text-sm">85% Light</span>
                  <span className="text-brand-sand/70 text-[10px]">Natural Transmission</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
