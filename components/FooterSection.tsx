"use client";

import React from "react";
import { Heart } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="relative z-0 w-full pt-8 pb-24 text-center overflow-hidden">
      {/* Ornate scene illustration */}
      <div className="relative w-full max-w-[500px] mx-auto px-4 mb-6">
        <img
          src="/mahal-pink/scene.webp"
          alt="Palace landscape"
          className="w-full h-auto object-contain select-none opacity-90 drop-shadow-sm"
        />
      </div>

      <div className="max-w-[420px] mx-auto px-6 space-y-3">
        <div className="w-10 h-10 rounded-full border border-[#c5a059] flex items-center justify-center mx-auto bg-[#fcf1e0]">
          <Heart className="w-5 h-5 text-[#7d2732] fill-[#7d2732]/20" />
        </div>

        <h3 className="font-viaoda text-[28px] md:text-[34px] text-[#7d2732]">
          Thank You
        </h3>

        <p className="font-serif italic text-sm text-[#667049] max-w-[320px] mx-auto leading-relaxed">
          We eagerly look forward to sharing this unforgettable milestone and joyous celebration with our cherished family and friends.
        </p>

        <p className="font-viaoda text-base text-[#7d2732] tracking-wider pt-2">
          Samiksha &amp; Vedant
        </p>

        <div className="pt-4 border-t border-[#7d273220]">
          <span className="font-mono text-xs tracking-widest text-[#7d2732] font-semibold">
            #SamikshaandVedant2027
          </span>
          <p className="text-[10px] text-[#667049]/70 uppercase tracking-widest mt-2">
            Wedding Invitation &bull; Mahal Pink Edition
          </p>
        </div>
      </div>
    </footer>
  );
}

