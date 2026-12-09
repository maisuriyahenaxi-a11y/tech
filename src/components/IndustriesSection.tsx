"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Car,
  CheckCircle2,
  Factory,
  HeartPulse,
  Radio,
  ShoppingBag,
  Sparkles,
  Tv,
  Truck,
  X,
  Zap,
} from "lucide-react";
import {
  INDUSTRIES_LIST,
  IndustryCategory,
  IndustryItem,
} from "@/data/enterpriseData";
import { TiltCard } from "./TiltCard";

const FILTER_TABS: IndustryCategory[] = [
  "All",
  "BFSI",
  "Telecom",
  "Manufacturing",
  "Automotive",
  "Healthcare",
  "Retail",
  "TME",
  "Energy",
  "Travel & Logistics",
];

const INDUSTRY_ICONS = {
  bfsi: Building2,
  telecom: Radio,
  manufacturing: Factory,
  automotive: Car,
  healthcare: HeartPulse,
  retail: ShoppingBag,
  tme: Tv,
  energy: Zap,
  travel: Truck,
} as const;

interface IndustriesSectionProps {
  onExploreWithExperts: (industryName: string) => void;
}

export function IndustriesSection({ onExploreWithExperts }: IndustriesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<IndustryCategory>("All");
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  const visibleIndustries =
    activeFilter === "All"
      ? INDUSTRIES_LIST
      : INDUSTRIES_LIST.filter((i) => i.filterKey === activeFilter);

  return (
    <section id="industries" className="relative py-20 sm:py-28 bg-[#F7F7F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] shadow-xs mb-4">
            Industries We Serve
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#151515] leading-[1.12]">
            Deep Domain Expertise Across{" "}
            <span className="text-[#E31837]">Nine Global Sectors</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#353535] leading-relaxed">
            Purpose-built industry architectures solving sector-specific regulatory,
            operational, and AI transformation challenges.
          </p>
        </motion.div>

        {/* Interactive Industry Filter Pills */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#E31837] text-white border-[#E31837] shadow-sm"
                    : "bg-white text-[#353535] border-[#151515]/10 hover:border-[#E31837]/40 hover:text-[#151515]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Industry Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleIndustries.map((ind) => {
              const Icon =
                INDUSTRY_ICONS[ind.id as keyof typeof INDUSTRY_ICONS] ?? Building2;

              return (
                <motion.div
                  layout
                  key={ind.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="flex"
                >
                  <TiltCard
                    maxTilt={6}
                    accentColor="#E31837"
                    onClick={() => setSelectedIndustry(ind)}
                    className="w-full rounded-3xl bg-white border border-[#151515]/10 hover:border-[#E31837]/45 overflow-hidden flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(21,21,21,0.08)] cursor-pointer group"
                  >
                    {/* Architectural Industry Banner + 3D Geometric Element */}
                    <div className="relative h-32 bg-[#151515] px-6 py-5 flex flex-col justify-between overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(227,24,55,0.34),transparent_60%)]"
                      />
                      <div className="absolute inset-0 bg-dark-grid opacity-45" />

                      {/* Floating 3D-styled Isometric Emblem */}
                      <div
                        aria-hidden="true"
                        className="absolute -right-4 -bottom-4 h-24 w-24 rounded-2xl border border-white/15 bg-white/[0.04] rotate-12 group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center"
                      >
                        <Icon className="w-9 h-9 text-[#E31837]/75" />
                      </div>

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#C7CBD1]">
                          {ind.themeCode}
                        </span>
                        <div className="h-9 w-9 rounded-xl bg-[#E31837] text-white flex items-center justify-center shadow-md">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="relative z-10 font-display text-lg font-bold text-white leading-snug pr-10">
                        {ind.name}
                      </h3>
                    </div>

                    {/* Content Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3.5">
                        <p className="text-sm text-[#353535] leading-relaxed">
                          {ind.tagline}
                        </p>

                        <div className="rounded-xl bg-[#F7F7F8] p-3.5 space-y-1.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#E31837]">
                            Key Industry Challenge
                          </p>
                          <p className="text-xs font-medium text-[#151515]">
                            {ind.challenges[0]}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#353535]">
                            Transformation Opportunity
                          </p>
                          <p className="text-xs font-medium text-[#353535] flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E31837] shrink-0 mt-0.5" />
                            <span>{ind.opportunities[0]}</span>
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#151515]/10 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#151515] group-hover:text-[#E31837] transition-colors">
                          Explore Industry
                        </span>
                        <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#F7F7F8] group-hover:bg-[#E31837] group-hover:text-white transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Industry Detail Modal */}
      <AnimatePresence>
        {selectedIndustry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndustry(null)}
            className="fixed inset-0 z-50 bg-[#151515]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-[#151515]/12 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#151515]/10">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E31837]/10 text-[#E31837] px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Industry Blueprint • {selectedIndustry.themeCode}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#151515]">
                    {selectedIndustry.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndustry(null)}
                  className="h-9 w-9 rounded-full bg-[#F7F7F8] hover:bg-[#E9EAED] flex items-center justify-center text-[#151515] cursor-pointer shrink-0"
                  aria-label="Close industry details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#353535] leading-relaxed">
                {selectedIndustry.tagline}
              </p>

              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E31837] mb-2.5">
                    Industry Challenges
                  </h4>
                  <ul className="space-y-2">
                    {selectedIndustry.challenges.map((c) => (
                      <li key={c} className="text-xs sm:text-sm text-[#151515] flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E31837] mt-1.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#151515] mb-2.5">
                    Tech Mahindra Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {selectedIndustry.capabilities.map((cap) => (
                      <li key={cap} className="text-xs sm:text-sm text-[#151515] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#151515] text-white p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6B81] mb-2.5">
                    Business Transformation Opportunities
                  </h4>
                  <ul className="space-y-2">
                    {selectedIndustry.opportunities.map((opp) => (
                      <li key={opp} className="text-xs sm:text-sm text-[#E9EAED] flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E31837] mt-1.5 shrink-0" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#151515]/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedIndustry.name;
                    setSelectedIndustry(null);
                    onExploreWithExperts(name);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] text-white text-sm font-semibold px-6 py-2.5 shadow-md cursor-pointer"
                >
                  <span>Explore {selectedIndustry.filterKey} Strategy</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
