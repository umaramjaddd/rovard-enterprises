// src/components/VisualBreaker.jsx
import Image from "next/image";

export default function VisualBreaker({ imageSrc, title, subtitle }) {
  return (
    <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden group bg-[var(--sf-bg)] border-b border-[var(--sf-border)]">
      <div className="absolute inset-0 transition-transform duration-[2s] ease-out group-hover:scale-105">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover saturate-[0.7] contrast-115 brightness-[0.6] transition-all duration-1000"
        />
      </div>

      <div className="absolute inset-0 border-y border-[var(--sf-border)] z-10 pointer-events-none" />

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4 z-20">
        <h2 className="text-4xl md:text-6xl font-editorial font-semibold tracking-wide mb-4 text-white group-hover:italic transition-all duration-300 drop-shadow-md">
          {title}
        </h2>

        {subtitle && (
          <p className="text-[11px] md:text-xs font-sans font-semibold tracking-[0.26em] uppercase text-[#0A0A0C] max-w-2xl bg-white/95 backdrop-blur-md px-5 py-2 border border-white rounded-full shadow-lg">
            {subtitle}
          </p>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/70 via-[#2B0709]/40 to-[#0A0A0C]/70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/50 via-transparent to-[#0A0A0C]/60 pointer-events-none" />
    </section>
  );
}
