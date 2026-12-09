"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FileText, ShieldAlert, X } from "lucide-react";
import {
  CASE_STUDIES,
  CaseStudyFilter,
  CaseStudyItem,
} from "@/data/enterpriseData";
import { TiltCard } from "./TiltCard";

const CASE_FILTERS: CaseStudyFilter[] = [
  "All Industries",
  "Banking & Finance",
  "Telecommunications",
  "Manufacturing",
  "Automotive",
  "Healthcare",
  "Retail",
  "Technology",
];

interface WorkSectionProps {
  onRequestArchitectureBriefing: (caseTitle: string) => void;
}

export function WorkSection({ onRequestArchitectureBriefing }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CaseStudyFilter>("All Industries");
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);

  const filteredCases =
    activeFilter === "All Industries"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.industry === activeFilter);

  return (
    <section id="work" className="relative py-20 sm:py-28 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Bar */}
        <div className="flex flex-col gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] mb-4">
              Our Work — Case Studies &amp; Blueprints
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#151515] leading-[1.12]">
              Proven Transformations &amp;{" "}
              <span className="text-[#E31837]">Reference Architectures</span>
            </h2>
            <p className="mt-3 text-base text-[#353535] leading-relaxed">
              Explore publicly documented Tech Mahindra engagements alongside clearly
              marked illustrative enterprise concepts across global industries.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CASE_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#151515] text-white border-[#151515] shadow-sm"
                      : "bg-[#F7F7F8] text-[#353535] border-[#151515]/10 hover:border-[#E31837]/40 hover:text-[#151515]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCases.map((study) => {
              const isDocumented =
                study.sourceType === "Documented Tech Mahindra Case Study";

              return (
                <motion.div
                  layout
                  key={study.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="flex"
                >
                  <TiltCard
                    maxTilt={6}
                    accentColor="#E31837"
                    onClick={() => setSelectedCase(study)}
                    className="w-full rounded-3xl bg-[#F7F7F8] border border-[#151515]/10 hover:border-[#E31837]/45 p-6 sm:p-7 flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(21,21,21,0.08)] cursor-pointer group"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="rounded-full bg-[#151515] text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                          {study.industry}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            isDocumented
                              ? "bg-[#E31837]/12 text-[#E31837]"
                              : "bg-white border border-[#151515]/15 text-[#353535]"
                          }`}
                        >
                          {isDocumented ? "Documented Case" : "Illustrative Concept"}
                        </span>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-wider text-[#353535]/75">
                        {study.clientLabel}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#151515] group-hover:text-[#E31837] transition-colors">
                        {study.title}
                      </h3>

                      <div className="mt-4 space-y-2.5 text-sm text-[#353535]">
                        <p className="line-clamp-2">
                          <strong className="text-[#151515]">Challenge:</strong>{" "}
                          {study.challenge}
                        </p>
                        <p className="line-clamp-2">
                          <strong className="text-[#151515]">Solution:</strong>{" "}
                          {study.solution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#151515]/10 space-y-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {study.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white border border-[#151515]/8 px-2.5 py-1 text-[11px] font-semibold text-[#151515]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs font-bold text-[#151515]">
                        <span className="group-hover:text-[#E31837] transition-colors">
                          Read Case Study
                        </span>
                        <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white border border-[#151515]/10 group-hover:bg-[#E31837] group-hover:text-white group-hover:border-[#E31837] transition-colors">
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

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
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
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-full bg-[#151515] text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                      {selectedCase.industry}
                    </span>
                    <span className="rounded-full bg-[#E31837]/10 text-[#E31837] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                      {selectedCase.sourceType}
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#353535]/75">
                    {selectedCase.clientLabel}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#151515]">
                    {selectedCase.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="h-9 w-9 rounded-full bg-[#F7F7F8] hover:bg-[#E9EAED] flex items-center justify-center text-[#151515] cursor-pointer shrink-0"
                  aria-label="Close case study modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedCase.sourceType === "Illustrative Demonstration Concept" && (
                <div className="mt-4 rounded-xl bg-[#F7F7F8] border border-[#151515]/12 px-4 py-3 flex items-start gap-2.5 text-xs text-[#353535]">
                  <ShieldAlert className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                  <span>
                    <strong>Illustrative Concept Notice:</strong> This entry is an
                    illustrative architectural demonstration blueprint, not an actual
                    named Tech Mahindra client engagement or verified outcome claim.
                  </span>
                </div>
              )}

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#E31837] mb-1.5">
                    Business Challenge
                  </h4>
                  <p className="text-sm text-[#353535] leading-relaxed">
                    {selectedCase.challenge}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#151515] mb-1.5">
                    Technology Solution
                  </h4>
                  <p className="text-sm text-[#353535] leading-relaxed">
                    {selectedCase.solution}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#151515] mb-1.5">
                    Implementation Approach
                  </h4>
                  <p className="text-sm text-[#353535] leading-relaxed">
                    {selectedCase.approach}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#151515] text-white p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#FF6B81] mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    {selectedCase.sourceType === "Documented Tech Mahindra Case Study"
                      ? "Documented Outcomes"
                      : "Illustrative Blueprint Focus"}
                  </h4>
                  <ul className="space-y-2">
                    {selectedCase.outcomes.map((outcome) => (
                      <li key={outcome} className="text-xs sm:text-sm text-[#E9EAED] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#E31837] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#353535] mb-2">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCase.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3 py-1 text-xs font-semibold text-[#151515]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#151515]/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedCase.title;
                    setSelectedCase(null);
                    onRequestArchitectureBriefing(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] text-white text-sm font-semibold px-6 py-2.5 shadow-md cursor-pointer"
                >
                  <span>Request Architecture Briefing</span>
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
