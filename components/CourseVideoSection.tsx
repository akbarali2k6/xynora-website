"use client";

import React, { useState } from "react";
import {
  Play,
  Sparkles,
  Volume2,
  ShieldCheck,
  CheckCircle2,
  Laptop,
  MessageCircle,
  FileText,
  Key,
} from "lucide-react";
import { motion } from "framer-motion";

interface CourseVideoSectionProps {
  videoUrl?: string; // Replace with admin upload URL
  title?: string;
  subtitle?: string;
}

export const CourseVideoSection: React.FC<CourseVideoSectionProps> = ({
  videoUrl,
  title = "Demo Class: What Happens After You Register?",
  subtitle = "Take a peek inside the student portal, see the automated login process, and preview your first masterclass module.",
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const workflowSteps = [
    {
      icon: <Key className="w-4 h-4 text-sand-400" />,
      title: "1. Instant Portal Access",
      desc: "Receive your unique login credentials via Email & WhatsApp in under 60 seconds.",
    },
    {
      icon: <Laptop className="w-4 h-4 text-crimson-400" />,
      title: "2. Guided Onboarding",
      desc: "Step-by-step walkthrough to set up your personal learning dashboard and workspace.",
    },
    {
      icon: <FileText className="w-4 h-4 text-sand-300" />,
      title: "3. Actionable Templates",
      desc: "Direct access to downloadable outreach pitch scripts, client agreements, and calculators.",
    },
    {
      icon: <MessageCircle className="w-4 h-4 text-sand-400" />,
      title: "4. Community & Mentor Support",
      desc: "Private channel access to ask questions directly and get feedback on client proposals.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="glass-tahoe-card p-6 sm:p-10 rounded-3xl border border-white/15 space-y-8 max-w-4xl mx-auto overflow-hidden relative"
    >
      {/* Ambient Glow Behind Video Frame */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-64 bg-crimson-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Video Section Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sand-500/15 border border-sand-500/30 text-sand-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-sand-400" />
          <span>FREE DEMO CLASS &amp; PORTAL TOUR</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-pearl-100 leading-tight">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-pearl-300/80">
          {subtitle}
        </p>
      </div>

      {/* 16:9 Mobile-First Video Player Frame */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl group">
        {isPlaying && videoUrl ? (
          <iframe
            src={`${videoUrl}?autoplay=1&rel=0`}
            title="Demo Class & Portal Walkthrough"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <div
            onClick={() => setIsPlaying(true)}
            className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center cursor-pointer bg-gradient-to-tr from-obsidian-950 via-slate-900/95 to-crimson-950/40 select-none"
          >
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#b38f6f_1px,transparent_1px)] [background-size:20px_20px]" />

            {/* Top Video Status Badge */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-mono text-sand-300 font-semibold">
              <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
              <span>PREVIEW READY &bull; ADMIN UPLOADABLE</span>
            </div>

            {/* Play Button Trigger */}
            <button
              type="button"
              aria-label="Play demo class preview"
              className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-crimson-600 via-crimson-700 to-sand-600 text-pearl-100 flex items-center justify-center shadow-crimson group-hover:scale-110 active:scale-95 transition-all duration-300 border border-sand-500/30"
            >
              <span className="absolute inset-0 rounded-full bg-crimson-500/40 animate-ping opacity-60 pointer-events-none" />
              <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-pearl-100 translate-x-0.5" />
            </button>

            {/* Caption */}
            <div className="relative z-10 mt-5 space-y-1">
              <span className="text-xs sm:text-sm font-bold text-pearl-100 tracking-wide block">
                Click to Watch 3-Minute Demo Class
              </span>
              <p className="text-[11px] text-pearl-300/70">
                Inside the Student Portal &bull; Automated Login &bull; First Class Preview
              </p>
            </div>

            {/* Corner Indicators */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] text-pearl-300/60 font-mono">
              <span className="flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-sand-400" /> Stereo Audio
              </span>
              <span>1080p Full HD</span>
            </div>
          </div>
        )}
      </div>

      {/* Post-Registration Workflow Breakdown */}
      <div className="pt-2 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-sand-300/80 text-center sm:text-left">
          What Happens The Moment You Complete Registration:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {workflowSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1.5 hover:border-sand-500/30 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-white/5 border border-white/10">
                  {step.icon}
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-pearl-100">
                  {step.title}
                </h4>
              </div>
              <p className="text-[11px] sm:text-xs text-pearl-300/70 leading-relaxed pl-7">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Trust Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-xs text-pearl-300/70 border-t border-white/5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-sand-400" />
          <span>100% Automated Access &bull; WhatsApp + Email Instant Delivery</span>
        </div>
        <span className="font-mono text-sand-400 text-[11px]">
          [ Mobile, Tablet &amp; Desktop Optimized ]
        </span>
      </div>
    </motion.div>
  );
};
