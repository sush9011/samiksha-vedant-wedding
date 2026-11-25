"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToNext = () => {
    const el = document.getElementById("couple");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative isolate w-full min-h-[100dvh] h-[100dvh] flex flex-col justify-between overflow-hidden">
      {/* Top Floral Corner Ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-0 z-[15] w-[42%] max-w-[210px] aspect-[185/209] bg-contain bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: "url('/mahal-pink/flower1.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-0 z-[15] w-[42%] max-w-[210px] aspect-[185/209] bg-contain bg-center bg-no-repeat -scale-x-100 opacity-95"
        style={{ backgroundImage: "url('/mahal-pink/flower1.webp')" }}
      />

      {/* Floating Petal / Accent Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#7d2732]/10 to-transparent z-[5]" />

      {/* Main Arch & Couple Typography Card */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 pt-6 md:pt-8 w-full max-w-[480px] mx-auto">
        <div className="relative w-[92%] sm:w-[86%] max-w-[420px] mx-auto">
          {/* Royal Arch Frame */}
          <img
            src="/mahal-pink/arch-frame.webp"
            alt=""
            aria-hidden="true"
            className="w-full h-auto block select-none drop-shadow-sm filter"
          />

          {/* Text positioned gracefully inside the arch frame */}
          <div className="absolute left-1/2 top-[29%] z-20 flex w-[80%] -translate-x-1/2 flex-col items-center text-center leading-[1.2]">
            <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#7d2732] font-semibold">
              Wedding Invitation
            </span>

            <p className="font-serif italic text-[11px] sm:text-[12px] text-[#667049] mt-2 mb-1">
              Together with our families
            </p>

            <h1 className="font-viaoda text-[32px] sm:text-[40px] text-[#7d2732] uppercase tracking-[0.05em] leading-[1.04] my-2 drop-shadow-sm">
              Samiksha
              <span className="block text-[22px] sm:text-[26px] font-serif lowercase italic text-[#c5a059] my-0.5">
                &amp;
              </span>
              Vedant
            </h1>

            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#7d273260] to-transparent my-2" />

            <p className="font-serif text-[12px] sm:text-[14px] tracking-widest text-[#7d2732] font-semibold uppercase">
              29 . 01 . 2027
            </p>
            <p className="font-sans text-[9px] sm:text-[10px] tracking-wider uppercase text-[#667049] mt-1 font-medium">
              &bull; Friday &bull;
            </p>
          </div>
        </div>
      </div>

      {/* Scenic Palace Illustration at bottom of viewport */}
      <div className="relative z-10 w-full overflow-hidden mt-[-22%] sm:mt-[-18%] shrink-0">
        <div className="relative w-full aspect-[480/280] max-w-[540px] mx-auto">
          {/* Tree background illustration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-4%] top-[10%] z-[1] w-[116%] aspect-[537/351] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/mahal-pink/tree.webp')" }}
          />

          {/* Palace/Manor House */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-24%] top-[-8%] z-[2] w-[148%] aspect-[687/354] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/mahal-pink/house.webp')" }}
          />

          {/* Left Floral Bush */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-8%] top-[56%] z-[3] w-[38%] aspect-[168/155] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/mahal-pink/flower2.webp')" }}
          />

          {/* Right Floral Bouquet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-[42%] z-[4] w-[56%] aspect-[247/227] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/mahal-pink/flower3.webp')" }}
          />

          {/* Flying Bird Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[5%] top-[46%] z-[5] w-[14%] aspect-[61/47] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/mahal-pink/bird.webp')" }}
          />
        </div>

        {/* Scroll Down Invitation Cue */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
          <button
            onClick={scrollToNext}
            aria-label="Scroll down to couple details"
            className="group flex flex-col items-center gap-1 text-[#7d2732] hover:text-[#621d26] transition-colors focus:outline-none"
          >
            <span className="text-[10px] uppercase font-sans tracking-[0.2em] font-semibold opacity-85 group-hover:opacity-100">
              Scroll Down
            </span>
            <div className="w-7 h-7 rounded-full bg-[#fcf1e0]/90 border border-[#7d273233] shadow-md flex items-center justify-center group-hover:scale-110 group-hover:border-[#7d273266] transition-transform animate-bounce">
              <ChevronDown className="w-4 h-4 text-[#7d2732]" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

