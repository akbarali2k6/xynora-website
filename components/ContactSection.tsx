"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormData } from "@/lib/schemas/contact";
import { submitContactInquiry } from "@/lib/api/contact";
import { ContactSuccessCard } from "./ContactSuccessCard";
import { motion } from "framer-motion";
import { Mail, Sparkles, Send, Loader2, AlertCircle, MessageSquare } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      serviceType: "Web Experiences",
      budgetRange: "$10k – $25k",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await submitContactInquiry(data);
      if (response.success) {
        setSubmittedData(data);
      } else {
        setSubmitError(response.error || "Submission failed. Please try again.");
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
    <section className="py-24 md:py-32 bg-obsidian-900 relative border-t border-white/5 overflow-hidden" id="contact">
      {/* Background ambient crimson glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-crimson-600/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sand-400" />
              <span>START A CONVERSATION</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight leading-tight">
              Let's Create <br />
              <span className="gradient-text-crimson">What's Next.</span>
            </h2>

            <p className="text-sm sm:text-base text-pearl-300/75 leading-relaxed">
              Have an ambitious vision or project? Tell us about your goals, and we'll craft the strategy, design, and engineering to realize it.
            </p>

            <div className="pt-6 border-t border-white/5 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 text-pearl-200">
                <Mail className="w-4 h-4 text-sand-400" />
                <span>Direct Inquiries: <a href="mailto:hello@xynora.com" className="text-sand-400 underline">hello@xynora.com</a></span>
              </div>
              <div className="flex items-center gap-3 text-pearl-300/60">
                <MessageSquare className="w-4 h-4 text-sand-400/60" />
                <span>Response Time: Typically within 24 hours</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form OR Success Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {submittedData ? (
              <ContactSuccessCard
                fullName={submittedData.fullName}
                email={submittedData.email}
                serviceType={submittedData.serviceType}
                onReset={handleReset}
              />
            ) : (
              <div className="p-8 sm:p-10 rounded-3xl glass-tahoe-card border border-white/10 shadow-2xl backdrop-blur-xl">
                {submitError && (
                  <div className="mb-6 p-4 rounded-xl bg-crimson-600/20 border border-crimson-500/40 text-crimson-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
                        Full Name <span className="text-sand-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Alex Morgan"
                        {...register("fullName")}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none ${
                          errors.fullName
                            ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                            : "border-white/10 focus:border-sand-500 focus:ring-2 focus:ring-sand-500/20"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-crimson-300 font-medium pl-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
                        Email Address <span className="text-sand-400">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="alex@company.com"
                        {...register("email")}
                        className={`w-full px-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none ${
                          errors.email
                            ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                            : "border-white/10 focus:border-sand-500 focus:ring-2 focus:ring-sand-500/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-crimson-300 font-medium pl-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Service & Budget Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Service Type */}
                    <div className="space-y-2">
                      <label htmlFor="serviceType" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
                        Service Focus <span className="text-sand-400">*</span>
                      </label>
                      <select
                        id="serviceType"
                        {...register("serviceType")}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/10 text-sm text-pearl-100 bg-obsidian-850 focus:border-sand-500 focus:ring-2 focus:ring-sand-500/20 transition-all outline-none cursor-pointer"
                      >
                        <option value="Brand & Identity">Brand & Identity</option>
                        <option value="Web Experiences">Web Experiences</option>
                        <option value="Digital Products">Digital Products</option>
                        <option value="Technology Solutions">Technology Solutions</option>
                        <option value="Growth & Marketing">Growth & Marketing</option>
                        <option value="Strategy & Execution">Strategy & Execution</option>
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div className="space-y-2">
                      <label htmlFor="budgetRange" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
                        Budget Range <span className="text-sand-400">*</span>
                      </label>
                      <select
                        id="budgetRange"
                        {...register("budgetRange")}
                        className="w-full px-4 py-3.5 rounded-xl border border-white/10 text-sm text-pearl-100 bg-obsidian-850 focus:border-sand-500 focus:ring-2 focus:ring-sand-500/20 transition-all outline-none cursor-pointer"
                      >
                        <option value="$5k – $10k">$5,000 – $10,000</option>
                        <option value="$10k – $25k">$10,000 – $25,000</option>
                        <option value="$25k – $50k">$25,000 – $50,000</option>
                        <option value="$50k+">$50,000+</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Overview / Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-pearl-200">
                      Project Brief / Goals <span className="text-sand-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about what you want to build, target timelines, and core challenges..."
                      {...register("message")}
                      className={`w-full px-4 py-3.5 rounded-xl border text-sm text-pearl-100 bg-black/40 focus:bg-black/60 transition-all outline-none resize-none ${
                        errors.message
                          ? "border-crimson-500/60 focus:ring-2 focus:ring-crimson-500/20"
                          : "border-white/10 focus:border-sand-500 focus:ring-2 focus:ring-sand-500/20"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-crimson-300 font-medium pl-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-crimson-600 to-crimson-700 hover:from-crimson-500 hover:to-crimson-600 text-pearl-100 font-bold text-sm sm:text-base py-4 px-6 rounded-xl shadow-crimson hover:shadow-crimson-lg transition-all duration-200 disabled:opacity-60 cursor-pointer border border-crimson-400/30"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-sand-300" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-4 h-4 text-sand-300" />
                      </>
                    )}
                  </button>

                </form>
              </div>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
