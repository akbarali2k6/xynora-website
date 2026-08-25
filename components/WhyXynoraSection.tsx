"use client";

import React from "react";
import { motion } from "framer-motion";
import { PILLARS_DATA } from "@/lib/data/xynora-data";
import { Target, Layers, Terminal, Zap } from "lucide-react";

const pillarIcons: Record<string, React.ReactNode> = {
  Target: <Target className="w-6 h-6 text-sand-400" />,
  Layers: <Layers className="w-6 h-6 text-crimson-400" />,
  Terminal: <Terminal className="w-6 h-6 text-sand-300" />,
  Zap: <Zap className="w-6 h-6 text-crimson-300" />,
};

export const WhyXynoraSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-950 relative border-t border-white/5 overflow-hidden" id="why-xynora">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-sand-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
            <span>THE XYNORA APPROACH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight leading-tight">
            Ideas Are Easy. <br className="hidden sm:inline" />
            <span className="gradient-text-crimson">Execution Is Everything.</span>
          </h2>
          <p className="text-sm sm:text-base text-pearl-300/75">
            Four foundational pillars that govern how we engineer high-impact solutions for modern brands.
          </p>
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS_DATA.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-tahoe-card p-8 rounded-3xl border border-white/10 hover:border-sand-500/40 hover:bg-sand-500/[0.04] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Number & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl font-extrabold text-white/20 group-hover:text-sand-400/80 font-mono transition-colors">
                    {pillar.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-crimson-600/20 group-hover:border-crimson-500/40 transition-all duration-300">
                    {pillarIcons[pillar.iconName] || <Zap className="w-6 h-6 text-sand-400" />}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-pearl-100 mb-2 group-hover:text-sand-300 transition-colors">
                  {pillar.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm font-semibold text-pearl-200 leading-snug">
                  {pillar.summary}
                </p>

                {/* Description */}
                <p className="mt-3 text-xs text-pearl-300/70 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Line Indicator */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" />
                <span className="text-[11px] font-semibold text-sand-400 uppercase tracking-wider font-mono">
                  Core Principle
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
