"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Phone,
  Mail,
  ChevronRight,
  ChevronDown,
  Calculator,
  Calendar,
  Sparkles,
  ArrowRight,
  Grid3X3,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { NavLink } from "./Header";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export function MobileNav({ isOpen, onClose, navLinks }: MobileNavProps) {
  const [productsAccordionOpen, setProductsAccordionOpen] = useState(false);
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-brand-slate/60 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-brand-sand border-l border-brand-border p-6 shadow-2xl flex flex-col justify-between lg:hidden overflow-hidden"
          >
            <div className="flex flex-col h-[calc(100%-140px)]">
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-brand-border flex-shrink-0">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center space-x-2"
                >
                  <img
                    src="/Images/First-impression-logo.png"
                    alt="First Impression Glass"
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 text-brand-slate/70 hover:text-brand-slate hover:bg-brand-stone/60 rounded-full transition"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation list */}
              <nav className="mt-5 flex-1 overflow-y-auto pr-1 space-y-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/products"
                      ? pathname === "/products" ||
                        pathname.startsWith("/products/") ||
                        pathname === "/configurator"
                      : pathname === link.href;

                  if (link.hasDropdown && link.subItems) {
                    return (
                      <div
                        key={link.href}
                        className="rounded-lg border border-brand-border/60 bg-white/40 overflow-hidden"
                      >
                        {/* Products Header Row */}
                        <div className="flex items-center justify-between p-2">
                          <Link
                            href={link.href}
                            onClick={onClose}
                            className={cn(
                              "flex-1 text-sm font-semibold py-1.5 px-2 rounded-md transition",
                              isActive
                                ? "text-[#0055b8] font-bold"
                                : "text-brand-slate hover:text-[#0055b8]"
                            )}
                          >
                            <span>{link.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setProductsAccordionOpen(!productsAccordionOpen)
                            }
                            className="p-2 text-gray-500 hover:text-[#0055b8] hover:bg-blue-50/50 rounded-md transition"
                            aria-label="Toggle Products Submenu"
                          >
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform duration-200",
                                productsAccordionOpen ? "rotate-180 text-[#0055b8]" : ""
                              )}
                            />
                          </button>
                        </div>

                        {/* Accordion Submenu */}
                        <AnimatePresence>
                          {productsAccordionOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden border-t border-brand-border/40 bg-white/80"
                            >
                              <div className="p-2 space-y-1">
                                {/* All Products Link */}
                                <Link
                                  href="/products"
                                  onClick={onClose}
                                  className="flex items-center justify-between text-xs font-bold text-[#0055b8] py-2 px-3 rounded-md hover:bg-blue-50 transition"
                                >
                                  <span>View All Products</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>

                                {/* 3D Configurator Link */}
                                <Link
                                  href="/configurator"
                                  onClick={onClose}
                                  className="flex items-center justify-between text-xs font-bold text-amber-900 bg-amber-50/80 py-2 px-3 rounded-md hover:bg-amber-100/80 transition border border-amber-200/50"
                                >
                                  <div className="flex items-center space-x-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                                    <span>3D Glass Configurator</span>
                                  </div>
                                  <ArrowRight className="w-3 h-3 text-amber-600" />
                                </Link>

                                {/* Individual Product Sub-Links */}
                                <div className="pt-1.5 space-y-1">
                                  {link.subItems.map((sub) => {
                                    const IconComponent = sub.icon || Grid3X3;
                                    const isSubActive = pathname === sub.href;
                                    return (
                                      <Link
                                        key={sub.href}
                                        href={sub.href}
                                        onClick={onClose}
                                        className={cn(
                                          "flex items-center space-x-2.5 py-1.5 px-3 rounded-md text-xs transition",
                                          isSubActive
                                            ? "bg-blue-50 text-[#0055b8] font-bold"
                                            : "text-gray-700 hover:bg-gray-100/70 hover:text-[#0055b8]"
                                        )}
                                      >
                                        <IconComponent className="w-3.5 h-3.5 flex-shrink-0 text-gray-500" />
                                        <span className="truncate">{sub.name}</span>
                                      </Link>
                                    );
                                  })}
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
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between text-sm font-medium py-2.5 px-3 rounded-md transition",
                        isActive
                          ? "bg-brand-stone/60 text-[#0055b8] font-bold"
                          : "text-brand-slate hover:text-[#0055b8] hover:bg-brand-stone/40"
                      )}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-brand-slate/40" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3 pt-4 border-t border-brand-border flex-shrink-0">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/estimate"
                  onClick={onClose}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-md bg-[#0055b8] text-white text-xs font-semibold hover:bg-[#004294] transition shadow-sm"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Get Estimate</span>
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-md bg-brand-slate text-brand-sand text-xs font-semibold hover:bg-brand-slate-light transition shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Call</span>
                </Link>
              </div>

              <div className="flex flex-col space-y-1.5 pt-1 text-xs text-brand-slate/70">
                <a
                  href={`tel:${siteConfig.contact.phoneClean}`}
                  className="flex items-center space-x-2 hover:text-[#0055b8] transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0055b8]" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center space-x-2 hover:text-[#0055b8] transition"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0055b8]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

