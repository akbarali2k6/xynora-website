"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_DATA } from "@/lib/data/xynora-data";
import { CheckCircle2 } from "lucide-react";

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-950 relative border-t border-white/5 overflow-hidden" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
            <span>OUR FRAMEWORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight">
            From Vision to Reality.
          </h2>
          <p className="text-sm sm:text-base text-pearl-300/75">
            A battle-tested four-step execution process designed to turn complex objectives into high-velocity digital outcomes.
          </p>
        </motion.div>

        {/* 4 Steps Timeline / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {PROCESS_DATA.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-7 rounded-3xl glass-tahoe-card border border-white/10 hover:border-sand-500/40 hover:bg-sand-500/[0.04] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Step Indicator Top */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-sand-500/15 text-sand-300 border border-sand-500/30">
                    {step.stepNumber}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-mono text-pearl-300/60">
                    {step.phase}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-pearl-100 group-hover:text-sand-300 transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm text-pearl-300/75 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>

              {/* Step Highlights */}
              <div className="mt-8 pt-5 border-t border-white/5 space-y-2">
                {step.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-pearl-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sand-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
