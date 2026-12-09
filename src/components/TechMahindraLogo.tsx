"use client";

import React from "react";
import Image from "next/image";

interface TechMahindraLogoProps {
  variant?: "light" | "dark";
  showPromise?: boolean;
  className?: string;
}

export function TechMahindraLogo({
  variant = "light",
  showPromise = false,
  className = "",
}: TechMahindraLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center rounded-xl transition-all ${
          variant === "dark"
            ? "bg-white px-3 py-1.5 shadow-sm"
            : "bg-transparent py-0.5"
        }`}
      >
        {/* Official 2025 Tech Mahindra Vector SVG Logo (200x50 aspect preserved, unclipped) */}
        <Image
          src="/tech-mahindra-logo.svg"
          alt="Tech Mahindra Official Logo"
          width={200}
          height={50}
          priority
          className="h-8 sm:h-9 w-auto object-contain block"
          draggable={false}
        />
      </div>
      {showPromise && (
        <span
          className={`hidden xl:inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase border ${
            variant === "dark"
              ? "border-white/15 bg-white/10 text-white/85"
              : "border-[#151515]/10 bg-[#F7F7F8] text-[#353535]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#E31837]" />
          Scale at Speed™
        </span>
      )}
    </div>
  );
}
