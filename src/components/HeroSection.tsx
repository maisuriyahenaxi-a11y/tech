"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Cpu, Layers, Sparkles, Zap } from "lucide-react";

const HeroScene3D = dynamic(
  () => import("./HeroScene3D").then((mod) => mod.HeroScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center">
        <div className="h-36 w-36 rounded-full border-4 border-[#E31837]/20 border-t-[#E31837] animate-spin" />
      </div>
    ),
  }
);

interface HeroSectionProps {
  onConnectExperts: () => void;
}

const FLOATING_CARDS = [
  {
    label: "AI-Driven Transformation",
    icon: BrainCircuit,
    position: "top-2 left-0 lg:left-2",
  },
  {
    label: "Intelligent Enterprise",
    icon: Layers,
    position: "top-10 right-0 lg:right-2",
  },
  {
    label: "Engineering Excellence",
    icon: Cpu,
    position: "bottom-16 left-0 lg:left-2",
  },
  {
    label: "Scale at Speed",
    icon: Zap,
    position: "bottom-14 right-0 lg:right-2",
  },
];

export function HeroSection({ onConnectExperts }: HeroSectionProps) {
  const scrollToCapabilities = () => {
    document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFFFFF] bg-editorial-grid pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Subtle Mahindra Red & Silver Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#E31837]/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -left-24 h-[420px] w-[420px] rounded-full bg-[#C7CBD1]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#151515]/12 bg-white/95 px-4 py-1.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#E31837]" />
              <span className="text-[11px] font-bold tracking-[0.15em] text-[#353535] uppercase">
                GLOBAL TECHNOLOGY PARTNER | AI | ENGINEERING | CLOUD
              </span>
            </div>

            {/* Brand Identifier & Promise */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-xs font-bold tracking-[0.22em] uppercase text-[#151515]">
                TECH MAHINDRA
              </span>
              <span className="h-3.5 w-px bg-[#C7CBD1]" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#E31837]">
                SCALE AT SPEED™
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight leading-[1.05] text-[#151515]">
              Transforming Enterprises.{" "}
              <span className="block bg-gradient-to-r from-[#E31837] to-[#A80F2B] bg-clip-text text-transparent">
                Accelerating Tomorrow.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#353535] leading-relaxed max-w-xl">
              At Tech Mahindra, we combine human ingenuity, advanced technology, and deep
              industry expertise to help global enterprises reinvent their businesses,
              unlock intelligent growth, and scale at speed.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToCapabilities}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-[0_14px_30px_-10px_rgba(227,24,55,0.48)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onConnectExperts}
                className="inline-flex items-center gap-2 rounded-full border border-[#151515]/15 bg-white hover:bg-[#F7F7F8] text-[#151515] font-semibold text-sm sm:text-base px-6 py-3.5 shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Connect With Our Experts</span>
              </button>
            </div>

            {/* Creative Direction & Brand Statement */}
            <div className="pt-4 border-t border-[#151515]/10 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-[#353535]">
                Think boldly. Design intelligently. Engineer beautifully. Build for the future.
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#151515] text-white px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E31837]" />
                SCALE AT SPEED™
              </span>
            </div>
          </motion.div>

          {/* Right Signature 3D Lozenge Experience + Floating Info Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            {/* 4 Floating Information Cards on Tablet/Desktop */}
            {FLOATING_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  className={`hidden sm:flex items-center gap-2.5 glass-surface-strong rounded-2xl px-3.5 py-2.5 absolute z-20 ${card.position}`}
                >
                  <div className="h-8 w-8 rounded-xl bg-[#E31837]/10 text-[#E31837] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#151515] whitespace-nowrap">
                    {card.label}
                  </span>
                </motion.div>
              );
            })}

            <HeroScene3D />

            {/* Mobile compact grid for the 4 cards */}
            <div className="grid grid-cols-2 gap-2.5 mt-4 sm:hidden">
              {FLOATING_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="flex items-center gap-2 rounded-xl bg-[#F7F7F8] border border-[#151515]/10 px-3 py-2"
                  >
                    <Icon className="w-4 h-4 text-[#E31837] shrink-0" />
                    <span className="text-[11px] font-bold text-[#151515] leading-tight">
                      {card.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
