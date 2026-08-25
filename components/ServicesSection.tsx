"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { SERVICES_DATA, ServiceItem } from "@/lib/data/xynora-data";
import { Sparkles, Globe, LayoutGrid, Cpu, TrendingUp, Compass, ArrowUpRight } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6 text-sand-400" />,
  Globe: <Globe className="w-6 h-6 text-sand-300" />,
  LayoutGrid: <LayoutGrid className="w-6 h-6 text-crimson-400" />,
  Cpu: <Cpu className="w-6 h-6 text-sand-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-crimson-400" />,
  Compass: <Compass className="w-6 h-6 text-sand-300" />,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="spotlight-card glass-tahoe-card group relative p-8 rounded-3xl border border-white/10 hover:border-sand-500/40 hover:bg-sand-500/[0.03] transition-all duration-500 flex flex-col justify-between"
    >
      <div>
        {/* Top Icon & Tag */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-13 h-13 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-3.5 group-hover:scale-110 group-hover:bg-crimson-600/20 group-hover:border-crimson-500/40 transition-all duration-300">
            {iconMap[service.iconName] || <Sparkles className="w-6 h-6 text-sand-400" />}
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-pearl-300 group-hover:text-pearl-100 group-hover:bg-crimson-600 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl font-bold text-pearl-100 group-hover:text-sand-300 transition-colors">
          {service.title}
        </h3>
        <p className="text-xs font-semibold text-sand-400 mt-1">
          {service.tagline}
        </p>

        {/* Description */}
        <p className="mt-3.5 text-xs sm:text-sm text-pearl-300/70 leading-relaxed font-normal">
          {service.description}
        </p>
      </div>

      {/* Deliverables tags */}
      <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-1.5">
        {service.deliverables.map((item, i) => (
          <span
            key={i}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] text-pearl-300 border border-white/5 group-hover:border-sand-500/20 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-obsidian-900 relative overflow-hidden" id="services">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-crimson-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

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
            <span>WHAT WE DO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pearl-100 tracking-tight">
            Built for Growth.
          </h2>
          <p className="text-sm sm:text-base text-pearl-300/75 font-normal">
            Comprehensive capabilities designed to help ambitious companies build, scale, and lead in digital-first markets.
          </p>
        </motion.div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};
