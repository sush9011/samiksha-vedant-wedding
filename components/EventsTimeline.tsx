"use client";

import React from "react";
import { Navigation, Clock, Palette, Sun, Flame, PartyPopper } from "lucide-react";

export default function EventsTimeline() {
  const mapUrl = "https://maps.app.goo.gl/jLattQaZdrVdPXLs6";

  const timelineEvents = [
    {
      date: "Wednesday, 27 Jan 2027",
      time: "05:00 PM onwards",
      title: "Mehendi Ceremony",
      desc: "Traditional henna application, music, and tea with family.",
      icon: Palette,
      badge: "Henna & Music",
    },
    {
      date: "Thursday, 28 Jan 2027",
      time: "10:00 AM onwards",
      title: "Haldi Rasam",
      desc: "Morning turmeric ceremony with immediate family and relatives.",
      icon: Sun,
      badge: "Turmeric Blessings",
    },
    {
      date: "Friday, 29 Jan 2027",
      time: "12:30 PM (Auspicious Muhurt)",
      title: "Wedding Ceremony (Marriage Muhurt)",
      desc: "Traditional wedding rituals, vows, and blessings followed by lunch.",
      icon: Flame,
      badge: "Sacred Vows",
    },
    {
      date: "Saturday, 30 Jan 2027",
      time: "07:00 PM onwards",
      title: "Grand Reception",
      desc: "Dinner and reception celebrating the newly wedded couple.",
      icon: PartyPopper,
      badge: "Celebration Dinner",
    },
  ];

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

      <div className="text-center mb-8">
        <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#667049] font-medium">
          Wedding Program
        </span>
        <h2 className="font-viaoda text-[26px] md:text-[32px] text-[#7d2732] uppercase tracking-[0.06em] mt-1">
          Ceremony &amp; Timeline
        </h2>
      </div>

      {/* Main Ceremony Venue Card */}
      <div className="max-w-[420px] mx-auto rounded-2xl bg-[#fcf1e0] border border-[#7d273233] p-6 shadow-md mb-12 text-center relative overflow-hidden">
        <div className="w-12 h-12 rounded-full border border-[#c5a059] flex items-center justify-center mx-auto mb-3 bg-[#fcf1e0] p-2 shadow-sm">
          <img
            src="/mahal-pink/medallion-gate.webp"
            alt="Venue"
            className="w-full h-full object-contain"
          />
        </div>
        <h3 className="font-viaoda text-[22px] md:text-[24px] text-[#7d2732] mt-1">
          Harichand Marriage Hall, Amravati
        </h3>

        <div className="text-sm font-serif text-[#667049] mt-2 space-y-1">
          <p>Gopal  Nagar Rd. Gopal Nagar, Amravati - 444607</p>
        </div>

        {/* Map Button */}
        <div className="mt-5">
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full bg-[#7d2732] text-[#fcf1e0] text-xs uppercase tracking-wider font-medium shadow hover:bg-[#641f28] transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-[420px] mx-auto">
        <h3 className="font-viaoda text-xl text-center text-[#7d2732] uppercase tracking-wide mb-8">
          Wedding Celebrations
        </h3>

        <div className="relative pl-6 md:pl-8 space-y-8 before:absolute before:left-[11px] md:before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#7d2732] before:via-[#c5a059] before:to-[#7d273240]">
          {timelineEvents.map((evt, idx) => {
            const Icon = evt.icon;
            return (
              <div key={idx} className="relative flex items-start gap-4 group">
                {/* Marker point */}
                <div className="absolute -left-[19px] md:-left-[23px] top-1 w-6 h-6 rounded-full bg-[#fcf1e0] border-2 border-[#7d2732] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <span className="w-2 h-2 rounded-full bg-[#7d2732]" />
                </div>

                <div className="flex-1 bg-[#fcf1e0] rounded-xl p-4 border border-[#7d273220] shadow-sm hover:border-[#7d273240] transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-serif font-semibold text-xs tracking-wide text-[#7d2732]">
                      {evt.date}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#fcf1e0] border border-[#c5a059]/60 flex items-center justify-center shadow-xs text-[#7d2732]">
                      <Icon className="w-4 h-4 text-[#c5a059]" />
                    </div>
                  </div>
                  <h4 className="font-viaoda text-[17px] text-[#7d2732] font-medium leading-snug">
                    {evt.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] font-sans text-[#7d2732] mt-1 font-medium">
                    <Clock className="w-3 h-3 text-[#c5a059]" />
                    <span>{evt.time}</span>
                  </div>
                  <p className="text-xs text-[#667049] mt-1.5 leading-relaxed">
                    {evt.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

