"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export const FinalCTASection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-950 relative overflow-hidden">
      {/* Background Crimson & Sand Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-crimson-600/25 via-sand-500/10 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="p-10 sm:p-16 rounded-3xl glass-tahoe-card border border-white/15 shadow-2xl backdrop-blur-2xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-sand-400" />
            <span>LET'S COLLABORATE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-pearl-100 tracking-tight leading-[1.1]">
            Ready to Create <br />
            <span className="gradient-text-crimson">What's Next?</span>
          </h2>

          <p className="text-base sm:text-lg text-pearl-300/80 max-w-2xl mx-auto font-normal leading-relaxed">
            Let's turn your next big idea into something people remember. Partner with XYNORA to accelerate your digital growth.
          </p>

          <div className="pt-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-crimson-600 via-crimson-700 to-crimson-600 hover:from-crimson-500 hover:to-crimson-600 text-pearl-100 font-extrabold text-base px-9 py-4 rounded-full shadow-crimson hover:shadow-crimson-lg hover:-translate-y-0.5 transition-all duration-200 border border-crimson-500/30 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5 text-sand-300" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
