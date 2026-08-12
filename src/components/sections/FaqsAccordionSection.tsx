"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/layout/Container";

const FAQS_DATA = [
  {
    question: "WHY IS FIRST IMPRESSION GLASS, INC. SO POPULAR?",
    answer:
      "First Impression Glass, Inc. is renowned for premium architectural glass blocks, custom fabrication, and expert Texas installation services backed by over 20 years of dedicated craftsmanship and lifetime durability guarantees.",
  },
  {
    question: "WHAT SERVICES DO YOU OFFER?",
    answer:
      "We offer custom glass block window design and installation, heavy thick architectural glass, DIY prefabricated block kits, glass stair treads, commercial glazing, and free on-site inspections.",
  },
  {
    question: "HOW CAN I GET IN TOUCH WITH YOU?",
    answer:
      "You can call us directly at +1 (972) 223-7343, fill out our instant estimate form online, or visit our headquarters at 302 L&B St, Red Oak, TX 75154.",
  },
];

export function FaqsAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <Container className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0055b8] text-center tracking-tight uppercase mb-12">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        <div className="space-y-3">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#F3F4F6] rounded-md overflow-hidden transition border border-gray-200/60"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#0055b8] uppercase tracking-wide group-hover:text-[#004294] transition">
                    {faq.question}
                  </span>
                  <div className="text-blue-600 flex-shrink-0 ml-4">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-[#0055b8]" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#0055b8]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-gray-700 text-sm leading-relaxed border-t border-gray-200/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
