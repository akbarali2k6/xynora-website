"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS_DATA } from "@/lib/data/landing-data";
import { Star, Quote, MapPin, CheckCircle2 } from "lucide-react";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>Learner Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Real Stories From Past Attendees
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Read how our masterclass gave Indian students, homemakers, and professionals practical clarity.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Profile & Tag */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-brand-500/40 shrink-0">
                      <Image
                        src={t.image}
                        alt={`${t.name} - ${t.role}`}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{t.name}</span>
                        <CheckCircle2 className="w-4 h-4 text-brand-600 inline" />
                      </h3>
                      <p className="text-xs font-medium text-slate-600">{t.role}</p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{t.location}</span>
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-800 border border-brand-200/60 shrink-0">
                    {t.tag}
                  </span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3 text-xs">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="ml-2 font-bold text-slate-800 text-xs">{t.highlight}</span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative">
                  <Quote className="w-6 h-6 text-slate-200 absolute -top-2 -left-2 -z-10 opacity-70" />
                  "{t.quote}"
                </p>
              </div>

              {/* Bottom Verification Note */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
                <span>Verified Webinar Registrant</span>
                <span className="font-semibold text-emerald-600">100% Authentic Review</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
