"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { courseEnrollmentSchema, CourseEnrollmentData } from "@/lib/schemas/enrollment";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, Sparkles, Loader2, ArrowRight, ShieldCheck } from "lucide-react";

export const CourseEnrollmentForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CourseEnrollmentData>({
    resolver: zodResolver(courseEnrollmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      whatsappNumber: "",
    },
  });

  const onSubmit = async (data: CourseEnrollmentData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Failed to submit enrollment");
      }

      // Redirect user to payment URL
      if (result.paymentUrl) {
        window.location.href = result.paymentUrl;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="glass-tahoe-card p-8 sm:p-12 rounded-3xl border border-white/15 max-w-xl mx-auto relative overflow-hidden"
    >
      {/* Ambient Green Money Inner Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/15 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="text-center space-y-3 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Instant Lifetime Access
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-pearl-100">
          Secure Your Spot Today
        </h3>
        <p className="text-xs sm:text-sm text-pearl-300/80">
          Enter your details below to proceed to the secure UPI / Instant Checkout.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-3.5 rounded-xl bg-crimson-600/20 border border-crimson-500/30 text-crimson-200 text-xs text-center">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
            Full Name <span className="text-sand-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pearl-300/60">
              <User className="w-4.5 h-4.5" />
            </div>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Alex Morgan"
              {...register("fullName")}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none ${
                errors.fullName
                  ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                  : "border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              }`}
            />
          </div>
          {errors.fullName && (
            <p className="text-xs text-crimson-300 font-medium pl-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
            Email Address <span className="text-sand-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pearl-300/60">
              <Mail className="w-4.5 h-4.5" />
            </div>
            <input
              id="email"
              type="email"
              placeholder="alex@company.com"
              {...register("email")}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none ${
                errors.email
                  ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                  : "border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              }`}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-crimson-300 font-medium pl-1">{errors.email.message}</p>
          )}
        </div>

        {/* WhatsApp Number */}
        <div className="space-y-1.5">
          <label htmlFor="whatsappNumber" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
            WhatsApp Mobile Number <span className="text-sand-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pearl-300/60">
              <Phone className="w-4.5 h-4.5" />
            </div>
            <input
              id="whatsappNumber"
              type="tel"
              placeholder="+91 9876543210"
              {...register("whatsappNumber")}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none ${
                errors.whatsappNumber
                  ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                  : "border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              }`}
            />
          </div>
          {errors.whatsappNumber && (
            <p className="text-xs text-crimson-300 font-medium pl-1">{errors.whatsappNumber.message}</p>
          )}
        </div>

        {/* Submit & Proceed Button with Money Green & Gold/Sand accents */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-4 inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-400 text-black font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-[0_0_35px_-5px_rgba(16,185,129,0.6)] hover:shadow-[0_0_50px_-5px_rgba(16,185,129,0.8)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 disabled:opacity-60 cursor-pointer border border-emerald-300/40 group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-black" />
              <span>Redirecting to Payment...</span>
            </>
          ) : (
            <>
              <span className="text-xl">💰</span>
              <span>Proceed with Payment (₹499)</span>
              <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        {/* Security Trust Note */}
        <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-pearl-300/70">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Encrypted 256-bit UPI Gateway &bull; Instant Access Delivery</span>
        </div>
      </form>
    </motion.div>
  );
};
