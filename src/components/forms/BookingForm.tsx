"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Calendar, Phone, Mail, User, MessageSquare, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { contactSchema, type ContactFormData } from "@/lib/schemas";
import { formatPhoneNumber } from "@/lib/utils";
import { FileDropzone } from "./FileDropzone";

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      projectType: "Glass Block Windows & Walls",
      preferredDate: "",
      message: "",
    },
  });

  const phoneValue = watch("phone");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setValue("phone", formatted, { shouldValidate: true });
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, filesCount: attachedFiles.length }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit request. Please try again.");
      }

      setIsSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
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
        className="glass-card rounded-2xl p-8 sm:p-10 border border-brand-champagne/40 text-center space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-brand-champagne/20 text-brand-champagne mx-auto flex items-center justify-center border border-brand-champagne/40">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold text-brand-slate">
            Consultation Request Received!
          </h3>
          <p className="text-xs sm:text-sm text-brand-slate/75 mt-2 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to First Impression Glass. Senior Glazing Project Specialist will review your request and contact you within 2 business hours.
          </p>
        </div>
        <button
          onClick={() => {
            setIsSuccess(false);
            setAttachedFiles([]);
          }}
          className="py-2.5 px-6 rounded-lg bg-brand-slate text-brand-sand font-medium text-xs hover:bg-brand-slate-light transition"
        >
          Submit Another Booking
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card rounded-2xl p-6 sm:p-8 border border-brand-border space-y-6 shadow-xl"
    >
      <div className="border-b border-brand-border pb-4">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-slate">
          Schedule Consultation & Consultation
        </h3>
        <p className="text-xs text-brand-slate/70 mt-1">
          Provide your project specs or upload blueprints for a detailed engineering analysis.
        </p>
      </div>

      {serverError && (
        <div className="flex items-center space-x-2 text-xs text-rose-700 bg-rose-50 p-3 rounded-lg border border-rose-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Full Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="e.g. Eleanor Vance"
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
              placeholder="eleanor@example.com"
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

      {/* Phone & Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
            Phone Number (Auto-Masked) *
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
            Project Category *
          </label>
          <select
            {...register("projectType")}
            className="w-full px-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
          >
            <option value="Glass Block Windows & Walls">Glass Block Windows & Walls</option>
            <option value="Frameless Shower Enclosures">Frameless Shower Enclosures</option>
            <option value="Architectural Partition Walls">Architectural Partition Walls</option>
            <option value="Glass Flooring & Stair Treads">Glass Flooring & Stair Treads</option>
            <option value="Bullet-Resistant Glass">Bullet-Resistant Glass</option>
            <option value="Commercial Storefronts">Commercial Storefronts</option>
          </select>
        </div>
      </div>

      {/* Preferred Consultation Date */}
      <div>
        <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
          Target Date for Installation / Site Survey
        </label>
        <div className="relative">
          <Calendar className="w-4 h-4 text-brand-slate/40 absolute left-3 top-3" />
          <input
            type="date"
            {...register("preferredDate")}
            className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-1.5">
          Project Details & Dimensions *
        </label>
        <textarea
          rows={4}
          placeholder="Please describe approximate dimensions, architectural style preferences, and any specific structural requirements..."
          {...register("message")}
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-brand-border text-xs sm:text-sm font-medium text-brand-slate focus:outline-none focus:ring-2 focus:ring-brand-champagne"
        />
        {errors.message && (
          <span className="text-[11px] text-rose-600 mt-1 block">
            {errors.message.message}
          </span>
        )}
      </div>

      {/* File Dropzone */}
      <div>
        <label className="block text-xs font-semibold text-brand-slate uppercase tracking-wider mb-2">
          Upload Plans, Photos or Blueprints (Optional)
        </label>
        <FileDropzone onFilesChange={setAttachedFiles} />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 rounded-xl bg-brand-slate text-brand-sand font-semibold text-sm hover:bg-brand-slate-light transition duration-200 shadow-xl flex items-center justify-center space-x-2 border border-brand-champagne/30 disabled:opacity-50"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-brand-champagne border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4 text-brand-champagne" />
            <span>Submit Booking Request</span>
          </>
        )}
      </button>
    </form>
  );
}
