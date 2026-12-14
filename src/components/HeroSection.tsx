"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SuryaMajapahitIcon } from "./SuryaOrnament";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(WEDDING_DATA.dateISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_DATA.dateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed Hero Couple Visual with Seamless Bottom Dissolve into Pendopo Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 72%, transparent 100%)",
        }}
      >
        <img
          src="/images/hero-couple.jpg"
          alt="Damarwulan dan Dewi Anjasmara dalam busana kebesaran Majapahit"
          className="w-full h-full object-cover object-[50%_20%]"
        />
        <div
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0F0D0B]/80 via-[#0F0D0B]/30 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F0D0B] via-[#0F0D0B]/65 via-38% to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Unboxed Editorial Hero Foreground */}
      <div className="relative z-20 px-6 sm:px-10 pt-48 pb-16 flex flex-col items-center text-center">
        <div className="reveal-hero flex items-center gap-3 mb-3">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
          <SuryaMajapahitIcon className="w-7 h-7" />
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
        </div>

        <p className="reveal-hero text-[10px] sm:text-xs uppercase tracking-[0.36em] text-gold-champagne font-medium editorial-shadow">
          Pawiwahan Ageng · Majapahit Heritage
        </p>

        <h1 className="reveal-hero mt-3 font-display text-[30px] sm:text-5xl tracking-wide text-gold-foil leading-[1.15] editorial-shadow max-w-full">
          <span className="block sm:inline">Damarwulan</span>
          <span className="block sm:inline sm:mx-2.5 font-serif italic text-xl sm:text-4xl text-gold-champagne my-0.5 sm:my-0">
            &amp;
          </span>
          <span className="block sm:inline">Anjasmara</span>
        </h1>

        <p className="reveal-hero mt-3 font-serif italic text-sm sm:text-base text-ivory/90 tracking-wide editorial-shadow">
          {WEDDING_DATA.dateDisplay} · {WEDDING_DATA.city}
        </p>

        {/* Unboxed Sculptural Countdown separated by Gold Hairlines */}
        <div className="reveal-hero mt-8 w-full max-w-sm">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent mb-5" />
          <div
            className="grid grid-cols-4 items-center"
            aria-label="Hitung mundur menuju hari pernikahan"
          >
            {units.map((u, idx) => (
              <div
                key={u.label}
                className="relative py-1 flex flex-col items-center justify-center"
              >
                {idx > 0 && (
                  <span
                    className="pointer-events-none absolute left-0 inset-y-1 w-[1px] gold-hairline-vertical"
                    aria-hidden="true"
                  />
                )}
                <span className="font-display text-2xl sm:text-3xl text-gold-champagne tabular-nums leading-none editorial-shadow">
                  {String(u.value).padStart(2, "0")}
                </span>
                <span className="mt-2 text-[10px] uppercase tracking-[0.24em] text-sand editorial-shadow">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent mt-5" />
        </div>

        {/* Minimal Scroll Cue */}
        <a
          href="#ayat"
          aria-label="Gulir ke bagian Ayat dan Pengantar"
          className="reveal-hero mt-8 inline-flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-sand hover:text-gold-champagne transition-colors min-h-[44px] justify-center"
        >
          <span>Gulir ke Bawah</span>
          <ChevronDown className="w-4 h-4 text-gold-primary animate-bounce" />
        </a>
      </div>
    </section>
  );
}
