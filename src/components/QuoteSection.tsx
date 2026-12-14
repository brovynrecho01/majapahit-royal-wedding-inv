"use client";

import React from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { OrganicSeparator, SectionDivider } from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";

export function QuoteSection() {
  return (
    <section
      id="ayat"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      {/* Asymmetric cropped Mega Mendung on top-right & tilted Lung-lungan on bottom-left */}
      <PageOrnament
        variant="mega-mendung"
        rotate={-4}
        parallax={28}
        className="top-4 -right-24 sm:-right-16 w-60 sm:w-80 lg:w-96 opacity-35 sm:opacity-50"
      />
      <PageOrnament
        variant="kembangan-vine"
        rotate={16}
        parallax={40}
        className="bottom-2 -left-14 sm:-left-8 w-36 sm:w-52 lg:w-56 opacity-30 sm:opacity-45"
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <SectionDivider label="Bismillahirrahmanirrahim" className="mb-10" />

        {/* Unboxed Sacred Calligraphy Floating Directly Over Pendopo Background */}
        <p
          lang="ar"
          dir="rtl"
          className="font-arabic text-2xl sm:text-4xl leading-[2.2] text-gold-champagne tracking-normal editorial-shadow"
        >
          {WEDDING_DATA.verse.arabic}
        </p>

        <div className="my-8 h-[1px] w-48 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />

        <p className="font-serif italic text-base sm:text-xl text-ivory/95 leading-relaxed max-w-[56ch] mx-auto editorial-shadow">
          &ldquo;{WEDDING_DATA.verse.translation}&rdquo;
        </p>

        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold-primary font-medium editorial-shadow">
          — {WEDDING_DATA.verse.source} —
        </p>

        <OrganicSeparator className="my-10" />

        <p className="text-sm sm:text-[15px] text-ivory/80 leading-[1.85] max-w-[58ch] mx-auto editorial-shadow">
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh. Dengan memohon
          rahmat dan ridho Allah SWT, serta mengemban keluhuran adat budaya
          Nusantara, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk
          menghadiri hari bahagia pernikahan putra-putri kami.
        </p>
      </div>
    </section>
  );
}
