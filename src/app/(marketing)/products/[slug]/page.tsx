import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ShieldCheck, Clock, Award, Calculator, Calendar } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { productsData } from "@/data/products";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return productsData.map((product) => ({
    slug: product.slug,
  }));
}

function getProductBySlug(slug: string) {
  const exact = productsData.find((p) => p.slug === slug);
  if (exact) return exact;

  const normalized = slug.toLowerCase().replace(/[-_]/g, "");
  return (
    productsData.find((p) => {
      const pNorm = p.slug.toLowerCase().replace(/[-_]/g, "");
      return pNorm.includes(normalized) || normalized.includes(pNorm);
    }) || productsData[0]
  );
}

export async function generateMetadata({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.title} | First Impression Glass`,
    description: product.description,
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      {/* Back Link & Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 space-y-4">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-brand-champagne hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Products</span>
          </Link>

          <div className="max-w-3xl space-y-2">
            <span className="px-3 py-1 rounded-full bg-brand-champagne/20 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
              {product.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold">
              {product.title}
            </h1>
            <p className="text-xs sm:text-base text-brand-sand/80 font-light">
              {product.subtitle}
            </p>
          </div>
        </Container>
      </div>

      {/* Main Details Section */}
      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Image Gallery Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="glass-card rounded-2xl p-3 border border-brand-border shadow-xl">
                <div className="aspect-[4/3] rounded-xl overflow-hidden">
                  <img
                    src={product.heroImage}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {product.galleryImages && product.galleryImages.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {product.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="glass-card rounded-xl p-1.5 border border-brand-border aspect-[4/3] overflow-hidden"
                    >
                      <img
                        src={img}
                        alt={`${product.title} gallery ${idx + 1}`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Overview & Action CTAs Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-brand-slate">
                  System Description
                </h2>
                <p className="text-xs sm:text-sm text-brand-slate/80 leading-relaxed font-light">
                  {product.description}
                </p>
              </div>

              {/* Specifications Table */}
              <div className="glass-card rounded-xl p-5 border border-brand-border space-y-3">
                <h3 className="font-serif text-sm font-bold text-brand-slate uppercase tracking-wider">
                  Engineering Specifications
                </h3>
                <div className="divide-y divide-brand-border/60 text-xs">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className="py-2.5 flex justify-between gap-4">
                      <span className="text-brand-slate/70">{spec.label}:</span>
                      <span className="font-semibold text-brand-slate text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                  <div className="py-2.5 flex justify-between gap-4">
                    <span className="text-brand-slate/70">Estimated Lead Time:</span>
                    <span className="font-semibold text-brand-champagne text-right">
                      {product.leadTime}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <span className="text-brand-slate/70">Warranty:</span>
                    <span className="font-semibold text-brand-slate text-right">
                      {product.warranty}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <Link
                  href={`/estimate?category=${encodeURIComponent(product.title)}`}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-champagne text-brand-slate font-bold text-xs sm:text-sm hover:bg-brand-champagne-light transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Request Instant Estimate for {product.title}</span>
                </Link>
                <Link
                  href="/contact"
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-slate text-brand-sand font-semibold text-xs sm:text-sm hover:bg-brand-slate-light transition flex items-center justify-center space-x-2 border border-brand-champagne/30"
                >
                  <Calendar className="w-4 h-4 text-brand-champagne" />
                  <span>Book On-Site Glazier Consultation</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Features & Applications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-brand-border">
            <div className="glass-card rounded-xl p-6 border border-brand-border space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-slate">
                Key Performance Features
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-brand-slate/80">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <Check className="w-4 h-4 text-brand-champagne shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-xl p-6 border border-brand-border space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-slate">
                Recommended Applications
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-brand-slate/80">
                {product.applications.map((app, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5">
                    <Check className="w-4 h-4 text-brand-champagne shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
