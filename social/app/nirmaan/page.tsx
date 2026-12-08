"use client";

import { useState } from "react";
import Link from "next/link";
import { OFFICIAL_LINKS } from "../lib/festData";
import SponsorBar from "../components/SponsorBar";
import PaymentModal from "../components/PaymentModal";
import SiteHeader from "../components/SiteHeader";

export default function NirmaanPage() {

  // UI States
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const tracks = [
    {
      index: "01",
      title: "Women & Child Empowerment",
      scope:
        "Research exploring women entrepreneurship, digital inclusion, grassroots livelihoods, female safety technologies, maternal healthcare, and child nutrition policies.",
      subthemes: [
        "Women Entrepreneurship & Livelihood Frameworks",
        "Women's Safety, Cyber Protections & Digital Inclusion",
        "Primary Education & Grassroots Skill Development",
        "Infant Nutrition, Maternal Care & Child Protection",
        "Affordable Technology for Women-led Community Cooperatives",
      ],
    },
    {
      index: "02",
      title: "Rural Development & Sustainable Agriculture",
      scope:
        "Engineering and policy papers addressing precision farming, rural water stewardship, village-level infrastructure, digital public infrastructure, and localized economic systems.",
      subthemes: [
        "Sustainable Agriculture & Precision Crop Monitoring",
        "Decentralized Rural Infrastructure & Connectivity",
        "Community Water Resource Harvesting & Watershed Management",
        "Appropriate Engineering Technology for Village Economies",
        "Digital Inclusion & Decentralized Rural Service Delivery",
      ],
    },
    {
      index: "03",
      title: "Energy & Environmental Sustainability",
      scope:
        "Applied studies on decentralized renewables, circular economy, industrial waste upcycling, household clean cooking, plastic mitigation, and climate adaptation.",
      subthemes: [
        "Renewable Micro-Grids & Decentralized Clean Generation",
        "Energy Efficiency & Conservation Methodologies",
        "Biomass, Biofuels & Farm Waste-to-Energy Systems",
        "Sustainable Wastewater Treatment & Water Reclamation",
        "Circular Economy, Plastic Recycling & Low-Carbon Materials",
      ],
    },
    {
      index: "04",
      title: "Mental Wellbeing & Community Care",
      scope:
        "Academic papers focusing on youth psychological support, peer assistance models, assisted living for seniors, disability accommodations, and vernacular health education.",
      subthemes: [
        "Public Mental Health Awareness & Destigmatization",
        "Student & Youth Campus Wellbeing Protocols",
        "Occupational Stress Management & Emotional Health",
        "Elderly Care Systems & Assisted Living Technologies",
        "Universal Accessibility & Community Care Networks",
      ],
    },
    {
      index: "05",
      title: "Public Health, Hygiene & WASH",
      scope:
        "Epidemiological, technical, and biomedical papers advancing low-cost diagnostics, clean drinking water filtration, sanitation logistics, and primary healthcare delivery.",
      subthemes: [
        "Preventive Public Healthcare & Primary Clinic Telemedicine",
        "Water, Sanitation and Hygiene (WASH) Systems",
        "Affordable Medical Diagnostics & Point-of-Care Devices",
        "Biomedical Waste Logistics & Rural Clinic Safety",
        "Community Nutrition, Immunization & Health Literacy",
      ],
    },
    {
      index: "06",
      title: "Open Track: United Nations Sustainable Development Goals",
      scope:
        "Cross-disciplinary scientific papers, social-technical reviews, and policy frameworks targeting any of the 17 UN SDGs with clear empirical or technological methodologies.",
      subthemes: [
        "Multidisciplinary Technology for Sustainable Development",
        "Grassroots Policy, Economics & Community Innovation",
        "Climate Resilience, Ethical AI & Open Science",
      ],
    },
  ];

  const timelineMilestones = [
    {
      milestone: "01",
      name: "Abstract Submission Deadline",
      date: "10 October 2026",
      details:
        "Structured abstract submission with paper title, all author affiliations, corresponding author contacts, and research methodology summary.",
      format: "Online Google Form Submission",
    },
    {
      milestone: "02",
      name: "Peer Review & Acceptance Notice",
      date: "12–15 October 2026",
      details:
        "Technical and academic review by the national advisory jury evaluating originality, scientific methodology, and relevance to societal conference themes.",
      format: "Official Editorial Communication",
    },
    {
      milestone: "03",
      name: "Early Bird Registration Window",
      date: "Until 15 October 2026",
      details:
        "Accepted authors complete conference registration at preferential early bird rates (₹500 per team/paper). Grants access to full proceedings.",
      format: "Official Portal Registration",
    },
    {
      milestone: "04",
      name: "Conference Presentation (Day 1)",
      date: "30 October 2026",
      details:
        "In-person oral paper presentations and poster exhibitions before domain sessions at the Rajiv Gandhi Institute of Petroleum Technology Campus, Jais.",
      format: "Technical Paper Presentation & Poster Session",
    },
    {
      milestone: "05",
      name: "Valedictory & Awards Ceremony (Day 2)",
      date: "31 October 2026",
      details:
        "Best Paper Citations, Track Honors, Cash Prize Distribution, and official release of ISBN Conference Proceedings volume.",
      format: "Valedictory Function & ISBN Proceedings Release",
    },
  ];

  return (
    <div className="relative min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#B9B1D0] selection:text-black bg-[#0e0b14]">
      {/* BACKGROUND VIDEO: nirmaan-bg.mp4 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/nirmaan-bg-poster.jpg"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.75] contrast-[1.04]"
        src="/nirmaan-bg.mp4"
      />

      {/* Atmospheric Gradients: Dark Slate on left for crisp readability */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, rgba(14,11,20,0.92) 0%, rgba(14,11,20,0.80) 26%, rgba(14,11,20,0.48) 42%, rgba(14,11,20,0.15) 58%, transparent 72%)",
        }}
      />
      <div
        className="fixed top-1/2 left-0 -translate-y-1/2 w-[55vw] h-[80vh] pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 20% 45%, rgba(14, 11, 20, 0.85) 0%, rgba(14, 11, 20, 0.42) 50%, transparent 100%)",
        }}
      />
      <div className="fixed inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0e0b14] via-[#0e0b14]/60 to-transparent pointer-events-none z-[1]" />




      {/* HERO VIEWPORT: Asymmetric Editorial Composition */}
      <div className="relative z-10 min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 lg:px-20 pt-6 sm:pt-8 pb-4 select-none">
        {/* Standardized Unified Site Header */}
        <SiteHeader
          currentRoute="/nirmaan"
          onRegisterClick={() => setIsPaymentModalOpen(true)}
          className="!px-0 !pt-0"
        />

        {/* Hero Asymmetric Content Region */}
        <div className="w-full max-w-2xl py-8 sm:py-12 flex flex-col items-start text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[13px] sm:text-[14.5px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] mb-3 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#B9B1D0]" />
            <span>National Social-Technical Conference · ISBN Proceedings</span>
          </div>

          {/* Headline */}
          <h1 className="text-[clamp(3rem,6.8vw,5.5rem)] font-black tracking-tight leading-[1.02] mb-4 text-balance">
            <span className="bg-gradient-to-br from-white via-[#f0ecf6] to-[#cfc8dc] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              NIRMAAN
            </span>
            <br />
            <span className="text-[clamp(1.4rem,3.2vw,2.6rem)] font-semibold text-zinc-100 tracking-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              Sustainable Technologies &amp; Social Innovation
            </span>
          </h1>

          {/* Editorial Paragraph */}
          <p className="text-[17px] sm:text-[19px] font-normal sm:font-medium text-zinc-100 leading-[1.7] max-w-2xl mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            A national academic symposium uniting civil servants, researchers, faculty, NGOs, and student scholars.
            Present peer-reviewed research papers and posters published in the official SOUHARDYA 2026 Conference Proceedings
            with an ISBN registration.
          </p>

          {/* Essential Verified Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] sm:text-[15.5px] font-mono text-zinc-200 pb-6 mb-6 border-b border-white/15 w-full font-medium">
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Prize Pool:</span>{" "}
              <strong className="text-white font-extrabold">₹10,000+</strong>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Proceedings:</span>{" "}
              <span className="text-zinc-100 font-bold">Official ISBN Publication</span>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Dates:</span>{" "}
              <span className="text-zinc-100 font-bold">30–31 October 2026</span>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Venue:</span>{" "}
              <span className="text-zinc-100 font-bold">RGIPT Jais Campus</span>
            </div>
          </div>

          {/* Action Buttons Deck */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://unstop.com/p/nirmaan-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739415?lb=vXVoVKWb&utm_medium=Share&utm_source=maitttri8346&utm_campaign=Conferences"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-sm sm:text-base tracking-tight transition-all shadow-md active:scale-95"
            >
              <span>Register on Unstop</span>
              <span className="font-mono text-sm">→</span>
            </a>

            <button
              onClick={() => setIsPaymentModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#252448]/80 hover:bg-[#252448] border border-[#B9B1D0]/40 text-white font-bold text-sm sm:text-base tracking-tight backdrop-blur-xl transition-all active:scale-95 cursor-pointer"
            >
              <span>Scan Registration QR</span>
            </button>

            <a
              href={OFFICIAL_LINKS.nirmaanDailyQuiz}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 to-purple-600/20 hover:from-amber-500/30 hover:to-purple-600/30 border border-amber-400/40 text-amber-200 hover:text-white font-bold text-sm sm:text-base tracking-tight backdrop-blur-xl transition-all active:scale-95 shadow-md group"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span>Daily Quiz Portal</span>
              <span className="text-xs font-mono group-hover:translate-x-0.5 transition-transform">↗</span>
            </a>

            <a
              href="https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-zinc-100 hover:text-white font-semibold text-sm sm:text-base tracking-tight backdrop-blur-xl transition-all"
            >
              <span>Abstract Submission Form</span>
              <span className="text-sm">↗</span>
            </a>

            <a
              href="https://drive.google.com/file/d/1oL5fPT0EpqMpmnx6i7--c6h1EZFt-ci9/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-zinc-300 hover:text-white text-xs sm:text-sm underline underline-offset-4 transition-colors font-mono font-medium"
            >
              Rulebook (PDF)
            </a>
          </div>
        </div>

        {/* Hero Bottom: NIRMAAN Oversized Typography */}
        <div className="w-full flex flex-col items-center justify-end pointer-events-none pb-1">
          <div className="w-[92vw] max-w-[92vw] mx-auto text-center flex flex-col items-center">
            <h2 className="w-full text-center font-black tracking-[-0.02em] uppercase leading-[0.82] text-[clamp(3.2rem,15vw,11.5rem)] whitespace-nowrap bg-gradient-to-b from-white via-[#ece8f4] to-[#c7c0d5] bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]">
              NIRMAAN
            </h2>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#B9B1D0]/45 via-50% to-transparent mt-1" />
            <div className="mt-2 text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.22em] text-zinc-300 font-semibold">
              Scroll for Conference Tracks, ISBN Publication &amp; Schedule ↓
            </div>
          </div>
        </div>

      </div>

      {/* EDITORIAL BODY: Open Content Grid, Architectural Dividers */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20 space-y-28">
        {/* SECTION 1: CURATORIAL STATEMENT (60:40 Editorial Split) */}
        <section className="pt-4 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 60% Column */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block">
                01 / Conference Symposium
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] text-balance">
                Bridging Rigorous Science &amp; Contemporary Societal Needs
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-zinc-100 font-normal leading-relaxed max-w-2xl">
                <p>
                  NIRMAAN is the premier national social-technical conference organized by the Social Services Council
                  at Rajiv Gandhi Institute of Petroleum Technology.
                </p>
                <p>
                  The symposium convenes civil servants, academicians, scientists, NGO leaders, innovators, and research
                  scholars to deliberate on scalable interventions addressing contemporary societal crises. We invite
                  peer-reviewed research papers and technical poster presentations bridging technology and grassroots welfare.
                </p>
                <p>
                  Accepted and presented papers are officially published in the SOUHARDYA 2026 Conference Proceedings
                  bearing an ISBN registration, ensuring lasting academic and institutional citation.
                </p>
              </div>
            </div>

            {/* Right 40% Column: Architectural Pull Quote & Factual Pillars */}
            <div className="lg:col-span-5 space-y-8 pt-4 lg:pt-8">
              <blockquote className="border-l-2 border-[#B9B1D0] pl-6 text-lg sm:text-xl text-white font-medium italic leading-relaxed">
                &ldquo;Academic research finds its highest purpose when applied directly to resolve systemic human challenges.&rdquo;
              </blockquote>

              <div className="space-y-6 pt-4 border-t border-white/15">
                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#B9B1D0] pt-0.5 font-bold">01</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">ISBN Proceedings Publication</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Accepted presentations receive formal publication in registered conference proceedings.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#B9B1D0] pt-0.5 font-bold">02</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Daily Evening Quiz Challenge</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Live daily technical quiz from 7:00 PM to 10:00 PM IST with exciting rewards for leaderboard winners.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#B9B1D0] pt-0.5 font-bold">03</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Multidisciplinary Participation</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Welcomes undergraduate, postgraduate, doctoral scholars, faculty, and industry practitioners.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: NIRMAAN DAILY QUIZ PORTAL (Connected Live Platform) */}
        <section className="pt-8 border-t border-white/10">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1b172a] via-[#141224] to-[#0e0c18] border border-amber-400/30 p-8 sm:p-12 shadow-2xl">
            {/* Subtle atmospheric glow behind card */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs font-mono font-semibold">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                  </span>
                  <span>LIVE DAILY QUIZ CHALLENGE · 7:00 PM – 10:00 PM IST</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  Three Questions Every Day
                </h3>

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-normal">
                  Test your knowledge, sharpen your speed, and climb the national leaderboard. A daily test of curiosity hosted on the official NIRMAAN quiz portal.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                <a
                  href={OFFICIAL_LINKS.nirmaanDailyQuiz}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-amber-300 hover:bg-amber-200 text-[#111426] font-bold text-sm sm:text-base tracking-tight shadow-xl transition-all active:scale-95 group"
                >
                  <span>Launch Daily Quiz</span>
                  <span className="font-mono text-sm group-hover:translate-x-0.5 transition-transform">↗</span>
                </a>

                <a
                  href="https://sociothon-nirmaan.vercel.app/nirmaan/leaderboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-semibold text-sm sm:text-base tracking-tight backdrop-blur-xl transition-all active:scale-95"
                >
                  <span>View Leaderboard</span>
                  <span className="font-mono text-xs">↗</span>
                </a>
              </div>
            </div>

            {/* Feature Highlights Grid */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">Format</div>
                <h4 className="text-lg font-bold text-white">3 Questions Daily</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Exactly 3 multiple choice questions with 4 options each. Switch freely, skip anytime, and answers save automatically.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">Timing</div>
                <h4 className="text-lg font-bold text-white">10-Minute Window</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  You have 600 seconds from the moment you start. Fast, decisive thinking is rewarded with higher ranks.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">Ranking</div>
                <h4 className="text-lg font-bold text-white">Live Leaderboard</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Final time = Actual time + penalties. Top performers receive certificates and festival accolades.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: RESEARCH TRACKS & SUBTHEMES (Open Editorial Grid) */}
        <section className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block mb-2">
                02 / Conference Scope &amp; Focus
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Research Presentation Tracks
              </h2>
            </div>
            <a
              href="https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-zinc-100 hover:text-white transition-colors pb-1 border-b border-white/30 hover:border-white self-start md:self-auto"
            >
              <span>Submit Research Abstract (Google Form)</span>
              <span>↗</span>
            </a>
          </div>

          {/* Open Editorial List without Rounded Card Bloat */}
          <div className="divide-y divide-white/15">
            {tracks.map((tr) => (
              <div
                key={tr.index}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                {/* Track Index & Title */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-sm font-mono text-[#B9B1D0] font-bold tracking-wider block">
                    Track {tr.index}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {tr.title}
                  </h3>
                  <p className="text-sm text-zinc-200 font-normal leading-relaxed pt-1">
                    {tr.scope}
                  </p>
                </div>

                {/* Subthemes List Column */}
                <div className="lg:col-span-8 space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold block">
                    Invited Research Sub-Themes
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {tr.subthemes.map((sub, i) => (
                      <div
                        key={i}
                        className="text-sm font-normal text-zinc-200 flex items-start gap-2 py-1.5 border-b border-white/10"
                      >
                        <span className="text-[#B9B1D0] font-mono text-xs pt-0.5">•</span>
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: TIMELINE & SUBMISSION MILESTONES (Editorial Sequence) */}
        <section className="pt-8 border-t border-white/10">
          <div className="pb-8 border-b border-white/15">
            <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block mb-2">
              03 / Academic Calendar
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Submission Deadlines &amp; Review Schedule
            </h2>
          </div>

          <div className="divide-y divide-white/15">
            {timelineMilestones.map((m) => (
              <div
                key={m.milestone}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                {/* Milestone & Date */}
                <div className="md:col-span-4 space-y-1.5">
                  <span className="text-sm font-mono uppercase text-[#B9B1D0] font-bold">
                    Milestone {m.milestone}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white">{m.name}</h4>
                  <p className="text-sm font-mono text-zinc-300 font-semibold">{m.date}</p>
                </div>

                {/* Details */}
                <div className="md:col-span-5 text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                  <p>{m.details}</p>
                </div>

                {/* Submission Mode */}
                <div className="md:col-span-3 text-sm font-mono text-zinc-300">
                  <span className="text-xs uppercase text-zinc-400 font-bold block mb-0.5">
                    Format / Channel
                  </span>
                  <span className="text-zinc-100 font-semibold">{m.format}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: INAUGURATION EDITORIAL FEATURE (55:45 Photographic Split) */}
        <section className="pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Photographic Matte Left (55%) */}
            <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-white/15 bg-black/50 shadow-2xl">
              <img
                src="/sociothon/banners_and_hero/inauguration_hc_verma.jpg"
                alt="Padma Shri Prof. H. C. Verma Unveiling SOUHARDYA Poster"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-sm font-mono text-zinc-200 font-medium flex items-center justify-between">
                <span>Inaugural Address &amp; Launch</span>
                <span className="text-zinc-300">RGIPT Jais Campus</span>
              </div>
            </div>

            {/* Editorial Narrative Right (45%) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block">
                04 / Conference Patronage
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Inaugurated by Padma Shri Prof. H. C. Verma
              </h3>
              <p className="text-sm sm:text-base text-zinc-100 font-normal leading-relaxed">
                The NIRMAAN National Social-Technical Conference abstract submission was ceremonially launched by acclaimed
                physicist and educator <strong className="text-white font-bold">Prof. H. C. Verma</strong>.
              </p>
              <p className="text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                Prof. Verma urged participating faculty, researchers, and students to ground scientific theory in actionable
                community reality, underscoring that publishable research should bridge technological sophistication and
                practical social relevance.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs sm:text-sm font-mono text-zinc-200 font-medium">
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Padma Shri Recipient
                </span>
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Former Professor, IIT Kanpur
                </span>
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Chief Guest
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PRIZE ECONOMICS & REGISTRATION FEES */}
        <section className="pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Awards Architecture */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block">
                05 / Recognition &amp; Proceedings
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                ₹10,000+ Prize Pool &amp; ISBN Volume
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                Exemplary research presentations receive cash awards, institutional mementos, official Presentation Certificates,
                and formal inclusion in the published conference volume.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15 text-sm sm:text-base font-mono">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">Best Research Paper</span>
                  <span className="text-white font-extrabold">Top Citation + Trophy</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">Best Poster Presentation</span>
                  <span className="text-white font-extrabold">Award + Memento</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">Official Conference Volume</span>
                  <span className="text-zinc-100 font-bold">Registered ISBN Publication</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">All Registered Presenters</span>
                  <span className="text-[#B9B1D0] font-bold">Verified Presentation Certificates</span>
                </div>
              </div>
            </div>

            {/* Right Column: Tabular Fee Schedule */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-zinc-300 font-bold block">
                Fee Structure &amp; Logistics
              </span>

              {/* Architectural Fee Table */}
              <div className="divide-y divide-white/15 border-y border-white/15">
                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Early Bird Registration</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per accepted paper / team · Valid until 15 October</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹500</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Regular Registration</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per accepted paper / team · 16–29 October</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹750</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">On Spot Campus Registration</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Direct conference check-in at RGIPT</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹1,000</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Hostel Accommodation &amp; Food</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per day per delegate (Room + 3 daily campus meals)</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹450</span>
                </div>
              </div>

              {/* All-Access Policy Strip */}
              <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.04] text-sm sm:text-base font-normal text-zinc-100 leading-relaxed">
                <strong className="text-white font-bold">All-Access Council Policy: </strong>
                Paying registration for NIRMAAN grants free access to participate in SOCI-O-THON as well as PRATIBIMB,
                DRISHTIKON, and the evening cultural festival (Kaviraag Kavi Sammelan).
              </div>

              {/* Actions & Registration Modal Trigger */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setIsPaymentModalOpen(true)}
                  className="px-7 py-3 rounded-full bg-white hover:bg-zinc-200 text-black text-sm font-bold tracking-tight transition-all cursor-pointer shadow-lg active:scale-95"
                >
                  View Registration QRs →
                </button>

                <a
                  href="https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full border border-white/30 hover:border-white text-zinc-100 hover:text-white text-sm font-semibold transition-all active:scale-95"
                >
                  Submit Abstract Form ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: OFFICIAL SPONSORS & PARTNERS */}
        <SponsorBar className="rounded-xl border border-white/10 bg-[#120f1b]/50" />

        {/* SECTION 7: STUDENT COORDINATORS & INSTITUTIONAL DIRECTORY */}
        <section className="pt-8 border-t border-white/10">
          <div className="pb-8 border-b border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#B9B1D0] font-bold block mb-2">
                06 / Conference Directorate
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Student Coordinators
              </h3>
            </div>
            <p className="text-sm font-mono text-zinc-300 font-medium max-w-sm">
              Direct contacts for abstract submissions, ISBN proceeding inquiries, and campus delegation arrivals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2 border-l-2 border-white/20 pl-5">
              <h4 className="text-lg sm:text-xl font-bold text-white">Ms. Maittri Tripathi</h4>
              <p className="text-sm font-mono text-[#B9B1D0] font-semibold">Nirmaan Coordinator</p>
              <div className="pt-2 text-sm font-mono text-zinc-300 space-y-1">
                <p>
                  Telephone:{" "}
                  <a href="tel:+917976034702" className="text-white font-semibold hover:underline">
                    +91 79760 34702
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:24mc3027@rgipt.ac.in" className="text-white font-semibold hover:underline">
                    24mc3027@rgipt.ac.in
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-2 border-l-2 border-white/20 pl-5">
              <h4 className="text-lg sm:text-xl font-bold text-white">Mr. Vaibhav</h4>
              <p className="text-sm font-mono text-[#B9B1D0] font-semibold">Nirmaan Coordinator</p>
              <div className="pt-2 text-sm font-mono text-zinc-300 space-y-1">
                <p>
                  Telephone:{" "}
                  <a href="tel:+918814092519" className="text-white font-semibold hover:underline">
                    +91 88140 92519
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:24mc3059@rgipt.ac.in" className="text-white font-semibold hover:underline">
                    24mc3059@rgipt.ac.in
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-2 border-l-2 border-white/20 pl-5">
              <h4 className="text-lg sm:text-xl font-bold text-white">Mr. Gaurav Srivastava</h4>
              <p className="text-sm font-mono text-[#B9B1D0] font-semibold">Secretary, Social Services Council</p>
              <div className="pt-2 text-sm font-mono text-zinc-300 space-y-1">
                <p>
                  Telephone:{" "}
                  <a href="tel:+919120774202" className="text-white font-semibold hover:underline">
                    +91 91207 74202
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:secysocialservice@rgipt.ac.in" className="text-white font-semibold hover:underline">
                    secysocialservice@rgipt.ac.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: RESTRAINED EDITORIAL FOOTER */}
        <footer className="pt-10 pb-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-zinc-500">
          <div>
            <p className="text-zinc-400">Rajiv Gandhi Institute of Petroleum Technology (RGIPT)</p>
            <p className="text-zinc-600 mt-0.5">
              Institute of National Importance by Act of Parliament · Jais, Amethi, UP - 229304
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              prefetch={true}
              className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              ← Back to Main Scroll
            </Link>
            <span>·</span>
            <Link
              href="/sociothon"
              prefetch={true}
              className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              SOCI-O-THON Hackathon ↗
            </Link>
            <span>·</span>
            <span>Souhardya 2026</span>
          </div>
        </footer>
      </main>

      {/* Global Registration & Payment QR Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        initialTab="nirmaan"
      />
    </div>
  );
}
