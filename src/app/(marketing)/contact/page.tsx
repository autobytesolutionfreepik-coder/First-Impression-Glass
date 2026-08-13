import React from "react";
import { Phone, Mail, MapPin, Clock, Calendar, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { BookingForm } from "@/components/forms/BookingForm";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact & Consultation | First Impression Glass",
  description:
    "Schedule an on-site consultation or submit architectural blueprints for a formal structural glass proposal.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-brand-slate text-brand-sand py-16 relative overflow-hidden border-b border-brand-champagne/20">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <Container className="relative z-10 text-center space-y-4 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-champagne/15 text-brand-champagne text-xs font-semibold border border-brand-champagne/30">
            <Calendar className="w-3.5 h-3.5" />
            <span>Consultation & Survey Request</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Schedule Your <span className="gold-gradient-text">On-Site Survey</span>
          </h1>
          <p className="text-xs sm:text-base text-brand-sand/80 font-light">
            Connect with our Senior Glazing Project Specialists. Upload architectural drawings or request a field measurement.
          </p>
        </Container>
      </div>

      <Section padded className="bg-brand-sand">
        <Container className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <BookingForm />
            </div>

            {/* Business Contact Cards Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-brand-border space-y-6 shadow-lg">
                <h3 className="font-serif text-xl font-bold text-brand-slate border-b border-brand-border pb-3">
                  Texas Headquarters
                </h3>

                <ul className="space-y-4 text-xs sm:text-sm text-brand-slate">
                  <li className="flex items-start space-x-3">
                    <div className="p-2 rounded bg-brand-stone text-brand-champagne shrink-0 border border-brand-border">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Office & Design Studio</span>
                      <span className="text-brand-slate/75">{siteConfig.contact.address.full}</span>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <div className="p-2 rounded bg-brand-stone text-brand-champagne shrink-0 border border-brand-border">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Direct Telephone</span>
                      <a
                        href={`tel:${siteConfig.contact.phoneClean}`}
                        className="text-brand-champagne hover:underline font-semibold"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <div className="p-2 rounded bg-brand-stone text-brand-champagne shrink-0 border border-brand-border">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Email Inquiries</span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-brand-champagne hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <div className="p-2 rounded bg-brand-stone text-brand-champagne shrink-0 border border-brand-border">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Business Hours</span>
                      <span className="text-brand-slate/75">{siteConfig.contact.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Security & License Card */}
              <div className="glass-card-dark rounded-2xl p-6 border border-brand-champagne/30 space-y-3">
                <div className="flex items-center space-x-2 text-brand-champagne text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Licensed & Insured Glaziers</span>
                </div>
                <p className="text-xs text-brand-sand/80 leading-relaxed font-light">
                  All installations are fully insured and executed by licensed master glaziers in accordance with Texas Building Safety Code requirements.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
