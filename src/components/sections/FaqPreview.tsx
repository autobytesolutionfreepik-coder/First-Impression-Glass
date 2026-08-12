"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { faqsData } from "@/data/faqs";
import { cn } from "@/lib/utils";

export function FaqPreview() {
  const [openId, setOpenId] = useState<string | null>(faqsData[0].id);

  const previewFaqs = faqsData.slice(0, 4);

  return (
    <Section padded className="bg-brand-stone/40">
      <Container className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-slate text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-brand-champagne" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-slate">
            Frequently Asked Glass Block Questions
          </h2>
          <p className="text-xs sm:text-sm text-brand-slate/75">
            Key insights regarding thermal performance, custom glass shower engineering, and code compliance.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {previewFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-card rounded-xl border border-brand-border overflow-hidden transition duration-200"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between space-x-4 bg-white/60 hover:bg-white transition"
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
                    <div className="pt-3">
                      <Link
                        href={`/faqs#${faq.id}`}
                        className="text-[11px] font-semibold text-brand-champagne hover:underline inline-flex items-center space-x-1"
                      >
                        <span>Read full FAQ detail</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/faqs"
            className="inline-flex items-center space-x-2 py-3 px-6 rounded-xl bg-brand-slate text-brand-sand font-semibold text-xs sm:text-sm hover:bg-brand-slate-light transition shadow"
          >
            <span>Explore All FAQ Knowledge Base</span>
            <ArrowRight className="w-4 h-4 text-brand-champagne" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
