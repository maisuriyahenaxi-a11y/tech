"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Car,
  FlaskConical,
  Radio,
  CheckCircle2,
} from "lucide-react";
import { INNOVATION_PILLARS } from "@/data/enterpriseData";

const InnovationScene3D = dynamic(
  () => import("./InnovationScene3D").then((mod) => mod.InnovationScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[320px] sm:h-[380px] flex items-center justify-center">
        <div className="h-28 w-28 rounded-full border-4 border-[#E31837]/25 border-t-[#E31837] animate-spin" />
      </div>
    ),
  }
);

const ICONS = {
  ai: BrainCircuit,
  agentic: Bot,
  "makers-lab": FlaskConical,
  mobility: Car,
  "5g": Radio,
} as const;

interface InnovationSectionProps {
  onExploreInnovation: (topic: string) => void;
}

export function InnovationSection({ onExploreInnovation }: InnovationSectionProps) {
  const [activeId, setActiveId] = useState(INNOVATION_PILLARS[0].id);
  const activePillar =
    INNOVATION_PILLARS.find((p) => p.id === activeId) ?? INNOVATION_PILLARS[0];

  return (
    <section
      id="innovation"
      className="relative py-20 sm:py-28 bg-[#151515] text-white overflow-hidden"
    >
      {/* Ambient Red Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#E31837]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-[#A80F2B]/25 blur-3xl"
      />
      <div className="absolute inset-0 bg-dark-grid opacity-55 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#FF6B81] mb-4">
            Innovation &amp; Future Technology
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-white leading-[1.1]">
            Innovation That Moves the{" "}
            <span className="text-[#E31837]">World Forward.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#C7CBD1] leading-relaxed">
            Explore Tech Mahindra&apos;s frontier R&amp;D ecosystem spanning Agentic AI,
            Makers Lab research, Software-Defined Mobility, and Autonomous 5G Networks.
          </p>
        </motion.div>

        {/* Interactive 5-Pillar Selector */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {INNOVATION_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? BrainCircuit;
            const active = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-[#E31837] text-white border-[#E31837] shadow-[0_8px_24px_-6px_rgba(227,24,55,0.6)]"
                    : "bg-white/[0.06] text-[#C7CBD1] border-white/10 hover:bg-white/12 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{pillar.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Lab + Pillar Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-10 backdrop-blur-md">
          {/* Left: Interactive 3D Environment */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <InnovationScene3D activeId={activePillar.id} />
            <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1 text-[11px] font-semibold text-[#C7CBD1]">
              <span className="h-2 w-2 rounded-full bg-[#E31837] animate-pulse" />
              Interactive 3D Core • Drag to inspect {activePillar.label}
            </span>
          </div>

          {/* Right: Cinematic Transition Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6B81]">
                    {activePillar.subtitle}
                  </span>
                  <span className="rounded-full bg-[#E31837]/15 border border-[#E31837]/30 px-3 py-1 text-xs font-bold text-[#FF6B81]">
                    {activePillar.flagship}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {activePillar.title}
                </h3>

                <p className="text-sm sm:text-base text-[#C7CBD1] leading-relaxed">
                  {activePillar.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {activePillar.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 rounded-xl bg-white/[0.05] border border-white/8 px-4 py-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-white">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onExploreInnovation(activePillar.label)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 text-white text-sm font-semibold px-6 py-3 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Explore {activePillar.label} Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
