import React from "react";
import Link from "next/link";
import { Award, ShieldCheck, MapPin, CheckCircle, ArrowRight, Building, Wrench, Users, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About Us | Texas Architectural Glass Pioneers",
  description:
    "Learn about First Impression Glass, Inc., our 20+ year history, certified master glaziers, and structural glass block installations across Texas.",
};

const TIMELINE = [
  {
    year: "2004",
    title: "Company Founded in Austin, TX",
    desc: "First Impression Glass established as a specialized structural glass block artisan shop serving Central Texas custom builders.",
  },
  {
    year: "2010",
    title: "Expansion into Heavy Frameless Showers",
    desc: "Introduced 1/2\" low-iron Starphire heavy glass shower enclosures with custom champagne gold hardware.",
  },
  {
    year: "2016",
    title: "Commercial Curtain Wall Division Launch",
    desc: "Expanded into high-rise acoustic glass partitions and UL 752 bullet-resistant security glazing.",
  },
  {
    year: "2024+",
    title: "Statewide Glazing Leadership",
    desc: "Completed over 1,200 residential and commercial installations across Austin, Dallas, Houston, and San Antonio.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header Banner */}
      <div className="bg-brand-slate text-brand-sand py-20 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Award className="w-3.5 h-3.5" />
            <span>Heritage & Craftsmanship</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Over 20 Years of Structural <br />
            <span className="gold-gradient-text">Glass Block Engineering</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light leading-relaxed">
            First Impression Glass, Inc. delivers unmatched precision in structural glass block facades, heavy spa enclosures, and acoustic architectural glass walls across Texas.
          </p>
        </Container>
      </div>

      {/* Main Story & Values */}
      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-3xl font-bold text-brand-slate">
                Dedicated to Light, Security, and Architectural Distinction
              </h2>
              <p className="text-xs sm:text-sm text-brand-slate/80 leading-relaxed font-light">
                We believe glass is more than a transparent divider — it is a structural element capable of filtering daylight, isolating sound, providing security, and transforming ordinary walls into luminous works of art.
              </p>
              <p className="text-xs sm:text-sm text-brand-slate/80 leading-relaxed font-light">
                Every project we undertake is measured with 3D laser precision, verified by structural engineers, and installed by certified master glaziers with decades of specialized experience.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-semibold text-brand-slate">
                <div className="p-4 rounded-xl bg-white border border-brand-border shadow-sm flex items-center space-x-3">
                  <ShieldCheck className="w-6 h-6 text-brand-champagne shrink-0" />
                  <span>Licensed, Bonded & Insured Glaziers</span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-brand-border shadow-sm flex items-center space-x-3">
                  <Wrench className="w-6 h-6 text-brand-champagne shrink-0" />
                  <span>15-Year Structural Warranty</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="glass-card rounded-2xl p-4 border border-brand-border shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                  alt="Glass Block Architectural Studio"
                  className="rounded-xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Our Journey Timeline */}
          <div className="space-y-8 pt-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                Evolution & Milestones
              </span>
              <h3 className="font-serif text-3xl font-bold text-brand-slate mt-1">
                Our 20-Year Journey
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {TIMELINE.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-xl p-6 border border-brand-border space-y-3 relative"
                >
                  <span className="font-serif font-bold text-2xl text-brand-champagne block">
                    {item.year}
                  </span>
                  <h4 className="font-serif font-bold text-sm text-brand-slate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-brand-slate/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Areas We Serve */}
          <div className="glass-card-dark rounded-2xl p-8 sm:p-10 border border-brand-champagne/30 space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                  Statewide Coverage
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-sand">
                  Texas Areas We Serve
                </h3>
              </div>
              <Link
                href="/contact"
                className="py-2.5 px-5 rounded-lg bg-brand-champagne text-brand-slate font-bold text-xs hover:bg-brand-champagne-light transition"
              >
                Request Regional On-Site Survey
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {siteConfig.serviceAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center space-x-3 text-xs font-medium text-brand-sand"
                >
                  <MapPin className="w-4 h-4 text-brand-champagne shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
