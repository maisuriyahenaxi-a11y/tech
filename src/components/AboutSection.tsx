"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { Cpu, Globe2, Layers, ShieldCheck, Sparkles } from "lucide-react";
import {
  BRAND_PILLARS,
  GLOBAL_NETWORK_REGIONS,
  VERIFIED_COMPANY_METRICS,
} from "@/data/enterpriseData";

const AboutGlobe3D = dynamic(
  () => import("./AboutGlobe3D").then((mod) => mod.AboutGlobe3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[290px] sm:h-[330px] flex items-center justify-center">
        <div className="h-24 w-24 rounded-full border-4 border-[#E31837]/25 border-t-[#E31837] animate-spin" />
      </div>
    ),
  }
);

function AnimatedCounter({
  target,
  suffix,
  startCount,
}: {
  target: number;
  suffix: string;
  startCount: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!startCount) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, startCount]);

  return (
    <span>
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const [activeRegionIdx, setActiveRegionIdx] = useState(0);
  const activeRegion = GLOBAL_NETWORK_REGIONS[activeRegionIdx];

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.2 });

  const pillarIcons = [Cpu, ShieldCheck, Layers];

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#F7F7F8] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] shadow-xs mb-4">
            About Tech Mahindra
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#151515] leading-[1.1]">
            Engineering a Better Future.{" "}
            <span className="text-[#E31837]">Together.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#353535] leading-relaxed">
            Tech Mahindra is a global technology consulting and digital solutions company
            helping enterprises navigate complexity, embrace innovation, and create
            meaningful business outcomes through technology.
          </p>
        </motion.div>

        {/* Split Layout: Left Brand Identity & Pillars | Right 3D Global Technology Network */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            {/* Company Introduction, Mahindra Group & Purpose */}
            <div className="rounded-3xl bg-white border border-[#151515]/10 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E31837]">
                  Mahindra Group Heritage • Scale at Speed™
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3 py-1 text-[11px] font-bold text-[#151515]">
                  <Sparkles className="w-3 h-3 text-[#E31837]" />
                  2025 Refreshed Identity
                </span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#353535] leading-relaxed">
                Part of the Mahindra Group, Tech Mahindra bridges nearly four decades of
                global engineering excellence with our bold brand promise—
                <strong className="text-[#151515]">Scale at Speed™</strong>. Our distinctive
                red lozenge symbol embodies focused energy, precision, and human-centric
                progress, empowering Fortune 500 enterprises to transform without choosing
                between agility and enterprise scale.
              </p>
            </div>

            {/* Three Brand Pillars */}
            <div className="space-y-3.5">
              {BRAND_PILLARS.map((pillar, idx) => {
                const Icon = pillarIcons[idx];
                return (
                  <div
                    key={pillar.id}
                    className="rounded-2xl bg-white border border-[#151515]/10 hover:border-[#E31837]/35 p-5 transition-all shadow-xs"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${pillar.accent}14`,
                          color: pillar.accent,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-[#151515]">
                            {pillar.title}
                          </h3>
                          <span className="text-xs font-bold text-[#E31837]">
                            — {pillar.tagline}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-[#353535] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Global Technology Network */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-3xl bg-[#151515] text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/10 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E31837]/20 blur-3xl"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-[#E31837] text-white flex items-center justify-center">
                      <Globe2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                        Interactive 3D Network
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        Global Technology Footprint
                      </h3>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#C7CBD1]">
                    Drag globe • Select region
                  </span>
                </div>

                {/* 3D Interactive Globe */}
                <AboutGlobe3D activeRegionId={activeRegion.id} />

                {/* Region Selector Pills */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {GLOBAL_NETWORK_REGIONS.map((region, idx) => {
                    const active = idx === activeRegionIdx;
                    return (
                      <button
                        key={region.id}
                        type="button"
                        onClick={() => setActiveRegionIdx(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-[#E31837] text-white shadow-md"
                            : "bg-white/10 text-[#C7CBD1] hover:bg-white/20 hover:text-white"
                        }`}
                      >
                        {region.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Region Details */}
              <div className="relative z-10 mt-5 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#E31837]">
                  {activeRegion.name} Network Hubs
                </p>
                <p className="text-sm font-semibold text-white mt-1">{activeRegion.hubs}</p>
                <p className="text-xs text-[#C7CBD1] mt-1.5 leading-relaxed">
                  {activeRegion.focus}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Company Scale Counters */}
        <div
          ref={statsRef}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {VERIFIED_COMPANY_METRICS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#151515]/10 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#151515]">
                  <AnimatedCounter
                    target={item.target}
                    suffix={item.suffix}
                    startCount={statsInView}
                  />
                </p>
                <p className="mt-1 text-sm font-bold text-[#E31837]">{item.label}</p>
              </div>
              <p className="mt-2.5 text-xs text-[#353535] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-[#353535]/80">
          Figures reflect publicly reported Tech Mahindra corporate scale disclosures (~150,000+ professionals, 90+ countries, 1,100+ global clients, founded 1986).
        </p>
      </div>
    </section>
  );
}
