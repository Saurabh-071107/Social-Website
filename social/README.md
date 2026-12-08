# SOUHARDYA 2026 — Official Festival Portal

> **National Social Festival of Rajiv Gandhi Institute of Petroleum Technology (RGIPT)**  
> Organized by the **Social Services Council (ARPAN)** | Jais, Amethi, Uttar Pradesh  
> Event Dates: **30th & 31st October, 2026**

---

## 🌟 Overview

**SOUHARDYA 2026** is the flagship national social-technical festival of Rajiv Gandhi Institute of Petroleum Technology (RGIPT), an Institute of National Importance established by an Act of Parliament, Government of India. The festival brings together innovators, researchers, students, NGOs, and industry leaders to tackle pressing real-world challenges through technology and research.

The festival features two primary flagship events alongside national cultural competitions:

1. **SOCI-O-THON** — National Social-Technical Hackathon empowering multidisciplinary student teams to build viable solutions from ideation to functioning prototype (₹30,000+ Prize Pool).
2. **NIRMAAN** — National Social-Technical Conference uniting researchers, academicians, and social innovators for paper and poster presentations.
3. **Cultural Contests**:
   - **PRATIBIMB** — National Short-Film & Mini-Doc Competition.
   - **DRISHTIKON** — National Social Photography Challenge.

---

## 🚀 Key Features

- **Cinematic Canvas Scroll Experience**: 1,000 sequenced high-definition animation frames dynamically loaded with intelligent prefetching and zero-jitter sticky canvas rendering.
- **Interactive Unified Registration Portal**: Dedicated modal supporting tabbed event selection (SOCI-O-THON, NIRMAAN, Cultural Contests), live QR codes for instant mobile payment/registration, and Unstop redirect flows.
- **Smooth Navigation & Page Transitions**: Built-in cinematic transitions between festival portals and sub-pages.
- **Fully Responsive Architecture**: Custom-tailored layouts and touch-optimized controls supporting ultra-wide monitors down to compact mobile viewports.
- **Git LFS Integrated**: High-resolution video backgrounds and media assets managed via Git Large File Storage for fast cloning and clean history.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, React 19, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation & Scroll**:
  - [GSAP (GreenSock)](https://gsap.com/) & ScrollTrigger
  - [Lenis](https://lenis.darkroom.engineering/) Smooth Scroll
  - [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Version Control & Assets**: Git LFS (Large File Storage for `*.mp4`)

---

## 📁 Project Structure

```text
├── app/
│   ├── committee/         # Organizing Committee & Advisory Board page
│   ├── nirmaan/           # NIRMAAN Conference Portal
│   ├── layout.tsx         # Root layout with custom SOUHARDYA favicon & metadata
│   ├── page.tsx           # Main homepage with cinematic scroll canvas
│   └── globals.css        # Global styles and custom utilities
├── components/
│   ├── EventRegistrationModal.tsx  # Interactive festival registration modal
│   ├── Navigation.tsx              # Sticky header navigation
│   ├── CanvasSequence.tsx          # High-performance scroll animation engine
│   └── ...                         # Section cards, tickers, and footer
├── public/
│   ├── frames/            # Pre-rendered cinematic story sequence (1000 frames)
│   ├── nirmaan-bg.mp4     # NIRMAAN ambient background video (Git LFS)
│   ├── astronaut-flowers.mp4 # Cinematic video asset (Git LFS)
│   ├── souhardya_logo.jpg # Official festival crest
│   └── sociothon/         # Badges, sponsor graphics, and registration QR codes
├── .gitattributes         # Git LFS configuration
└── package.json           # Project dependencies & scripts
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js**: v18.18.0 or newer
- **npm** / **yarn** / **pnpm**
- **Git LFS**: Install via `git lfs install` before cloning if downloading media assets

### Installation

```bash
# Clone the repository
git clone https://github.com/vaibhavxnehra/sociothon.git

# Navigate into project directory
cd sociothon

# Ensure Git LFS assets are pulled
git lfs pull

# Install dependencies
npm install
```

### Running Locally

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build production bundle
npm run build

# Start production server
npm run start
```

---

## 🔗 Official Links & Resources

- **Event Portal**: [sociothon-nirmaan.vercel.app](https://sociothon-nirmaan.vercel.app/)
- **SOCI-O-THON on Unstop**: [Register on Unstop](https://unstop.com/p/soci-o-thon-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739363)
- **NIRMAAN on Unstop**: [Register on Unstop](https://unstop.com/p/nirmaan-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739415)
- **PRATIBIMB on Unstop**: [Short-Film Contest](https://unstop.com/events/pratibimb-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-utt-1764842)
- **DRISHTIKON on Unstop**: [Photography Contest](https://unstop.com/events/drishtikon-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-ut-1764844)

---

## 🏛️ Organized By

**Social Services Council (ARPAN)**  
Rajiv Gandhi Institute of Petroleum Technology (RGIPT)  
*An Institute of National Importance along the lines of IITs*  
Bahadurpur, Mukhetia More, Post: Harbanshganj, Jais, Amethi – 229304, Uttar Pradesh, India.
