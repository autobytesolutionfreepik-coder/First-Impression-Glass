import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Layers, ShieldCheck, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { productsData } from "@/data/products";

export const metadata = {
  title: "Products & Catalogue | Glass Blocks, Showers & Partition Walls",
  description:
    "Explore our complete product line of structural glass blocks, frameless shower enclosures, acoustic glass walls, glass stairs, and bullet-resistant glazing.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Product Catalogue</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Architectural Glass <span className="gold-gradient-text">Product Solutions</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Engineered glass systems crafted for structural strength, acoustic dampening, energy efficiency, and modern luxury.
          </p>
        </Container>
      </div>

      {/* Grid of 8 Products */}
      <Section padded className="bg-brand-sand">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((product) => (
              <div
                key={product.slug}
                className="glass-card rounded-2xl border border-brand-border overflow-hidden flex flex-col justify-between hover:shadow-2xl transition duration-300 group"
              >
                <div>
                  {/* Image */}
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={product.heroImage}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-brand-slate/80 text-brand-champagne text-[11px] font-semibold backdrop-blur-md border border-brand-champagne/30">
                      {product.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl font-bold text-brand-slate group-hover:text-brand-champagne transition">
                      {product.title}
                    </h3>
                    <p className="text-xs text-brand-slate/60 font-semibold uppercase tracking-wider">
                      {product.subtitle}
                    </p>
                    <p className="text-xs text-brand-slate/75 line-clamp-3 font-light leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-6 pt-0 border-t border-brand-border/40 mt-4 flex items-center justify-between">
                  <span className="text-[11px] text-brand-slate/60 font-mono">
                    Lead time: {product.leadTime}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-brand-slate hover:text-brand-champagne transition"
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-champagne group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Request Banner */}
          <div className="glass-card-dark rounded-2xl p-8 border border-brand-champagne/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-serif text-2xl font-bold text-brand-sand">
                Need Custom Architectural Glass Specifications?
              </h3>
              <p className="text-xs text-brand-sand/80 max-w-xl">
                We engineer custom patterns, curved glass block corners, fire-rated assemblies, and specialized acoustic interlayers tailored to your blueprint requirements.
              </p>
            </div>
            <div className="flex space-x-3 shrink-0">
              <Link
                href="/estimate"
                className="py-3 px-5 rounded-xl bg-brand-champagne text-brand-slate font-bold text-xs hover:bg-brand-champagne-light transition shadow-lg"
              >
                Request Custom Quote
              </Link>
              <Link
                href="/contact"
                className="py-3 px-5 rounded-xl bg-white/10 text-brand-sand font-semibold text-xs hover:bg-white/20 transition border border-white/20"
              >
                Speak with Glazier
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
