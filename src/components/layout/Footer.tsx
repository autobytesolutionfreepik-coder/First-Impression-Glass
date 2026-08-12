import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-brand-slate text-brand-sand pt-16 pb-8 border-t border-brand-champagne/20 relative overflow-hidden">
      {/* Background Subtle Overlay */}
      <div className="absolute inset-0 bg-dot-pattern opacity-5 pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-brand-sand/10">
          {/* Column 1: Brand Info */}
          <div className="space-y-5 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded bg-brand-champagne text-brand-slate flex items-center justify-center font-serif font-bold text-xl border border-brand-sand/40">
                F
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-tight text-brand-sand">
                  FIRST IMPRESSION
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-champagne">
                  Glass, Inc.
                </span>
              </div>
            </Link>

            <p className="text-xs text-brand-sand/75 leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="pt-2">
              <a
                href={siteConfig.contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-3 py-2 rounded bg-white/5 hover:bg-white/10 border border-brand-champagne/30 text-xs text-brand-sand transition"
              >
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 stroke-amber-400" />
                  ))}
                </div>
                <span className="font-medium text-xs">5.0 Google Reviews</span>
                <ExternalLink className="w-3 h-3 text-brand-champagne ml-1" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold text-brand-champagne uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-sand/80">
              <li>
                <Link href="/" className="hover:text-brand-champagne transition">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-champagne transition">
                  Products & Catalogue
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-champagne transition">
                  Project Gallery & Before/After
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-champagne transition">
                  Company Heritage & Journey
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-brand-champagne transition">
                  Client Reviews & Video Tours
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-brand-champagne transition">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Products */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold text-brand-champagne uppercase tracking-wider">
              Core Products
            </h4>
            <ul className="space-y-2.5 text-xs text-brand-sand/80">
              <li>
                <Link href="/products/glass-blocks" className="hover:text-brand-champagne transition">
                  Structural Glass Blocks
                </Link>
              </li>
              <li>
                <Link href="/products/custom-glass-showers" className="hover:text-brand-champagne transition">
                  Frameless Shower Enclosures
                </Link>
              </li>
              <li>
                <Link href="/products/architectural-glass-walls" className="hover:text-brand-champagne transition">
                  Acoustic Glass Walls
                </Link>
              </li>
              <li>
                <Link href="/products/glass-flooring-steps" className="hover:text-brand-champagne transition">
                  Glass Flooring & Stairs
                </Link>
              </li>
              <li>
                <Link href="/products/bullet-resistant-glass" className="hover:text-brand-champagne transition">
                  Bullet-Resistant Glass
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Service Areas */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold text-brand-champagne uppercase tracking-wider">
              Texas Headquarters
            </h4>
            <ul className="space-y-3 text-xs text-brand-sand/80">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-champagne shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address.full}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-champagne shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phoneClean}`}
                  className="hover:text-brand-champagne transition font-medium"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-champagne shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand-champagne transition"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-1 flex items-center space-x-2 text-[11px] text-brand-champagne">
                <ShieldCheck className="w-4 h-4" />
                <span>Licensed, Bonded & Insured Glaziers</span>
              </li>
            </ul>

            <div className="pt-2 flex space-x-3">
              <Link
                href="/estimate"
                className="w-full text-center py-2 px-3 rounded bg-brand-champagne text-brand-slate font-semibold text-xs hover:bg-brand-champagne-light transition"
              >
                Free Estimate
              </Link>
              <Link
                href="/contact"
                className="w-full text-center py-2 px-3 rounded bg-white/10 text-brand-sand font-semibold text-xs hover:bg-white/20 transition border border-white/20"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-brand-sand/60 space-y-4 md:space-y-0">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name} All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-brand-sand transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-brand-sand transition">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="hover:text-brand-sand transition">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
