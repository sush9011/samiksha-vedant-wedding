"use client";

import React from "react";

export default function BrideGroomSection() {
  return (
    <section className="relative isolate w-full px-6 py-12 md:px-10">
      {/* Decorative top gold line */}
      <div className="flex justify-center mb-6">
        <img
          src="/mahal-pink/gold-line.webp"
          alt=""
          aria-hidden="true"
          className="w-40 md:w-56 h-auto object-contain opacity-80"
        />
      </div>

      {/* Section Title */}
      <div className="text-center mb-10">
        <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#667049] font-medium">
          Honored Families
        </span>
        <h2 className="font-viaoda text-[26px] md:text-[32px] text-[#7d2732] uppercase tracking-[0.06em] mt-1">
          Bride &amp; Groom
        </h2>
      </div>

      {/* Couple Showcase Container */}
      <div className="relative max-w-[480px] mx-auto space-y-12">
        {/* Bride Card */}
        <div className="flex flex-col items-center text-center">
          {/* Framed Photo with Clean Architectural Border */}
          {/* Bride Details */}
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#667049] font-medium">
            The Bride
          </span>
          <h3 className="font-viaoda text-[24px] md:text-[28px] text-[#7d2732] tracking-wide mt-1">
            Samiksha Pradip Pusadkar
          </h3>

          <div className="w-12 h-[1px] bg-[#7d273233] my-3" />

          {/* Family & Parents */}
          <div className="text-sm font-serif text-[#7d2732] space-y-0.5">
            <p className="text-xs italic text-[#667049]">Daughter of</p>
            <p className="font-medium">Mr. Pradip Pusadkar</p>
            <p className="font-medium">&amp; Mrs. Ritu Pusadkar</p>
          </div>
        </div>

        {/* Center Divider Ornament */}
        <div className="flex flex-col items-center justify-center my-6">
          <img
            src="/mahal-pink/family-divider.webp"
            alt=""
            aria-hidden="true"
            className="w-16 h-auto object-contain opacity-85 select-none"
          />
        </div>

        {/* Groom Card */}
        <div className="flex flex-col items-center text-center">
          {/* Framed Photo with Clean Architectural Border */}


          {/* Groom Details */}
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#667049] font-medium">
            The Groom
          </span>
          <h3 className="font-viaoda text-[24px] md:text-[28px] text-[#7d2732] tracking-wide mt-1">
            Vedant Rajendra Dhaktod
          </h3>

          <div className="w-12 h-[1px] bg-[#7d273233] my-3" />

          {/* Family & Parents */}
          <div className="text-sm font-serif text-[#7d2732] space-y-0.5">
            <p className="text-xs italic text-[#667049]">Son of</p>
            <p className="font-medium">Mr. Rajendra Dhaktod</p>
            <p className="font-medium">&amp; Mrs. Bharti Dhaktod</p>
          </div>
        </div>
      </div>
    </section>
  );
}

