"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SouhardyaBrandPill from "./SouhardyaBrandPill";
import { OFFICIAL_LINKS } from "../lib/festData";

interface SiteHeaderProps {
  currentRoute?: "/" | "/sociothon" | "/nirmaan" | "/competitions" | "/committee" | "/register";
  onRegisterClick: () => void;
  className?: string;
  isSticky?: boolean;
}

const NAV_LINKS = [
  { href: "/", label: "Home", externalIcon: false },
  { href: "/sociothon", label: "SOCI-O-THON", externalIcon: true },
  { href: "/nirmaan", label: "NIRMAAN", externalIcon: true },
  { href: "/competitions", label: "Competitions", externalIcon: false },
  { href: "/committee", label: "Committee", externalIcon: false },
] as const;

export default function SiteHeader({
  currentRoute = "/",
  onRegisterClick,
  className = "",
  isSticky = false,
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`w-full flex items-center justify-between select-none ${
          isSticky
            ? "sticky top-0 z-40 bg-[#111426]/90 backdrop-blur-2xl border-b border-[#B9B1D0]/15 px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 transition-all"
            : "relative z-40 px-5 sm:px-10 lg:px-14 pt-5 sm:pt-7"
        } ${className}`}
      >
        {/* Left: Authentic Brand Crest Pill */}
        <SouhardyaBrandPill isLink={currentRoute !== "/"} />

        {/* Center / Right: Desktop Navigation & Action Deck */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#141628]/70 border border-[#B9B1D0]/18 backdrop-blur-xl shadow-lg mr-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-mono tracking-tight transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#252448] text-[#F4F0E8] font-semibold border border-[#B9B1D0]/40 shadow-sm"
                      : "text-[#B9B1D0] hover:text-[#F4F0E8] hover:bg-white/[0.06]"
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse shrink-0" />
                  )}
                  <span>{item.label}</span>
                  {item.externalIcon && !isActive && (
                    <span className="text-[10px] text-[#B9B1D0]/60">↗</span>
                  )}
                </Link>
              );
            })}

            {/* NIRMAAN Daily Quiz Portal Link */}
            <a
              href={OFFICIAL_LINKS.nirmaanDailyQuiz}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-mono tracking-tight text-amber-200 hover:text-white bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 transition-all duration-200 cursor-pointer shadow-sm group ml-0.5"
              title="NIRMAAN 2026 Daily Quiz Portal"
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-400" />
              </span>
              <span className="font-semibold">Daily Quiz</span>
              <span className="text-[10px] text-amber-300/80 group-hover:translate-x-0.5 transition-transform">↗</span>
            </a>
          </nav>

          {/* Primary Action Button */}
          <button
            onClick={onRegisterClick}
            className="group inline-flex items-center gap-2 bg-[#F4F0E8] hover:bg-white text-[#111426] px-4 sm:px-5 py-2 rounded-full font-semibold text-xs sm:text-sm tracking-tight transition-all duration-200 cursor-pointer shadow-lg active:scale-95"
          >
            <span>Register Now</span>
            <span className="w-5 h-5 rounded-full bg-[#111426] text-[#F4F0E8] flex items-center justify-center text-[10px] transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </button>

          {/* Mobile Navigation Trigger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            title="Menu"
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#B9B1D0]/25 hover:border-[#B9B1D0]/45 bg-[#141628]/85 hover:bg-[#141628] flex items-center justify-center text-[#B9B1D0] hover:text-[#F4F0E8] transition-all duration-200 cursor-pointer backdrop-blur-xl shadow-lg"
          >
            <div className="flex flex-col justify-center items-center gap-1 w-4 h-4 text-current">
              <span className="w-4 h-[1.5px] bg-current rounded-full" />
              <span className="w-4 h-[1.5px] bg-current rounded-full" />
              <span className="w-4 h-[1.5px] bg-current rounded-full" />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Slide-out Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop Scrim */}
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-out Drawer Panel */}
          <aside className="relative w-full max-w-sm h-full bg-[#0e0b14] border-r border-[#B9B1D0]/20 p-6 flex flex-col justify-between z-10 shadow-2xl text-[#F4F0E8] animate-in slide-in-from-left duration-250 select-none">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-[#B9B1D0]/15">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/souhardya_logo.jpg"
                    alt="Souhardya Festival Logo"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <span className="font-bold text-[15px] font-mono tracking-wider text-[#F4F0E8]">
                    SOUHARDYA 2026
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#B9B1D0] hover:text-white text-sm cursor-pointer transition-colors"
                  aria-label="Close Navigation Menu"
                >
                  ✕
                </button>
              </div>

              {/* Navigation Items List */}
              <nav className="mt-6 space-y-2">
                {NAV_LINKS.map((item) => {
                  const isActive = currentRoute === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-[14.5px] font-mono transition-all ${
                        isActive
                          ? "bg-[#252448] text-[#F4F0E8] font-semibold border border-[#B9B1D0]/40"
                          : "text-[#B9B1D0] hover:text-[#F4F0E8] hover:bg-white/[0.05]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-amber-300 shrink-0" />
                        )}
                        <span>{item.label}</span>
                      </div>
                      <span className="text-xs font-mono text-[#B9B1D0]/50">
                        {item.href === "/" ? "01" : item.href === "/sociothon" ? "02" : item.href === "/nirmaan" ? "03" : item.href === "/competitions" ? "04" : "05"}
                      </span>
                    </Link>
                  );
                })}

                {/* Mobile NIRMAAN Daily Quiz Portal */}
                <a
                  href={OFFICIAL_LINKS.nirmaanDailyQuiz}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-[14.5px] font-mono transition-all bg-gradient-to-r from-amber-500/15 to-purple-500/10 border border-amber-400/35 text-amber-200 hover:text-white"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                    </span>
                    <span className="font-semibold">NIRMAAN Daily Quiz</span>
                  </div>
                  <span className="text-xs font-mono text-amber-300 font-bold">LIVE ↗</span>
                </a>
              </nav>

              {/* Event Quick Specs */}
              <div className="mt-8 p-4 rounded-2xl bg-[#141628]/80 border border-[#B9B1D0]/15 text-[12.5px] font-mono space-y-2.5">
                <div className="text-[11px] uppercase tracking-wider text-[#B9B1D0] font-semibold border-b border-[#B9B1D0]/15 pb-1.5">
                  Festival Overview
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="text-[#B9B1D0]/70">Dates:</span>
                  <span className="text-white font-medium">30–31 Oct 2026</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="text-[#B9B1D0]/70">Venue:</span>
                  <span className="text-white font-medium">RGIPT Jais, Amethi</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span className="text-[#B9B1D0]/70">Prizes:</span>
                  <span className="text-amber-300 font-semibold">₹40,000+ Total</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-5 border-t border-[#B9B1D0]/15 space-y-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRegisterClick();
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#F4F0E8] hover:bg-white text-[#111426] py-3 rounded-full font-semibold text-sm tracking-tight transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                <span>Register Now</span>
                <span>→</span>
              </button>
              <div className="text-center text-[10.5px] font-mono text-[#B9B1D0]/60">
                Social Services Council · RGIPT Jais
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
