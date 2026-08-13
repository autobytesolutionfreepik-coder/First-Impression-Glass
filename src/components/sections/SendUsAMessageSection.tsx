"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";

export function SendUsAMessageSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ fullName: "", email: "", phone: "", message: "" });
    }, 4000);
  };

  return (
    <section className="py-16 md:py-24 bg-[#F3F3F3]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Column - Form (Figma Screenshot 5) */}
          <div className="space-y-6 w-full">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0055b8] tracking-tight uppercase mb-2">
                SEND US A MESSAGE
              </h2>
              <p className="text-gray-600 text-sm">
                Fill out the form below to get in touch with us. We look forward to hearing from you!
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-lg font-medium text-sm">
                Thank you! Your message has been sent successfully. We will get back to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0055b8] text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0055b8] text-sm text-gray-800 placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0055b8] text-sm text-gray-800 placeholder-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0055b8] text-sm text-gray-800 placeholder-gray-400"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-md bg-[#0055b8] text-white font-semibold text-sm hover:bg-[#004294] transition shadow"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column - Interior Showcase Image */}
          <div className="relative h-[360px] sm:h-[440px] lg:h-[480px] rounded-xl overflow-hidden shadow-lg border border-gray-200 w-full">
            <Image
              src="/Images/contact-glass-room.png"
              alt="Modern Glass Block Room & Chair Interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
