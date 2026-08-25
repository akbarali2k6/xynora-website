"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Sparkles, Calendar, Mail, ArrowRight } from "lucide-react";

interface ContactSuccessCardProps {
  fullName: string;
  email: string;
  serviceType: string;
  inquiryId?: string;
  onReset?: () => void;
}

export const ContactSuccessCard: React.FC<ContactSuccessCardProps> = ({
  fullName,
  email,
  serviceType,
  inquiryId = "XYN-" + Math.floor(100000 + Math.random() * 900000),
  onReset,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="p-8 sm:p-10 rounded-3xl bg-obsidian-900/90 border border-brand-500/30 shadow-2xl space-y-6 text-center"
    >
      {/* Success Ring */}
      <div className="w-16 h-16 rounded-full bg-brand-500/20 border border-brand-500/40 text-brand-400 flex items-center justify-center mx-auto shadow-electric">
        <CheckCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-mono uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Project Inquiry Received
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
          Thank you, {fullName} 👋
        </h3>
        <p className="text-sm sm:text-base text-slate-300">
          Your project brief has been received by our strategy team.
        </p>
      </div>

      {/* Inquiry Summary Box */}
      <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/10 text-left space-y-3 text-xs sm:text-sm text-slate-300">
        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <span className="text-slate-400">Inquiry ID</span>
          <span className="font-mono font-bold text-brand-400">{inquiryId}</span>
        </div>
        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <span className="text-slate-400">Selected Focus</span>
          <span className="font-semibold text-white">{serviceType}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Confirmation Sent To</span>
          <span className="font-semibold text-white">{email}</span>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
        A senior growth strategist will review your requirements and follow up within 24 hours with strategic next steps.
      </p>

      {onReset && (
        <div className="pt-2">
          <button
            onClick={onReset}
            className="text-xs font-semibold text-slate-400 hover:text-white underline transition-colors cursor-pointer"
          >
            Submit another inquiry
          </button>
        </div>
      )}
    </motion.div>
  );
};
