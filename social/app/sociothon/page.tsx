"use client";

import { useState } from "react";
import Link from "next/link";
import SponsorBar from "../components/SponsorBar";
import PaymentModal from "../components/PaymentModal";
import SiteHeader from "../components/SiteHeader";

export default function SociothonPage() {
  // UI States
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const themes = [
    {
      index: "01",
      title: "Rural Development & Smart Agritech",
      sdg: "SDG 1 · No Poverty | SDG 2 · Zero Hunger",
      scope:
        "Develop accessible hardware and digital solutions for farm yield optimization, post-harvest crop preservation, automated precision irrigation, decentralized solar cold storage, and direct market access for rural farming communities.",
      deliverable: "Physical proof-of-concept, embedded telemetry prototype, or decentralized logistics framework.",
    },
    {
      index: "02",
      title: "Healthcare Technology & Rural Hygiene",
      sdg: "SDG 3 · Good Health & Well-being | SDG 6 · Clean Water & Sanitation",
      scope:
        "Innovate low-cost diagnostic screening devices, telemedicine workflows for Primary Health Centres, sustainable village sewage treatment, solid waste recycling, and reliable community drinking water purification.",
      deliverable: "Point-of-care diagnostic device, clinical telemetry app, or community water purification model.",
    },
    {
      index: "03",
      title: "Clean Energy & Environmental Sustainability",
      sdg: "SDG 7 · Affordable & Clean Energy | SDG 13 · Climate Action",
      scope:
        "Design modular micro-solar installations, agricultural biomass conversion into clean fuels, plastic waste upcycling methods, residential energy management, and scalable community carbon abatement models.",
      deliverable: "Decentralized energy prototype, biomass fuel protocol, or circular recycling methodology.",
    },
    {
      index: "04",
      title: "Women & Child Grassroots Empowerment",
      sdg: "SDG 4 · Quality Education | SDG 5 · Gender Equality",
      scope:
        "Build platforms supporting women-led Self-Help Groups (SHGs), vernacular digital learning tools for rural schools, maternal and infant nutritional tracking systems, and localized safety assistance networks.",
      deliverable: "Digital literacy portal, SHG financial tool, or localized infant nutrition tracking system.",
    },
    {
      index: "05",
      title: "Mental Wellbeing & Community Care",
      sdg: "SDG 3 · Good Health | SDG 10 · Reduced Inequalities",
      scope:
        "Create privacy-focused peer counselling tools, community companionship systems for senior citizens, crisis intervention hotlines, and stress management resources tailored in vernacular Indian languages.",
      deliverable: "Vernacular peer support platform, eldercare coordination system, or crisis referral tool.",
    },
    {
      index: "06",
      title: "Open Innovation (United Nations SDGs)",
      sdg: "United Nations Sustainable Development Goals Framework",
      scope:
        "Submit multidisciplinary breakthroughs addressing societal friction, institutional efficiency, climate resilience, or civic welfare aligned across any of the 17 United Nations Sustainable Development Goals.",
      deliverable: "Functional prototype, working software application, or documented deployment blueprint.",
    },
  ];

  const stages = [
    {
      stage: "Stage 01",
      name: "Idea Proposal Submission",
      date: "Deadline: 10 October 2026",
      details:
        "Form a team of 1 to 4 members from any discipline. Submit a comprehensive presentation detailing problem statement, proposed technical architecture, feasibility analysis, and projected social impact.",
      deliverable: "Structured PPT Proposal & Abstract",
    },
    {
      stage: "Stage 02",
      name: "National Evaluation & Shortlisting",
      date: "11 October 2026",
      details:
        "Proposals evaluated by an interdisciplinary academic and industrial jury on technical innovation, practical feasibility, cost efficiency, scalability, and measurable community impact.",
      deliverable: "Jury Review & Shortlist Announcement",
    },
    {
      stage: "Stage 03",
      name: "Initial Virtual Presentation",
      date: "7–10 October 2026",
      details:
        "Shortlisted teams present their technical approaches virtually before a panel of domain experts to receive rigorous design feedback and engineering mentorship.",
      deliverable: "Online Technical Pitch & Feedback",
    },
    {
      stage: "Stage 04",
      name: "Solution Development Phase",
      date: "12–28 October 2026",
      details:
        "Selected teams build and refine their solutions into a functional proof-of-concept, software product, process model, or physical prototype under mentor guidance.",
      deliverable: "Prototype & Implementation Build",
    },
    {
      stage: "Stage 05",
      name: "Grand Campus Finale",
      date: "30 October 2026",
      details:
        "Finalist teams physically present working prototypes before the grand national jury at the Rajiv Gandhi Institute of Petroleum Technology Campus in Jais, Amethi.",
      deliverable: "Physical Demonstration & Jury Q&A",
    },
  ];

  return (
    <div className="relative min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#d48b9f] selection:text-black bg-[#0e0b14]">
      {/* BACKGROUND VIDEO: astronaut-flowers.mp4 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/astronaut-flowers-poster.jpg"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.78] contrast-[1.02]"
        src="/astronaut-flowers.mp4"
      />

      {/* Atmospheric Gradients: Dark Slate on left for crisp readability, open floral depth on right */}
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
          currentRoute="/sociothon"
          onRegisterClick={() => setIsPaymentModalOpen(true)}
          className="!px-0 !pt-0"
        />

        {/* Hero Asymmetric Content Region */}
        <div className="w-full max-w-2xl py-8 sm:py-12 flex flex-col items-start text-left">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[13px] sm:text-[14.5px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] mb-3 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#d48b9f]" />
            <span>National Social Innovation Hackathon · RGIPT Jais</span>
          </div>

          {/* Headline with Deliberate Break */}
          <h1 className="text-[clamp(3rem,6.8vw,5.5rem)] font-black tracking-tight leading-[1.02] mb-4 text-balance">
            <span className="bg-gradient-to-br from-white via-[#fbf7fa] to-[#e4d8e2] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              SOCI-O-THON
            </span>
            <br />
            <span className="text-[clamp(1.4rem,3.2vw,2.6rem)] font-semibold text-zinc-100 tracking-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              Together for Social Good
            </span>
          </h1>

          {/* Editorial Paragraph: Constrained Reading Width */}
          <p className="text-[17px] sm:text-[19px] font-normal sm:font-medium text-zinc-100 leading-[1.7] max-w-2xl mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            India&apos;s premier social-technical hackathon hosted by the Rajiv Gandhi Institute of Petroleum Technology.
            Interdisciplinary teams transform real-world rural, health, energy, and community challenges into working prototypes
            and deployable societal frameworks.
          </p>

          {/* Essential Verified Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] sm:text-[15.5px] font-mono text-zinc-200 pb-6 mb-6 border-b border-white/15 w-full font-medium">
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Prize Pool:</span>{" "}
              <strong className="text-white font-extrabold">₹30,000+</strong>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Team Size:</span>{" "}
              <span className="text-zinc-100 font-bold">1–4 Members</span>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Campus Finale:</span>{" "}
              <span className="text-zinc-100 font-bold">30 October 2026</span>
            </div>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <div>
              <span className="text-zinc-400 font-semibold uppercase">Venue:</span>{" "}
              <span className="text-zinc-100 font-bold">RGIPT Jais, Amethi</span>
            </div>
          </div>

          {/* Action Buttons Deck */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://unstop.com/p/soci-o-thon-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739363?utm_medium=Share&utm_source=maitttri8346&utm_campaign=Online_coding_challenge"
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
              href="https://drive.google.com/file/d/17Z0Cz9Ng3_vlGQUp02oETAYM7og12iQR/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-zinc-100 hover:text-white font-semibold text-sm sm:text-base tracking-tight backdrop-blur-xl transition-all"
            >
              <span>Problem Statements (Drive)</span>
              <span className="text-sm">↗</span>
            </a>

            <a
              href="https://drive.google.com/file/d/1KSDBHPDKraSHnlLbeIUyg3QZ_bVLKjoY/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-zinc-300 hover:text-white text-xs sm:text-sm underline underline-offset-4 transition-colors font-mono font-medium"
            >
              Rulebook (PDF)
            </a>
          </div>
        </div>

        {/* Hero Bottom: SOCIOTHON Oversized Typography */}
        <div className="w-full flex flex-col items-center justify-end pointer-events-none pb-1">
          <div className="w-[92vw] max-w-[92vw] mx-auto text-center flex flex-col items-center">
            <h2 className="w-full text-center font-black tracking-[-0.02em] uppercase leading-[0.82] text-[clamp(3.2rem,15vw,11.5rem)] whitespace-nowrap bg-gradient-to-b from-white via-[#f0e8ec] to-[#cfc2cc] bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]">
              SOCIOTHON
            </h2>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d48b9f]/45 via-50% to-transparent mt-1" />
            <div className="mt-2 text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.22em] text-zinc-300 font-semibold">
              Scroll for Curatorial Statement, Themes &amp; Roadmap ↓
            </div>
          </div>
        </div>

      </div>

      {/* EDITORIAL BODY: Open Content Grid, Architectural Dividers, No Boxy Soup */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-20 space-y-28">
        {/* SECTION 1: CURATORIAL STATEMENT (60:40 Editorial Split) */}
        <section className="pt-4 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 60% Column */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block">
                01 / Curatorial Statement
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] text-balance">
                Engineering Practical Innovation for Grassroots Challenges
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-zinc-100 font-normal leading-relaxed max-w-2xl">
                <p>
                  SOCI-O-THON is the flagship national social innovation hackathon organized by the Social Services Council
                  at Rajiv Gandhi Institute of Petroleum Technology, an Institute of National Importance established by an
                  Act of Parliament.
                </p>
                <p>
                  Rather than abstract software demos, SOCI-O-THON challenges multidisciplinary teams to create deployable,
                  economically viable interventions. Participating teams build across hardware telemetry, decentralized agritech,
                  rural primary healthcare, clean energy micro-grids, and community welfare workflows.
                </p>
                <p>
                  Every submission is evaluated on measurable social relevance, technical innovation, grassroots scalability,
                  and environmental sustainability aligned with the United Nations Sustainable Development Goals.
                </p>
              </div>
            </div>

            {/* Right 40% Column: Architectural Pull Quote & Factual Pillars */}
            <div className="lg:col-span-5 space-y-8 pt-4 lg:pt-8">
              <blockquote className="border-l-2 border-[#d48b9f] pl-6 text-lg sm:text-xl text-white font-medium italic leading-relaxed">
                &ldquo;True technological innovation is measured not by complexity alone, but by its capacity to uplift grassroots communities.&rdquo;
              </blockquote>

              <div className="space-y-6 pt-4 border-t border-white/15">
                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#d48b9f] pt-0.5 font-bold">01</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Interdisciplinary Inclusivity</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Open to engineering, sciences, medical, management, and humanities scholars across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#d48b9f] pt-0.5 font-bold">02</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Tangible Prototype Deployment</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Teams refine proposals into physical models, software frameworks, or validated proofs-of-concept.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-sm font-mono text-[#d48b9f] pt-0.5 font-bold">03</span>
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">All-Access Council Benefit</h4>
                    <p className="text-sm sm:text-[15px] text-zinc-200 font-normal mt-1 leading-snug">
                      Registering for SOCI-O-THON grants full access to NIRMAAN conference, PRATIBIMB, and cultural attractions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CHALLENGE THEMES (Open Editorial Index Layout) */}
        <section className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block mb-2">
                02 / Focus Domains &amp; Problem Statements
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Challenge Themes &amp; Categories
              </h2>
            </div>
            <a
              href="https://drive.google.com/file/d/17Z0Cz9Ng3_vlGQUp02oETAYM7og12iQR/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono font-semibold text-zinc-100 hover:text-white transition-colors pb-1 border-b border-white/30 hover:border-white self-start md:self-auto"
            >
              <span>Download Problem Statements (Drive)</span>
              <span>↗</span>
            </a>
          </div>

          {/* Open Editorial List without Rounded Card Bloat */}
          <div className="divide-y divide-white/15">
            {themes.map((theme) => (
              <div
                key={theme.index}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                {/* Index & Title Column */}
                <div className="lg:col-span-5 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-[#d48b9f] font-bold tracking-wider">
                      {theme.index}
                    </span>
                    <span className="text-xs font-mono uppercase text-zinc-300 font-semibold tracking-wider">
                      {theme.sdg}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {theme.title}
                  </h3>
                </div>

                {/* Scope Column */}
                <div className="lg:col-span-4 text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                  <p>{theme.scope}</p>
                </div>

                {/* Deliverable Scope Column */}
                <div className="lg:col-span-3 text-sm font-mono text-zinc-200 space-y-1 font-medium">
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-bold block">
                    Expected Outcome
                  </span>
                  <p className="text-zinc-100 font-normal">{theme.deliverable}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: COMPETITION TIMELINE (Architectural Full-Width Sequence) */}
        <section className="pt-8 border-t border-white/10">
          <div className="pb-8 border-b border-white/15">
            <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block mb-2">
              03 / Chronological Sequence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Competition Stages &amp; Deadlines
            </h2>
          </div>

          <div className="divide-y divide-white/15">
            {stages.map((st) => (
              <div
                key={st.stage}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-lg"
              >
                {/* Stage Identifier & Date */}
                <div className="md:col-span-4 space-y-1.5">
                  <span className="text-sm font-mono uppercase text-[#d48b9f] font-bold">
                    {st.stage}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-white">{st.name}</h4>
                  <p className="text-sm font-mono text-zinc-300 font-semibold">{st.date}</p>
                </div>

                {/* Stage Details */}
                <div className="md:col-span-5 text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                  <p>{st.details}</p>
                </div>

                {/* Deliverable Requirement */}
                <div className="md:col-span-3 text-sm font-mono text-zinc-300">
                  <span className="text-xs uppercase text-zinc-400 font-bold block mb-0.5">
                    Stage Submission
                  </span>
                  <span className="text-zinc-100 font-semibold">{st.deliverable}</span>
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
                <span>Poster Unveiling Ceremony</span>
                <span className="text-zinc-300">RGIPT Jais Campus</span>
              </div>
            </div>

            {/* Editorial Narrative Right (45%) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block">
                04 / Official Inauguration
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Inaugurated by Padma Shri Prof. H. C. Verma
              </h3>
              <p className="text-sm sm:text-base text-zinc-100 font-normal leading-relaxed">
                The official festival poster and abstract submission process was ceremonially inaugurated by renowned physicist
                and national educator <strong className="text-white font-bold">Prof. H. C. Verma</strong>.
              </p>
              <p className="text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                In his keynote address to student innovators, Prof. Verma highlighted the profound necessity of directing
                engineering curiosity toward real-world societal problems, urging participants to create practical, low-cost
                interventions for agriculture, rural healthcare, and sustainable living.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs sm:text-sm font-mono text-zinc-200 font-medium">
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Padma Shri Recipient
                </span>
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Former Professor, IIT Kanpur
                </span>
                <span className="px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.05]">
                  Chief Guest &amp; Patron
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PRIZE HIERARCHY & REGISTRATION SCHEDULE */}
        <section className="pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Prize Architecture */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block">
                05 / Awards &amp; Recognition
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                ₹30,000+ Prize Pool
              </h2>
              <p className="text-sm sm:text-base text-zinc-200 font-normal leading-relaxed">
                Top teams are awarded cash prizes, commemorative institutional trophies, innovation certificates, and direct
                mentorship opportunities through RGIPT&apos;s incubation and research ecosystem.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15 text-sm sm:text-base font-mono">
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">National Champion</span>
                  <span className="text-white font-extrabold">Top Honors + Trophy</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">Runner-Up Teams</span>
                  <span className="text-white font-extrabold">Cash Awards + Mementos</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">Special Track Recognitions</span>
                  <span className="text-zinc-100 font-bold">Category Citations</span>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                  <span className="text-zinc-300 font-medium">All Registered Participants</span>
                  <span className="text-[#d48b9f] font-bold">Official Verified Certificates</span>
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
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per team (1–4 members) · Valid until 15 October</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹500</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Regular Registration</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per team (1–4 members) · 16–29 October</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹750</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">On Spot Campus Registration</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Direct registration during campus arrival</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹1,000</span>
                </div>

                <div className="py-4 sm:py-5 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">Hostel Accommodation &amp; Food</h4>
                    <p className="text-sm text-zinc-300 font-normal mt-0.5">Per day per participant (Room + 3 daily campus meals)</p>
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">₹450</span>
                </div>
              </div>

              {/* All-Access Policy Strip */}
              <div className="p-4 sm:p-5 rounded-xl border border-white/15 bg-white/[0.04] text-sm sm:text-base font-normal text-zinc-100 leading-relaxed">
                <strong className="text-white font-bold">All-Access Council Policy: </strong>
                Paying registration for either SOCI-O-THON or NIRMAAN grants free access to participate in both flagship events
                as well as PRATIBIMB, DRISHTIKON, and festival cultural programs.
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
                  href="https://forms.gle/5caBmSJASzsav4fd7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full border border-white/30 hover:border-white text-zinc-100 hover:text-white text-sm font-semibold transition-all active:scale-95"
                >
                  Submit Registration Form ↗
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
              <span className="text-[13px] font-mono uppercase tracking-[0.22em] text-[#d48b9f] font-bold block mb-2">
                06 / Event Support &amp; Coordination
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Student Coordinators
              </h3>
            </div>
            <p className="text-sm font-mono text-zinc-300 font-medium max-w-sm">
              Direct contacts for problem statement clarifications, prototype logistics, and campus arrival assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            <div className="space-y-2 border-l-2 border-white/20 pl-5">
              <h4 className="text-lg sm:text-xl font-bold text-white">Ms. Maittri Tripathi</h4>
              <p className="text-sm font-mono text-[#d48b9f] font-semibold">Soci-o-thon Coordinator</p>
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
              <p className="text-sm font-mono text-[#d48b9f] font-semibold">Soci-o-thon Coordinator</p>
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
              <p className="text-sm font-mono text-[#d48b9f] font-semibold">Secretary, Social Services Council</p>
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
              href="/nirmaan"
              prefetch={true}
              className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              NIRMAAN Conference ↗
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
        initialTab="sociothon"
      />
    </div>
  );
}
