"use client";

import React from "react";
import { motion } from "framer-motion";
import { ABOUT_DATA } from "@/lib/data/xynora-data";
import { Sparkles } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-950 relative border-t border-white/5 overflow-hidden" id="about">
      {/* Background Ambient Sand Light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-sand-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-sand-400" />
              <span>{ABOUT_DATA.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight leading-[1.15]">
              {ABOUT_DATA.heading}
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-crimson-600 via-sand-500 to-transparent rounded-full" />
          </motion.div>

          {/* Right Column: Narrative & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-lg sm:text-xl text-pearl-200 leading-relaxed font-medium">
              {ABOUT_DATA.leadParagraph}
            </p>

            <p className="text-sm sm:text-base text-pearl-300/75 leading-relaxed">
              {ABOUT_DATA.subParagraph}
            </p>

            {/* 3 Core Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              {ABOUT_DATA.highlights.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                  className="glass-tahoe-card p-5 rounded-2xl border border-white/10 hover:border-sand-500/40 hover:bg-sand-500/[0.04] transition-all duration-300 space-y-2 group"
                >
                  <span className="text-xs font-mono font-bold text-sand-400 tracking-wider">
                    {item.number}
                  </span>
                  <h3 className="text-base font-bold text-pearl-100 group-hover:text-sand-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-pearl-300/70 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
