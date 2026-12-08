"use client";

import { useState } from "react";
import SiteHeader from "../components/SiteHeader";
import PaymentModal from "../components/PaymentModal";

export default function RegisterPage() {
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#0b0c16] text-[#F4F0E8] overflow-hidden">
      {/* Background Video Layer */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/astronaut-flowers-poster.jpg"
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.75] contrast-[1.05]"
        src="/astronaut-flowers.mp4"
      />

      {/* Atmospheric Overlays */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#0b0c16]/80 via-transparent to-[#0b0c16]/90 z-[1] pointer-events-none" />

      {/* Header */}
      <div className="relative z-20 px-6 sm:px-12 pt-6">
        <SiteHeader currentRoute="/register" onRegisterClick={() => setIsModalOpen(true)} />
      </div>

      {/* Fullscreen Registration Component */}
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(true)} // Keep open on standalone page
        initialTab="sociothon"
      />
    </div>
  );
}
