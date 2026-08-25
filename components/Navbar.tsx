"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X, Sparkles, TrendingUp, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isEarnPage = pathname === "/earn-with-us";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Why Xynora", href: "/#why-xynora" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Apple Tahoe Liquid Glass Floating Capsule */}
        <div
          className={`px-5 sm:px-7 py-3 rounded-full transition-all duration-300 flex items-center justify-between ${
            scrolled ? "glass-tahoe-nav shadow-tahoe" : "glass-tahoe-nav"
          }`}
        >
          {/* Brand Wordmark & Back Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 group cursor-pointer"
              aria-label="XYNORA Homepage"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 border border-sand-500/40 shadow-crimson group-hover:scale-105 transition-transform duration-300 bg-obsidian-950">
                <img
                  src="/xynora-mark.png"
                  alt="XYNORA Emblem"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-lg sm:text-xl font-extrabold tracking-wider text-pearl-100">
                XYNORA<span className="text-sand-400">.</span>
              </span>
            </Link>

            {isEarnPage && (
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-pearl-300 hover:text-white border border-white/10 transition-colors ml-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            )}
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-pearl-300">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-sand-300 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Button Group: Earn With Us (Green Money Vibe) + Let's Build */}
          <div className="hidden md:flex items-center gap-3">
            {/* Earn With Us Tab Button with Green Money Vibe & Shimmer */}
            {!isEarnPage ? (
              <Link
                href="/earn-with-us"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-extrabold text-xs transition-all duration-300 shadow-[0_0_25px_-3px_rgba(16,185,129,0.5)] hover:shadow-[0_0_35px_-2px_rgba(16,185,129,0.7)] hover:scale-105 active:scale-95 border border-emerald-300/40"
              >
                <span className="text-sm leading-none">💸</span>
                <span>Earn with Us</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-crimson-600/20 border border-crimson-500/30 hover:border-crimson-400/60 text-crimson-300 hover:text-pearl-100 text-xs font-bold transition-all duration-200 shadow-sm hover:scale-105"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Agency Home</span>
              </Link>
            )}

            {/* Let's Build CTA */}
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-crimson-600 to-crimson-700 hover:from-crimson-500 hover:to-crimson-600 text-pearl-100 text-xs sm:text-sm font-bold px-4 sm:px-5 py-2 rounded-full shadow-crimson hover:shadow-crimson-lg hover:-translate-y-0.5 transition-all duration-200 border border-crimson-400/30"
            >
              <span>Let's Build</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            {!isEarnPage ? (
              <Link
                href="/earn-with-us"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-[11px] font-extrabold shadow-sm"
              >
                <span>💸</span>
                <span>Earn</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-crimson-600/20 border border-crimson-500/30 text-crimson-300 text-[11px] font-bold"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Home</span>
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-1.5 rounded-full text-pearl-300 hover:text-white bg-white/5 border border-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="md:hidden mt-2 max-w-7xl mx-auto glass-tahoe-card p-6 rounded-3xl space-y-4"
          >
            <nav className="flex flex-col space-y-3 text-sm font-semibold text-pearl-200">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 border-b border-white/5 hover:text-sand-300 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              
              {!isEarnPage ? (
                <Link
                  href="/earn-with-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold flex items-center justify-between shadow-md"
                >
                  <span className="flex items-center gap-2">
                    <span>💸</span>
                    <span>Earn with Us — Masterclass</span>
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-crimson-400 font-bold flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Main Agency Website</span>
                </Link>
              )}
            </nav>
            <div className="pt-2">
              <a
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-crimson-600 to-crimson-700 text-pearl-100 font-bold py-3 px-6 rounded-full shadow-crimson"
              >
                <span>Let's Build</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
