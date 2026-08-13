import React, { Suspense } from "react";
import { Calculator, ShieldCheck, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EstimateForm } from "@/components/forms/EstimateForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Free Estimate Proposal | First Impression Glass",
  description:
    "Get a free itemized proposal for custom glass blocks, frameless shower enclosures, acoustic glass walls, or structural flooring.",
};

export default function EstimatePage() {
  return (
    <>
      {/* Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Quote Calculator</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Free Architectural <span className="gold-gradient-text">Glass Estimate</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Receive a transparent, itemized proposal within 24 hours. Zero commitment or deposit required.
          </p>
        </Container>
      </div>

      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Column wrapped in Suspense for SearchParams */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="p-12 glass-card rounded-2xl text-center text-xs text-brand-slate/60">
                    Loading Estimate Form Calculator...
                  </div>
                }
              >
                <EstimateForm />
              </Suspense>
            </div>

            {/* Proposal Guarantee Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card-dark rounded-2xl p-6 sm:p-8 border border-brand-champagne/40 space-y-6 shadow-2xl">
                <h3 className="font-serif text-xl font-bold text-brand-sand border-b border-white/10 pb-3">
                  What&apos;s Included in Your Proposal?
                </h3>

                <ul className="space-y-4 text-xs text-brand-sand/80">
                  <li className="flex items-start space-x-3">
                    <div className="p-1.5 rounded bg-brand-champagne/20 text-brand-champagne shrink-0 mt-0.5 border border-brand-champagne/30">
                      <Calculator className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-sand block">Itemized Material & Labor Breakdown</span>
                      <span>Clear pricing per glass block unit, grid frame, and installation labor.</span>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <div className="p-1.5 rounded bg-brand-champagne/20 text-brand-champagne shrink-0 mt-0.5 border border-brand-champagne/30">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-sand block">24-Hour Delivery Guarantee</span>
                      <span>Receive your engineering submittal package by email within 1 business day.</span>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <div className="p-1.5 rounded bg-brand-champagne/20 text-brand-champagne shrink-0 mt-0.5 border border-brand-champagne/30">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-brand-sand block">Price Lock Assurance</span>
                      <span>All estimated proposals are guaranteed for 60 calendar days.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
