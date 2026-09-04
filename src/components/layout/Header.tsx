"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  ArrowRight,
  Sparkles,
  Grid3X3,
  Bath,
  Layers,
  Columns3,
  ShieldCheck,
  Building2,
  SlidersHorizontal,
  Palette,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

export interface NavSubItem {
  name: string;
  href: string;
  description: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
  subItems?: NavSubItem[];
}

export const PRODUCT_SUBMENU: NavSubItem[] = [
  {
    name: "Structural Glass Blocks",
    href: "/products/glass-blocks",
    description: "Thermal insulation, high security & architectural masonry",
    badge: "Signature",
    icon: Grid3X3,
  },
  {
    name: "Frameless Glass Showers",
    href: "/products/custom-glass-showers",
    description: "Heavy low-iron tempered bespoke luxury enclosures",
    icon: Bath,
  },
  {
    name: "Architectural Glass Walls",
    href: "/products/architectural-glass-walls",
    description: "Acoustic interior partitions & executive boardrooms",
    icon: Layers,
  },
  {
    name: "Glass Flooring & Stairs",
    href: "/products/glass-flooring-steps",
    description: "Triple-laminated walk-on structural safety glass",
    icon: Columns3,
  },
  {
    name: "Bullet-Resistant Glazing",
    href: "/products/bullet-resistant-glass",
    description: "UL 752 ballistic certified protection levels 1-8",
    icon: ShieldCheck,
  },
  {
    name: "Commercial Storefronts",
    href: "/products/commercial-storefronts",
    description: "Oversized curtain walls & automated entrance facades",
    icon: Building2,
  },
  {
    name: "Frameless Glass Railings",
    href: "/products/frameless-glass-railings",
    description: "Base shoe & standoff balcony and deck systems",
    icon: SlidersHorizontal,
  },
  {
    name: "Artisanal Decorative Glass",
    href: "/products/decorative-textured-glass",
    description: "Custom fluted, reeded, and acid-etched glass",
    icon: Palette,
  },
];

export const NAV_LINKS: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Products",
    href: "/products",
    hasDropdown: true,
    subItems: PRODUCT_SUBMENU,
  },
  { name: "Gallery", href: "/gallery" },
  { name: "Reviews", href: "/reviews" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on pathname change
  useEffect(() => {
    setProductsOpen(false);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setProductsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 180);
  };

  const isProductsActive =
    pathname === "/products" ||
    pathname.startsWith("/products/") ||
    pathname === "/configurator";

  return (
    <>
      {/* Sticky Main Header - Figma Specs (Height 103px, Width 1939px, Padding L:109px R:102px T:17px B:13px) */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white border-b border-gray-200 transition-all duration-300 w-full flex items-center justify-center min-h-[103px] h-[103px]",
          isScrolled ? "shadow-md" : ""
        )}
      >
        <div
          className={cn(
            "w-full max-w-[1939px] mx-auto pt-[17px] pb-[13px] px-4 sm:px-8 lg:px-8 xl:px-14 2xl:px-[100px] flex items-center justify-between gap-[10px] h-full"
          )}
        >
          {/* Left Column: Logo */}
          <div className="flex items-center justify-start flex-shrink-0">
            <Link href="/" className="inline-flex items-center py-1">
              <img
                src="/Images/First-impression-logo.png"
                alt="First Impression Glass"
                className="h-14 sm:h-16 md:h-20 w-auto object-contain object-left"
              />
            </Link>
          </div>

          {/* Middle Column: Navigation */}
          <nav className="hidden lg:flex items-center justify-center lg:space-x-2 xl:space-x-6 px-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/products"
                  ? isProductsActive
                  : pathname === link.href;

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setProductsOpen(false)}
                      className={cn(
                        "text-sm font-medium transition duration-200 flex items-center space-x-1.5 py-3 px-2.5 rounded-md",
                        isActive
                          ? "text-[#0055b8] font-bold"
                          : "text-gray-700 hover:text-[#0055b8]"
                      )}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          productsOpen
                            ? "rotate-180 text-[#0055b8]"
                            : isActive
                            ? "text-[#0055b8]"
                            : "text-gray-400 group-hover:text-[#0055b8]"
                        )}
                      />
                    </Link>

                    {/* Products Dropdown Mega Menu */}
                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-[740px] max-w-[90vw]"
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden ring-1 ring-black/5">
                            {/* Header bar inside dropdown */}
                            <div className="bg-gradient-to-r from-blue-50/70 via-white to-blue-50/40 px-6 py-3 border-b border-gray-100 flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 rounded-full bg-[#0055b8] animate-pulse" />
                                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                                  Architectural & Structural Glass Systems
                                </span>
                              </div>
                              <Link
                                href="/products"
                                onClick={() => setProductsOpen(false)}
                                className="text-xs font-bold text-[#0055b8] hover:text-[#003888] flex items-center gap-1 group/all transition-colors"
                              >
                                <span>All Products Catalog</span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover/all:translate-x-0.5 transition-transform" />
                              </Link>
                            </div>

                            {/* Products Grid (2 columns) */}
                            <div className="p-4 sm:p-5 grid grid-cols-2 gap-2">
                              {link.subItems?.map((item) => {
                                const IconComponent = item.icon || Grid3X3;
                                const isItemActive = pathname === item.href;
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setProductsOpen(false)}
                                    className={cn(
                                      "group/item flex items-start gap-3 p-2.5 rounded-xl border transition-all duration-150",
                                      isItemActive
                                        ? "bg-blue-50/80 border-blue-200 text-[#0055b8]"
                                        : "bg-white hover:bg-slate-50 border-transparent hover:border-gray-200/80"
                                    )}
                                  >
                                    <div
                                      className={cn(
                                        "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors mt-0.5",
                                        isItemActive
                                          ? "bg-[#0055b8] text-white"
                                          : "bg-gray-100 group-hover/item:bg-[#0055b8] text-gray-600 group-hover/item:text-white"
                                      )}
                                    >
                                      <IconComponent className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-gray-900 group-hover/item:text-[#0055b8] transition-colors truncate">
                                          {item.name}
                                        </span>
                                        {item.badge && (
                                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                                            {item.badge}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[11px] text-gray-500 group-hover/item:text-gray-600 line-clamp-1 mt-0.5 leading-snug">
                                        {item.description}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            {/* Bottom Highlight Strip */}
                            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#004294] text-white px-6 py-3.5 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-amber-300">
                                  <Sparkles className="w-4 h-4" />
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-white leading-tight">
                                    Interactive 3D Glass Configurator
                                  </p>
                                  <p className="text-[11px] text-blue-100/75 leading-tight mt-0.5">
                                    Visualize patterns, sizes, textures & mortar in real-time 3D
                                  </p>
                                </div>
                              </div>
                              <Link
                                href="/configurator"
                                onClick={() => setProductsOpen(false)}
                                className="px-3.5 py-1.5 rounded-md bg-white text-[#0055b8] hover:bg-blue-50 font-bold text-xs transition shadow-sm flex items-center gap-1.5 flex-shrink-0"
                              >
                                <span>Launch Studio</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition duration-200 py-3 px-2.5 rounded-md",
                    isActive
                      ? "text-[#0055b8] font-bold"
                      : "text-gray-700 hover:text-[#0055b8]"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Column: CTA Call Us Button */}
          <div className="hidden lg:flex items-center justify-end flex-shrink-0">
            <a
              href={`tel:${siteConfig.contact.phoneClean}`}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xs bg-[#0055b8] text-white font-semibold text-sm hover:bg-[#004294] transition shadow-sm"
            >
              Call Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-md transition"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
      />
    </>
  );
}

