"use client";

import { useState } from "react";
import { NEARBY_DESTINATIONS, OFFICIAL_LINKS } from "../lib/festData";
import SponsorBar from "../components/SponsorBar";
import PaymentModal from "../components/PaymentModal";
import SiteHeader from "../components/SiteHeader";

export default function CompetitionsPage() {

  // UI States
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentModalTab, setPaymentModalTab] = useState<
    "sociothon" | "nirmaan" | "contests"
  >("contests");
  const [selectedCity, setSelectedCity] = useState<string>("Ayodhya");

  const openPaymentModal = (tab: "sociothon" | "nirmaan" | "contests" = "contests") => {
    setPaymentModalTab(tab);
    setIsPaymentModalOpen(true);
  };

  const activeDestination =
    NEARBY_DESTINATIONS.find((d) => d.city.startsWith(selectedCity)) ||
    NEARBY_DESTINATIONS[0];

  return (
    <div className="relative min-h-screen bg-[#0e0b14] text-white selection:bg-[#d48b9f] selection:text-white overflow-x-hidden font-sans">
      {/* Background Video Layer: Increased brightness and clarity */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/competitions-bg-poster.jpg"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.85] contrast-[1.05] saturate-[1.08]"
        src="/competitions-bg.mp4"
      />

      {/* Atmospheric Cinematic Overlays: Softened to reveal vibrant background video while maintaining crisp text readability */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, rgba(14, 11, 20, 0.82) 0%, rgba(14, 11, 20, 0.55) 30%, rgba(14, 11, 20, 0.18) 58%, transparent 76%)",
        }}
      />
      <div
        className="fixed top-1/2 left-0 -translate-y-1/2 w-[55vw] h-[80vh] pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 20% 45%, rgba(14, 11, 20, 0.45) 0%, rgba(14, 11, 20, 0.12) 55%, transparent 100%)",
        }}
      />
      <div className="fixed inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0e0b14]/80 via-[#0e0b14]/30 to-transparent pointer-events-none z-[1]" />


      {/* HERO VIEWPORT: Asymmetric Editorial Composition */}
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 lg:px-20 pt-6 sm:pt-8 pb-4 select-none">
        {/* Standardized Unified Site Header */}
        <SiteHeader
          currentRoute="/competitions"
          onRegisterClick={() => openPaymentModal("contests")}
          className="!px-0 !pt-0"
        />

        {/* Hero Asymmetric Content Region */}
        <div className="w-full max-w-2xl py-8 sm:py-12 flex flex-col items-start text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] mb-3 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
            <span>National Cultural Contests &amp; Sacred Circuits · RGIPT Jais</span>
          </div>

          {/* Headline with Deliberate Break */}
          <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold tracking-tight leading-[1.04] mb-4 text-balance">
            <span className="bg-gradient-to-br from-white via-[#f4eef2] to-[#dcd2da] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
              CULTURAL CONTESTS
            </span>
            <br />
            <span className="text-[clamp(1.25rem,2.8vw,2.25rem)] font-light text-zinc-300 tracking-normal">
              Pratibimb &amp; Drishtikon
            </span>
          </h1>

          {/* Editorial Paragraph: Constrained Reading Width */}
          <p className="text-[15.5px] sm:text-[16.5px] font-light text-zinc-200/90 leading-[1.65] max-w-xl mb-6">
            Beyond engineering hackathons and research conferences, Souhardya 2026 brings national short-film
            storytelling and social photography exhibitions, alongside guided access to Uttar Pradesh&apos;s
            most sacred heritage circuits.
          </p>

          {/* Essential Verified Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] sm:text-[13px] font-mono text-zinc-300 pb-6 mb-6 border-b border-white/10 w-full">
            <div>
              <span className="text-zinc-500 uppercase">Prize Pool:</span>{" "}
              <strong className="text-white font-semibold">₹10,000+</strong>
            </div>
            <span className="text-zinc-600 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-500 uppercase">Contests:</span>{" "}
              <span className="text-zinc-200">Short Film &amp; Photography</span>
            </div>
            <span className="text-zinc-600 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-500 uppercase">Access:</span>{" "}
              <span className="text-zinc-200">Included with All-Access Pass</span>
            </div>
            <span className="text-zinc-600 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-500 uppercase">Venue:</span>{" "}
              <span className="text-zinc-200">RGIPT Jais, Amethi</span>
            </div>
          </div>

          {/* Action Buttons Deck */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={OFFICIAL_LINKS.pratibimbUnstop}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm tracking-tight transition-all shadow-md active:scale-95"
            >
              <span>Register on Unstop</span>
              <span className="font-mono text-xs">→</span>
            </a>

            <button
              onClick={() => openPaymentModal("contests")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#252448]/60 hover:bg-[#252448] border border-[#B9B1D0]/30 text-white font-medium text-xs sm:text-sm tracking-tight backdrop-blur-xl transition-all active:scale-95 cursor-pointer"
            >
              <span>Scan QR Codes</span>
            </button>

            <a
              href="#circuits"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-zinc-300 hover:text-white font-medium text-xs sm:text-sm tracking-tight backdrop-blur-xl transition-all"
            >
              <span>Nearby Circuits</span>
              <span className="text-xs">↓</span>
            </a>

            <a
              href="#logistics"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-zinc-400 hover:text-white text-xs underline underline-offset-4 transition-colors font-mono"
            >
              Reaching RGIPT (Map)
            </a>
          </div>
        </div>

        {/* Hero Bottom: PRATIBIMB Oversized Typography */}
        <div className="w-full flex flex-col items-center justify-end pointer-events-none pb-1">
          <div className="w-[90vw] max-w-[90vw] mx-auto text-center flex flex-col items-center">
            <h2 className="w-full text-center font-black tracking-[-0.03em] uppercase leading-[0.82] text-[clamp(2.5rem,13vw,9.5rem)] whitespace-nowrap bg-gradient-to-b from-white via-[#f0e8ec] to-[#cfc2cc] bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]">
              PRATIBIMB
            </h2>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d48b9f]/35 via-50% to-transparent mt-1" />
            <div className="mt-2 text-[10.5px] font-mono uppercase tracking-[0.2em] text-zinc-400">
              Scroll for Competitions, Guidelines &amp; Heritage Circuits ↓
            </div>
          </div>
        </div>

      </div>

      {/* EDITORIAL BODY CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16 sm:py-24 space-y-28 sm:space-y-36">
        {/* SECTION 1: FLAGSHIP 01 — PRATIBIMB */}
        <section id="pratibimb" className="text-left scroll-mt-24">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#d48b9f] mb-3">
            01 / FLAGSHIP COMPETITION 01
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-3 border-b border-white/10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              PRATIBIMB
            </h2>
            <span className="text-xs font-mono text-zinc-400">
              National Short-Film &amp; Reel Competition
            </span>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#14101e]/75 p-8 sm:p-12 backdrop-blur-2xl flex flex-col justify-between hover:border-[#d48b9f]/40 transition-all duration-300 shadow-xl group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#d48b9f]/20 border border-[#d48b9f]/30 text-[#f5d0dc] font-semibold">
                    Short-Film &amp; Documentary
                  </span>
                  <span className="text-xs font-mono text-zinc-400">Official Festival Entry</span>
                </div>

                <p className="text-sm sm:text-base font-light text-zinc-300 leading-relaxed">
                  The Mirror of Society. Craft and submit an original 3 to 7 minute short film or mini-documentary exploring
                  grassroots social reform, environmental balance, or community courage across India.
                </p>

                <div className="space-y-3 text-xs sm:text-sm text-zinc-300 font-mono pt-2">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
                    <span>Duration: 3 to 7 minutes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
                    <span>Themes: Climate Action, Grassroots Heroes, Social Equity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
                    <span>Format: 1080p MP4 / MOV with English Subtitles</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
                    <span>Evaluation: Screenplay, Direction, Cinematography, Impact</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={OFFICIAL_LINKS.pratibimbUnstop}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm font-mono tracking-tight transition-all shadow-md active:scale-95"
                  >
                    Register on Unstop ↗
                  </a>
                  <button
                    onClick={() => openPaymentModal("contests")}
                    className="px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-zinc-200 font-mono text-xs transition-all cursor-pointer"
                  >
                    View QR Codes
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0e0b14]/70 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 backdrop-blur-lg">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 border-b border-white/10 pb-2">
                  Competition Snapshot
                </div>
                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Eligibility:</span>
                    <span className="text-white">All College Students</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Team Size:</span>
                    <span className="text-white">1–4 Members</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Submissions:</span>
                    <span className="text-white">Via Unstop Portal</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Access Fee:</span>
                    <span className="text-emerald-400">Included in All-Access Pass</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Screening:</span>
                    <span className="text-[#d48b9f]">Auditorium 4K Projection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FLAGSHIP 02 — DRISHTIKON */}
        <section id="drishtikon" className="scroll-mt-24">
          {/* Centered DRISHTIKON Header above the card */}
          <div className="w-full flex flex-col items-center text-center mb-8">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#d48b9f] mb-3">
              02 / FLAGSHIP COMPETITION 02
            </div>
            <h2 className="w-full text-center font-black tracking-[-0.03em] uppercase leading-[0.85] text-[clamp(2.5rem,9vw,7.5rem)] whitespace-nowrap bg-gradient-to-b from-white via-[#f0e8ec] to-[#cfc2cc] bg-clip-text text-transparent drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]">
              DRISHTIKON
            </h2>
            <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-3 tracking-wide">
              National Social Photography Challenge
            </p>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-[#655A86]/60 to-transparent mt-4" />
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#14101e]/75 p-8 sm:p-12 backdrop-blur-2xl flex flex-col justify-between hover:border-[#d48b9f]/40 transition-all duration-300 shadow-xl group text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#655A86]/30 border border-[#B9B1D0]/30 text-[#ddd6fe] font-semibold">
                    Social Photojournalism
                  </span>
                  <span className="text-xs font-mono text-zinc-400">Official Exhibition Entry</span>
                </div>

                <p className="text-sm sm:text-base font-light text-zinc-300 leading-relaxed">
                  Frames of Truth. Capture unvarnished perspectives on grassroots labor, rural architecture, indigenous crafts,
                  and human resilience across modern India through evocative still photography.
                </p>

                <div className="space-y-3 text-xs sm:text-sm text-zinc-300 font-mono pt-2">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B9B1D0]" />
                    <span>Submission: Single Frame or 3-Picture Photo Story</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B9B1D0]" />
                    <span>Themes: Unseen Labor, Cultural Heritage, Human Dignity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B9B1D0]" />
                    <span>Quality: 300 DPI High-Res JPEG / RAW with Exif intact</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B9B1D0]" />
                    <span>Exhibition: Prime campus gallery print display</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={OFFICIAL_LINKS.drishtikonUnstop}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm font-mono tracking-tight transition-all shadow-md active:scale-95"
                  >
                    Register on Unstop ↗
                  </a>
                  <button
                    onClick={() => openPaymentModal("contests")}
                    className="px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-zinc-200 font-mono text-xs transition-all cursor-pointer"
                  >
                    View QR Codes
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0e0b14]/70 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 backdrop-blur-lg">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 border-b border-white/10 pb-2">
                  Competition Snapshot
                </div>
                <div className="space-y-3 text-xs font-mono">
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Eligibility:</span>
                    <span className="text-white">All College Students</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Team Size:</span>
                    <span className="text-white">Individual Submissions</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Submissions:</span>
                    <span className="text-white">Via Unstop Portal</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Access Fee:</span>
                    <span className="text-emerald-400">Included in All-Access Pass</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span className="text-zinc-500">Exhibition:</span>
                    <span className="text-[#B9B1D0]">Campus Gallery Showcase</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: NEARBY SPIRITUAL HERITAGE CIRCUITS */}
        <section id="circuits" className="text-left scroll-mt-24">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#d48b9f] mb-3">
            03 / SACRED TRAVEL CIRCUITS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Spiritual &amp; Cultural Destinations Near RGIPT
          </h2>
          <p className="text-sm sm:text-base font-light text-zinc-300 max-w-2xl mb-8 leading-relaxed">
            Situated at RGIPT Jais in the historic Awadh region, festival participants have a rare gateway to explore
            ancient spiritual epicenters before or after the festival weekend.
          </p>

          {/* Interactive Destination Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
            {NEARBY_DESTINATIONS.map((dest) => {
              const isSelected = activeDestination.city === dest.city;
              return (
                <button
                  key={dest.city}
                  onClick={() => setSelectedCity(dest.city)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-black font-semibold shadow-md"
                      : "bg-[#14101e]/80 border border-white/15 text-zinc-300 hover:text-white hover:border-white/30"
                  }`}
                >
                  {dest.city} · {dest.distance}
                </button>
              );
            })}
          </div>

          {/* Active Destination Card */}
          <div className="rounded-3xl border border-white/10 bg-[#14101e]/75 p-8 sm:p-12 backdrop-blur-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-xl">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#d48b9f] font-semibold">
                  Distance: {activeDestination.distance} from Campus
                </span>
                <span className="text-zinc-600">·</span>
                <span className="text-xs font-mono text-zinc-400">Road / Rail Access</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeDestination.city}
              </h3>
              <p className="text-sm sm:text-base font-light text-[#f5d0dc] leading-relaxed">
                {activeDestination.tagline}
              </p>

              {/* Photo Gallery Grid */}
              {activeDestination.images && activeDestination.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {activeDestination.images.slice(0, 4).map((imgSrc, idx) => (
                    <div
                      key={idx}
                      className="relative h-20 rounded-xl overflow-hidden border border-white/10 group/img shadow-md"
                    >
                      <img
                        src={imgSrc}
                        alt={`${activeDestination.city} preview ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-105"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  Notable Sights &amp; Heritage Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-mono text-zinc-200">
                  {activeDestination.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d48b9f]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0e0b14]/70 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full space-y-6 backdrop-blur-lg">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
                  Travel Guidance
                </span>
                <p className="text-xs font-light text-zinc-300 leading-relaxed">
                  Direct express trains and highway routes connect Jais/Rae Bareli directly to this destination.
                  Student groups frequently organize shared departures post-valediction.
                </p>
              </div>

              <a
                href={activeDestination.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#d48b9f]/20 hover:bg-[#d48b9f]/30 border border-[#d48b9f]/40 text-[#f5d0dc] font-mono text-xs transition-all"
              >
                <span>Navigate on Google Maps</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 4: TRAVEL LOGISTICS */}
        <section id="logistics" className="text-left scroll-mt-24">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#d48b9f] mb-3">
            04 / TRAVEL LOGISTICS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-8">
            Reaching RGIPT Jais Campus
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#14101e]/70 p-6 sm:p-8 backdrop-blur-2xl">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">By Air</h3>
              <p className="text-xs sm:text-sm font-light text-zinc-300 leading-relaxed mb-3">
                Chaudhary Charan Singh International Airport (LKO), Lucknow (~125 km). Regular taxi services and intercity trains
                connect directly to Rae Bareli and Jais.
              </p>
              <span className="text-[11px] font-mono text-zinc-500 uppercase">Approx. 2.5 hours by road</span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#14101e]/70 p-6 sm:p-8 backdrop-blur-2xl">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="16" height="16" x="4" y="3" rx="2" />
                  <path d="M4 11h16" />
                  <path d="M12 3v8" />
                  <path d="m8 19-2 3" />
                  <path d="m18 22-2-3" />
                  <circle cx="8" cy="15" r="1" />
                  <circle cx="16" cy="15" r="1" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">By Train</h3>
              <p className="text-xs sm:text-sm font-light text-zinc-300 leading-relaxed mb-3">
                Jais Railway Station (JAIS) is 2 km from campus. Rae Bareli Junction (RBL) is 30 km away with major express connections
                to Delhi, Kolkata, Mumbai, and Lucknow.
              </p>
              <span className="text-[11px] font-mono text-zinc-500 uppercase">Auto-rickshaws available at station</span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#14101e]/70 p-6 sm:p-8 backdrop-blur-2xl">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.7 2 10.9 2 11v5c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">By Road</h3>
              <p className="text-xs sm:text-sm font-light text-zinc-300 leading-relaxed mb-3">
                Located on National Highway 931 connecting Rae Bareli, Sultanpur, and Lucknow. State transport buses run frequently
                between Lucknow Alambagh and Jais.
              </p>
              <span className="text-[11px] font-mono text-zinc-500 uppercase">Seamless NH-931 connectivity</span>
            </div>
          </div>
        </section>

        {/* SECTION 5: FESTIVAL PATRONS */}
        <section className="text-left pt-6 border-t border-white/10">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#d48b9f] mb-3">
            05 / FESTIVAL PATRONS &amp; PARTNERS
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-8">
            Institutional Supporters
          </h2>
          <SponsorBar />
        </section>
      </div>

      {/* Global Registration & Payment QR Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        initialTab={paymentModalTab}
      />

      {/* Editorial Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0a0810] py-12 px-6 sm:px-12 text-center text-xs font-mono text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#d48b9f]" />
            <span className="text-zinc-200">Souhardya 2026 · Cultural Contests</span>
          </div>
          <div>Social Services Council · Rajiv Gandhi Institute of Petroleum Technology</div>
          <div className="text-zinc-500">© 2026 RGIPT Jais. All Rights Reserved.</div>
        </div>
      </footer>
    </div>
  );
}
