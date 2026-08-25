"use client";

import React from "react";
import { motion } from "framer-motion";
import { TRUST_METRICS } from "@/lib/data/landing-data";
import { Users, MessageSquare, Video, Star, ShieldCheck } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-6 h-6 text-brand-600" />,
  MessageSquare: <MessageSquare className="w-6 h-6 text-accent-600" />,
  Video: <Video className="w-6 h-6 text-emerald-600" />,
  Star: <Star className="w-6 h-6 text-amber-500 fill-amber-400" />,
};

export const TrustSection: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
            <span>Empowering Aspirants Across India</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Trusted Platform Engagement & Community Reach
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Real metrics representing our commitment to transparent remote work education and skill building.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {iconMap[metric.iconName] || <Users className="w-6 h-6 text-brand-600" />}
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {metric.value}
                </div>

                <h3 className="mt-1 text-base font-bold text-slate-800">
                  {metric.label}
                </h3>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
