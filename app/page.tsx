"use client";

import React, { useState } from "react";
import EnvelopeCover from "@/components/EnvelopeCover";
import AudioPlayer from "@/components/AudioPlayer";
import HeroSection from "@/components/HeroSection";
import BrideGroomSection from "@/components/BrideGroomSection";
import CalendarCountdown from "@/components/CalendarCountdown";
import EventsTimeline from "@/components/EventsTimeline";
import PhotoGallery from "@/components/PhotoGallery";
import FooterSection from "@/components/FooterSection";
import BottomNav from "@/components/BottomNav";

export default function WeddingCardPage() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="relative min-h-screen w-full flex justify-center py-0">
      {/* Interactive Envelope Modal on first visit */}
      {!isEnvelopeOpen && (
        <EnvelopeCover onOpen={() => setIsEnvelopeOpen(true)} />
      )}

      {/* Floating Audio Player */}
      <AudioPlayer autoPlayTrigger={isEnvelopeOpen} />

      {/* Main Wedding Invitation Card Container */}
      <div className="relative w-full max-w-[480px] md:max-w-[540px] bg-paper shadow-2xl border-x md:border border-[#7d273226] overflow-hidden flex flex-col">
        {/* Section 1: Hero Cover (100vh Full Screen) */}
        <div id="hero" className="w-full">
          <HeroSection />
        </div>

        {/* Section 2: Couple Intro & Families */}
        <div id="couple">
          <BrideGroomSection />
        </div>

        {/* Section 3: Program, Calendar, Countdown & Dress Code */}
        <div id="program">
          <CalendarCountdown />
          <EventsTimeline />
        </div>

        {/* Section 4: Photo Gallery */}
        <div id="gallery">
          <PhotoGallery />
        </div>

        {/* Section 7: Panoramic Footer */}
        <FooterSection />

        {/* Spacer for bottom floating nav */}
        <div className="h-16" />
      </div>

      {/* Floating Bottom Navigation */}
      {isEnvelopeOpen && <BottomNav onScrollTo={scrollToSection} />}
    </main>
  );
}

