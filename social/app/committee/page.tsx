"use client";

import { useState } from "react";
import {
  CommitteeMember,
  LEADERSHIP_AND_PATRONS,
  ADVISORY_BOARD_AND_SPEAKERS,
  CONVENERS,
  ZONAL_COORDINATORS,
  STUDENT_COORDINATORS,
} from "../lib/festData";
import PaymentModal from "../components/PaymentModal";
import SiteHeader from "../components/SiteHeader";

export default function CommitteePage() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "patrons" | "conveners" | "advisory" | "zonal" | "students"
  >("all");
  const [isModalOpen, setIsModalOpen] = useState(false);



  const totalMembersCount =
    LEADERSHIP_AND_PATRONS.length +
    CONVENERS.length +
    ADVISORY_BOARD_AND_SPEAKERS.length +
    ZONAL_COORDINATORS.length +
    STUDENT_COORDINATORS.length;

  return (
    <div className="relative min-h-screen bg-[#0b0c16] text-[#F4F0E8] selection:bg-[#655A86] selection:text-[#F4F0E8] overflow-x-hidden font-sans">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/committee-bg-poster.jpg"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.52] contrast-[1.08]"
        src="/committee-bg.mp4"
      />

      {/* Atmospheric Overlays for Guaranteed Readability & Contrast */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,12,22,0.94) 0%, rgba(17,20,38,0.82) 40%, rgba(11,12,22,0.96) 100%)",
        }}
      />
      <div
        className="fixed top-0 left-0 w-full h-[500px] pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(101,90,134,0.2) 0%, transparent 80%)",
        }}
      />
      <div className="fixed inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0b0c16] via-[#0b0c16]/85 to-transparent pointer-events-none z-[1]" />

      {/* Standardized Unified Site Header */}
      <SiteHeader
        currentRoute="/committee"
        onRegisterClick={() => setIsModalOpen(true)}
        isSticky={true}
      />

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        {/* Editorial Page Header */}
        <div className="mb-12 sm:mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.2em] text-[#B9B1D0] mb-3.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
            <span>INSTITUTIONAL GOVERNANCE &amp; SECRETARIAT</span>
          </div>

          <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold tracking-tight text-[#F4F0E8] leading-[1.06] max-w-4xl text-balance">
            Organizing Committee &amp; Leadership
          </h1>

          <p className="mt-4 text-[16px] sm:text-[17px] text-[#B9B1D0] max-w-3xl leading-[1.65] font-light">
            Distinguished scientists, visionary directors, senior faculty conveners, and youth student
            leaders organizing Souhardya 2026 across SOCI-O-THON and NIRMAAN at Rajiv Gandhi Institute
            of Petroleum Technology.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <section aria-label="Committee Categories" className="mb-12 sm:mb-16">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 p-2 rounded-3xl bg-[#111426]/85 border border-[#B9B1D0]/20 backdrop-blur-xl shadow-xl">
            {[
              { id: "all", label: "All Members", count: totalMembersCount },
              { id: "patrons", label: "Patrons & Leadership", count: LEADERSHIP_AND_PATRONS.length },
              { id: "conveners", label: "Faculty Conveners", count: CONVENERS.length },
              { id: "advisory", label: "National Advisory", count: ADVISORY_BOARD_AND_SPEAKERS.length },
              { id: "zonal", label: "Zonal Coordinators", count: ZONAL_COORDINATORS.length },
              { id: "students", label: "Student Coordinators", count: STUDENT_COORDINATORS.length },
            ].map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[13px] sm:text-[14px] font-mono transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#F4F0E8] text-[#111426] font-semibold shadow-md"
                      : "bg-[#252448]/40 hover:bg-[#252448]/80 text-[#B9B1D0] border border-[#B9B1D0]/15 hover:text-[#F4F0E8]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#111426]/15 text-[#111426] font-bold"
                        : "bg-white/10 text-[#B9B1D0]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* TIER 1: PATRONS & LEADERSHIP */}
        {(activeCategory === "all" || activeCategory === "patrons") && (
          <section className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 pb-3.5 border-b border-[#B9B1D0]/20">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F4F0E8] tracking-tight">
                Patrons &amp; Institutional Governance
              </h2>
              <span className="text-[13px] font-mono text-[#B9B1D0]">
                {LEADERSHIP_AND_PATRONS.length} Distinguished Leaders
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LEADERSHIP_AND_PATRONS.map((patron) => (
                <PatronCard key={patron.name} patron={patron} />
              ))}
            </div>
          </section>
        )}

        {/* TIER 2: FACULTY CONVENERS */}
        {(activeCategory === "all" || activeCategory === "conveners") && (
          <section className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 pb-3.5 border-b border-[#B9B1D0]/20">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F4F0E8] tracking-tight">
                Faculty Conveners
              </h2>
              <span className="text-[13px] font-mono text-[#B9B1D0]">
                {CONVENERS.length} Institute Conveners · RGIPT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONVENERS.map((convener) => (
                <StandardMemberCard key={convener.name} member={convener} />
              ))}
            </div>
          </section>
        )}

        {/* TIER 3: NATIONAL ADVISORY BOARD & KEYNOTE SCIENTISTS */}
        {(activeCategory === "all" || activeCategory === "advisory") && (
          <section className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 pb-3.5 border-b border-[#B9B1D0]/20">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F4F0E8] tracking-tight">
                National Advisory &amp; Keynote Speakers
              </h2>
              <span className="text-[13px] font-mono text-[#B9B1D0]">
                {ADVISORY_BOARD_AND_SPEAKERS.length} Eminent Scientists &amp; Professors
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ADVISORY_BOARD_AND_SPEAKERS.map((advisor) => (
                <StandardMemberCard key={advisor.name} member={advisor} />
              ))}
            </div>
          </section>
        )}

        {/* TIER: ZONAL COORDINATORS */}
        {(activeCategory === "all" || activeCategory === "zonal") && (
          <section className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 pb-3.5 border-b border-[#B9B1D0]/20">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F4F0E8] tracking-tight">
                Zonal Coordinators
              </h2>
              <span className="text-[13px] font-mono text-[#B9B1D0]">
                {ZONAL_COORDINATORS.length} Regional Academic Coordinators
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ZONAL_COORDINATORS.map((zonal) => (
                <StandardMemberCard key={zonal.name} member={zonal} />
              ))}
            </div>
          </section>
        )}

        {/* TIER 4: STUDENT COORDINATORS & SECRETARIAT */}
        {(activeCategory === "all" || activeCategory === "students") && (
          <section className="mb-16 sm:mb-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 pb-3.5 border-b border-[#B9B1D0]/20">
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#F4F0E8] tracking-tight">
                Student Coordinators
              </h2>
              <span className="text-[13px] font-mono text-[#B9B1D0]">
                {STUDENT_COORDINATORS.length} Council Secretariat &amp; Event Leads
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {STUDENT_COORDINATORS.map((student) => (
                <StudentCoordinatorCard key={student.name} member={student} />
              ))}
            </div>
          </section>
        )}
      </main>



      {/* Registration Modal */}
      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

// SUB-COMPONENTS: REDESIGNED COMMITTEE PROFILE CARDS

function PatronCard({ patron }: { patron: CommitteeMember }) {
  return (
    <div className="group rounded-3xl border border-[#B9B1D0]/20 bg-[#141628]/90 hover:border-[#B9B1D0]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl">
      <div>
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#0b0c16] border border-[#B9B1D0]/20 mb-4.5 flex items-center justify-center shadow-inner">
          {patron.image ? (
            <img
              src={patron.image}
              alt={patron.name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#252448] border border-[#B9B1D0]/20 flex items-center justify-center font-mono font-bold text-xl text-[#B9B1D0]">
              {patron.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
          )}

          <span className="absolute top-2.5 right-2.5 text-[11.5px] font-mono uppercase px-3 py-1 rounded-full bg-[#111426]/90 backdrop-blur-md border border-[#B9B1D0]/30 text-[#B9B1D0] font-semibold">
            {patron.role}
          </span>
        </div>

        <h3 className="text-[19px] sm:text-[21px] font-bold text-[#F4F0E8] tracking-tight leading-snug">
          {patron.name}
        </h3>

        <p className="text-[13px] sm:text-[14px] font-mono text-[#B9B1D0] mt-1.5 font-medium leading-snug">
          {patron.role}
        </p>

        <p className="text-[13.5px] sm:text-[14.5px] text-[#F4F0E8]/80 font-light leading-relaxed mt-2.5">
          {patron.affiliation}
        </p>
      </div>
    </div>
  );
}

function StandardMemberCard({ member }: { member: CommitteeMember }) {
  return (
    <div className="group rounded-3xl border border-[#B9B1D0]/20 bg-[#141628]/90 hover:border-[#B9B1D0]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl">
      <div>
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#0b0c16] border border-[#B9B1D0]/18 mb-4.5 flex items-center justify-center shadow-inner">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#252448] border border-[#B9B1D0]/20 flex items-center justify-center font-mono font-bold text-xl text-[#B9B1D0]">
              {member.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
          )}

          <span className="absolute top-2.5 right-2.5 text-[11.5px] font-mono capitalize px-3 py-1 rounded-full bg-[#111426]/90 backdrop-blur-md border border-[#B9B1D0]/25 text-[#B9B1D0] font-medium">
            {member.category}
          </span>
        </div>

        <h3 className="text-[19px] sm:text-[21px] font-bold text-[#F4F0E8] tracking-tight leading-snug">
          {member.name}
        </h3>

        <p className="text-[13px] sm:text-[14px] font-mono text-[#B9B1D0] mt-1.5 font-medium leading-snug">
          {member.role}
        </p>

        <p className="text-[13.5px] sm:text-[14.5px] text-[#F4F0E8]/80 font-light leading-relaxed mt-2.5">
          {member.affiliation}
        </p>
      </div>
    </div>
  );
}

function StudentCoordinatorCard({ member }: { member: CommitteeMember }) {
  return (
    <div className="group rounded-3xl border border-[#B9B1D0]/20 bg-[#141628]/90 hover:border-[#B9B1D0]/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl">
      <div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-[#252448] border border-[#B9B1D0]/25 flex items-center justify-center font-mono font-bold text-[18px] text-[#B9B1D0] shrink-0 shadow-md">
            {member.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="min-w-0">
            <h3 className="text-[18.5px] sm:text-[20px] font-bold text-[#F4F0E8] tracking-tight leading-snug truncate">
              {member.name}
            </h3>
            <span className="inline-block mt-1 text-[12px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#655A86]/25 border border-[#B9B1D0]/20 text-[#B9B1D0] font-medium truncate">
              {member.role}
            </span>
          </div>
        </div>

        <p className="text-[13.5px] sm:text-[14.5px] text-[#F4F0E8]/80 font-light leading-relaxed">
          {member.affiliation}
        </p>
      </div>

      {(member.email || member.phone) && (
        <div className="mt-5 pt-4 border-t border-[#B9B1D0]/15 text-[12.5px] sm:text-[13px] font-mono text-[#B9B1D0] space-y-2">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="text-[#B9B1D0] hover:text-[#F4F0E8] truncate flex items-center gap-2 transition-colors underline-offset-2 hover:underline"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-zinc-400"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{member.email}</span>
            </a>
          )}
          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="text-[#B9B1D0]/85 hover:text-[#F4F0E8] flex items-center gap-2 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-zinc-400"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{member.phone}</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
