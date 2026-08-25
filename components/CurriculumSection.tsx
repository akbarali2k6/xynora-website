"use client";

import React from "react";
import { motion } from "framer-motion";
import { CURRICULUM_DATA } from "@/lib/data/landing-data";
import { BookOpen, CheckCircle2, ArrowRight, Video } from "lucide-react";

export const CurriculumSection: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="curriculum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-brand-600" />
            <span>90-Minute Masterclass Breakdown</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What You Will Learn In The Masterclass
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A realistic, step-by-step curriculum designed to give you clarity and confidence.
          </p>
        </div>

        {/* Timeline / Module Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CURRICULUM_DATA.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative p-7 rounded-3xl bg-slate-50/70 border border-slate-200/70 hover:border-brand-300 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Step Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-100 text-brand-800 tracking-wide uppercase">
                    {item.step}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-brand-600 group-hover:border-brand-200 transition-colors">
                    <Video className="w-4 h-4" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Key Takeaway Box */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 bg-white/80 p-3.5 rounded-2xl border border-slate-100 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 font-medium">
                  <strong className="font-semibold text-slate-900">Takeaway:</strong> {item.keyTakeaway}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Ready to gain total clarity on remote opportunities?</h3>
            <p className="text-xs sm:text-sm text-slate-300">Reserve your free seat for this Sunday's live masterclass.</p>
          </div>
          <a
            href="#register"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-brand-500/20 text-sm whitespace-nowrap"
          >
            <span>Claim Free Registration</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
