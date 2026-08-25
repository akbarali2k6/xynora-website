"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema, RegistrationFormData } from "@/lib/schemas/registration";
import { submitWebinarRegistration } from "@/lib/api/registration";
import { SuccessCard } from "./SuccessCard";
import { motion } from "framer-motion";
import { User, Phone, Mail, Clock, CheckSquare, ShieldCheck, Loader2, Sparkles, AlertCircle } from "lucide-react";

export const RegistrationForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      batchTime: "Sunday 11:00 AM IST",
      agreedToTerms: true,
    },
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await submitWebinarRegistration(data);
      if (response.success) {
        setSubmittedData(data);
      } else {
        setSubmitError(response.error || "Registration failed. Please try again.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitError(null);
    reset();
  };

  return (
    <section className="py-20 bg-hero-gradient relative" id="register">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reserve Your 100% Free Seat</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Register For The Live Remote Work Masterclass
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Fill in your details below. Limited seats available to maintain interactive Q&A quality.
          </p>
        </div>

        {/* Form Container OR Success Card */}
        <div className="max-w-xl mx-auto">
          {submittedData ? (
            <SuccessCard
              fullName={submittedData.fullName}
              email={submittedData.email}
              batchTime={submittedData.batchTime}
              onRegisterAnother={handleReset}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-7 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xl relative"
            >
              {/* Top Banner inside card */}
              <div className="mb-6 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-between text-xs font-semibold text-emerald-800">
                <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Batch: This Sunday</span>
                </span>
                <span className="text-slate-600">100% Free • Meta Approved</span>
              </div>

              {submitError && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      {...register("fullName")}
                      className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white transition-all outline-none ${
                        errors.fullName
                          ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                          : "border-slate-200 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20"
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-red-500 font-medium pl-1">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label htmlFor="mobileNumber" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Indian Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <span className="text-xs font-bold text-slate-500 mr-1">+91</span>
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      id="mobileNumber"
                      type="tel"
                      maxLength={10}
                      placeholder="e.g. 9876543210"
                      {...register("mobileNumber")}
                      className={`w-full pl-16 pr-4 py-3.5 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white transition-all outline-none ${
                        errors.mobileNumber
                          ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                          : "border-slate-200 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20"
                      }`}
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-xs text-red-500 font-medium pl-1">{errors.mobileNumber.message}</p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. priya.sharma@example.com"
                      {...register("email")}
                      className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-sm text-slate-900 bg-slate-50/50 focus:bg-white transition-all outline-none ${
                        errors.email
                          ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                          : "border-slate-200 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-500 font-medium pl-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Batch Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="batchTime" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Preferred Batch Slot <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4.5 h-4.5" />
                    </div>
                    <select
                      id="batchTime"
                      {...register("batchTime")}
                      className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-slate-50/50 focus:bg-white focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 transition-all outline-none cursor-pointer"
                    >
                      <option value="Sunday 11:00 AM IST">Sunday Morning — 11:00 AM IST</option>
                      <option value="Sunday 04:00 PM IST">Sunday Evening — 04:00 PM IST</option>
                    </select>
                  </div>
                </div>

                {/* Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      {...register("agreedToTerms")}
                      className="mt-1 rounded border-slate-300 text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="text-xs text-slate-600 leading-snug">
                      I agree to be contacted via WhatsApp, Email, or SMS regarding the webinar access link and session updates.
                    </span>
                  </label>
                  {errors.agreedToTerms && (
                    <p className="text-xs text-red-500 font-medium pl-7 mt-1">{errors.agreedToTerms.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold text-base py-4 px-6 rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-xl transition-all duration-200 disabled:opacity-75 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing Registration...</span>
                    </>
                  ) : (
                    <>
                      <CheckSquare className="w-5 h-5 text-emerald-200" />
                      <span>Complete Free Registration</span>
                    </>
                  )}
                </button>

                {/* Security Note */}
                <div className="pt-2 text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
                  <span>100% Privacy Protection • Zero Spam Guarantee</span>
                </div>

              </form>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
