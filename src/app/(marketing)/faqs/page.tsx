"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ChevronDown, HelpCircle, Phone, ArrowRight, Calendar, Calculator } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { faqsData, FaqItem } from "@/data/faqs";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Glass Blocks",
  "Custom Showers",
  "Installation & Permits",
  "Pricing & Warranty",
];

export default function FaqsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(faqsData[0].id);

  // Check URL hash on load for deep linking
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hashId = window.location.hash.replace("#", "");
      const matched = faqsData.find((f) => f.id === hashId);
      if (matched) {
        setOpenId(matched.id);
        setActiveCategory("All");
      }
    }
  }, []);

  const filteredFaqs = faqsData.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqsData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />

      {/* Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Knowledge Base</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Search our architectural glass technical documentation, energy ratings, warranty details, and code compliance guidelines.
          </p>

          {/* Instant Search Bar */}
          <div className="pt-4 max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-brand-slate/40 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search questions e.g. R-value, soundproofing, warranty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-brand-slate text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-champagne shadow-lg"
            />
          </div>
        </Container>
      </div>

      <Section padded className="bg-brand-sand">
        <Container className="space-y-12">
          {/* Category Tabs */}
          <div className="flex items-center justify-center flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-semibold transition duration-200",
                    isSelected
                      ? "bg-brand-slate text-brand-champagne shadow border border-brand-champagne/40"
                      : "bg-white text-brand-slate/80 hover:bg-brand-stone border border-brand-border"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Accordion List Column */}
            <div className="lg:col-span-8 space-y-4">
              {filteredFaqs.length === 0 ? (
                <div className="p-8 text-center glass-card rounded-2xl border border-brand-border text-brand-slate/70 text-xs">
                  No matching questions found for &quot;{searchQuery}&quot;. Try a different keyword or contact our support team.
                </div>
              ) : (
                filteredFaqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      id={faq.id}
                      className="glass-card rounded-xl border border-brand-border overflow-hidden transition duration-200"
                    >
                      <button
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        className="w-full p-5 text-left flex items-center justify-between space-x-4 bg-white/70 hover:bg-white transition"
                      >
                        <span className="font-serif font-bold text-sm sm:text-base text-brand-slate">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "w-5 h-5 text-brand-champagne transition-transform duration-200 shrink-0",
                            isOpen ? "rotate-180" : ""
                          )}
                        />
                      </button>

                      {isOpen && (
                        <div className="p-5 pt-0 text-xs sm:text-sm text-brand-slate/80 leading-relaxed border-t border-brand-border/40 bg-white/40">
                          <p>{faq.answer}</p>
                          <div className="pt-3 flex items-center justify-between text-[11px] text-brand-slate/50">
                            <span>Category: {faq.category}</span>
                            <a
                              href={`#${faq.id}`}
                              className="text-brand-champagne font-semibold hover:underline"
                            >
                              Direct Link Hash
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Sticky "Still Have Questions?" Sidebar */}
            <div className="lg:col-span-4">
              <div className="glass-card-dark rounded-2xl p-6 sm:p-8 border border-brand-champagne/40 space-y-6 sticky top-28 shadow-2xl">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-champagne block">
                    Direct Engineering Support
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-brand-sand">
                    Still Have Questions?
                  </h3>
                  <p className="text-xs text-brand-sand/80 mt-2 leading-relaxed">
                    Our Senior Glazing Engineers are available to discuss structural wind load calculations, custom glass block patterns, and jobsite specs.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${siteConfig.contact.phoneClean}`}
                    className="w-full py-3 px-4 rounded-xl bg-brand-champagne text-brand-slate font-bold text-xs hover:bg-brand-champagne-light transition shadow flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Direct: {siteConfig.contact.phone}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="w-full py-3 px-4 rounded-xl bg-white/10 text-brand-sand font-semibold text-xs hover:bg-white/20 transition flex items-center justify-center space-x-2 border border-white/20"
                  >
                    <Calendar className="w-4 h-4 text-brand-champagne" />
                    <span>Book Consultation</span>
                  </Link>
                  <Link
                    href="/estimate"
                    className="w-full py-3 px-4 rounded-xl bg-white/5 text-brand-sand/80 font-semibold text-xs hover:bg-white/10 transition flex items-center justify-center space-x-2 border border-white/10"
                  >
                    <Calculator className="w-4 h-4 text-brand-champagne" />
                    <span>Get Instant Estimate</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
