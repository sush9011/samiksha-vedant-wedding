"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export default function AudioPlayer({ autoPlayTrigger }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (autoPlayTrigger && !hasInteracted && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch((err) => {
            console.log("Autoplay waiting for direct interaction", err);
          });
      }
    }
  }, [autoPlayTrigger, hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    setHasInteracted(true);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(console.error);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/until-i-found-you.mp3"
        loop
        preload="auto"
      />

      <div className="fixed bottom-20 right-5 z-40 flex items-center gap-2">
        {/* Floating audio control pill */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="group relative flex items-center gap-2 px-3 py-2 rounded-full bg-[#fcf1e0]/90 text-[#7d2732] border border-[#7d273240] shadow-md backdrop-blur-md hover:bg-[#fcf1e0] transition-all duration-300"
        >
          {/* Animated soundwaves or disc */}
          <div className="relative flex items-center justify-center w-6 h-6">
            <img
              src="/mahal-pink/medallion-candle.webp"
              alt="Music"
              className={`w-5 h-5 object-contain ${
                isPlaying ? "animate-spin-slow" : "opacity-70"
              }`}
            />
          </div>

          <div className="flex items-center gap-1.5 pr-1">
            {isPlaying ? (
              <div className="flex items-end gap-[2px] h-3">
                <span className="w-[2px] bg-[#7d2732] sound-wave-1 rounded-full" />
                <span className="w-[2px] bg-[#7d2732] sound-wave-2 rounded-full" />
                <span className="w-[2px] bg-[#7d2732] sound-wave-3 rounded-full" />
                <span className="w-[2px] bg-[#7d2732] sound-wave-4 rounded-full" />
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#7d273280]" />
            )}
            <span className="text-[11px] font-sans font-medium tracking-wide">
              {isPlaying ? "Music On" : "Music Off"}
            </span>
          </div>
        </button>
      </div>
    </>
  );
}

