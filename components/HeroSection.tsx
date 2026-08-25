"use client";

import React from "react";
import { motion } from "framer-motion";
import { BRAND_DATA } from "@/lib/data/xynora-data";
import { ArrowRight, Sparkles, MoveRight } from "lucide-react";
import { HeroCanvas } from "./HeroCanvas";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-32 pb-24 overflow-hidden bg-hero-glow">
      {/* Interactive Particle Wave Canvas */}
      <HeroCanvas />

      {/* Ambient Crimson & Sand Radial Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] bg-crimson-600/20 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-2/3 right-1/4 w-[500px] h-[300px] bg-sand-500/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Badge with Shimmer */}
        <motion.div
          initial={{ opacity: 0.8, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase mb-8 shadow-inner backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-crimson-400 animate-ping" />
          <Sparkles className="w-3.5 h-3.5 text-sand-400" />
          <span>{BRAND_DATA.badge}</span>
        </motion.div>

        {/* Main Headline - Instant Visibility */}
        <motion.h1
          initial={{ opacity: 0.9, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-pearl-100 leading-[1.08] max-w-5xl mx-auto"
        >
          {BRAND_DATA.headlinePrefix}{" "}
          <span className="gradient-text-crimson">
            {BRAND_DATA.headlineSuffix}
          </span>
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0.9, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 text-base sm:text-lg md:text-xl text-pearl-300/85 font-normal max-w-2xl mx-auto leading-relaxed"
        >
          {BRAND_DATA.heroDescription}
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0.9, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-crimson-600 via-crimson-700 to-crimson-600 hover:from-crimson-500 hover:to-crimson-600 text-pearl-100 font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-crimson hover:shadow-crimson-lg hover:-translate-y-0.5 transition-all duration-200 border border-crimson-500/30 cursor-pointer"
          >
            <span>{BRAND_DATA.primaryCTA}</span>
            <ArrowRight className="w-4 h-4 text-sand-300" />
          </a>

          <a
            href="#work"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 glass-tahoe-card hover:bg-white/10 text-pearl-200 font-semibold text-sm sm:text-base px-7 py-4 rounded-full border border-sand-500/20 hover:border-sand-500/40 transition-all duration-200 cursor-pointer"
          >
            <span>{BRAND_DATA.secondaryCTA}</span>
            <MoveRight className="w-4 h-4 text-sand-400" />
          </a>
        </motion.div>

        {/* Bottom Trust Indicators */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-xs font-semibold text-pearl-300/60 uppercase tracking-wider font-mono">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" />
            Strategy &bull; Design &bull; Tech
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sand-400" />
            Obsessive Precision
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-pearl-200" />
            Scalable Growth Systems
          </span>
        </div>

      </div>
    </section>
  );
};
