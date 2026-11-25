"use client";

import React from "react";
import { Home, Users, Calendar, Image, MessageSquare, Gift } from "lucide-react";

interface BottomNavProps {
  onScrollTo: (id: string) => void;
}

export default function BottomNav({ onScrollTo }: BottomNavProps) {
  const items = [
    { id: "hero", label: "Home", icon: Home },
    { id: "couple", label: "Couple", icon: Users },
    { id: "program", label: "Program", icon: Calendar },
    { id: "gallery", label: "Gallery", icon: Image },
  ];

  return (
    <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-[420px] rounded-full bg-[#fcf1e0]/95 backdrop-blur-md border border-[#7d273240] shadow-xl py-2 px-3">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onScrollTo(item.id)}
              className="flex flex-col items-center gap-0.5 text-[#7d2732] hover:text-[#641f28] active:scale-95 transition-all p-1"
            >
              <Icon className="w-4 h-4" />
              <span className="text-[9px] uppercase tracking-wider font-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

