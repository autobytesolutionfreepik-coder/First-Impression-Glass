"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, Award } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { reviewsData } from "@/data/reviews";
import { siteConfig } from "@/lib/site-config";

export function TestimonialSlider() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % reviewsData.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  const current = reviewsData[activeIdx];

  return (
    <Section dark padded className="relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-champagne/10 blur-[120px] rounded-full pointer-events-none" />

      <Container className="relative z-10 space-y-16">
        {/* Scroll Count-Up Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl glass-card-dark border border-brand-champagne/30 text-center">
          {siteConfig.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text">
                {stat.value}
              </span>
              <span className="text-xs text-brand-sand/70 block uppercase tracking-wider font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center space-x-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            ))}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-sand">
            Trusted by Texas Architects & Homeowners
          </h2>
          <p className="text-xs sm:text-sm text-brand-sand/75">
            Real feedback from verified residential build projects and commercial glass developments.
          </p>
        </div>

        {/* Main Testimonial Slider Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card-dark rounded-2xl p-8 sm:p-12 border border-brand-champagne/30 shadow-2xl relative">
            <Quote className="w-12 h-12 text-brand-champagne/20 absolute top-6 right-6" />

            <div className="space-y-6">
              <p className="font-serif text-lg sm:text-2xl text-brand-sand italic leading-relaxed">
                &ldquo;{current.comment}&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-6 border-t border-white/10 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-full bg-brand-champagne/20 text-brand-champagne font-bold text-base flex items-center justify-center border border-brand-champagne/40">
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-serif font-bold text-base text-brand-sand">
                        {current.name}
                      </h4>
                      {current.verified && (
                        <span className="flex items-center text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Verified Client
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-brand-sand/70">
                      {current.role} • {current.location}
                    </p>
                  </div>
                </div>

                {/* Slider Buttons */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={prevTestimonial}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-brand-sand transition border border-white/10"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-mono text-brand-champagne">
                    {activeIdx + 1} / {reviewsData.length}
                  </span>
                  <button
                    onClick={nextTestimonial}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-brand-sand transition border border-white/10"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/reviews"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-brand-champagne hover:underline"
          >
            <span>View All Client Video Testimonials & Google Reviews</span>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
