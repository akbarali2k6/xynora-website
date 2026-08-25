"use client";

import React from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-950 text-pearl-300/70 py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 border border-sand-500/40 shadow-crimson bg-obsidian-950">
                <img
                  src="/xynora-mark.png"
                  alt="XYNORA Emblem"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-xl font-extrabold tracking-wider text-pearl-100">
                XYNORA<span className="text-sand-400">.</span>
              </span>
            </div>

            <p className="text-sm font-semibold text-sand-300">
              Creating What's Next.
            </p>

            <p className="text-xs text-pearl-300/70 leading-relaxed max-w-sm">
              We're more than just another agency—we're your growth partner. Building distinctive brands, high-performing websites, and smarter digital systems.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-pearl-100 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-sand-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-sand-300 transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-sand-300 transition-colors">Services</a></li>
              <li><a href="#why-xynora" className="hover:text-sand-300 transition-colors">Why Xynora</a></li>
              <li><a href="#work" className="hover:text-sand-300 transition-colors">Work</a></li>
              <li><a href="#process" className="hover:text-sand-300 transition-colors">Process</a></li>
              <li><a href="#contact" className="hover:text-sand-300 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Socials & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-pearl-100 uppercase tracking-wider">Connect</h4>
            <p className="text-xs text-pearl-300/70">
              Direct Contact: <a href="mailto:hello@xynora.com" className="text-sand-400 underline">hello@xynora.com</a>
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-medium text-pearl-300">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-sand-300 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-sand-400" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-sand-300 transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3 h-3 text-sand-400" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pearl-300/50">
          <p>© 2026 XYNORA. All rights reserved.</p>
          <p className="font-mono text-[11px] text-sand-400/70">
            MINIMAL &bull; LUXURIOUS &bull; TECHNOLOGY-DRIVEN
          </p>
        </div>

      </div>
    </footer>
  );
};
