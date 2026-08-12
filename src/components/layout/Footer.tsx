"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "./Container";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-gray-700 pt-16 pb-8 border-t border-gray-200">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1: Brand Info (Figma Screenshot 5) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-52">
                <Image
                  src="/Images/First-impression-logo.png"
                  alt="First Impression Glass"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966,
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#0055b8] transition text-xs"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#0055b8] transition text-xs"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#0055b8] transition text-xs"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: NAVIGATION */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
              NAVIGATION
            </h4>
            <ul className="space-y-3 text-xs text-gray-600 font-medium">
              <li>
                <Link href="/" className="hover:text-[#0055b8] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#0055b8] transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#0055b8] transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#0055b8] transition">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: RESOURCES */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
              RESOURCES
            </h4>
            <ul className="space-y-3 text-xs text-gray-600 font-medium">
              <li>
                <Link href="/about" className="hover:text-[#0055b8] transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0055b8] transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#0055b8] transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#0055b8] transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
              CONTACT
            </h4>
            <ul className="space-y-3 text-xs text-gray-600 font-medium">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address.full}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                <a href={`tel:${siteConfig.contact.phoneClean}`} className="hover:text-[#0055b8] transition">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-500 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#0055b8] transition">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 space-y-3 sm:space-y-0">
          <p>© 2026 Autobyte Solution. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="hover:text-[#0055b8] transition underline font-medium"
          >
            Back to Top
          </button>

          <div className="flex items-center space-x-2">
            <Link href="/privacy" className="hover:text-[#0055b8] transition">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-[#0055b8] transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

