"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Compass, Cpu, Layers, Rocket } from "lucide-react";
import { METHODOLOGY_STAGES } from "@/data/enterpriseData";

gsap.registerPlugin(ScrollTrigger);

const STAGE_ICONS = [Compass, Layers, Cpu, Rocket];

export function MethodologySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "center center",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeStage = METHODOLOGY_STAGES[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#151515] text-white overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E31837]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#FF6B81] mb-4">
            Transformation Methodology
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white">
            From Vision to Value.{" "}
            <span className="text-[#E31837]">At Scale.</span>
          </h2>
          <p className="mt-3 text-base text-[#C7CBD1] leading-relaxed">
            A disciplined four-stage execution framework engineered to take global
            enterprises from strategy through resilient production scale.
          </p>
        </motion.div>

        {/* Horizontal Interactive Timeline on Desktop / Vertical on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Progress Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-white/10 overflow-hidden"
          >
            <div
              ref={lineRef}
              className="h-full w-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] origin-left"
            />
          </div>

          {/* Mobile Vertical Connector */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-white/15"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-6">
            {METHODOLOGY_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
              const isActive = activeIdx === idx;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative text-left rounded-3xl p-6 pl-16 lg:pl-6 border transition-all cursor-pointer ${
                    isActive
                      ? "bg-white/[0.09] border-[#E31837] shadow-[0_14px_34px_-12px_rgba(227,24,55,0.4)]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Step Node Marker */}
                  <div
                    className={`lg:mb-5 absolute left-3 top-6 lg:static h-8 w-8 lg:h-11 lg:w-11 rounded-full flex items-center justify-center border transition-all ${
                      isActive
                        ? "bg-[#E31837] border-[#E31837] text-white scale-110"
                        : "bg-[#151515] border-white/25 text-[#C7CBD1]"
                    }`}
                  >
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#FF6B81]">
                      {stage.step} — {stage.code}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#C7CBD1] leading-relaxed">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Detail Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-8 rounded-3xl bg-white/[0.05] border border-white/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E31837]">
                Stage {activeStage.step} • {activeStage.code}
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeStage.title}: Execution Focus
              </h3>
              <p className="text-sm sm:text-base text-[#C7CBD1] leading-relaxed">
                {activeStage.details}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C7CBD1]">
                Key Stage Deliverables
              </p>
              {activeStage.deliverables.map((d) => (
                <div
                  key={d}
                  className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-2.5 text-xs sm:text-sm font-medium text-white"
                >
                  <Check className="w-4 h-4 text-[#E31837] shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
