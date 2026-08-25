"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TARGET_PERSONAS } from "@/lib/data/landing-data";
import { GraduationCap, Home, Briefcase, Rocket, CheckCircle, Users } from "lucide-react";

const personaIconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Rocket: <Rocket className="w-5 h-5" />,
};

export const TargetAudience: React.FC = () => {
  const [activeTab, setActiveTab] = useState(TARGET_PERSONAS[0].id);

  const activePersona = TARGET_PERSONAS.find((p) => p.id === activeTab) || TARGET_PERSONAS[0];

  return (
    <section className="py-20 bg-slate-50/60 border-t border-slate-200/60" id="who-can-join">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-indigo-600" />
            <span>Tailored For Everyone</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Who Should Attend This Webinar?
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Whether you have 2 hours a day or want to transition into full-time remote roles, this masterclass fits your goals.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {TARGET_PERSONAS.map((persona) => {
            const isActive = persona.id === activeTab;
            return (
              <button
                key={persona.id}
                onClick={() => setActiveTab(persona.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span className={isActive ? "text-brand-400" : "text-slate-500"}>
                  {personaIconMap[persona.iconName]}
                </span>
                <span>{persona.title}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Box */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePersona.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-premium grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              {/* Left Column info */}
              <div className="md:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                  {personaIconMap[activePersona.iconName]}
                  <span>{activePersona.subtitle}</span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900">
                  {activePersona.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activePersona.description}
                </p>
              </div>

              {/* Right Column Benefits List */}
              <div className="md:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Key Session Highlights For You:
                </h4>
                {activePersona.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
