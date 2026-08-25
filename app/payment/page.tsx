"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { QrCode, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, Copy, Smartphone } from "lucide-react";

function PaymentContent() {
  const searchParams = useSearchParams();
  const refId = searchParams.get("ref") || "ENR-782910";
  const email = searchParams.get("email") || "your-email@example.com";

  return (
    <div className="max-w-xl mx-auto px-4 py-36">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-tahoe-card p-8 sm:p-10 rounded-3xl border border-white/15 text-center space-y-6"
      >
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-electric">
          <Smartphone className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Order Reference: {refId}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Complete UPI Payment
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Pay <strong className="text-emerald-400 text-base font-bold">₹499</strong> to unlock full instant lifetime access.
          </p>
        </div>

        {/* UPI QR & Details Placeholder */}
        <div className="p-6 rounded-2xl bg-black/60 border border-white/10 space-y-4 text-xs text-slate-300">
          <div className="w-44 h-44 mx-auto rounded-2xl bg-white p-3 flex flex-col items-center justify-center text-black shadow-lg">
            <QrCode className="w-36 h-36 text-slate-900" />
          </div>

          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5 font-mono">
              <span className="text-slate-400">UPI ID:</span>
              <span className="text-white font-bold">xynora@upi</span>
            </div>

            <p className="text-[11px] text-slate-400">
              Scan with GPay, PhonePe, Paytm, or any UPI app.
            </p>
          </div>
        </div>

        {/* Order Details */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-left text-xs text-slate-400 space-y-1.5">
          <div className="flex justify-between">
            <span>Course:</span>
            <span className="text-white font-medium">Digital Growth Masterclass</span>
          </div>
          <div className="flex justify-between">
            <span>Registered Email:</span>
            <span className="text-white font-medium">{email}</span>
          </div>
        </div>

        {/* Confirmation Action */}
        <div className="space-y-3 pt-2">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-emerald-500/20 text-sm"
          >
            <span>I Have Completed the Payment</span>
            <CheckCircle2 className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Access link is automatically activated upon UPI transaction verification</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian-950 text-slate-100 selection:bg-emerald-500 selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<div className="text-center py-40 text-slate-400">Loading checkout...</div>}>
          <PaymentContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
