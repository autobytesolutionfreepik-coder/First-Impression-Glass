"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Grid,
  Wrench,
  DollarSign,
  Paintbrush,
  Building2,
  Home,
} from "lucide-react";

const CATEGORIES = [
  { label: "GLASS BLOCKS", icon: Grid },
  { label: "INSTALLATION", icon: Wrench },
  { label: "PRICING", icon: DollarSign },
  { label: "MAINTENANCE", icon: Paintbrush },
  { label: "COMMERCIAL", icon: Building2 },
  { label: "RESIDENTIAL", icon: Home },
];

const STRUCTURAL_FAQS = [
  {
    id: "structural-1",
    question: "What are the structural benefits of glass flooring?",
    answer:
      "Structural glass flooring incorporates multi-laminated, heat-strengthened glass units capable of supporting live loads exceeding 100 lbs/sq ft. They maximize natural daylight transmission into lower levels while offering high thermal efficiency and acoustic dampening.",
  },
  {
    id: "structural-2",
    question: "Do you provide custom glass tints?",
    answer:
      "Yes, we offer specialized solar control tints, low-iron ultra-clear formulations, and custom ceramic frit patterns to meet specific aesthetic and architectural performance requirements.",
  },
];

const LOGISTICS_FAQS = [
  {
    id: "logistics-1",
    question: "How long does a typical installation take?",
    answer:
      "Standard residential installations generally take 1–3 business days. Commercial architectural curtain walls and glass block grid assemblies typically require 1–3 weeks depending on jobsite engineering scope.",
  },
  {
    id: "logistics-2",
    question: "What maintenance is required for exterior glass blocks?",
    answer:
      "Exterior mortar-set glass block assemblies require minimal maintenance. Annual inspection of perimeter sealant joints and periodic washing with mild pH-neutral glass cleaners maintain optimal optical clarity.",
  },
];

export default function FaqsPage() {
  const [activeCategory, setActiveCategory] = useState("GLASS BLOCKS");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("structural-1");

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* SECTION 1: HERO SEARCH BANNER (Figma Specs: 1920x750px, inner: 1344x308px, 18px blur, #004AAD title) */}
      <section className="relative w-full min-h-[350px] lg:h-[520px] flex items-center justify-center bg-[#EFEFEF] overflow-hidden">
        {/* Background Image with 18px Blur */}
        <div
          className="absolute inset-0 bg-cover bg-center filter blur-[18px] scale-105 opacity-60"
          style={{ backgroundImage: `url('/Images/contact-glass-room.png')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[18px]" />

        {/* Content Container (Figma 1344x308px wrapper) */}
        <div className="relative z-10 w-full max-w-[1344px] mx-auto px-4 sm:px-8 text-center space-y-8 flex flex-col items-center justify-center min-h-[308px]">
          {/* 2-Line Bold Blue Heading */}
          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[56px] leading-[1.15] uppercase text-[#004AAD] text-center tracking-normal max-w-5xl">
            ARCHITECTURAL CLARITY:<br />
            FREQUENTLY ASKED QUESTIONS
          </h1>

          {/* White Rectangular Search Bar */}
          <div className="w-full max-w-3xl mx-auto pt-2">
            <div className="bg-white py-4 px-6 shadow-xl border border-gray-100/90 flex items-center space-x-4 text-left rounded-none">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search our knowledge base..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-base font-['Montserrat'] text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CATEGORY ICON CARDS GRID (Figma Screenshot 2) */}
      <section className="py-12 lg:py-16 bg-white border-b border-gray-100">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory === cat.label;
              return (
                <div
                  key={cat.label}
                  onClick={() => setActiveCategory(cat.label)}
                  className={`p-6 text-center cursor-pointer transition duration-300 ${isSelected
                      ? "bg-white shadow-xl border border-[#004AAD]/30 translate-y-[-2px]"
                      : "bg-white shadow-md border border-gray-100 hover:shadow-lg"
                    }`}
                >
                  <div className="w-14 h-14 rounded-full bg-[#004AAD]/10 mx-auto flex items-center justify-center text-[#004AAD] mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-['Jost'] font-bold text-xs sm:text-sm text-gray-900 uppercase block tracking-wider">
                    {cat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: FAQ ACCORDIONS & SIDEBAR (Figma Specs: left: 1135.68px, right card: 543.15x866.25px, pt: 60.02px, pb: 61.71px, px: 61.72px, bg: #FFFFFFB2, border: 1.54px #C4C6CD33, blur: 18.52px) */}
      <section className="py-16 lg:py-24 bg-[#F3F3F3] border-b border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-[76px]">
            {/* Left Column: FAQ Accordions (1135.68px max width) */}
            <div className="w-full lg:max-w-[1135.68px] flex-1 space-y-10">
              {/* Category 1: STRUCTURAL & TECHNICAL */}
              <div className="space-y-4">
                <div className="border-l-4 border-[#004AAD] pl-3">
                  <h2 className="font-['Jost'] font-bold text-xl sm:text-2xl uppercase text-[#004AAD]">
                    STRUCTURAL &amp; TECHNICAL
                  </h2>
                </div>

                <div className="space-y-4 pt-2">
                  {STRUCTURAL_FAQS.map((faq) => {
                    const isOpen = openId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white shadow-sm border border-gray-200/80 transition duration-200"
                      >
                        <button
                          onClick={() => setOpenId(isOpen ? null : faq.id)}
                          className="w-full p-6 text-left flex items-center justify-between space-x-4 hover:bg-gray-50/50 transition"
                        >
                          <span className="font-['Jost'] font-medium text-base sm:text-lg text-gray-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#004AAD] transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="p-6 pt-0 font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                            <p>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Category 2: LOGISTICS & CARE */}
              <div className="space-y-4 pt-6">
                <div className="border-l-4 border-[#004AAD] pl-3">
                  <h2 className="font-['Jost'] font-bold text-xl sm:text-2xl uppercase text-[#004AAD]">
                    LOGISTICS &amp; CARE
                  </h2>
                </div>

                <div className="space-y-4 pt-2">
                  {LOGISTICS_FAQS.map((faq) => {
                    const isOpen = openId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white shadow-sm border border-gray-200/80 transition duration-200"
                      >
                        <button
                          onClick={() => setOpenId(isOpen ? null : faq.id)}
                          className="w-full p-6 text-left flex items-center justify-between space-x-4 hover:bg-gray-50/50 transition"
                        >
                          <span className="font-['Jost'] font-medium text-base sm:text-lg text-gray-900">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#004AAD] transition-transform duration-200 shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="p-6 pt-0 font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                            <p>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: "STILL HAVE QUESTIONS?" Card (543.15x866.25px, padding: 60.02px 61.72px 61.71px, #FFFFFFB2, 1.54px border, 18.52px blur) */}
            <div className="w-full max-w-[543.15px] shrink-0 sticky top-28">
              <div
                className="w-full min-h-[566.25px] pt-[60.02px] pb-[61.71px] px-[24px] sm:px-[61.72px] bg-[#FFFFFFB2] border-[1.54px] border-[#C4C6CD33] backdrop-blur-[18.52px] rounded-none flex flex-col justify-between space-y-[13px]"
                style={{
                  boxShadow:
                    "0px 37.03px 74.07px 0px rgba(26, 43, 60, 0.04), 0px 18.52px 37.03px 0px rgba(26, 43, 60, 0.05), 0px 6.17px 18.52px 0px rgba(26, 43, 60, 0.03)",
                }}
              >
                {/* Inner Content Block (416.62px width, 354.37px height, 49.38px gap) */}
                <div className="w-full max-w-[416.62px] min-h-[354.37px] py-[24.69px] mx-auto flex flex-col justify-between space-y-[49.38px]">
                  <div className="space-y-3">
                    <h3 className="font-['Jost'] font-bold text-2xl sm:text-3xl uppercase leading-tight text-[#004AAD]">
                      STILL HAVE QUESTIONS?
                    </h3>
                    <p className="font-['Montserrat'] font-normal text-xs text-gray-500 leading-relaxed">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride
                    </p>
                  </div>

                  <div className="space-y-5">
                    {/* Phone Inquiry */}
                    <div className="flex items-start space-x-3.5">
                      <Phone className="w-4 h-4 text-[#004AAD] shrink-0 mt-1" />
                      <div>
                        <span className="font-['Montserrat'] font-light text-[10px] text-gray-400 uppercase block tracking-wider">
                          PHONE INQUIRY
                        </span>
                        <a
                          href="tel:18004527727"
                          className="font-['Jost'] font-bold text-sm sm:text-base text-gray-900 hover:text-[#004AAD] block mt-0.5"
                        >
                          +1 (800) GLASS-ARCH
                        </a>
                      </div>
                    </div>

                    {/* Technical Support */}
                    <div className="flex items-start space-x-3.5">
                      <Mail className="w-4 h-4 text-[#004AAD] shrink-0 mt-1" />
                      <div>
                        <span className="font-['Montserrat'] font-light text-[10px] text-gray-400 uppercase block tracking-wider">
                          TECHNICAL SUPPORT
                        </span>
                        <a
                          href="mailto:technical@firstimpression.glass"
                          className="font-['Jost'] font-bold text-sm sm:text-base text-gray-900 hover:text-[#004AAD] block mt-0.5"
                        >
                          technical@firstimpression.glass
                        </a>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-start space-x-3.5">
                      <Clock className="w-4 h-4 text-[#004AAD] shrink-0 mt-1" />
                      <div>
                        <span className="font-['Montserrat'] font-light text-[10px] text-gray-400 uppercase block tracking-wider">
                          AVAILABILITY
                        </span>
                        <span className="font-['Jost'] font-bold text-sm sm:text-base text-gray-900 block mt-0.5">
                          Mon - Fri: 8am - 6pm EST
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <button className="w-full py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center space-x-2.5">
                      <MessageSquare className="w-4 h-4" />
                      <span>START LIVE CHAT</span>
                    </button>
                    <span className="text-center font-['Montserrat'] font-normal text-[11px] text-gray-400 block pt-1">
                      Typical response time: &lt; 2 minutes
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SPEAK WITH A GLASS SPECIALIST (Figma Screenshot 3 Bottom) */}
      <section className="py-16 lg:py-20 bg-white border-t border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl uppercase text-[#004AAD]">
              SPEAK WITH A GLASS SPECIALIST
            </h2>
            <p className="font-['Montserrat'] font-normal text-xs sm:text-sm text-gray-600 max-w-3xl">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled
            </p>
          </div>

          <Link
            href="/contact"
            className="px-8 py-4 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition shrink-0 inline-block"
          >
            Book A Technical Consultations
          </Link>
        </div>
      </section>
    </div>
  );
}
