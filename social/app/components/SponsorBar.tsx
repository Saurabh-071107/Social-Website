import { SPONSORS } from "../lib/festData";

interface SponsorBarProps {
  title?: string;
  className?: string;
}

export default function SponsorBar({
  title = "In Association With Our Esteemed Partners & Sponsors",
  className = "",
}: SponsorBarProps) {
  return (
    <section className={`w-full py-10 px-4 sm:px-8 border-y border-[#B9B1D0]/15 bg-[#111426]/85 backdrop-blur-xl ${className}`}>
      <div className="max-w-6xl mx-auto">
        <p className="text-[12px] font-mono uppercase tracking-[0.2em] text-[#B9B1D0] text-center mb-8 font-semibold">
          {title}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12">
          {SPONSORS.map((s) => (
            <div
              key={s.name}
              className="group flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-[#B9B1D0]/20 hover:border-[#B9B1D0]/40 transition-all duration-300 w-40 sm:w-48 h-28 shadow-lg"
            >
              {/* Authentic Colored Logo */}
              <div className="h-14 w-full flex items-center justify-center bg-white/95 rounded-xl p-2 shadow-sm">
                <img
                  src={s.logo}
                  alt={s.fullName || s.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="text-[11px] text-[#B9B1D0] group-hover:text-[#F4F0E8] mt-2 font-mono text-center truncate w-full font-medium">
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
