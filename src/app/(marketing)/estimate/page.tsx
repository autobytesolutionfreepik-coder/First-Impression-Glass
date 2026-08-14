"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, UploadCloud, ArrowLeft, Sparkles, Layers, Box, Ruler } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function EstimateFormContent() {
  const searchParams = useSearchParams();

  const style = searchParams.get("style") || "Wave Clear";
  const size = searchParams.get("size") || "6x6";
  const width = searchParams.get("width") || "48";
  const height = searchParams.get("height") || "72";
  const blocks = searchParams.get("blocks") || "96";
  const cols = searchParams.get("cols") || "8";
  const rows = searchParams.get("rows") || "12";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: `Custom Glass Block Wall (${style})`,
    details: `Custom 3D Glass Block Wall Configuration:\n- Style: ${style}\n- Unit Size: ${size}\n- Wall Dimensions: ${width}" W × ${height}" H\n- Grid Layout: ${cols} Columns × ${rows} Rows\n- Total Glass Units: ${blocks} Blocks`,
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [inquiryId, setInquiryId] = useState("");

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service: `Custom Glass Block Wall (${style})`,
      details: `Custom 3D Glass Block Wall Configuration:\n- Style: ${style}\n- Unit Size: ${size}\n- Wall Dimensions: ${width}" W × ${height}" H\n- Grid Layout: ${cols} Columns × ${rows} Rows\n- Total Glass Units: ${blocks} Blocks`,
    }));
  }, [style, size, width, height, blocks, cols, rows]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          customDesignSpecs: {
            style,
            size,
            width: Number(width),
            height: Number(height),
            blocks: Number(blocks),
            cols: Number(cols),
            rows: Number(rows),
          },
        }),
      });

      const resData = await response.json();
      if (resData.success) {
        setInquiryId(resData.inquiryId || `FIG-${Date.now().toString().slice(-6)}`);
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Failed to submit estimate:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7]">
      <Header />

      <main className="py-12 lg:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          {/* Top Breadcrumb & Return Link */}
          <div className="flex items-center space-x-3 text-xs sm:text-sm text-slate-500">
            <Link href="/" className="hover:text-[#004AAD] flex items-center space-x-1.5 transition">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home Configurator</span>
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Custom Design Consultation</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Pre-filled Form Card */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#004AAD]/10 text-[#004AAD] rounded-full text-xs font-['Jost'] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Configurator Specs Auto-Loaded</span>
                </div>
                <h1 className="font-['Jost'] font-bold text-2xl sm:text-3xl uppercase text-[#041627]">
                  Finalize Your Custom Order
                </h1>
                <p className="font-['Montserrat'] text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Your selected 3D glass block specifications have been automatically attached to your consultation request below.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 sm:p-12 text-center space-y-4 bg-emerald-50 border border-emerald-200 rounded-sm">
                  <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                  <h2 className="font-['Jost'] font-bold text-2xl uppercase text-emerald-900">
                    Design Proposal Sent!
                  </h2>
                  <p className="font-['Montserrat'] text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-emerald-900">{formData.fullName}</strong>. Your custom glass design specs (Inquiry ID: <span className="font-mono font-bold">{inquiryId}</span>) have been dispatched to our architectural team.
                  </p>
                  <div className="pt-4">
                    <Link
                      href="/"
                      className="px-6 py-3 bg-[#004AAD] hover:bg-[#003888] text-white font-['Jost'] font-bold text-xs uppercase tracking-wider inline-block shadow transition"
                    >
                      Return to Homepage
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Form Input Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-[#F8F9FA] border border-slate-300 text-sm p-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F8F9FA] border border-slate-300 text-sm p-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#F8F9FA] border border-slate-300 text-sm p-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#004AAD] transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                        Service Category
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={formData.service}
                        className="w-full bg-slate-100 border border-slate-300 text-sm p-3.5 text-slate-700 font-semibold cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                      Auto-Populated Project Details &amp; Specs
                    </label>
                    <textarea
                      rows={5}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-[#F8F9FA] border border-slate-300 text-sm p-3.5 text-slate-800 font-mono focus:outline-none focus:bg-white focus:border-[#004AAD] transition resize-none leading-relaxed"
                    />
                  </div>

                  {/* Upload Architectural Plans */}
                  <div className="space-y-1.5">
                    <label className="font-['Montserrat'] font-semibold text-[11px] text-slate-500 uppercase block tracking-wider">
                      Attach Floor Plans / Elevation Drawings (Optional)
                    </label>
                    <div className="border-2 border-dashed border-slate-300 p-6 text-center bg-[#F8F9FA] hover:bg-slate-100 transition cursor-pointer space-y-2">
                      <UploadCloud className="w-7 h-7 text-slate-400 mx-auto" />
                      <div className="font-['Montserrat'] text-xs text-slate-600">
                        Drop files here or <span className="text-[#004AAD] font-semibold underline">browse</span>
                      </div>
                      <span className="font-['Montserrat'] text-[10px] text-slate-400 block">
                        PDF, CAD, DWG, JPG or PNG (Max 50MB)
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 bg-[#004AAD] hover:bg-[#003888] disabled:bg-slate-400 text-white font-['Jost'] font-bold text-sm tracking-wider uppercase transition shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>{submitting ? "Sending Inquiry..." : "Submit Custom Project Inquiry"}</span>
                    <span>▷</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Selected 3D Design Summary Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#041627] text-white p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-800">
                <div className="border-b border-white/15 pb-4 space-y-1">
                  <span className="font-['Montserrat'] text-[10px] font-bold tracking-widest uppercase text-sky-400 block">
                    SELECTED 3D CONFIGURATION SUMMARY
                  </span>
                  <h3 className="font-['Jost'] font-bold text-2xl uppercase tracking-tight text-white">
                    {style}
                  </h3>
                </div>

                {/* Specs Metric Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3.5 border border-white/10 rounded-xs space-y-1">
                    <div className="flex items-center space-x-2 text-sky-400">
                      <Layers className="w-4 h-4" />
                      <span className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-wider">
                        Style Pattern
                      </span>
                    </div>
                    <p className="font-['Jost'] font-bold text-base text-white">{style}</p>
                  </div>

                  <div className="bg-white/5 p-3.5 border border-white/10 rounded-xs space-y-1">
                    <div className="flex items-center space-x-2 text-sky-400">
                      <Box className="w-4 h-4" />
                      <span className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-wider">
                        Block Size
                      </span>
                    </div>
                    <p className="font-['Jost'] font-bold text-base text-white">{size}</p>
                  </div>

                  <div className="bg-white/5 p-3.5 border border-white/10 rounded-xs space-y-1">
                    <div className="flex items-center space-x-2 text-sky-400">
                      <Ruler className="w-4 h-4" />
                      <span className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-wider">
                        Dimensions
                      </span>
                    </div>
                    <p className="font-['Jost'] font-bold text-base text-white">
                      {width}" W × {height}" H
                    </p>
                  </div>

                  <div className="bg-white/5 p-3.5 border border-white/10 rounded-xs space-y-1">
                    <div className="flex items-center space-x-2 text-sky-400">
                      <Sparkles className="w-4 h-4" />
                      <span className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-wider">
                        Grid &amp; Units
                      </span>
                    </div>
                    <p className="font-['Jost'] font-bold text-base text-white">
                      {cols}×{rows} ({blocks} Units)
                    </p>
                  </div>
                </div>

                <div className="bg-[#004AAD]/20 border border-[#004AAD]/40 p-4 rounded-xs text-xs font-['Montserrat'] text-sky-200 leading-relaxed">
                  💡 <strong>Glazing Guarantee:</strong> Our structural engineers verify mortar joint allowances, perimeter expansion channels, and structural load constraints for every custom glass block order.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function EstimatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F5F7] flex items-center justify-center font-['Jost'] font-bold text-[#004AAD]">Loading Configurator...</div>}>
      <EstimateFormContent />
    </Suspense>
  );
}
