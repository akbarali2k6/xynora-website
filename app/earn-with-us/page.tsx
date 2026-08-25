"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseEnrollmentForm } from "@/components/CourseEnrollmentForm";
import { CourseVideoSection } from "@/components/CourseVideoSection";
import {
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Lock,
  Zap,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Award,
  Video,
  ArrowLeft,
  Clock,
  Globe2,
} from "lucide-react";

export default function EarnWithUsPage() {
  const modules = [
    {
      title: "Foundations of High-Ticket Remote Work",
      desc: "Unlocking legitimate digital opportunities, setting up international client invoicing, and positioning your skills.",
    },
    {
      title: "High-Income Skill Acquisition Blueprint",
      desc: "Mastering practical digital workflows: copy systems, web platform management, automation, and client ops.",
    },
    {
      title: "Client Acquisition & Outbound Conversion",
      desc: "Proven proposal frameworks, cold outreach templates that convert, and pricing strategy for modern creators & freelancers.",
    },
    {
      title: "Scaling to Predictable Retainer Revenue",
      desc: "How to turn single one-off gigs into high-value monthly retainers and automated execution funnels.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-obsidian-950 text-pearl-100 selection:bg-crimson-600 selection:text-pearl-100 relative">
      {/* Translucent Navbar */}
      <Navbar />

      {/* Hero Header */}
      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Quick Breadcrumb Back Button */}
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-tahoe-card text-xs font-semibold text-pearl-300 hover:text-white hover:border-sand-500/40 transition-all duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 text-sand-400 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to XYNORA Agency</span>
            </Link>
          </div>

          {/* Top Banner & Title */}
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Top Highlight Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-wide shadow-crimson"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-crimson-500"></span>
              </span>
              <span>✨ No Age Limits &bull; Work 2–4 Hours a Day &bull; Earn Anytime, Anywhere</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-pearl-100 tracking-tight leading-[1.12]"
            >
              Digital Growth & Remote <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sand-300 via-crimson-400 to-sand-400">
                Income Masterclass
              </span>
            </motion.h1>

            {/* Opening Key Highlights Bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="glass-tahoe-card p-4 rounded-2xl border border-sand-500/30 max-w-2xl mx-auto flex flex-wrap items-center justify-around gap-4 text-xs font-semibold text-pearl-200"
            >
              <div className="flex items-center gap-2 text-sand-300">
                <CheckCircle2 className="w-4 h-4 text-sand-400 shrink-0" />
                <span>Zero Age Restrictions (18+)</span>
              </div>
              <div className="flex items-center gap-2 text-sand-300">
                <Clock className="w-4 h-4 text-sand-400 shrink-0" />
                <span>Just 2–4 Hours Daily</span>
              </div>
              <div className="flex items-center gap-2 text-sand-300">
                <Globe2 className="w-4 h-4 text-sand-400 shrink-0" />
                <span>100% Work from Anywhere</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-base sm:text-lg text-pearl-300/85 font-normal leading-relaxed"
            >
              There are <strong className="text-pearl-100 font-semibold">no age limits</strong>—whether you are a student, homemaker, working professional, or looking for extra income. You can learn and earn <strong className="text-sand-300 font-semibold">anytime, anywhere</strong> by dedicating just <strong className="text-pearl-100 font-semibold">2 to 4 hours a day</strong>.
            </motion.p>
          </div>

          {/* Pricing & Course Highlights Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-tahoe-card p-8 sm:p-12 rounded-3xl border border-white/15 relative overflow-hidden"
          >
            {/* Ambient Corner Light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-crimson-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Column: What's Included */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2 text-xs font-bold text-sand-400 tracking-wider uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>COMPLETE CURRICULUM PACKAGE</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-pearl-100">
                  Everything You Need to Succeed
                </h2>

                <div className="space-y-4 pt-2">
                  {modules.map((mod, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-sand-400 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-pearl-100">{mod.title}</h3>
                        <p className="text-xs text-pearl-300/70 mt-0.5">{mod.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Additional Features */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-pearl-300/80">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-sand-400" />
                    <span>HD Video Modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-sand-400" />
                    <span>Copy-Paste Pitch Templates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-sand-400" />
                    <span>Verified Certification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-sand-400" />
                    <span>Lifetime Future Updates</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Pricing Box */}
              <div className="lg:col-span-5 bg-black/60 p-8 rounded-3xl border border-white/10 text-center space-y-6 backdrop-blur-xl">
                <div className="inline-block px-3 py-1 rounded-full bg-sand-500/20 text-sand-300 text-xs font-bold uppercase tracking-wider">
                  Limited Early Bird Offer
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-pearl-300/50 line-through">Regular Price ₹4,999</span>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl sm:text-5xl font-black text-pearl-100">₹499</span>
                    <span className="text-xs text-pearl-300/60 uppercase font-semibold">/ One-time</span>
                  </div>
                  <p className="text-[11px] text-sand-400 font-semibold">
                    (Minimum introductory price &bull; 90% OFF)
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/5 text-xs text-pearl-300/80 space-y-1">
                  <p className="font-semibold text-pearl-100">Instant Automated Enrollment</p>
                  <p className="text-[11px] text-pearl-300/60">Get course login details sent directly to your WhatsApp & Email.</p>
                </div>

                <a
                  href="#enroll-form"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-400 text-black font-black text-sm py-4 px-6 rounded-2xl shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] hover:shadow-[0_0_45px_-3px_rgba(16,185,129,0.7)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer border border-emerald-300/40"
                >
                  <span className="text-base">💸</span>
                  <span>Register &amp; Claim Discount (₹499)</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </a>
              </div>

            </div>
          </motion.div>

          {/* Demo Class & Post-Registration Walkthrough Video Section */}
          <CourseVideoSection />

          {/* Registration Form Anchor */}
          <div id="enroll-form" className="pt-4">
            <CourseEnrollmentForm />
          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
