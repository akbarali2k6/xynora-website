"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROJECTS_DATA } from "@/lib/data/xynora-data";
import { ArrowUpRight, Layers } from "lucide-react";

export const SelectedWorkSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-900 relative border-t border-white/5 overflow-hidden" id="work">
      {/* Background Crimson Lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-crimson-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold tracking-widest uppercase">
              <Layers className="w-3.5 h-3.5 text-sand-400" />
              <span>PROJECT SHOWCASE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight">
              Selected Work.
            </h2>
            <p className="text-sm sm:text-base text-pearl-300/75">
              A curated look into the digital products, brand experiences, and growth engines we engineer.
            </p>
          </div>

          <div className="text-xs text-sand-400 font-mono tracking-wider">
            [ ARCHITECTURE &bull; 2026 ROADMAP ]
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl glass-tahoe-card border border-white/10 overflow-hidden hover:border-sand-500/40 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Project Preview Canvas Box with Crimson & Sand overlay */}
              <div className="relative h-64 sm:h-72 w-full bg-gradient-to-tr from-crimson-900/40 via-obsidian-900 to-sand-900/30 p-8 flex flex-col justify-between overflow-hidden">
                
                {/* Top Metas */}
                <div className="flex items-center justify-between z-10">
                  <span className="text-xs font-mono font-bold text-pearl-200 tracking-widest uppercase px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-pearl-100 group-hover:scale-110 group-hover:bg-crimson-600 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Abstract Visual Geometry Overlay */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700 bg-[radial-gradient(#b38f6f_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Bottom Stats Card */}
                <div className="z-10 flex items-center justify-between bg-black/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-sand-400 tracking-wider">
                      {project.statsLabel}
                    </p>
                    <p className="text-xs font-bold text-pearl-100 font-mono">
                      {project.statsValue}
                    </p>
                  </div>
                  <span className="text-xs text-sand-300 font-mono font-semibold">
                    {project.year}
                  </span>
                </div>

              </div>

              {/* Project Details Content */}
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-pearl-100 group-hover:text-sand-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-pearl-300/75 leading-relaxed font-normal">
                  {project.summary}
                </p>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-3 py-1 rounded-full bg-white/5 text-pearl-300 border border-white/5 group-hover:border-sand-500/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
