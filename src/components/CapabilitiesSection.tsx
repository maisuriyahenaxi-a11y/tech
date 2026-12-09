"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu, Layers, Sparkles, Workflow, X } from "lucide-react";
import {
  BPS_CAPABILITY,
  CORE_CAPABILITIES,
  CapabilityItem,
} from "@/data/enterpriseData";
import { TiltCard } from "./TiltCard";

function Capability3DVisual({ type }: { type: CapabilityItem["visualType"] }) {
  return (
    <div className="relative h-28 w-full rounded-2xl bg-[#151515] overflow-hidden flex items-center justify-center border border-[#151515]/10 group-hover:border-[#E31837]/40 transition-colors">
      {/* Subtle Red Ambient Backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(227,24,55,0.28),transparent_62%)] group-hover:opacity-100 opacity-80 transition-opacity"
      />
      <div className="absolute inset-0 bg-dark-grid opacity-55" />

      {/* Unique 3D Isometric Geometric Illustration per Capability */}
      <svg
        viewBox="0 0 240 100"
        className="relative z-10 w-56 h-24 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        {type === "ai" && (
          <g>
            {/* Isometric Neural Cube + Pulsing AI Nodes */}
            <polygon points="120,14 156,34 120,54 84,34" fill="#E31837" fillOpacity="0.9" />
            <polygon points="84,34 120,54 120,86 84,66" fill="#2A2A2A" stroke="#C7CBD1" strokeOpacity="0.3" />
            <polygon points="156,34 120,54 120,86 156,66" fill="#1C1C1C" stroke="#E31837" strokeOpacity="0.4" />
            <line x1="54" y1="50" x2="84" y2="50" stroke="#E31837" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="156" y1="50" x2="186" y2="50" stroke="#C7CBD1" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="5" fill="#E31837" />
            <circle cx="190" cy="50" r="5" fill="#FFFFFF" />
            <circle cx="120" cy="34" r="6" fill="#FFFFFF" fillOpacity="0.9" />
          </g>
        )}

        {type === "cloud" && (
          <g>
            {/* Multi-Cloud Stacked Isometric Layers */}
            <polygon points="120,52 168,70 120,88 72,70" fill="#2A2A2A" stroke="#C7CBD1" strokeOpacity="0.4" />
            <polygon points="120,36 168,54 120,72 72,54" fill="#353535" stroke="#FFFFFF" strokeOpacity="0.3" />
            <polygon points="120,18 168,36 120,54 72,36" fill="#E31837" fillOpacity="0.92" />
            <line x1="120" y1="10" x2="120" y2="36" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="120" cy="10" r="4" fill="#FFFFFF" />
          </g>
        )}

        {type === "apps" && (
          <g>
            {/* Interconnected Enterprise Platform Lozenge Mesh */}
            <rect x="64" y="28" width="38" height="38" rx="8" fill="#2A2A2A" stroke="#C7CBD1" strokeOpacity="0.45" transform="skewX(-12)" />
            <rect x="110" y="20" width="42" height="42" rx="8" fill="#E31837" transform="skewX(-12)" />
            <rect x="158" y="34" width="34" height="34" rx="8" fill="#353535" stroke="#E31837" strokeOpacity="0.5" transform="skewX(-12)" />
            <path d="M90 50 L118 42 L162 52" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx="122" cy="41" r="4.5" fill="#FFFFFF" />
          </g>
        )}

        {type === "engineering" && (
          <g>
            {/* Chip-to-Cloud Precision Engineering Matrix */}
            <rect x="96" y="26" width="48" height="48" rx="6" fill="#242424" stroke="#E31837" strokeWidth="1.8" />
            <rect x="108" y="38" width="24" height="24" rx="3" fill="#E31837" />
            <path d="M84 36 H96 M84 50 H96 M84 64 H96 M144 36 H156 M144 50 H156 M144 64 H156" stroke="#C7CBD1" strokeWidth="2" />
            <path d="M108 16 V26 M120 16 V26 M132 16 V26 M108 74 V84 M120 74 V84 M132 74 V84" stroke="#E31837" strokeWidth="2" />
          </g>
        )}

        {type === "network" && (
          <g>
            {/* 5G & Next-Gen Orbital Connectivity Waves */}
            <ellipse cx="120" cy="54" rx="64" ry="22" fill="none" stroke="#C7CBD1" strokeOpacity="0.35" strokeWidth="1.4" />
            <ellipse cx="120" cy="54" rx="42" ry="14" fill="none" stroke="#E31837" strokeWidth="1.8" />
            <polygon points="120,22 132,52 108,52" fill="#E31837" />
            <circle cx="120" cy="22" r="5" fill="#FFFFFF" />
            <circle cx="62" cy="54" r="4" fill="#E31837" />
            <circle cx="178" cy="54" r="4" fill="#FFFFFF" />
          </g>
        )}

        {type === "security" && (
          <g>
            {/* Zero-Trust Layered Geometric Shield */}
            <path
              d="M120 14 L156 28 V52 C156 70 140 82 120 88 C100 82 84 70 84 52 V28 Z"
              fill="#222222"
              stroke="#C7CBD1"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            <path
              d="M120 24 L144 34 V51 C144 63 133 72 120 77 C107 72 96 63 96 51 V34 Z"
              fill="#E31837"
              fillOpacity="0.92"
            />
            <path d="M112 51 L118 57 L130 44" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

interface CapabilitiesSectionProps {
  onDiscussCapability: (capabilityTitle: string) => void;
}

export function CapabilitiesSection({ onDiscussCapability }: CapabilitiesSectionProps) {
  const [selectedModal, setSelectedModal] = useState<{
    title: string;
    shortTitle: string;
    description: string;
    highlights: string[];
    applications: string[];
    technologies: string[];
  } | null>(null);

  return (
    <section id="capabilities" className="relative py-20 sm:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] mb-4">
            <Cpu className="w-3.5 h-3.5" />
            Capabilities &amp; Technology Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#151515] leading-[1.12]">
            Full-Spectrum Digital Engineering{" "}
            <span className="text-[#E31837]">at Enterprise Scale</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#353535] leading-relaxed">
            Six core technology practices and intelligent business process operations built
            to modernize mission-critical enterprise ecosystems.
          </p>
        </motion.div>

        {/* 6 Interactive 3D Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex"
            >
              <TiltCard
                maxTilt={7}
                accentColor="#E31837"
                onClick={() => setSelectedModal(cap)}
                className="w-full rounded-3xl bg-[#F7F7F8] border border-[#151515]/10 hover:border-[#E31837]/45 p-6 flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(21,21,21,0.1)] cursor-pointer group transition-colors"
              >
                <div>
                  <Capability3DVisual type={cap.visualType} />

                  <h3 className="mt-5 font-display text-xl font-bold text-[#151515] group-hover:text-[#E31837] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#353535] leading-relaxed">
                    {cap.description}
                  </p>

                  {/* Capability Focus Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-white border border-[#151515]/8 px-2.5 py-1 text-[11px] font-semibold text-[#151515]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#151515]/10 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E31837]">
                    Explore More
                  </span>
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white border border-[#151515]/10 group-hover:bg-[#E31837] group-hover:text-white group-hover:border-[#E31837] text-[#151515] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* 7th Capability Section: Business Process Services & Intelligent Automation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-3xl bg-[#151515] text-white p-7 sm:p-10 border border-white/10 relative overflow-hidden shadow-xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E31837]/25 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6B81]">
                <Workflow className="w-3.5 h-3.5" />
                Integrated Enterprise Operations
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {BPS_CAPABILITY.title}
              </h3>
              <p className="text-sm sm:text-base text-[#C7CBD1] leading-relaxed max-w-3xl">
                {BPS_CAPABILITY.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {BPS_CAPABILITY.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-white/10 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => setSelectedModal(BPS_CAPABILITY)}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-lg transition-all cursor-pointer"
              >
                <span>Explore BPS &amp; Automation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Capability Detailed Modal */}
      <AnimatePresence>
        {selectedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModal(null)}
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
                    Capability Deep-Dive
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#151515]">
                    {selectedModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModal(null)}
                  className="h-9 w-9 rounded-full bg-[#F7F7F8] hover:bg-[#E9EAED] flex items-center justify-center text-[#151515] cursor-pointer shrink-0"
                  aria-label="Close capability modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#353535] leading-relaxed">
                {selectedModal.description}
              </p>

              {/* Core Capabilities */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#353535] mb-2.5">
                  Core Capabilities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModal.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3 py-1 text-xs font-semibold text-[#151515]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Enterprise Applications */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#353535] mb-3">
                  Enterprise Applications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedModal.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-start gap-2.5 rounded-xl bg-[#F7F7F8] border border-[#151515]/8 p-3.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[#151515]">
                        {app}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#353535] mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#E31837]" />
                  Platforms &amp; Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModal.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#151515] text-white px-3 py-1 text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#151515]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#353535]">
                  Scale at Speed™ Enterprise Architecture
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedModal.shortTitle;
                    setSelectedModal(null);
                    onDiscussCapability(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] text-white text-sm font-semibold px-6 py-2.5 shadow-md cursor-pointer"
                >
                  <span>Discuss This Capability</span>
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
