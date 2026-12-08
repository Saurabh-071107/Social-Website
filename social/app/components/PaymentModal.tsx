"use client";

import { useState, useEffect, useRef } from "react";
import { REGISTRATION_QRS, OFFICIAL_LINKS } from "../lib/festData";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: "sociothon" | "nirmaan" | "contests";
}

/**
 * Reusable animated HUD/Scanner corner boundary brackets framing QR codes.
 * Styled with neon pink glowing borders and continuous subtle breathing pulse.
 */
function QrCornerFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex items-center justify-center shrink-0 p-1.5 sm:p-2">
      {/* 4 Animated Glowing Neon Corner Boundaries */}
      <span className="absolute top-0 left-0 w-6 h-6 sm:w-7 sm:h-7 border-t-[2.5px] border-l-[2.5px] border-pink-400 rounded-tl-xl pointer-events-none drop-shadow-[0_0_8px_rgba(244,114,182,0.95)] animate-pulse" />
      <span className="absolute top-0 right-0 w-6 h-6 sm:w-7 sm:h-7 border-t-[2.5px] border-r-[2.5px] border-pink-400 rounded-tr-xl pointer-events-none drop-shadow-[0_0_8px_rgba(244,114,182,0.95)] animate-pulse" />
      <span className="absolute bottom-0 left-0 w-6 h-6 sm:w-7 sm:h-7 border-b-[2.5px] border-l-[2.5px] border-pink-400 rounded-bl-xl pointer-events-none drop-shadow-[0_0_8px_rgba(244,114,182,0.95)] animate-pulse" />
      <span className="absolute bottom-0 right-0 w-6 h-6 sm:w-7 sm:h-7 border-b-[2.5px] border-r-[2.5px] border-pink-400 rounded-br-xl pointer-events-none drop-shadow-[0_0_8px_rgba(244,114,182,0.95)] animate-pulse" />

      {/* The QR Container Box */}
      {children}
    </div>
  );
}

export default function PaymentModal({
  isOpen,
  onClose,
  initialTab = "sociothon",
}: PaymentModalProps) {
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab);
  const [activeTab, setActiveTab] = useState<"sociothon" | "nirmaan" | "contests">(
    initialTab
  );

  if (prevInitialTab !== initialTab) {
    setPrevInitialTab(initialTab);
    setActiveTab(initialTab);
  }
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Lock background body scroll when modal is active
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Handle Escape key to close modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Ambient Atmospheric Glows */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#a855f7]/12 blur-[140px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[28rem] h-[28rem] rounded-full bg-[#d48b9f]/12 blur-[150px] pointer-events-none" />

      {/* Backdrop click handler */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* CENTERED REGISTRATION MODAL CARD */}
      <div
        className="relative z-10 w-full max-w-[960px] max-h-[92vh] overflow-y-auto rounded-3xl bg-[#141226]/95 backdrop-blur-2xl border border-[#B9B1D0]/20 p-5 sm:p-8 lg:p-9 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(101,90,134,0.2)] text-[#F4F0E8] select-none my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER: Dual Logos, SOUHARDYA 2026, Serif Heading & Close Button */}
        <div className="flex items-center justify-between pb-5 border-b border-[#B9B1D0]/15 gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            {/* Institution & Festival Logos Pill - Prominent & Sized for Clarity */}
            <div className="flex items-center gap-2.5 sm:gap-3 bg-[#1e1a38]/90 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border border-[#B9B1D0]/25 shadow-inner shrink-0">
              <img
                src="/souhardya_logo.jpg"
                alt="Souhardya Festival Logo"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shrink-0 shadow-md ring-1 ring-white/20"
              />
              <span className="w-px h-5 sm:h-6 bg-white/25 shrink-0" />
              <img
                src="/social_services_council_logo.png"
                alt="Social Services Council Logo"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shrink-0 shadow-md ring-1 ring-white/20"
              />
            </div>

            <div className="min-w-0">
              <span className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.25em] text-[#d48b9f] font-bold block truncate">
                SOUHARDYA 2026
              </span>
              <h3
                id="modal-title"
                className="text-xl sm:text-2xl lg:text-[28px] font-serif font-bold text-white tracking-tight leading-snug mt-0.5 truncate"
              >
                Official Event Registration &amp; QR
              </h3>
            </div>
          </div>

          {/* Accessible Circular Close Button */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.15] flex items-center justify-center text-white transition-all cursor-pointer shrink-0 shadow-lg active:scale-95"
            aria-label="Close Registration Modal"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ALL-ACCESS PASS INFORMATIONAL BANNER */}
        <div className="my-5 p-4 sm:p-5 rounded-2xl bg-[#252448]/55 border border-[#B9B1D0]/25 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 shadow-inner">
          <span className="text-xs sm:text-[12.5px] font-mono uppercase px-3.5 py-1.5 rounded-full bg-[#50245a] text-[#fce7f3] font-bold shrink-0 border border-[#c084fc]/50 tracking-wider text-center shadow-sm">
            ALL-ACCESS PASS
          </span>
          <p className="text-[13.5px] sm:text-[14.5px] text-zinc-100 leading-relaxed font-normal">
            Registering for either <strong className="font-bold text-white">SOCI-O-THON</strong> or{" "}
            <strong className="font-bold text-white">NIRMAAN</strong> unlocks full access to participate in both flagship events
            plus all cultural competitions (Pratibimb, Drishtikon).
          </p>
        </div>

        {/* THREE-CATEGORY SEGMENTED TAB NAVIGATION */}
        <div className="flex items-center justify-between p-1.5 rounded-full bg-[#110f22]/95 border border-[#B9B1D0]/20 mb-6 shadow-inner">
          <button
            onClick={() => setActiveTab("sociothon")}
            className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-6 rounded-full text-xs sm:text-[14.5px] tracking-wide transition-all cursor-pointer text-center ${
              activeTab === "sociothon"
                ? "bg-[#FBF6EE] text-[#111426] font-extrabold shadow-md"
                : "text-[#B9B1D0] hover:text-white font-bold hover:bg-white/[0.04]"
            }`}
          >
            SOCI-O-THON
          </button>
          <div className="w-px h-5 bg-white/15 shrink-0" />
          <button
            onClick={() => setActiveTab("nirmaan")}
            className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-6 rounded-full text-xs sm:text-[14.5px] tracking-wide transition-all cursor-pointer text-center ${
              activeTab === "nirmaan"
                ? "bg-[#FBF6EE] text-[#111426] font-extrabold shadow-md"
                : "text-[#B9B1D0] hover:text-white font-bold hover:bg-white/[0.04]"
            }`}
          >
            NIRMAAN
          </button>
          <div className="w-px h-5 bg-white/15 shrink-0" />
          <button
            onClick={() => setActiveTab("contests")}
            className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-6 rounded-full text-xs sm:text-[14.5px] tracking-wide transition-all cursor-pointer text-center ${
              activeTab === "contests"
                ? "bg-[#FBF6EE] text-[#111426] font-extrabold shadow-md"
                : "text-[#B9B1D0] hover:text-white font-bold hover:bg-white/[0.04]"
            }`}
          >
            CULTURAL CONTESTS
          </button>
        </div>

        {/* TAB 1: SOCI-O-THON (Hackathon) */}
        {activeTab === "sociothon" && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Registration Card: Square QR with Animated Corner Boundaries & Fantasy Artwork Background */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#17132e] via-[#1a1533] to-[#251b45] border border-[#a855f7]/30 shadow-2xl p-5 sm:p-7">
              {/* Fantasy Artwork Layer on Right */}
              <div className="absolute right-0 top-0 bottom-0 w-[48%] pointer-events-none overflow-hidden select-none">
                <img
                  src="/modal-fantasy-art.png"
                  alt=""
                  className="w-full h-full object-cover object-right opacity-90 mix-blend-screen scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#17132e] via-[#17132e]/35 to-transparent" />
              </div>

              {/* Content Grid */}
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                {/* QR Code wrapped in Animated Corner Boundaries */}
                <QrCornerFrame>
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-white p-3.5 shrink-0 shadow-2xl flex items-center justify-center">
                    <img
                      src={REGISTRATION_QRS.sociothon}
                      alt="SOCI-O-THON Registration QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </QrCornerFrame>

                {/* Text Details with Bold Editorial Fonts */}
                <div className="space-y-3 flex-1 w-full text-center sm:text-left">
                  <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#50245a]/80 text-[#f5d0dc] font-bold border border-[#d946ef]/40 tracking-wider uppercase shadow-sm">
                    HACKATHON · PRIZE POOL ₹30,000+
                  </span>
                  <h4 className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-bold text-white tracking-tight leading-tight">
                    SOCI-O-THON Registration
                  </h4>
                  <p className="text-zinc-200 text-sm sm:text-[15px] leading-relaxed font-normal max-w-xl">
                    Teams of 1–4 members. Submit your structured PPT proposal covering problem statement, implementation
                    feasibility, and measurable social impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Registration Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <a
                href={OFFICIAL_LINKS.sociothonUnstop}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 sm:py-4 px-7 rounded-full bg-[#FBF6EE] hover:bg-white text-[#111426] text-sm sm:text-base font-bold transition-all shadow-xl active:scale-95 group"
              >
                <span>Register on Unstop</span>
                <span className="font-mono text-base transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href={OFFICIAL_LINKS.sociothonGoogleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 sm:py-4 px-7 rounded-full bg-[#1c1836]/90 hover:bg-[#252048] text-white text-sm sm:text-base font-semibold transition-all border border-white/25 hover:border-white/40 active:scale-95 shadow-lg group"
              >
                <span>Direct Google Form</span>
                <span className="font-mono text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </div>

            {/* Resource Footer */}
            <div className="pt-4 border-t border-[#B9B1D0]/15 flex items-center justify-center text-xs sm:text-sm text-zinc-300 font-mono gap-6 sm:gap-8">
              <a
                href={OFFICIAL_LINKS.sociothonRulebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Download Rulebook (PDF)
              </a>

              <span className="text-white/25">|</span>

              <a
                href={OFFICIAL_LINKS.sociothonPptTemplate}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Proposal PPT Template
              </a>
            </div>
          </div>
        )}

        {/* TAB 2: NIRMAAN (National Conference) */}
        {activeTab === "nirmaan" && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Registration Card: Square QR with Animated Corner Boundaries & Fantasy Artwork Background */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#17132e] via-[#1a1533] to-[#251b45] border border-[#a855f7]/30 shadow-2xl p-5 sm:p-7">
              {/* Fantasy Artwork Layer on Right */}
              <div className="absolute right-0 top-0 bottom-0 w-[48%] pointer-events-none overflow-hidden select-none">
                <img
                  src="/modal-fantasy-art.png"
                  alt=""
                  className="w-full h-full object-cover object-right opacity-90 mix-blend-screen scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#17132e] via-[#17132e]/35 to-transparent" />
              </div>

              {/* Content Grid */}
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                {/* QR Code wrapped in Animated Corner Boundaries */}
                <QrCornerFrame>
                  <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-white p-3.5 shrink-0 shadow-2xl flex items-center justify-center">
                    <img
                      src={REGISTRATION_QRS.nirmaan}
                      alt="NIRMAAN Registration QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </QrCornerFrame>

                {/* Text Details with Bold Editorial Fonts */}
                <div className="space-y-3 flex-1 w-full text-center sm:text-left">
                  <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#50245a]/80 text-[#f5d0dc] font-bold border border-[#d946ef]/40 tracking-wider uppercase shadow-sm">
                    NATIONAL CONFERENCE · ISBN PROCEEDINGS
                  </span>
                  <h4 className="text-2xl sm:text-3xl lg:text-[34px] font-serif font-bold text-white tracking-tight leading-tight">
                    NIRMAAN Registration
                  </h4>
                  <p className="text-zinc-200 text-sm sm:text-[15px] leading-relaxed font-normal max-w-xl">
                    Submit 300-word abstracts across 8 conference themes. Accepted papers will be published in official
                    conference proceedings with registered ISBN.
                  </p>
                </div>
              </div>
            </div>

            {/* Registration Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <a
                href={OFFICIAL_LINKS.nirmaanUnstop}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 sm:py-4 px-7 rounded-full bg-[#FBF6EE] hover:bg-white text-[#111426] text-sm sm:text-base font-bold transition-all shadow-xl active:scale-95 group"
              >
                <span>Register on Unstop</span>
                <span className="font-mono text-base transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href={OFFICIAL_LINKS.nirmaanGoogleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 sm:py-4 px-7 rounded-full bg-[#1c1836]/90 hover:bg-[#252048] text-white text-sm sm:text-base font-semibold transition-all border border-white/25 hover:border-white/40 active:scale-95 shadow-lg group"
              >
                <span>Abstract Submission Form</span>
                <span className="font-mono text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </div>

            {/* Resource Footer */}
            <div className="pt-4 border-t border-[#B9B1D0]/15 flex items-center justify-center text-xs sm:text-sm text-zinc-300 font-mono gap-6 sm:gap-8">
              <a
                href={OFFICIAL_LINKS.nirmaanRulebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline underline-offset-4 transition-colors"
              >
                Conference Guidelines (PDF)
              </a>

              <span className="text-white/25">|</span>

              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Registration Open</span>
              </span>
            </div>
          </div>
        )}

        {/* TAB 3: CULTURAL CONTESTS (Two Equal-Width Cards: Pratibimb & Drishtikon) */}
        {activeTab === "contests" && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Two-Column Grid of Registration Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* CARD A: PRATIBIMB */}
              <div className="rounded-3xl bg-gradient-to-b from-[#18152e] to-[#201b3b] border border-[#a855f7]/25 p-6 flex flex-col justify-between shadow-xl">
                <div className="flex flex-col items-center text-center">
                  {/* Square QR with Animated Corner Boundaries */}
                  <QrCornerFrame>
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl bg-white p-3 shadow-2xl flex items-center justify-center shrink-0">
                      <img
                        src={REGISTRATION_QRS.pratibimb}
                        alt="PRATIBIMB Registration QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </QrCornerFrame>

                  <span className="text-xs font-mono uppercase tracking-wider text-[#d48b9f] font-bold block mt-3 mb-1">
                    SHORT-FILM &amp; MINI-DOC
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                    PRATIBIMB
                  </h4>
                  <p className="text-[13.5px] text-zinc-200 font-normal leading-relaxed mt-1 mb-4">
                    National Short-Film &amp; Mini-Doc Competition
                  </p>
                </div>

                {/* Primary Button */}
                <a
                  href={OFFICIAL_LINKS.pratibimbUnstop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#FBF6EE] hover:bg-white text-[#111426] font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 group"
                >
                  <span>Register on Unstop</span>
                  <span className="font-mono text-base transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>

              {/* CARD B: DRISHTIKON */}
              <div className="rounded-3xl bg-gradient-to-b from-[#18152e] to-[#201b3b] border border-[#a855f7]/25 p-6 flex flex-col justify-between shadow-xl">
                <div className="flex flex-col items-center text-center">
                  {/* Square QR with Animated Corner Boundaries */}
                  <QrCornerFrame>
                    <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl bg-white p-3 shadow-2xl flex items-center justify-center shrink-0">
                      <img
                        src={REGISTRATION_QRS.drishtikon}
                        alt="DRISHTIKON Registration QR Code"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </QrCornerFrame>

                  <span className="text-xs font-mono uppercase tracking-wider text-[#d48b9f] font-bold block mt-3 mb-1">
                    PHOTOJOURNALISM
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
                    DRISHTIKON
                  </h4>
                  <p className="text-[13.5px] text-zinc-200 font-normal leading-relaxed mt-1 mb-4">
                    National Social Photography Challenge
                  </p>
                </div>

                {/* Primary Button */}
                <a
                  href={OFFICIAL_LINKS.drishtikonUnstop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#FBF6EE] hover:bg-white text-[#111426] font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 group"
                >
                  <span>Register on Unstop</span>
                  <span className="font-mono text-base transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            {/* All-Access Advantage Note */}
            <div className="pt-3 text-center text-xs sm:text-sm font-mono text-emerald-400 font-semibold flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All-Access Advantage: Free Entry with Soci-o-thon or Nirmaan Pass</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
