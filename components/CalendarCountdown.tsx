"use client";

import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, Clock, Download } from "lucide-react";

export default function CalendarCountdown() {
  const weddingDate = new Date("2027-01-29T12:30:00+05:30");

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = weddingDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // January 2027 calendar:
  // Jan 1, 2027 is Friday (index 5 when week starts on Sunday: Su=0, Mo=1, Tu=2, We=3, Th=4, Fr=5, Sa=6)
  // Total 31 days in January
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const daysInJan = Array.from({ length: 31 }, (_, i) => i + 1);
  const emptyPrefix = Array.from({ length: 5 }); // 5 empty slots (Su, Mo, Tu, We, Th)

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Samiksha & Vedant Wedding Celebration"
  )}&dates=20270129T070000Z/20270129T163000Z&details=${encodeURIComponent(
    "Join us for the wedding ceremony of Samiksha Pradip Pusadkar and Vedant Rajendra Dhaktod at Harichand Marriage Hall, Amravati"
  )}&location=${encodeURIComponent(
    "Harichand marriage hall, Amravati"
  )}`;

  const downloadIcs = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//MahalPink//Wedding Invitation//EN
CALSCALE:GREGORIAN
BEGIN:VEVENT
SUMMARY:Samiksha & Vedant Wedding Celebration
DESCRIPTION:Wedding celebration of Samiksha Pradip Pusadkar and Vedant Rajendra Dhaktod
LOCATION:Harichand marriage hall, Amravati
DTSTART:20270129T070000Z
DTEND:20270129T163000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "vedant-samiksha-wedding.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
          Save Our Date
        </span>
        <h2 className="font-viaoda text-[26px] md:text-[32px] text-[#7d2732] uppercase tracking-[0.06em] mt-1">
          Jan 2027
        </h2>
      </div>

      {/* Calendar Ornate Box */}
      <div className="relative max-w-[400px] mx-auto bg-[#fcf1e0] rounded-2xl p-6 shadow-md border border-[#7d273226]">
        {/* Calendar Frame graphic background */}
        <div className="relative w-full">
          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-1 text-center font-serif text-[12px] font-bold text-[#7d2732] mb-3 pb-2 border-b border-[#7d273220]">
            {weekDays.map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* Grid of days */}
          <div className="grid grid-cols-7 gap-1 text-center font-serif text-[13px] text-[#667049]">
            {emptyPrefix.map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {daysInJan.map((day) => {
              const isWeddingDay = day === 29;
              return (
                <div
                  key={day}
                  className={`relative flex items-center justify-center h-8 rounded-full transition-all ${
                    isWeddingDay
                      ? "bg-[#7d2732] text-[#fcf1e0] font-bold shadow-md scale-110 ring-2 ring-[#c5a059]"
                      : "hover:bg-[#7d273210]"
                  }`}
                >
                  <span>{day}</span>
                  {isWeddingDay && (
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5a059] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c5a059]" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Date highlight statement */}
        <div className="text-center mt-6 pt-4 border-t border-[#7d273220]">
          <p className="font-serif italic text-sm text-[#7d2732]">
            Friday, 29th of January 2027
          </p>
          <p className="font-sans text-[11px] text-[#667049] uppercase tracking-wider mt-0.5">
            Marriage at 12:30 PM
          </p>
        </div>
      </div>

      {/* Countdown Timer */}
      <div className="max-w-[420px] mx-auto mt-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-[#7d2732]" />
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#7d2732] font-semibold">
            Countdown To The Big Day
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2.5 text-center">
          {[
            { label: "Days", val: timeLeft.days },
            { label: "Hours", val: timeLeft.hours },
            { label: "Mins", val: timeLeft.minutes },
            { label: "Secs", val: timeLeft.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center py-3.5 px-2 rounded-xl bg-[#fcf1e0] border border-[#7d273233] shadow-sm"
            >
              <span className="font-viaoda text-[26px] md:text-[30px] font-bold text-[#7d2732] leading-none">
                {String(item.val).padStart(2, "0")}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-wider text-[#667049] mt-1 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Add to Calendar Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#7d2732] text-[#fcf1e0] text-xs font-medium uppercase tracking-wider shadow hover:bg-[#641f28] transition-colors"
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Google Calendar</span>
          </a>

          <button
            onClick={downloadIcs}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-full bg-transparent border border-[#7d2732] text-[#7d2732] text-xs font-medium uppercase tracking-wider hover:bg-[#7d273210] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Apple / iCal (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
}

