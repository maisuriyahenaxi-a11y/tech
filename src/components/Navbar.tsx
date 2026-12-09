"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/enterpriseData";
import { TechMahindraLogo } from "./TechMahindraLogo";

interface NavbarProps {
  activeSection: string;
  onLetsTalk: () => void;
}

export function Navbar({ activeSection, onLetsTalk }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/88 backdrop-blur-xl border-b border-[#151515]/8 shadow-[0_8px_30px_rgba(21,21,21,0.06)]"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="shrink-0 focus:outline-none"
          aria-label="Tech Mahindra Home"
        >
          <TechMahindraLogo variant="light" />
        </a>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-0.5 rounded-full p-1.5 transition-all ${
            scrolled
              ? "bg-[#F7F7F8]/90 border border-[#151515]/8"
              : "bg-white/80 backdrop-blur-md border border-[#151515]/10 shadow-sm"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 text-[13px] font-semibold rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-[#353535] hover:text-[#151515]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#151515] shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLetsTalk}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 text-white text-sm font-semibold px-5 py-2.5 shadow-[0_10px_24px_-6px_rgba(227,24,55,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#151515]/12 bg-white/95 text-[#151515] shadow-sm cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl glass-surface-strong p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#151515] text-white"
                        : "text-[#353535] hover:bg-[#F7F7F8]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onLetsTalk();
                }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E31837] to-[#A80F2B] text-white font-semibold py-3 text-sm shadow-md cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
