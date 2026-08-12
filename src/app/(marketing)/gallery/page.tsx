"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Filter, MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { projectsData, ProjectItem } from "@/data/projects";
import { BeforeAfterSlider } from "@/components/showcase/BeforeAfterSlider";
import { Showcase360 } from "@/components/showcase/Showcase360";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Glass Blocks",
  "Windows",
  "Stairs",
  "Flooring",
  "Commercial",
  "Residential",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const featuredBeforeAfter = projectsData.find((p) => p.beforeImage);

  return (
    <>
      {/* Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portfolio & Case Studies</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Interactive Project <span className="gold-gradient-text">Gallery</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Filter by project category to inspect completed structural glass installations, before/after transformations, and 360° models.
          </p>
        </Container>
      </div>

      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          {/* Category Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-semibold transition duration-200",
                    isSelected
                      ? "bg-brand-slate text-brand-champagne shadow border border-brand-champagne/40"
                      : "bg-white text-brand-slate/80 hover:bg-brand-stone border border-brand-border"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="glass-card rounded-2xl border border-brand-border overflow-hidden flex flex-col justify-between hover:shadow-xl transition duration-300 group"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={project.afterImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-brand-slate/80 text-brand-sand text-[11px] font-medium backdrop-blur-md">
                      {project.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <div className="flex items-center space-x-1.5 text-[11px] text-brand-slate/60 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-brand-champagne" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brand-slate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-brand-slate/75 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={`/estimate?project=${encodeURIComponent(project.title)}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-brand-champagne hover:underline"
                  >
                    <span>Request Similar Custom Installation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Before & After Comparison Section */}
          {featuredBeforeAfter && (
            <div className="space-y-6 pt-10 border-t border-brand-border">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                  Before & After Transformation
                </span>
                <h2 className="font-serif text-3xl font-bold text-brand-slate">
                  Drag to Reveal Transformation
                </h2>
                <p className="text-xs text-brand-slate/75">
                  Drag the center slider line left or right to compare original opening vs completed glass block wall assembly.
                </p>
              </div>

              <BeforeAfterSlider
                beforeImage={featuredBeforeAfter.beforeImage!}
                afterImage={featuredBeforeAfter.afterImage}
                beforeLabel="Original Opening Framing"
                afterLabel="Completed Glass Block Entrance Wall"
              />
            </div>
          )}

          {/* Secondary 360 Showcase Section */}
          <div className="space-y-6 pt-10 border-t border-brand-border">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
                360° Product Model Inspection
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-slate">
                Inspect Glass Refraction & Mortar Grid
              </h2>
            </div>

            <Showcase360
              title="Diamond Cut 8x8 Glass Block Unit Model"
              subtitle="Drag horizontally to inspect internal diamond prism geometry and perimeter frame channels"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
