"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Mail, ChevronRight, Calculator, Calendar } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

export function MobileNav({ isOpen, onClose, navLinks }: MobileNavProps) {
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
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-brand-sand border-l border-brand-border p-6 shadow-2xl flex flex-col justify-between lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-brand-border">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center space-x-2"
                >
                  <div className="w-8 h-8 rounded-sm bg-brand-slate text-brand-champagne flex items-center justify-center font-serif font-bold text-lg border border-brand-champagne/40">
                    F
                  </div>
                  <span className="font-serif text-lg font-bold tracking-tight text-brand-slate">
                    First Impression
                  </span>
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 text-brand-slate/70 hover:text-brand-slate hover:bg-brand-stone/60 rounded-full transition"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between text-base font-medium text-brand-slate hover:text-brand-champagne py-2 px-3 rounded-md hover:bg-brand-stone/40 transition"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-brand-slate/40" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-brand-border">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/estimate"
                  onClick={onClose}
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-md bg-brand-champagne text-brand-slate font-medium hover:bg-brand-champagne-light transition shadow-sm"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Get Estimate</span>
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-md bg-brand-slate text-brand-sand font-medium hover:bg-brand-slate-light transition shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Call</span>
                </Link>
              </div>

              <div className="flex flex-col space-y-2 pt-2 text-xs text-brand-slate/70">
                <a
                  href={`tel:${siteConfig.contact.phoneClean}`}
                  className="flex items-center space-x-2 hover:text-brand-champagne"
                >
                  <Phone className="w-4 h-4 text-brand-champagne" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center space-x-2 hover:text-brand-champagne"
                >
                  <Mail className="w-4 h-4 text-brand-champagne" />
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
