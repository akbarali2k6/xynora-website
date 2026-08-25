"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_DATA } from "@/lib/data/landing-data";
import { Image as ImageIcon, Sparkles } from "lucide-react";

export const GallerySection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50/50 border-t border-slate-200/60" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5 text-brand-600" />
            <span>Remote Lifestyle</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Empowering Modern Remote Work Culture
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A glimpse into flexible, laptop-based work environments embraced by learners across India.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-md group border border-slate-200/80 bg-slate-900 aspect-[4/3] sm:aspect-[3/4]"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent transition-opacity duration-300" />

              {/* Content Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white transform group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400 bg-slate-900/60 px-2.5 py-0.5 rounded-full inline-block mb-1.5 backdrop-blur-sm">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-slate-100 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
