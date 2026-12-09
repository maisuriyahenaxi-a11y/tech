"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";
import {
  TRUST_RECOGNITIONS,
  VERIFIED_LEADERSHIP_QUOTES,
} from "@/data/enterpriseData";

export function TrustAndTestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const current = VERIFIED_LEADERSHIP_QUOTES[idx];

  const prev = () =>
    setIdx((i) => (i === 0 ? VERIFIED_LEADERSHIP_QUOTES.length - 1 : i - 1));
  const next = () =>
    setIdx((i) => (i === VERIFIED_LEADERSHIP_QUOTES.length - 1 ? 0 : i + 1));

  return (
    <section className="relative py-20 sm:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Verified Executive & Brand Leadership Carousel */}
        <div className="rounded-3xl bg-[#F7F7F8] border border-[#151515]/10 p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E31837]">
                Official Brand Vision &amp; Leadership
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151515] mt-1">
                Verified Perspectives on Scale at Speed™
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous perspective"
                className="h-10 w-10 rounded-full border border-[#151515]/12 bg-white hover:bg-[#151515] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next perspective"
                className="h-10 w-10 rounded-full border border-[#151515]/12 bg-white hover:bg-[#151515] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-9 space-y-4">
                <Quote className="w-8 h-8 text-[#E31837]/35" />
                <p className="font-display text-lg sm:text-2xl font-medium text-[#151515] leading-snug">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="pt-2">
                  <p className="text-sm font-bold text-[#151515]">{current.speaker}</p>
                  <p className="text-xs font-semibold text-[#353535]">
                    {current.role} • {current.context}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <div className="rounded-2xl bg-[#151515] text-white p-5 w-full lg:w-auto text-center">
                  <ShieldCheck className="w-6 h-6 text-[#E31837] mx-auto mb-2" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C7CBD1]">
                    Verified Source
                  </p>
                  <p className="font-display text-sm font-bold text-white mt-1">
                    {current.sourceLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Trust Section: Heritage, Global Presence, Ecosystem Partnerships & Analyst Recognitions */}
        <div>
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] mb-3">
              <Award className="w-3.5 h-3.5" />
              Enterprise Trust &amp; Ecosystem
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#151515]">
              Global Strategic Partnerships &amp; Analyst Recognition
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#353535]">
              Backed by Mahindra Group heritage, serving 1,100+ clients across 90+
              countries alongside the world&apos;s leading cloud, AI, and enterprise platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRUST_RECOGNITIONS.map((item) => (
              <div
                key={item.partner}
                className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E31837]">
                    {item.category}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-[#151515]">
                    {item.partner}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#353535] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
