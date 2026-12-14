"use client";

import React from "react";
import { Instagram } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import {
  OrganicSeparator,
  SectionDivider,
  SuryaMajapahitIcon,
} from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";

interface ProfileProps {
  roleLabel: string;
  fullName: string;
  order: string;
  father: string;
  mother: string;
  instagram: string;
  instagramUrl: string;
  bio: string;
  image: string;
}

function CouplePortrait({
  roleLabel,
  fullName,
  order,
  father,
  mother,
  instagram,
  instagramUrl,
  bio,
  image,
}: ProfileProps) {
  return (
    <article className="relative flex flex-col items-center text-center group px-2">
      <span className="text-[10px] uppercase tracking-[0.34em] text-gold-champagne/85 mb-5 editorial-shadow">
        {roleLabel}
      </span>

      {/* Soft-Feathered Royal Arch/Dome Portrait Frame (No Square Box) */}
      <div className="relative w-56 sm:w-64 aspect-[3/4] flex items-center justify-center">
        {/* Subtle Golden Outer Aura */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-[45%] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.28)_0%,rgba(107,58,16,0.1)_52%,transparent_75%)] blur-xl transition-opacity duration-700 group-hover:opacity-100 opacity-85"
          aria-hidden="true"
        />

        {/* Delicate Hairline Arch Ring */}
        <div className="relative w-full h-full rounded-t-full rounded-b-[32%] p-[2px] bg-gradient-to-b from-[#E8D08C]/65 via-[#D4AF37]/30 to-transparent">
          <div
            className="relative w-full h-full rounded-t-full rounded-b-[32%] overflow-hidden bg-obsidian/60"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
            }}
          >
            <img
              src={image}
              alt={fullName}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-wayang group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(15,13,11,0.72)_100%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Free-floating Editorial Name & Lineage */}
      <h3 className="mt-6 font-display text-2xl sm:text-[26px] text-gold-foil leading-snug editorial-shadow">
        {fullName}
      </h3>

      <div className="my-3 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />

      <p className="text-[11px] uppercase tracking-[0.24em] text-sand editorial-shadow">
        {order}
      </p>
      <p className="mt-1.5 font-serif text-sm sm:text-base text-ivory leading-relaxed editorial-shadow">
        Bapak {father}
        <span className="block text-gold-champagne/90 font-serif italic">&amp;</span>
        Ibu {mother}
      </p>

      <p className="mt-4 text-xs sm:text-sm text-ivory/75 italic font-serif leading-relaxed max-w-[32ch] editorial-shadow">
        &ldquo;{bio}&rdquo;
      </p>

      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 btn-gold-outline min-h-[44px] px-5 py-2 rounded-full inline-flex items-center gap-2 text-xs tracking-wider"
      >
        <Instagram className="w-3.5 h-3.5 text-gold-primary" />
        <span>{instagram}</span>
      </a>
    </article>
  );
}

export function CoupleSection() {
  return (
    <section
      id="mempelai"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      {/* Asymmetric Lung-lungan & cropped Mega Mendung accents */}
      <PageOrnament
        variant="kembangan-vine"
        rotate={-14}
        parallax={38}
        className="top-10 -left-16 sm:-left-10 w-40 sm:w-56 lg:w-64 opacity-30 sm:opacity-50"
      />
      <PageOrnament
        variant="kembangan-vine"
        rotate={20}
        flipX
        parallax={28}
        className="bottom-16 -right-14 sm:-right-8 w-36 sm:w-48 lg:w-56 opacity-30 sm:opacity-45"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={-3}
        parallax={24}
        className="bottom-4 -left-28 sm:-left-20 w-56 sm:w-72 opacity-25 sm:opacity-35"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <SectionDivider label="Sang Mempelai" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Damarwulan &amp; Dewi Anjasmara
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[52ch] mx-auto leading-relaxed editorial-shadow">
          Dua insan yang dipertemukan oleh takdir dalam keanggunan doa dan
          tradisi luhur Bumi Wilwatikta.
        </p>

        {/* Stacked on mobile, open side-by-side on desktop separated by hairline */}
        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-12 items-start">
          {/* Desktop vertical gold hairline */}
          <div
            className="hidden md:block pointer-events-none absolute left-1/2 top-8 bottom-8 w-[1px] -translate-x-1/2 gold-hairline-vertical"
            aria-hidden="true"
          />

          <CouplePortrait roleLabel="Mempelai Pria" {...WEDDING_DATA.groom} />

          {/* Mobile organic Surya divider */}
          <div
            className="flex md:hidden items-center justify-center gap-4 -my-4"
            aria-hidden="true"
          >
            <span className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
            <SuryaMajapahitIcon className="w-7 h-7 opacity-90" />
            <span className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
          </div>

          <CouplePortrait roleLabel="Mempelai Wanita" {...WEDDING_DATA.bride} />
        </div>

        <OrganicSeparator className="mt-16" />
      </div>
    </section>
  );
}
