"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, Calculator, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Reviews", href: "/reviews" },
  { name: "FAQs", href: "/faqs" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-brand-slate text-brand-sand py-2 px-4 text-xs font-medium text-center flex items-center justify-between border-b border-white/10">
        <Container className="flex items-center justify-between">
          <div className="hidden md:flex items-center space-x-6 text-brand-sand/80">
            <span>Texas Premier Architectural Glazing Specialist</span>
            <span className="text-brand-champagne">•</span>
            <span>20+ Years Excellence</span>
          </div>
          <div className="flex items-center justify-between w-full md:w-auto space-x-4 mx-auto md:mx-0">
            <a
              href={`tel:${siteConfig.contact.phoneClean}`}
              className="flex items-center space-x-2 text-brand-champagne hover:text-white transition font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Direct: {siteConfig.contact.phone}</span>
            </a>
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center space-x-1 text-brand-sand/90 hover:text-brand-champagne transition underline text-xs"
            >
              <span>Schedule On-Site Inspection</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </Container>
      </div>

      {/* Sticky Main Header */}
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          isScrolled
            ? "glass-nav py-3 shadow-sm border-b border-brand-border"
            : "bg-brand-sand/90 backdrop-blur-md py-4 border-b border-brand-border/40"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded bg-brand-slate text-brand-champagne flex items-center justify-center font-serif font-bold text-xl border border-brand-champagne/40 shadow-sm group-hover:border-brand-champagne transition duration-300">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-brand-slate leading-tight group-hover:text-brand-champagne transition duration-300">
                FIRST IMPRESSION
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-slate/60">
                Glass, Inc.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition duration-200 relative py-1",
                    isActive
                      ? "text-brand-slate font-semibold"
                      : "text-brand-slate/80 hover:text-brand-slate"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-champagne rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/estimate"
              className="inline-flex items-center space-x-2 text-xs font-semibold px-4 py-2.5 rounded bg-brand-stone text-brand-slate hover:bg-brand-stone/80 border border-brand-border transition"
            >
              <Calculator className="w-3.5 h-3.5 text-brand-champagne" />
              <span>Instant Estimate</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 text-xs font-semibold px-5 py-2.5 rounded bg-brand-slate text-brand-sand hover:bg-brand-slate-light transition shadow-sm border border-brand-champagne/20"
            >
              <span>Book Consultation</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-brand-slate hover:bg-brand-stone/60 rounded-md transition"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
      />
    </>
  );
}
