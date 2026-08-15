"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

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
    <section className="relative w-full py-16 lg:py-24 bg-white text-gray-900 select-text overflow-hidden">
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-8">
        {/* Title: FREQUENTLY ASKED QUESTIONS */}
        <h2 className="font-['Jost'] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight text-[#004AAD] tracking-wide text-center uppercase mb-10 lg:mb-12">
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* FAQs Accordion Container (Width 1567px, Height 241px, Left 177px) */}
        <div className="w-full lg:w-[1450px] max-w-[1567px] mx-auto min-h-[241px] space-y-4">
          {FAQS_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#F4F4F4] hover:bg-[#EAEAEA] transition rounded-none overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                >
                  <span className="font-['Jost'] font-bold text-sm sm:text-base lg:text-[18px] text-[#004AAD] uppercase tracking-wide transition">
                    {faq.question}
                  </span>
                  <div className="text-[#004AAD] flex-shrink-0 ml-4">
                    {isOpen ? (
                      <Minus className="w-6 h-6 text-[#004AAD] stroke-[2.5]" />
                    ) : (
                      <Plus className="w-6 h-6 text-[#004AAD] stroke-[2.5]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 pt-2 font-['Montserrat'] font-normal text-sm sm:text-base text-gray-700 leading-relaxed border-t border-gray-200/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
