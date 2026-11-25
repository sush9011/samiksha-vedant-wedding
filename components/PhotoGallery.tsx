"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function PhotoGallery() {
  const photos = [
    {
      webp: "/photos/1.webp",
      fallback: "/photos/1.jpeg",
      alt: "Samiksha & Vedant Special Moment 1",
      caption: "Cherished Moments",
    },
    {
      webp: "/photos/2.webp",
      fallback: "/photos/2.jpeg",
      alt: "Samiksha & Vedant Special Moment 2",
      caption: "Together Forever",
    },
    {
      webp: "/photos/3.webp",
      fallback: "/photos/3.jpeg",
      alt: "Samiksha & Vedant Special Moment 3",
      caption: "Love & Happiness",
    },
    {
      webp: "/photos/4.webp",
      fallback: "/photos/4.jpeg",
      alt: "Samiksha & Vedant Special Moment 4",
      caption: "A Beautiful Journey",
    },
  ];

  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIdx === null) return;
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null));
      }
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev !== null ? (prev + 1) % photos.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx, photos.length]);

  return (
    <section className="relative z-10 w-full px-6 py-12 md:px-10">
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
          Captured Memories
        </span>
        <h2 className="font-viaoda text-[26px] md:text-[32px] text-[#7d2732] uppercase tracking-[0.06em] mt-1">
          Moments of Love
        </h2>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-[460px] mx-auto grid grid-cols-2 gap-3.5">
        {photos.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`group relative overflow-hidden rounded-2xl border border-[#7d273226] bg-[#fcf1e0] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 ${idx === 0 || idx === 3 ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
              }`}
          >
            <picture>
              <source srcSet={item.webp} type="image/webp" />
              <img
                src={item.fallback}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </picture>

            {/* Subtle Gradient & caption on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#7d2732]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <span className="text-xs font-serif italic text-[#fcf1e0] tracking-wide">
                {item.caption}
              </span>
            </div>

            {/* Hover overlay with zoom icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="w-10 h-10 rounded-full bg-[#fcf1e0]/90 text-[#7d2732] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setActiveIdx(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setActiveIdx(null)}
            aria-label="Close"
            className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors shadow-lg"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null));
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors z-50 shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image */}
          <div
            className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <picture>
              <source srcSet={photos[activeIdx].webp} type="image/webp" />
              <img
                src={photos[activeIdx].fallback}
                alt={photos[activeIdx].alt}
                className="w-auto h-auto max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-white/10 select-none"
              />
            </picture>
            <div className="mt-3 px-4 py-1 rounded-full bg-white/15 backdrop-blur-md text-white/95 text-xs font-serif tracking-wider flex items-center gap-2">
              <span>{photos[activeIdx].caption}</span>
              <span className="opacity-60">&bull;</span>
              <span>{activeIdx + 1} / {photos.length}</span>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev !== null ? (prev + 1) % photos.length : null));
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors z-50 shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}

