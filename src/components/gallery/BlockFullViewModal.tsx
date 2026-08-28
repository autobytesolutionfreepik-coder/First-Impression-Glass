"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { GlassBlockItem } from "@/data/glass-blocks-gallery";

interface BlockFullViewModalProps {
  block: GlassBlockItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export default function BlockFullViewModal({
  block,
  initialIndex = 0,
  onClose,
}: BlockFullViewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoaded, setIsLoaded] = useState(false);

  // Sync index when block or initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
    setIsLoaded(false);
  }, [block, initialIndex]);

  const installations = block?.installations || [];
  const currentInstallation = installations[currentIndex];

  const handlePrev = useCallback(() => {
    if (!installations.length) return;
    setIsLoaded(false);
    setCurrentIndex((prev) => (prev === 0 ? installations.length - 1 : prev - 1));
  }, [installations.length]);

  const handleNext = useCallback(() => {
    if (!installations.length) return;
    setIsLoaded(false);
    setCurrentIndex((prev) => (prev === installations.length - 1 ? 0 : prev + 1));
  }, [installations.length]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!block) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [block, handlePrev, handleNext, onClose]);

  if (!block || !currentInstallation) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-block-title"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-xl text-white animate-in fade-in duration-200"
    >
      {/* Top Header Bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 sm:px-8 py-4 border-b border-white/10 bg-slate-900/60">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Block Miniature Thumbnail */}
          <div className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-lg overflow-hidden border border-amber-500/40 shadow-lg shadow-amber-500/10 flex-shrink-0 bg-slate-800">
            <Image
              src={block.thumbnail}
              alt={block.name}
              fill
              className="object-cover"
              sizes="52px"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                {block.pattern}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline-block">
                • {block.dimensions}
              </span>
            </div>
            <h2
              id="modal-block-title"
              className="text-base sm:text-lg font-bold text-white truncate max-w-[280px] sm:max-w-md md:max-w-xl"
            >
              {block.name}
            </h2>
          </div>
        </div>

        {/* Top Right Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300">
            <span className="font-semibold text-amber-400">
              {currentIndex + 1}
            </span>
            <span className="text-slate-500">/</span>
            <span>{installations.length} Real Installations</span>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close full view popup"
            className="p-2.5 rounded-full bg-white/10 hover:bg-red-500/20 hover:text-red-400 border border-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-hidden">
        {/* Left Arrow Button */}
        {installations.length > 1 && (
          <button
            onClick={handlePrev}
            aria-label="Previous installation image"
            className="absolute left-3 sm:left-6 z-20 p-3 sm:p-4 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-white/20 hover:border-amber-400 shadow-2xl transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}

        {/* Image Container with Ambient Glow */}
        <div className="relative w-full h-full max-w-6xl max-h-[72vh] flex items-center justify-center">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/40">
            <Image
              key={currentInstallation.url}
              src={currentInstallation.url}
              alt={currentInstallation.title}
              fill
              priority
              className={`object-contain transition-opacity duration-300 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 1280px) 100vw, 1200px"
              onLoad={() => setIsLoaded(true)}
            />

            {!isLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60">
                <div className="w-10 h-10 border-3 border-amber-500/30 border-t-amber-500 rounded-full animate-spin" />
              </div>
            )}
          </div>
        </div>

        {/* Right Arrow Button */}
        {installations.length > 1 && (
          <button
            onClick={handleNext}
            aria-label="Next installation image"
            className="absolute right-3 sm:right-6 z-20 p-3 sm:p-4 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-white/20 hover:border-amber-400 shadow-2xl transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Info & Thumbnail Strip */}
      <div className="flex-shrink-0 border-t border-white/10 bg-slate-900/80 px-4 sm:px-8 py-3.5 sm:py-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Installation Details */}
          <div className="w-full md:w-auto min-w-0 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap mb-1">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wide">
                {currentInstallation.location}
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">•</span>
              <span className="text-xs text-slate-400">
                Photo {currentIndex + 1} of {installations.length}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-white truncate">
              {currentInstallation.title}
            </h3>
            <p className="text-xs text-slate-300 line-clamp-1 max-w-2xl mt-0.5">
              {currentInstallation.description}
            </p>
          </div>

          {/* Thumbnail Strip */}
          {installations.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-full">
              {installations.map((inst, idx) => (
                <button
                  key={inst.url + idx}
                  onClick={() => {
                    setIsLoaded(false);
                    setCurrentIndex(idx);
                  }}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-150 focus:outline-none ${
                    currentIndex === idx
                      ? "border-amber-400 scale-105 shadow-md shadow-amber-500/20"
                      : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/50"
                  }`}
                >
                  <Image
                    src={inst.url}
                    alt={inst.title}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link
              href="/estimate"
              className="px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg shadow-md transition-all duration-150"
            >
              Request Quote
            </Link>
            <Link
              href="/configurator"
              className="px-3.5 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg transition-all duration-150"
            >
              3D Studio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
