"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { MailOpen, Heart, Sparkles } from "lucide-react";

interface EnvelopeCoverProps {
  onOpen: () => void;
  guestName?: string;
}

export default function EnvelopeCover({ onOpen, guestName }: EnvelopeCoverProps) {
  const [isOpenAnimation, setIsOpenAnimation] = useState(false);

  const handleOpen = () => {
    setIsOpenAnimation(true);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7d2732", "#c5a059", "#667049", "#fcf1e0"],
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-700 ${
        isOpenAnimation ? "opacity-0 scale-105 pointer-events-none" : "opacity-100"
      }`}
      style={{
        backgroundColor: "#1c1917f2",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        className="relative w-full max-w-[420px] rounded-2xl overflow-hidden shadow-2xl border border-[#7d273240] transition-transform duration-500 hover:scale-[1.01]"
        style={{
          aspectRatio: "3 / 4.3",
          backgroundImage: "url('/mahal-pink/envelope-bg.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Soft paper tint overlay */}
        <div className="absolute inset-0 bg-[#fcf1e0]/85 backdrop-blur-[1px]" />

        {/* Outer decorative gold border */}
        <div className="absolute inset-3 border border-[#7d273233] rounded-xl pointer-events-none" />
        <div className="absolute inset-4 border border-[#c5a05966] rounded-lg pointer-events-none" />

        {/* Content inside envelope */}
        <div className="relative z-10 h-full flex flex-col items-center justify-between py-10 px-6 text-center">
          {/* Top Stamp / Medallion */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-16 h-16 rounded-full border border-[#c5a059] p-1 shadow-md bg-[#fcf1e0]">
              <img
                src="/mahal-pink/medallion-gate.webp"
                alt="Wedding Seal"
                className="w-full h-full object-contain animate-pulseSlow"
              />
            </div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#7d2732] font-semibold">
              WEDDING INVITATION
            </span>
          </div>

          {/* Center: Couple Names */}
          <div className="flex flex-col items-center my-auto space-y-3">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[#667049] font-medium">
              Save the Date
            </p>
            <h1 className="font-viaoda text-[38px] md:text-[44px] text-[#7d2732] leading-[1.1] tracking-wide">
              Samiksha
              <span className="block text-[28px] my-1 font-serif italic text-[#c5a059]">&</span>
              Vedant
            </h1>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#7d273280] to-transparent" />
            <p className="font-baskerville italic text-[14px] text-[#7d2732]">
              Friday, January 29, 2027
            </p>
            <p className="text-[11px] uppercase tracking-wider text-[#667049]">
              Harichand marriage hall &bull; Amravati
            </p>

            {guestName && (
              <div className="mt-4 px-4 py-1.5 rounded-full bg-[#7d273210] border border-[#7d273220]">
                <span className="text-xs text-[#7d2732] font-medium">
                  Dear {guestName}
                </span>
              </div>
            )}
          </div>

          {/* Bottom Open Button with Pulse Effect */}
          <div className="flex flex-col items-center space-y-2 w-full">
            <button
              onClick={handleOpen}
              className="group relative flex items-center justify-center gap-2.5 w-full max-w-[240px] py-3.5 px-6 rounded-full bg-[#7d2732] text-[#fcf1e0] font-sans text-xs uppercase tracking-[0.2em] font-semibold shadow-xl hover:bg-[#641f28] active:scale-95 transition-all duration-300 ring-2 ring-[#c5a059]/50 hover:ring-[#c5a059]"
            >
              <MailOpen className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Open Invitation</span>
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059] animate-pulse" />
            </button>
            <p className="text-[10px] tracking-widest text-[#7d273280] uppercase">
              Click to open &amp; play music
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

