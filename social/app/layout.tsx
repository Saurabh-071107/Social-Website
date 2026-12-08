import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AudioProvider from "./components/AudioProvider";
import WaterRipple from "./components/WaterRipple";
import PageTransition from "./components/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SOUHARDYA 2026 — SOCI-O-THON & NIRMAAN | RGIPT",
  description:
    "Rajiv Gandhi Institute of Petroleum Technology presents Souhardya 2026: Soci-o-thon Hackathon and Nirmaan National Conference. ₹40,000+ prize pool.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-black text-[#fafafa] relative">
        {/* Full-Page Interactive Water Ripple Ambient Background */}
        <div
          className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <WaterRipple
            image={{
              src: "/dreamframe-hero.jpg",
              alt: "Souhardya Fest Ambient Canvas",
            }}
            globalEvents={true}
            hoverEffectEnabled={true}
            clickToRipple={true}
            damping={4}
            className="w-full h-full brightness-[0.70] contrast-[1.05]"
          />
          {/* Atmospheric editorial darkening overlay for crisp typography and contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c16]/75 via-[#111426]/60 to-[#0b0c16]/80 pointer-events-none" />
        </div>

        <AudioProvider>{children}</AudioProvider>
        <PageTransition />
      </body>
    </html>
  );
}
