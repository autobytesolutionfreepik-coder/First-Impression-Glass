import React from "react";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Sun, VolumeX, Eye, Maximize } from "lucide-react";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

const FEATURE_BANDS = [
  {
    id: "multi-layered",
    title: "Multi-Layered Glass Block Systems",
    subtitle: "Thermal Barrier & Natural Light Diffusion",
    description:
      "Dual and triple-cavity glass blocks engineered to eliminate draft thermal bridge losses while filling interior spaces with soft, glare-free daylight.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    link: "/products/glass-blocks",
    bullets: [
      { icon: Sun, text: "85% Solar light transmission with zero privacy sacrifice" },
      { icon: VolumeX, text: "STC 42 acoustic isolation block out city street noise" },
      { icon: ShieldCheck, text: "Mortarless aluminum grid thermal break channel framing" },
    ],
    alignLeft: true,
  },
  {
    id: "thick-glass",
    title: "Heavy-Gauge Tempered Glass",
    subtitle: "3/8\" & 1/2\" Architectural Precision",
    description:
      "Heavy structural glass custom-machined for frameless shower enclosures, wine rooms, and executive partition dividers with diamond-polished edges.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    link: "/products/custom-glass-showers",
    bullets: [
      { icon: Eye, text: "Starphire ultra-clear low-iron glass for zero green edge hue" },
      { icon: Layers, text: "Factory EnduroShield hydrophobic hydrophobic coating" },
      { icon: ShieldCheck, text: "Forged solid brass heavy hardware in 8 custom finishes" },
    ],
    alignLeft: false,
  },
  {
    id: "structural-glass",
    title: "Structural & Security Glazing",
    subtitle: "Floor Panels, Stair Treads & Ballistic Glass",
    description:
      "High-load capacity triple-laminated glass panels engineered with SentryGlas interlayers to support dynamic human traffic and maximum security environments.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    link: "/products/glass-flooring-steps",
    bullets: [
      { icon: Maximize, text: "100 lbs/sq.ft uniform floor load rating with anti-slip frits" },
      { icon: ShieldCheck, text: "UL 752 Level 1-8 bullet-resistant protection options" },
      { icon: Layers, text: "Continuous span cantilevered glass stair risers" },
    ],
    alignLeft: true,
  },
];

export function FeatureGrid() {
  return (
    <Section padded className="bg-brand-sand">
      <Container className="space-y-24">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-champagne">
            Engineering Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-slate">
            Advanced Architectural Glass Engineering
          </h2>
          <p className="text-xs sm:text-sm text-brand-slate/75 leading-relaxed">
            Discover our three specialized architectural glass disciplines built to elevate modern Texas residential and commercial structures.
          </p>
        </div>

        {/* Bands */}
        <div className="space-y-24">
          {FEATURE_BANDS.map((band) => (
            <div
              key={band.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                !band.alignLeft ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text Side */}
              <div
                className={`lg:col-span-6 space-y-6 ${
                  !band.alignLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="space-y-2">
                  <span className="text-xs font-serif font-bold text-brand-champagne uppercase tracking-wider">
                    {band.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-slate">
                    {band.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-brand-slate/80 leading-relaxed font-light">
                  {band.description}
                </p>

                <ul className="space-y-3 pt-2">
                  {band.bullets.map((bullet, idx) => {
                    const Icon = bullet.icon;
                    return (
                      <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-brand-slate">
                        <div className="p-1 rounded bg-brand-stone text-brand-champagne shrink-0 mt-0.5 border border-brand-border">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span>{bullet.text}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-4">
                  <Link
                    href={band.link}
                    className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-brand-slate hover:text-brand-champagne transition group"
                  >
                    <span>Explore {band.title} Specifications</span>
                    <ArrowRight className="w-4 h-4 text-brand-champagne group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>

              {/* Image Side */}
              <div
                className={`lg:col-span-6 ${
                  !band.alignLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="glass-card rounded-2xl p-3 border border-brand-border shadow-2xl relative overflow-hidden group">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                    <img
                      src={band.image}
                      alt={band.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-slate/60 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
