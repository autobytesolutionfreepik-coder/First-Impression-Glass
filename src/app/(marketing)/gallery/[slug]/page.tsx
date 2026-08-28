import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Award,
  ArrowRight,
} from "lucide-react";

interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  duration: string;
  clientType: string;
  mainImage: string;
  galleryImages: string[];
  challenge: string;
  solution: string;
  results: string[];
  specifications: { label: string; value: string }[];
}

const CASE_STUDIES: Record<string, CaseStudy> = {
  "metropolitan-business-hub": {
    slug: "metropolitan-business-hub",
    title: "Metropolitan Business Hub",
    subtitle: "High-Performance Multi-Story Glass Block Light Wall & Acoustic Partitioning",
    category: "Commercial Custom Blocks",
    location: "San Francisco, CA",
    duration: "3 Months",
    clientType: "Commercial Real Estate Developer",
    mainImage: "/Images/about.png",
    galleryImages: [
      "/Full%20view/743730682_122221989290363774_3516336203604585042_n.jpg",
      "/Full%20view/IMG_4873.jpeg",
      "/Images/Structural-Glass-Walls.jpg",
    ],
    challenge:
      "The client required an expansive multi-story natural daylighting facade for an escalator atrium that met stringent seismic safety requirements and STC-45 acoustic dampening standards in downtown San Francisco.",
    solution:
      "First Impression Glass engineered a custom vertical fluted glass block light-wall system anchored in structural steel channels with vibration-dampening perimeter isolators, delivering maximum luminosity without acoustic bleed.",
    results: [
      "45% increase in natural interior daylight penetration.",
      "Achieved STC 46 dB sound isolation between public atrium and executive suites.",
      "Full seismic compliance certified by structural engineering board.",
    ],
    specifications: [
      { label: "Glass Block Model", value: "Vertical Fluted Ribbed (8\" × 8\" × 4\")" },
      { label: "Total Wall Height", value: "32 Feet Monolithic Span" },
      { label: "Acoustic Rating", value: "STC 46 dB" },
      { label: "Thermal Value", value: "U-Value 0.49" },
      { label: "Structural Framing", value: "Concealed Matte Black Powder-Coated Steel" },
    ],
  },
  "crystal-foundation-villa": {
    slug: "crystal-foundation-villa",
    title: "The Crystal Foundation Villa",
    subtitle: "Cantilevered Structural Glass Flooring & Laminated Balustrades",
    category: "Luxury Residential Glazing",
    location: "Beverly Hills, CA",
    duration: "5 Months",
    clientType: "Private Estate Owner",
    mainImage: "/Images/The-Crystal-Foundation-Villa.jpg",
    galleryImages: [
      "/Full%20view/468500743_1026147415936631_5231965338569688368_n.jpg",
      "/Full%20view/468527346_1026147119269994_960256482555737942_n.jpg",
      "/Images/gallery.png",
    ],
    challenge:
      "The architectural vision required a transparent floor walkway spanning an underground art gallery and vehicle pavilion with zero visible support beams from below and a certified 150 lbs/sq ft load rating.",
    solution:
      "We engineered multi-layered SentryGlas laminated glass panels with micro-ceramic traction etching and concealed perimeter perimeter pocket shoes, creating an ethereal floating floor.",
    results: [
      "Zero deflection under maximum design live load tests.",
      "Anti-slip ceramic frit pattern exceeding ANSI A137.1 traction standards.",
      "Flawless Starphire ultra-clear optical clarity revealing the collector gallery below.",
    ],
    specifications: [
      { label: "Glass Composition", value: "Triple-Laminated 1.5\" Low-Iron SentryGlas" },
      { label: "Surface Texture", value: "Micro-Dot Ceramic Anti-Slip Pattern" },
      { label: "Load Capacity", value: "150 PSF Live Load Certified" },
      { label: "Span Dimensions", value: "24 ft × 8 ft Continuous Walkway" },
      { label: "Hardware Finish", value: "Brushed Champagne Brass Concealed Shoes" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(CASE_STUDIES).map((slug) => ({ slug }));
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = CASE_STUDIES[params.slug];

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="w-full bg-white text-gray-900 select-text overflow-x-hidden">
      {/* Top Breadcrumb Header */}
      <div className="bg-[#041627] text-white py-6 border-b border-white/10">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          <Link
            href="/gallery"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm text-sky-300 hover:text-white transition font-['Jost'] font-semibold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Full Gallery</span>
          </Link>
          <span className="text-xs text-slate-400 font-['Montserrat'] hidden sm:inline">
            Featured Architectural Case Study
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative w-full py-16 lg:py-24 bg-gradient-to-b from-[#041627] to-[#0a2540] text-white">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider rounded-full">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>{caseStudy.category}</span>
          </div>

          <h1 className="font-['Jost'] font-bold text-3xl sm:text-5xl lg:text-[56px] leading-tight uppercase text-white max-w-5xl">
            {caseStudy.title}
          </h1>

          <p className="font-['Montserrat'] text-sm sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {caseStudy.subtitle}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-4xl">
            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15">
              <span className="text-[10px] text-sky-300 font-['Montserrat'] uppercase tracking-wider block">
                LOCATION
              </span>
              <span className="font-['Jost'] font-bold text-sm sm:text-base text-white mt-1 block">
                {caseStudy.location}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15">
              <span className="text-[10px] text-sky-300 font-['Montserrat'] uppercase tracking-wider block">
                TIMELINE
              </span>
              <span className="font-['Jost'] font-bold text-sm sm:text-base text-white mt-1 block">
                {caseStudy.duration}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15">
              <span className="text-[10px] text-sky-300 font-['Montserrat'] uppercase tracking-wider block">
                CLIENT
              </span>
              <span className="font-['Jost'] font-bold text-sm sm:text-base text-white mt-1 block truncate">
                {caseStudy.clientType}
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 border border-white/15">
              <span className="text-[10px] text-sky-300 font-['Montserrat'] uppercase tracking-wider block">
                CERTIFICATION
              </span>
              <span className="font-['Jost'] font-bold text-sm sm:text-base text-white mt-1 block">
                ANSI & ASTM Rated
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image Stage */}
      <section className="py-12 lg:py-16 bg-[#FAFAFA] border-b border-gray-200">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="relative w-full h-[400px] sm:h-[550px] lg:h-[650px] rounded-sm overflow-hidden shadow-2xl border border-gray-200">
            <Image
              src={caseStudy.mainImage}
              alt={caseStudy.title}
              fill
              priority
              className="object-cover object-center"
            />
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="font-['Montserrat'] font-bold text-xs uppercase tracking-widest text-[#004AAD] block">
                  THE ARCHITECTURAL CHALLENGE
                </span>
                <h2 className="font-['Jost'] font-bold text-2xl sm:text-3xl uppercase text-gray-900">
                  Precision Engineering In Practice
                </h2>
                <p className="font-['Montserrat'] text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>

              <div className="space-y-3">
                <span className="font-['Montserrat'] font-bold text-xs uppercase tracking-widest text-[#004AAD] block">
                  OUR CUSTOM SOLUTION
                </span>
                <p className="font-['Montserrat'] text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>

              {/* Key Results */}
              <div className="space-y-4 pt-2">
                <h3 className="font-['Jost'] font-bold text-lg uppercase text-gray-900">
                  Key Milestones &amp; Deliverables
                </h3>
                <div className="space-y-3">
                  {caseStudy.results.map((res, i) => (
                    <div key={i} className="flex items-start space-x-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#004AAD] shrink-0 mt-0.5" />
                      <span className="font-['Montserrat'] font-medium">{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Specifications Card */}
            <div className="lg:col-span-5 bg-[#041627] text-white p-6 sm:p-10 space-y-6 shadow-2xl border border-slate-800">
              <div className="border-b border-white/15 pb-4 space-y-1">
                <div className="flex items-center space-x-2 text-sky-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="font-['Montserrat'] text-xs font-bold uppercase tracking-wider">
                    Engineering Specs
                  </span>
                </div>
                <h3 className="font-['Jost'] font-bold text-xl uppercase text-white">
                  Technical Parameters
                </h3>
              </div>

              <div className="space-y-4">
                {caseStudy.specifications.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-2.5 border-b border-white/10 text-xs sm:text-sm"
                  >
                    <span className="text-slate-400 font-['Montserrat']">{spec.label}</span>
                    <span className="font-['Jost'] font-bold text-white text-right">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/estimate"
                  className="w-full py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition shadow-md"
                >
                  <span>Request Similar Custom Build</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Gallery Photos */}
          {caseStudy.galleryImages.length > 0 && (
            <div className="space-y-6 pt-8 border-t border-gray-200">
              <h3 className="font-['Jost'] font-bold text-2xl uppercase text-[#004AAD]">
                Installation Photography
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {caseStudy.galleryImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="relative w-full h-[260px] sm:h-[320px] rounded-sm overflow-hidden bg-gray-100 shadow-md group"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${caseStudy.title} photo ${idx + 1}`}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20 bg-[#F3F3F3] text-center">
        <div className="w-full max-w-[1728px] mx-auto px-4 sm:px-8 lg:px-12 space-y-4">
          <h2 className="font-['Jost'] font-bold text-2xl sm:text-4xl uppercase text-[#004AAD]">
            Ready to Begin Your Custom Architectural Glazing Project?
          </h2>
          <p className="font-['Montserrat'] text-xs sm:text-sm text-gray-600 max-w-2xl mx-auto">
            Our engineering team provides comprehensive consultation, 3D CAD modeling, structural calculations, and certified on-site installation.
          </p>
          <div className="pt-4 flex justify-center gap-4 flex-wrap">
            <Link
              href="/estimate"
              className="px-8 py-3.5 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider transition shadow-md"
            >
              Get Free Estimate
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-['Jost'] font-bold text-xs uppercase tracking-wider transition"
            >
              Contact Specialists
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
