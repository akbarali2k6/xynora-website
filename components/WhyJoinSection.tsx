"use client";

import React from "react";
import { motion } from "framer-motion";
import { BENEFITS_DATA } from "@/lib/data/landing-data";
import {
  Clock,
  MapPin,
  BrainCircuit,
  GraduationCap,
  ShieldAlert,
  UserCheck,
  Calendar,
  FileCheck2,
  Sparkles,
} from "lucide-react";

const benefitIconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-emerald-600" />,
  MapPin: <MapPin className="w-6 h-6 text-indigo-600" />,
  BrainCircuit: <BrainCircuit className="w-6 h-6 text-brand-600" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-purple-600" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-amber-600" />,
  UserCheck: <UserCheck className="w-6 h-6 text-blue-600" />,
  Calendar: <Calendar className="w-6 h-6 text-teal-600" />,
  FileCheck2: <FileCheck2 className="w-6 h-6 text-emerald-600" />,
};

export const WhyJoinSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50/50 relative overflow-hidden" id="why-join">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Why Join This Masterclass</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for Real Growth & Flexible Work
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Everything you need to launch a legitimate remote journey without stress or upfront fees.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {BENEFITS_DATA.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-premium hover:shadow-premium-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon & Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-13 h-13 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 group-hover:bg-emerald-50 group-hover:border-emerald-100 transition-colors duration-300">
                    {benefitIconMap[benefit.iconName] || <Clock className="w-6 h-6 text-brand-600" />}
                  </div>

                  {benefit.badge && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-700 transition-colors">
                      {benefit.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Bottom Subtle Checkmark */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>100% Learner Approved</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
