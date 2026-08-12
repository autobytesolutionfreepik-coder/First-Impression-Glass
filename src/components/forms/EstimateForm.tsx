"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Calculator, CheckCircle2, Phone, Mail, User, MapPin, Sparkles, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { estimateSchema, type EstimateFormData } from "@/lib/schemas";
import { formatPhoneNumber } from "@/lib/utils";

export function EstimateForm() {
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Read URL prefill params if came from configurator
  const prefillStyle = searchParams.get("style");
  const prefillSize = searchParams.get("size");
  const prefillWidth = searchParams.get("width");
  const prefillHeight = searchParams.get("height");
  const prefillBlocks = searchParams.get("blocks");

  const isPrefilled = Boolean(prefillStyle || prefillWidth);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EstimateFormData>({
    resolver: zodResolver(estimateSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      zipcode: "",
      projectCategory: "Glass Block Wall / Window",
      glassStyle: prefillStyle || "Wave Clear",
      blockSize: prefillSize || "8x8",
      widthInches: prefillWidth ? parseInt(prefillWidth) : 48,
      heightInches: prefillHeight ? parseInt(prefillHeight) : 72,
      timeline: "1-2 Months",
      notes: "",
    },
  });

  // Sync prefill params if searchParams load async
  useEffect(() => {
    if (prefillStyle) setValue("glassStyle", prefillStyle);
    if (prefillSize) setValue("blockSize", prefillSize);
    if (prefillWidth) setValue("widthInches", parseInt(prefillWidth));
    if (prefillHeight) setValue("heightInches", parseInt(prefillHeight));
  }, [prefillStyle, prefillSize, prefillWidth, prefillHeight, setValue]);

  const phoneValue = watch("phone");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue("phone", formatted, { shouldValidate: true });
  };

  const onSubmit = async (data: EstimateFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to calculate estimate. Please try again.");
      }

      setIsSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#C5A059", "#E5C883", "#1C2526"],
      });
    } catch (err: any) {
      setServerError(err.message || "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card rounded-2xl p-8 sm:p-10 border border-brand-champagne/40 text-center space-y-6 shadow-2xl"
      >
        <div className="w-16 h-16 rounded-full bg-brand-champagne/20 text-brand-champagne mx-auto flex items-center justify-center border border-brand-champagne/40">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold text-brand-slate">
            Estimate Proposal Generated!
          </h3>
          <p className="text-xs sm:text-sm text-brand-slate/75 mt-2 max-w-md mx-auto leading-relaxed">
            Your customized estimate proposal has been submitted to our estimating department. A formal itemized quote with structural engineering breakdowns will be emailed to you shortly.
          </p>
        </div>
        <button
          onClick={() => setIsSuccess(false)}
          className="py-2.5 px-6 rounded-lg bg-brand-slate text-brand-sand font-medium text-xs hover:bg-brand-slate-light transition"
        >
          Submit Another Estimate Request
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card rounded-2xl p-6 sm:p-8 border border-brand-border space-y-6 shadow-xl"
    >
      <div className="border-b border-brand-border pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-slate">
            Free Architectural Glass Estimate
          </h3>
          <p className="text-xs text-brand-slate/70 mt-1">
            Receive an itemized quote within 24 hours. No obligation or payment required.
          </p>
        </div>

        {isPrefilled && (
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-brand-champagne/20 text-brand-slate text-xs font-semibold border border-brand-champagne/40 shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-brand-champagne" />
            <span>Prefilled from Custom Design</span>
          </div>
        )}
      </div>

      {serverError && (
        <div className="flex items-center space-x-2 text-xs text-rose-700 bg-rose-50 p-3 rounded-lg border border-rose-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Prefilled Configuration Summary Badge */}
      {isPrefilled && (
        <div className="bg-brand-stone/60 p-4 rounded-xl border border-brand-border text-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-4">
            <div>
              <span className="text-brand-slate/60 block text-[10px]">Pattern:</span>
              <span className="font-bold text-brand-slate">{watch("glassStyle")}</span>
            </div>
            <div>
              <span className="text-brand-slate/60 block text-[10px]">Block Size:</span>
              <span className="font-bold text-brand-slate">{watch("blockSize")}</span>
            </div>
            <div>
              <span className="text-brand-slate/60 block text-[10px]">Dimensions:</span>
              <span className="font-bold text-brand-slate">
                {watch("widthInches")}″ W × {watch("heightInches")}″ H
              </span>
            </div>
          </div>
          {prefillBlocks && (
            <span className="font-mono font-bold text-brand-champagne text-xs bg-brand-slate px-3 py-1 rounded">
              ~{prefillBlocks} Glass Units
            </span>
          )}
        </div>
      )}

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="e.g. Robert Montgomery"
              {...register("fullName")}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
            />
          </div>
          {errors.fullName && (
            <span className="text-[11px] text-rose-600 mt-1 block">
              {errors.fullName.message}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
            <input
              type="email"
              placeholder="robert@example.com"
              {...register("email")}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
            />
          </div>
          {errors.email && (
            <span className="text-[11px] text-rose-600 mt-1 block">
              {errors.email.message}
            </span>
          )}
        </div>
      </div>

      {/* Phone & Zipcode */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
            <input
              type="tel"
              placeholder="(555) 000-0000"
              value={phoneValue}
              onChange={handlePhoneChange}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
            />
          </div>
          {errors.phone && (
            <span className="text-[11px] text-rose-600 mt-1 block">
              {errors.phone.message}
            </span>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Project ZIP Code *
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="78758"
              {...register("zipcode")}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
            />
          </div>
          {errors.zipcode && (
            <span className="text-[11px] text-rose-600 mt-1 block">
              {errors.zipcode.message}
            </span>
          )}
        </div>
      </div>

      {/* Timeline & Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Project Category
          </label>
          <select
            {...register("projectCategory")}
            className="w-full px-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
          >
            <option value="Glass Block Wall / Window">Glass Block Wall / Window</option>
            <option value="Frameless Shower Enclosure">Frameless Shower Enclosure</option>
            <option value="Architectural Partition Wall">Architectural Partition Wall</option>
            <option value="Glass Flooring & Stair Treads">Glass Flooring & Stair Treads</option>
            <option value="Bullet-Resistant Glazing">Bullet-Resistant Glazing</option>
            <option value="Commercial Storefront">Commercial Storefront</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Expected Timeline
          </label>
          <select
            {...register("timeline")}
            className="w-full px-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
          >
            <option value="Immediate (< 2 Weeks)">Immediate (&lt; 2 Weeks)</option>
            <option value="1-2 Months">1-2 Months</option>
            <option value="3-6 Months">3-6 Months</option>
            <option value="Planning Phase">Planning Phase</option>
          </select>
        </div>
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
          Additional Notes or Custom Specifications
        </label>
        <textarea
          rows={3}
          placeholder="Mention hardware finish preferences (Champagne Gold, Matte Black), custom cutouts, or site access details..."
          {...register("notes")}
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 rounded-xl bg-brand-champagne text-brand-slate font-bold text-sm hover:bg-brand-champagne-light transition duration-200 shadow-xl flex items-center justify-center space-x-2 disabled:opacity-50"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-brand-slate border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Calculator className="w-4 h-4" />
            <span>Generate Free Estimate Proposal</span>
          </>
        )}
      </button>
    </form>
  );
}
