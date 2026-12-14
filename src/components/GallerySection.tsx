"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { OrganicSeparator, SectionDivider } from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";

const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type GalleryFilter = "semua" | "prosesi" | "potret";

const FILTER_TABS: { id: GalleryFilter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "prosesi", label: "Prosesi Adat" },
  { id: "potret", label: "Potret & Pendopo" },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("semua");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items =
    filter === "semua"
      ? WEDDING_DATA.gallery
      : WEDDING_DATA.gallery.filter((item) => item.category === filter);

  const handleFilterChange = (next: GalleryFilter) => {
    setFilter(next);
    setActiveIndex(null);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const activePhoto = activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <section
      id="galeri"
      className="gsap-reveal relative px-5 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      <PageOrnament
        variant="kembangan-vine"
        rotate={-18}
        flipX
        parallax={30}
        className="top-12 -right-16 sm:-right-8 w-36 sm:w-48 lg:w-56 opacity-25 sm:opacity-45"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={4}
        parallax={26}
        className="bottom-14 -left-28 sm:-left-20 w-56 sm:w-80 opacity-25 sm:opacity-40"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionDivider label="Potret Abadi" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Galeri Majapahit
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[54ch] mx-auto leading-relaxed editorial-shadow">
          Rekam jejak prosesi sakral Akad Nikah, Panggih, Sungkeman, hingga
          keanggunan Pendopo Agung. Ketuk foto untuk melihat layar penuh.
        </p>

        {/* Minimal Unboxed Editorial Filter Tabs */}
        <div
          className="mt-8 flex items-center justify-center gap-6 sm:gap-8"
          role="tablist"
          aria-label="Filter kategori galeri"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(tab.id)}
                className={`relative min-h-[44px] py-2 text-xs uppercase tracking-[0.22em] transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-gold-champagne font-semibold"
                    : "text-sand hover:text-ivory"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="gallery-tab-underline"
                    transition={{ duration: 0.4, ease: WAYANG_EASE }}
                    className="absolute inset-x-0 bottom-1 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile-First 2-Column Grid expanding cleanly to 3-Column on Desktop */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5 items-stretch">
          {items.map((item, idx) => {
            const isLandscapeFeature =
              item.id === "g5" || item.id === "g6";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative w-full ${
                  isLandscapeFeature
                    ? "col-span-2 md:col-span-1 aspect-[16/10] md:aspect-[3/4]"
                    : "aspect-[3/4]"
                } ${
                  idx < 2 && !isLandscapeFeature
                    ? "rounded-t-full rounded-b-xl"
                    : "rounded-2xl"
                } overflow-hidden bg-obsidian/55 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne shadow-[0_14px_38px_rgba(0,0,0,0.6)] cursor-pointer`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover ${item.position} transition-transform duration-700 ease-wayang group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-obsidian/65 backdrop-blur-sm border border-gold-primary/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4 text-gold-champagne" />
                </div>
                <p className="absolute inset-x-3 bottom-3 font-serif text-xs sm:text-sm text-ivory leading-snug editorial-shadow">
                  {item.caption}
                </p>
              </button>
            );
          })}
        </div>

        <OrganicSeparator className="mt-16" />
      </div>

      {/* Full-Screen Dark Lightbox Modal (>= 44x44px tap targets) */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: WAYANG_EASE }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[85] bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.4, ease: WAYANG_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl glass-majapahit rounded-3xl p-3 sm:p-4 shadow-gold-glow"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Tutup galeri"
                className="absolute -top-3 -right-3 z-20 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-velvet border border-gold-primary/50 text-gold-champagne flex items-center justify-center hover:bg-gold-primary hover:text-obsidian transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative rounded-2xl overflow-hidden bg-obsidian max-h-[74dvh] flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="w-full h-full max-h-[74dvh] object-contain"
                />
              </div>

              <div className="mt-3 px-2 flex items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-sm sm:text-base text-ivory">
                    {activePhoto.caption}
                  </p>
                  <p className="text-[11px] text-sand">
                    {(activeIndex ?? 0) + 1} / {items.length}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto sebelumnya"
                    className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full btn-gold-outline flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Foto berikutnya"
                    className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full btn-gold-outline flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
