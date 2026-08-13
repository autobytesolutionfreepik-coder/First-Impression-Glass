"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Play, ExternalLink, CheckCircle2, Quote, Sparkles, MessageSquare } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { reviewsData, videoTestimonials } from "@/data/reviews";
import { siteConfig } from "@/lib/site-config";

export default function ReviewsPage() {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  return (
    <>
      {/* Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            <span>Client Experience & Reputation</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Client Testimonials & <span className="gold-gradient-text">Video Reviews</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Read verified feedback from Texas architects, commercial general contractors, and homeowners.
          </p>
        </Container>
      </div>

      {/* Stats Counter Bar */}
      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl glass-card border border-brand-border text-center shadow-lg">
            {siteConfig.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold gold-gradient-text">
                  {stat.value}
                </span>
                <span className="text-xs text-brand-slate/70 block uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* 3 Video Testimonial Cards */}
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                Video Case Studies
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-slate">
                Client Video Tour Walkthroughs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {videoTestimonials.map((video) => (
                <div
                  key={video.id}
                  className="glass-card rounded-2xl border border-brand-border overflow-hidden shadow-xl flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/9] overflow-hidden group cursor-pointer">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                      <div className="w-12 h-12 rounded-full bg-brand-champagne text-brand-slate flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                        <Play className="w-5 h-5 ml-0.5 fill-brand-slate" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-white font-mono text-[10px]">
                      {video.videoDuration}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-serif font-bold text-base text-brand-slate">
                      {video.title}
                    </h3>
                    <p className="text-xs text-brand-slate/70">
                      {video.clientName} • {video.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Customer Reviews Grid */}
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                Written Reviews
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-slate">
                Verified Customer Feedback
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviewsData.map((rev) => (
                <div
                  key={rev.id}
                  className="glass-card rounded-2xl p-6 sm:p-8 border border-brand-border space-y-4 shadow-md flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs text-brand-slate/50 font-mono">
                        {rev.date}
                      </span>
                    </div>

                    <p className="font-serif text-sm sm:text-base text-brand-slate italic leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-brand-slate">{rev.name}</span>
                        {rev.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </div>
                      <span className="text-brand-slate/60 text-[11px]">
                        {rev.role} • {rev.location}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-brand-stone text-brand-slate font-semibold text-[10px]">
                      {rev.projectType}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Read-Only Review Card with Outbound Link to Google Reviews */}
          <div className="glass-card-dark rounded-2xl p-8 sm:p-10 border border-brand-champagne/40 space-y-6 text-center max-w-3xl mx-auto shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-brand-champagne/20 text-brand-champagne mx-auto flex items-center justify-center border border-brand-champagne/40">
              <MessageSquare className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-brand-sand">
                Have You Worked With First Impression Glass?
              </h3>
              <p className="text-xs sm:text-sm text-brand-sand/80 max-w-lg mx-auto leading-relaxed">
                We value your authentic feedback. Reviews are hosted directly on our official Google Business Profile to guarantee transparent customer verification.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={siteConfig.contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-xl bg-brand-champagne text-brand-slate font-bold text-xs sm:text-sm hover:bg-brand-champagne-light transition shadow-xl"
              >
                <span>Leave a Review on Google Reviews</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
