"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/enterpriseData";
import { TechMahindraLogo } from "./TechMahindraLogo";

export interface ConsultationPrefill {
  areaOfInterest?: string;
  industry?: string;
  projectRequirements?: string;
  nonce: number;
}

interface ContactAndFooterProps {
  prefill: ConsultationPrefill | null;
}

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "India",
  "Singapore",
  "United Arab Emirates",
  "Australia",
  "Other Global Region",
];

const INDUSTRIES = [
  "Banking, Financial Services & Insurance",
  "Telecommunications",
  "Manufacturing",
  "Automotive",
  "Healthcare & Life Sciences",
  "Retail & Consumer Goods",
  "Technology, Media & Entertainment",
  "Energy & Utilities",
  "Travel, Transportation & Logistics",
];

const AREAS_OF_INTEREST = [
  "Artificial Intelligence & Generative AI",
  "Agentic AI (TechM Orion & VerifAI)",
  "Cloud & Infrastructure Services",
  "Digital Enterprise Applications (SAP / Salesforce / Oracle / ServiceNow)",
  "Engineering Services & Software-Defined Vehicles",
  "Network Services & Private 5G",
  "Cybersecurity & Digital Trust",
  "Business Process Services & Intelligent Automation",
  "Enterprise Transformation & ROI Strategy",
];

const TIMELINES = [
  "Immediate (0–30 Days)",
  "Near-Term (1–3 Months)",
  "Mid-Term (3–6 Months)",
  "Strategic Roadmap (6–12+ Months)",
];

function ConsultationFormPanel({ prefill }: { prefill: ConsultationPrefill | null }) {
  const initialIndustry =
    (prefill?.industry &&
      INDUSTRIES.find((i) =>
        i.toLowerCase().includes(prefill.industry!.toLowerCase())
      )) ||
    INDUSTRIES[0];

  const initialArea =
    (prefill?.areaOfInterest &&
      (AREAS_OF_INTEREST.find((a) =>
        a.toLowerCase().includes(prefill.areaOfInterest!.toLowerCase())
      ) ??
        AREAS_OF_INTEREST[8])) ||
    AREAS_OF_INTEREST[0];

  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [industry, setIndustry] = useState(initialIndustry);
  const [areaOfInterest, setAreaOfInterest] = useState(initialArea);
  const [projectRequirements, setProjectRequirements] = useState(
    prefill?.projectRequirements ?? ""
  );
  const [expectedTimeline, setExpectedTimeline] = useState(TIMELINES[1]);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(businessEmail.trim()))
      errs.businessEmail = "Enter a valid business email address.";
    if (companyName.trim().length < 2) errs.companyName = "Company name is required.";
    if (jobTitle.trim().length < 2) errs.jobTitle = "Job title is required.";
    if (projectRequirements.trim().length < 10)
      errs.projectRequirements =
        "Please share at least 10 characters about your project requirements.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          businessEmail,
          companyName,
          jobTitle,
          country,
          industry,
          areaOfInterest,
          projectRequirements,
          expectedTimeline,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data.error || "Unable to submit consultation request.");
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
      });
    } catch {
      setServerError(
        "Network error while submitting your request. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return !confirmation ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="pb-3 border-b border-[#151515]/10">
                    <h3 className="font-display text-2xl font-bold text-[#151515]">
                      Enterprise Consultation Request
                    </h3>
                    <p className="text-xs sm:text-sm text-[#353535] mt-1">
                      Share your objectives below. Validated submissions are logged via our
                      consultation endpoint.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#E31837]/10 border border-[#E31837]/30 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#A80F2B]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {/* Row 1: Full Name & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs font-medium text-[#E31837]">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="c-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={businessEmail}
                        onChange={(e) => setBusinessEmail(e.target.value)}
                        placeholder="jordan.taylor@company.com"
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      />
                      {fieldErrors.businessEmail && (
                        <p className="mt-1 text-xs font-medium text-[#E31837]">
                          {fieldErrors.businessEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Company Name & Job Title */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Company Name *
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Enterprise Corp"
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      />
                      {fieldErrors.companyName && (
                        <p className="mt-1 text-xs font-medium text-[#E31837]">
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="c-title"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Job Title *
                      </label>
                      <input
                        id="c-title"
                        type="text"
                        required
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="VP of Cloud Engineering"
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      />
                      {fieldErrors.jobTitle && (
                        <p className="mt-1 text-xs font-medium text-[#E31837]">
                          {fieldErrors.jobTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Country & Industry */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-country"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Country *
                      </label>
                      <select
                        id="c-country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="c-industry"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Industry *
                      </label>
                      <select
                        id="c-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      >
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Area of Interest & Expected Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-interest"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Area of Interest *
                      </label>
                      <select
                        id="c-interest"
                        value={areaOfInterest}
                        onChange={(e) => setAreaOfInterest(e.target.value)}
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      >
                        {AREAS_OF_INTEREST.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="c-timeline"
                        className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                      >
                        Expected Timeline *
                      </label>
                      <select
                        id="c-timeline"
                        value={expectedTimeline}
                        onChange={(e) => setExpectedTimeline(e.target.value)}
                        className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                      >
                        {TIMELINES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 5: Project Requirements */}
                  <div>
                    <label
                      htmlFor="c-requirements"
                      className="block text-xs font-bold uppercase tracking-wider text-[#353535] mb-1.5"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="c-requirements"
                      rows={3}
                      required
                      value={projectRequirements}
                      onChange={(e) => setProjectRequirements(e.target.value)}
                      placeholder="Describe your digital transformation goals, target cloud/AI platforms, or operational priorities..."
                      className="w-full rounded-xl border border-[#151515]/15 bg-[#F7F7F8] px-3.5 py-2.5 text-sm text-[#151515] focus:bg-white focus:outline-none focus:border-[#E31837]"
                    />
                    {fieldErrors.projectRequirements && (
                      <p className="mt-1 text-xs font-medium text-[#E31837]">
                        {fieldErrors.projectRequirements}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-[#353535]">
                      For official corporate routing, also visit{" "}
                      <a
                        href={OFFICIAL_LINKS.contact}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#E31837] underline"
                      >
                        techmahindra.com
                      </a>
                      .
                    </span>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E31837] to-[#A80F2B] hover:brightness-110 disabled:opacity-60 text-white font-semibold text-sm px-7 py-3 shadow-md transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Request a Consultation</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="mx-auto h-16 w-16 rounded-full bg-[#E31837]/10 text-[#E31837] flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <span className="inline-block rounded-full bg-[#151515] text-white px-3.5 py-1 text-xs font-bold tracking-wider">
                    Reference ID: {confirmation.referenceId}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#151515]">
                    Consultation Request Recorded
                  </h3>
                  <p className="text-sm sm:text-base text-[#353535] max-w-lg mx-auto leading-relaxed">
                    Thank you, <strong>{fullName}</strong> ({companyName}).{" "}
                    {confirmation.message} For immediate direct corporate engagement,
                    you may also connect through{" "}
                    <a
                      href={OFFICIAL_LINKS.contact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E31837] font-semibold underline"
                    >
                      www.techmahindra.com
                    </a>
                    .
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmation(null);
                        setProjectRequirements("");
                      }}
                      className="rounded-full bg-[#151515] text-white font-semibold text-sm px-7 py-2.5 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
  );
}

export function ContactAndFooter({ prefill }: ContactAndFooterProps) {
  return (
    <>
      {/* Section 14: Split-Screen Contact Us — Executive Consultation */}
      <section id="contact" className="relative py-20 sm:py-28 bg-[#F7F7F8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Side: Brand Narrative, Official US Contact & Global Presence */}
            <div className="lg:col-span-5 rounded-3xl bg-[#151515] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#E31837]/25 blur-3xl"
              />

              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6B81]">
                  Executive Consultation
                </span>

                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                  Let&apos;s Build What&apos;s Next.
                </h2>

                <p className="text-sm sm:text-base text-[#C7CBD1] leading-relaxed">
                  Every transformation starts with a conversation. Connect with Tech
                  Mahindra to explore how technology can accelerate your business
                  ambitions.
                </p>

                {/* Verified US Americas HQ & Global Presence */}
                <div className="space-y-4 pt-2">
                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#E31837] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B81]">
                        United States — Americas Headquarters
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        Tech Mahindra (Americas) Inc.
                      </p>
                      <p className="text-xs text-[#C7CBD1] mt-0.5">
                        5850 Granite Parkway, Suite 1200, Plano, TX 75024, United States
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 flex items-start gap-3">
                    <Globe2 className="w-5 h-5 text-[#E31837] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B81]">
                        Global Enterprise Footprint
                      </p>
                      <p className="text-xs text-[#C7CBD1] mt-1 leading-relaxed">
                        90+ countries across North America, Europe, Asia Pacific, Middle
                        East, and Latin America with 150,000+ professionals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Website & Social Links */}
              <div className="relative z-10 mt-8 pt-6 border-t border-white/10 space-y-3">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF6B81] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E31837]" />
                  <span>www.techmahindra.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={OFFICIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tech Mahindra LinkedIn"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={OFFICIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tech Mahindra Instagram"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                  <a
                    href={OFFICIAL_LINKS.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tech Mahindra X"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>X</span>
                  </a>
                  <a
                    href={OFFICIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tech Mahindra YouTube"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M23.498 6.186a2.996 2.996 0 0 0-2.108-2.12C19.527 3.563 12 3.563 12 3.563s-7.527 0-9.39.503A2.996 2.996 0 0 0 .502 6.186C0 8.059 0 12 0 12s0 3.941.502 5.814a2.996 2.996 0 0 0 2.108 2.12c1.863.503 9.39.503 9.39.503s7.527 0 9.39-.503a2.996 2.996 0 0 0 2.108-2.12C24 15.941 24 12 24 12s0-3.941-.502-5.814ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" />
                    </svg>
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Functional 9-Field Enterprise Consultation Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#151515]/10 p-6 sm:p-9 shadow-sm">
              <ConsultationFormPanel key={prefill?.nonce ?? 0} prefill={prefill} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 15: Sophisticated Dark Charcoal Footer with Subtle Animated Lozenge */}
      <footer className="relative bg-[#151515] text-[#C7CBD1] border-t border-white/10 pt-14 pb-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-[540px] rounded-full bg-[#E31837]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Brand + Animated Lozenge Symbol */}
            <div className="md:col-span-5 space-y-4">
              <TechMahindraLogo variant="dark" showPromise />
              <p className="text-xs sm:text-sm text-[#C7CBD1] max-w-sm leading-relaxed">
                Global technology consulting and digital solutions helping enterprises
                reinvent, innovate, and <strong className="text-white">SCALE AT SPEED™</strong>.
              </p>

              {/* Subtle Animated Lozenge Emblem */}
              <div className="inline-flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-2.5">
                <motion.svg
                  viewBox="0 0 44 26"
                  className="w-9 h-5"
                  animate={{ rotateY: [0, 18, 0, -18, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                >
                  <polygon points="8,24 18,4 40,2 30,22" fill="#E31837" />
                </motion.svg>
                <span className="font-display text-xs font-bold tracking-[0.18em] uppercase text-white">
                  SCALE AT SPEED™
                </span>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs sm:text-sm font-medium">
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                  Explore
                </p>
                <ul className="space-y-2">
                  <li>
                    <a href="#about" className="hover:text-[#FF6B81] transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#capabilities" className="hover:text-[#FF6B81] transition-colors">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#industries" className="hover:text-[#FF6B81] transition-colors">
                      Industries
                    </a>
                  </li>
                  <li>
                    <a href="#innovation" className="hover:text-[#FF6B81] transition-colors">
                      Innovation
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                  Company &amp; Legal
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href={OFFICIAL_LINKS.careers}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#FF6B81] transition-colors"
                    >
                      <span>Careers</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-[#FF6B81] transition-colors">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.privacy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#FF6B81] transition-colors"
                    >
                      <span>Privacy Policy</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.terms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#FF6B81] transition-colors"
                    >
                      <span>Terms &amp; Conditions</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Media */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white">
                Official Channels
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/[0.07] hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  techmahindra.com
                </a>
                <a
                  href={OFFICIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/[0.07] hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={OFFICIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/[0.07] hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={OFFICIAL_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/[0.07] hover:bg-[#E31837] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  X
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C7CBD1]/80">
            <p>© Tech Mahindra. All rights reserved.</p>
            <p className="font-display tracking-wider uppercase text-[11px] text-white/80">
              THINK BOLDLY. ENGINEER BEAUTIFULLY. <span className="text-[#E31837]">SCALE AT SPEED™</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
