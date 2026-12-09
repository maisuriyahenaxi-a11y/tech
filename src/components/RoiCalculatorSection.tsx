"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Calculator,
  Cloud,
  Info,
  TrendingUp,
} from "lucide-react";

export interface RoiEstimateSummary {
  annualItSpendM: number;
  employees: number;
  cloudSpendM: number;
  automationOpportunityPct: number;
  maturity: "Legacy" | "Hybrid" | "Cloud-Native";
  illustrativeEfficiencyRange: string;
  illustrativeCloudOptRange: string;
  illustrativeAutomationRange: string;
  illustrativeInvestmentRange: string;
  illustrativeBusinessValueRange: string;
}

interface RoiCalculatorSectionProps {
  onDiscussStrategy: (estimate: RoiEstimateSummary) => void;
}

const MATURITY_LEVELS: {
  id: "Legacy" | "Hybrid" | "Cloud-Native";
  label: string;
  efficiencyBase: number;
  cloudFactor: number;
  investFactor: number;
}[] = [
  {
    id: "Legacy",
    label: "Legacy Core",
    efficiencyBase: 0.16,
    cloudFactor: 0.24,
    investFactor: 0.18,
  },
  {
    id: "Hybrid",
    label: "Hybrid Enterprise",
    efficiencyBase: 0.14,
    cloudFactor: 0.21,
    investFactor: 0.14,
  },
  {
    id: "Cloud-Native",
    label: "Cloud-Native",
    efficiencyBase: 0.11,
    cloudFactor: 0.17,
    investFactor: 0.11,
  },
];

export function RoiCalculatorSection({
  onDiscussStrategy,
}: RoiCalculatorSectionProps) {
  const [annualItSpend, setAnnualItSpend] = useState(40); // $5M - $250M
  const [employees, setEmployees] = useState(8500); // 500 - 50,000
  const [cloudSpend, setCloudSpend] = useState(12); // $1M - $100M
  const [automationPct, setAutomationPct] = useState(35); // 10% - 75%
  const [maturity, setMaturity] = useState<"Legacy" | "Hybrid" | "Cloud-Native">("Hybrid");

  const estimates = useMemo(() => {
    const mat = MATURITY_LEVELS.find((m) => m.id === maturity) ?? MATURITY_LEVELS[1];
    const autoFactor = automationPct / 100;

    // Illustrative modeling formulas (ranges, explicitly non-guaranteed)
    const effLow = Math.round((mat.efficiencyBase + autoFactor * 0.12) * 100);
    const effHigh = effLow + 7;

    const cloudOptLow = Math.max(0.2, cloudSpend * (mat.cloudFactor - 0.04));
    const cloudOptHigh = cloudSpend * (mat.cloudFactor + 0.05);

    const autoValLow = annualItSpend * autoFactor * 0.14;
    const autoValHigh = annualItSpend * autoFactor * 0.22;

    const investLow = annualItSpend * (mat.investFactor - 0.03);
    const investHigh = annualItSpend * (mat.investFactor + 0.04);

    const empScale = Math.min(1.25, 0.9 + employees / 100000);
    const valueLow = (cloudOptLow + autoValLow) * empScale;
    const valueHigh = (cloudOptHigh + autoValHigh) * empScale;

    return {
      illustrativeEfficiencyRange: `${effLow}% – ${effHigh}%`,
      illustrativeCloudOptRange: `$${cloudOptLow.toFixed(1)}M – $${cloudOptHigh.toFixed(1)}M / yr`,
      illustrativeAutomationRange: `$${autoValLow.toFixed(1)}M – $${autoValHigh.toFixed(1)}M / yr`,
      illustrativeInvestmentRange: `$${investLow.toFixed(1)}M – $${investHigh.toFixed(1)}M`,
      illustrativeBusinessValueRange: `$${valueLow.toFixed(1)}M – $${valueHigh.toFixed(1)}M / yr`,
      hoursReclaimed: Math.round(employees * autoFactor * 28).toLocaleString("en-US"),
    };
  }, [annualItSpend, employees, cloudSpend, automationPct, maturity]);

  const handleDiscuss = () => {
    onDiscussStrategy({
      annualItSpendM: annualItSpend,
      employees,
      cloudSpendM: cloudSpend,
      automationOpportunityPct: automationPct,
      maturity,
      illustrativeEfficiencyRange: estimates.illustrativeEfficiencyRange,
      illustrativeCloudOptRange: estimates.illustrativeCloudOptRange,
      illustrativeAutomationRange: estimates.illustrativeAutomationRange,
      illustrativeInvestmentRange: estimates.illustrativeInvestmentRange,
      illustrativeBusinessValueRange: estimates.illustrativeBusinessValueRange,
    });
  };

  return (
    <section id="roi-calculator" className="relative py-20 sm:py-28 bg-[#F7F7F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] bg-white border border-[#151515]/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_56px_-24px_rgba(21,21,21,0.12)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Inputs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F8] border border-[#151515]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-[#E31837] mb-3">
                  <Calculator className="w-3.5 h-3.5" />
                  Enterprise ROI Calculator
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#151515]">
                  Estimate Your{" "}
                  <span className="text-[#E31837]">Transformation Opportunity</span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#353535]">
                  Configure your enterprise parameters to generate illustrative estimates
                  for operational efficiency, cloud optimization, and automation potential.
                </p>
              </div>

              {/* Input 5: Enterprise Technology Maturity */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-2">
                  Enterprise Technology Maturity
                </label>
                <div className="flex flex-wrap gap-2">
                  {MATURITY_LEVELS.map((m) => {
                    const active = m.id === maturity;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMaturity(m.id)}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                          active
                            ? "bg-[#151515] text-white border-[#151515] shadow-xs"
                            : "bg-[#F7F7F8] text-[#353535] border-[#151515]/10 hover:border-[#E31837]/40"
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input 1 & 2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <label htmlFor="calc-it-spend" className="text-xs font-bold text-[#151515]">
                      Annual IT Spending
                    </label>
                    <span className="font-display text-lg font-bold text-[#E31837]">
                      ${annualItSpend}M
                    </span>
                  </div>
                  <input
                    id="calc-it-spend"
                    type="range"
                    min={5}
                    max={250}
                    step={5}
                    value={annualItSpend}
                    onChange={(e) => setAnnualItSpend(Number(e.target.value))}
                    className="tm-slider w-full"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-[#353535]/75 mt-1.5">
                    <span>$5M</span>
                    <span>$125M</span>
                    <span>$250M</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <label htmlFor="calc-employees" className="text-xs font-bold text-[#151515]">
                      Number of Employees
                    </label>
                    <span className="font-display text-lg font-bold text-[#151515]">
                      {employees.toLocaleString("en-US")}
                    </span>
                  </div>
                  <input
                    id="calc-employees"
                    type="range"
                    min={500}
                    max={50000}
                    step={500}
                    value={employees}
                    onChange={(e) => setEmployees(Number(e.target.value))}
                    className="tm-slider w-full"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-[#353535]/75 mt-1.5">
                    <span>500</span>
                    <span>25,000</span>
                    <span>50,000+</span>
                  </div>
                </div>
              </div>

              {/* Input 3 & 4 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <label htmlFor="calc-cloud-spend" className="text-xs font-bold text-[#151515]">
                      Cloud Infrastructure Spend
                    </label>
                    <span className="font-display text-lg font-bold text-[#E31837]">
                      ${cloudSpend}M
                    </span>
                  </div>
                  <input
                    id="calc-cloud-spend"
                    type="range"
                    min={1}
                    max={100}
                    step={1}
                    value={cloudSpend}
                    onChange={(e) => setCloudSpend(Number(e.target.value))}
                    className="tm-slider w-full"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-[#353535]/75 mt-1.5">
                    <span>$1M</span>
                    <span>$50M</span>
                    <span>$100M</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F7F7F8] border border-[#151515]/8 p-4">
                  <div className="flex items-center justify-between mb-2.5">
                    <label htmlFor="calc-automation" className="text-xs font-bold text-[#151515]">
                      Automation Opportunities
                    </label>
                    <span className="font-display text-lg font-bold text-[#151515]">
                      {automationPct}%
                    </span>
                  </div>
                  <input
                    id="calc-automation"
                    type="range"
                    min={10}
                    max={75}
                    step={5}
                    value={automationPct}
                    onChange={(e) => setAutomationPct(Number(e.target.value))}
                    className="tm-slider w-full"
                  />
                  <div className="flex justify-between text-[10px] font-semibold text-[#353535]/75 mt-1.5">
                    <span>10% Scope</span>
                    <span>40% Scope</span>
                    <span>75% Scope</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Illustrative Estimates Output */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#151515] text-white p-7 sm:p-8 shadow-2xl space-y-5 border border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6B81]">
                    Illustrative Estimates Only
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold text-[#C7CBD1]">
                    {maturity} Baseline
                  </span>
                </div>

                {/* Output 5: Potential Business Value */}
                <div className="border-b border-white/10 pb-4">
                  <p className="text-xs uppercase tracking-wider text-[#C7CBD1] font-semibold">
                    Illustrative Annual Business Value Potential
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                    {estimates.illustrativeBusinessValueRange}
                  </p>
                </div>

                {/* Outputs 1-4 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C7CBD1]">
                      <TrendingUp className="w-3.5 h-3.5 text-[#E31837]" />
                      <span>Operational Efficiency</span>
                    </div>
                    <p className="font-display text-xl font-bold text-white mt-1">
                      {estimates.illustrativeEfficiencyRange}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C7CBD1]">
                      <Cloud className="w-3.5 h-3.5 text-[#E31837]" />
                      <span>Cloud Optimization</span>
                    </div>
                    <p className="font-display text-lg font-bold text-white mt-1">
                      {estimates.illustrativeCloudOptRange}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C7CBD1]">
                      <Bot className="w-3.5 h-3.5 text-[#E31837]" />
                      <span>Automation Opportunity</span>
                    </div>
                    <p className="font-display text-lg font-bold text-white mt-1">
                      {estimates.illustrativeAutomationRange}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C7CBD1]">
                      <Calculator className="w-3.5 h-3.5 text-[#E31837]" />
                      <span>Est. Investment Range</span>
                    </div>
                    <p className="font-display text-lg font-bold text-white mt-1">
                      {estimates.illustrativeInvestmentRange}
                    </p>
                  </div>
                </div>

                {/* Explicit Disclaimer */}
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-start gap-2 text-[11px] text-[#C7CBD1] leading-relaxed">
                  <Info className="w-4 h-4 text-[#FF6B81] shrink-0 mt-0.5" />
                  <span>
                    Figures shown are illustrative model estimates based on your inputs (~
                    {estimates.hoursReclaimed} annual hours addressable) and are not
                    guaranteed Tech Mahindra savings or verified performance results.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleDiscuss}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 text-white font-semibold text-sm sm:text-base py-3.5 px-6 shadow-[0_12px_28px_-6px_rgba(227,24,55,0.55)] transition-all cursor-pointer"
                >
                  <span>Discuss Your Transformation Strategy</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
