"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Calendar, MessageSquare, PhoneCall, Sparkles, ArrowRight } from "lucide-react";

interface SuccessCardProps {
  fullName: string;
  email: string;
  batchTime: string;
  registrationId?: string;
  onRegisterAnother?: () => void;
}

export const SuccessCard: React.FC<SuccessCardProps> = ({
  fullName,
  email,
  batchTime,
  registrationId = "REG-" + Math.floor(100000 + Math.random() * 900000),
  onRegisterAnother,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-2xl space-y-6 text-center"
    >
      {/* Check Icon */}
      <div className="w-16 h-16 rounded-full bg-emerald-100 border-4 border-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
        <CheckCircle className="w-9 h-9" />
      </div>

      {/* Greeting */}
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Registration Request Received
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Hi, {fullName} 👋
        </h3>
        <p className="text-base font-semibold text-emerald-700">
          Thank you for registering!
        </p>
      </div>

      {/* Body Message as explicitly requested */}
      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-3 text-left">
        <p className="font-medium">
          Your registration request has been received successfully.
        </p>
        <p>
          Our team will review your details for the <strong className="text-slate-900 font-semibold">{batchTime}</strong> session.
        </p>
        <p>
          If selected for the upcoming webinar, our team will contact you shortly via Email (<strong className="text-slate-900 font-semibold">{email}</strong>) and WhatsApp with the next steps and direct access link.
        </p>
        <div className="pt-2 flex items-center gap-2 text-emerald-800 font-semibold text-xs">
          <PhoneCall className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Please keep your phone available. We look forward to meeting you!</span>
        </div>
      </div>

      {/* Registration Details Box */}
      <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-brand-400" />
          <span>Selected Batch: <strong className="text-brand-300">{batchTime}</strong></span>
        </div>
        <div className="text-slate-400">
          Ref ID: <code className="text-slate-200 font-mono font-bold">{registrationId}</code>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 space-y-3">
        <a
          href="https://whatsapp.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all text-sm"
        >
          <MessageSquare className="w-4.5 h-4.5" />
          <span>Join WhatsApp Updates Group</span>
          <ArrowRight className="w-4 h-4" />
        </a>

        {onRegisterAnother && (
          <button
            onClick={onRegisterAnother}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline transition-colors cursor-pointer"
          >
            Register another seat
          </button>
        )}
      </div>
    </motion.div>
  );
};
