"use client";

import Link from "next/link";

interface SouhardyaBrandPillProps {
  className?: string;
  isLink?: boolean;
}

export default function SouhardyaBrandPill({
  className = "",
  isLink = true,
}: SouhardyaBrandPillProps) {
  const content = (
    <div
      className={`inline-flex items-center gap-2.5 sm:gap-3.5 bg-[#141628]/90 border border-[#B9B1D0]/25 px-3.5 sm:px-4.5 py-2 rounded-full backdrop-blur-2xl shadow-xl hover:border-[#B9B1D0]/45 transition-all duration-200 group select-none ${className}`}
    >
      {/* Social Services Council Logo */}
      <img
        src="/social_services_council_logo.png"
        alt="Social Services Council, RGIPT"
        className="h-7 sm:h-8 w-auto object-contain shrink-0 drop-shadow-sm"
      />
      <span className="w-px h-5 sm:h-6 bg-[#B9B1D0]/25 shrink-0" />

      {/* Souhardya Festival Crest */}
      <img
        src="/souhardya_logo.jpg"
        alt="Souhardya 2026 Festival Logo"
        className="h-7 sm:h-8 w-7 sm:w-8 rounded-full object-cover shrink-0 shadow-sm"
      />

      {/* Brand Title & Tagline */}
      <div className="flex flex-col text-left pl-0.5 shrink-0">
        <span className="text-[13px] sm:text-[14px] font-bold font-mono tracking-wider text-[#F4F0E8] group-hover:text-amber-200 transition-colors leading-none">
          SOUHARDYA 2026
        </span>
        <span className="text-[10px] sm:text-[11px] font-mono tracking-wide text-[#B9B1D0]/80 uppercase leading-tight mt-0.5">
          RGIPT JAIS
        </span>
      </div>
    </div>
  );

  if (isLink) {
    return (
      <Link href="/" className="inline-block" aria-label="Souhardya 2026 Home">
        {content}
      </Link>
    );
  }

  return content;
}
