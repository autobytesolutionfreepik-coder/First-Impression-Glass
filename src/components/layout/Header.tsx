"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products", hasDropdown: true },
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Sticky Main Header - Figma Clean White Style */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white border-b border-gray-200 transition-all duration-300",
          isScrolled ? "shadow-md py-2.5" : "py-3.5"
        )}
      >
        <Container className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between w-full">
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

            {/* Middle Column: Perfectly Centered Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-center space-x-7 px-4">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      className="relative group/dropdown"
                      onMouseEnter={() => setProductsOpen(true)}
                      onMouseLeave={() => setProductsOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "text-sm font-medium transition duration-200 flex items-center space-x-1 py-2",
                          isActive
                            ? "text-[#0055b8] font-bold"
                            : "text-gray-700 hover:text-[#0055b8]"
                        )}
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-4 h-4 text-gray-500 group-hover/dropdown:text-[#0055b8] transition" />
                      </Link>

                      {/* Products Dropdown */}
                      {productsOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-60 bg-white shadow-xl rounded-lg py-2 border border-gray-100 transition-all duration-200 z-50">
                          <Link
                            href="/products"
                            className="block px-4 py-2.5 text-xs font-semibold text-gray-800 hover:bg-blue-50 hover:text-[#0055b8]"
                          >
                            All Glass Block Products
                          </Link>
                          <Link
                            href="/products/glass-blocks-windows"
                            className="block px-4 py-2.5 text-xs font-medium text-gray-600 hover:bg-blue-50 hover:text-[#0055b8]"
                          >
                            Glass Blocks For Windows
                          </Link>
                          <Link
                            href="/products/diy-glass-blocks"
                            className="block px-4 py-2.5 text-xs font-medium text-gray-600 hover:bg-blue-50 hover:text-[#0055b8]"
                          >
                            DIY Glass Blocks
                          </Link>
                          <Link
                            href="/products/architectural-glass"
                            className="block px-4 py-2.5 text-xs font-medium text-gray-600 hover:bg-blue-50 hover:text-[#0055b8]"
                          >
                            Thick Architectural Glass
                          </Link>
                          <Link
                            href="/configurator"
                            className="block px-4 py-2.5 text-xs font-semibold text-[#0055b8] bg-blue-50/50 hover:bg-blue-100/60"
                          >
                            Interactive Visual Configurator
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition duration-200 py-1",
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
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-[#0055b8] text-white font-semibold text-sm hover:bg-[#004294] transition shadow-sm"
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

