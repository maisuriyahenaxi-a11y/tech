"use client";

import React, { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/enterpriseData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { WorkSection } from "@/components/WorkSection";
import { InnovationSection } from "@/components/InnovationSection";
import { MethodologySection } from "@/components/MethodologySection";
import {
  RoiCalculatorSection,
  RoiEstimateSummary,
} from "@/components/RoiCalculatorSection";
import { TrustAndTestimonialsSection } from "@/components/TrustAndTestimonialsSection";
import {
  ContactAndFooter,
  ConsultationPrefill,
} from "@/components/ContactAndFooter";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [consultationPrefill, setConsultationPrefill] =
    useState<ConsultationPrefill | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToContactWithPrefill = (prefill: Omit<ConsultationPrefill, "nonce">) => {
    setConsultationPrefill({ ...prefill, nonce: Date.now() });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRoiStrategy = (estimate: RoiEstimateSummary) => {
    scrollToContactWithPrefill({
      areaOfInterest: "Enterprise Transformation & ROI Strategy",
      projectRequirements: `ROI Calculator Summary (Illustrative): $${estimate.annualItSpendM}M annual IT spend • ${estimate.employees.toLocaleString(
        "en-US"
      )} employees • $${estimate.cloudSpendM}M cloud spend • ${
        estimate.automationOpportunityPct
      }% automation scope • ${
        estimate.maturity
      } maturity. Illustrative value estimate: ${estimate.illustrativeBusinessValueRange}.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#151515]">
      <Navbar
        activeSection={activeSection}
        onLetsTalk={() =>
          scrollToContactWithPrefill({
            areaOfInterest: "Enterprise Transformation & ROI Strategy",
          })
        }
      />

      <main className="flex-1">
        <HeroSection
          onConnectExperts={() =>
            scrollToContactWithPrefill({
              areaOfInterest: "Artificial Intelligence & Generative AI",
            })
          }
        />

        <AboutSection />

        <CapabilitiesSection
          onDiscussCapability={(capabilityTitle) =>
            scrollToContactWithPrefill({
              areaOfInterest: capabilityTitle,
              projectRequirements: `Interested in discussing ${capabilityTitle} capabilities and enterprise architecture options.`,
            })
          }
        />

        <IndustriesSection
          onExploreWithExperts={(industryName) =>
            scrollToContactWithPrefill({
              industry: industryName,
              projectRequirements: `Exploring digital transformation and industry solutions for ${industryName}.`,
            })
          }
        />

        <WorkSection
          onRequestArchitectureBriefing={(caseTitle) =>
            scrollToContactWithPrefill({
              projectRequirements: `Requesting an architecture briefing related to: "${caseTitle}".`,
            })
          }
        />

        <InnovationSection
          onExploreInnovation={(topic) =>
            scrollToContactWithPrefill({
              areaOfInterest: topic,
              projectRequirements: `Interested in exploring Tech Mahindra innovation initiatives in ${topic}.`,
            })
          }
        />

        <MethodologySection />

        <RoiCalculatorSection onDiscussStrategy={handleRoiStrategy} />

        <TrustAndTestimonialsSection />

        <ContactAndFooter prefill={consultationPrefill} />
      </main>
    </div>
  );
}
