"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SuryaMajapahitIcon } from "./SuryaOrnament";

interface OpeningGateProps {
  guestName: string;
  isOpen: boolean;
  onOpen: () => void;
}

const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function OpeningGate({ guestName, isOpen, onOpen }: OpeningGateProps) {
  const [isSwinging, setIsSwinging] = useState(false);

  const handleOpenClick = () => {
    if (isSwinging) return;
    setIsSwinging(true);
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-gate"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: WAYANG_EASE },
          }}
          style={{ perspective: "1400px" }}
          className={`fixed inset-0 z-[80] overflow-hidden flex items-center justify-center ${
            isSwinging ? "pointer-events-none" : ""
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Gerbang Pendopo Agung Undangan Pernikahan Damarwulan & Dewi Anjasmara"
        >
          {/* 3D Door Stage */}
          <div
            className="absolute inset-0 flex"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Left Carved Gebyok Pendopo Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={isSwinging ? { rotateY: -105 } : { rotateY: 0 }}
              transition={{ duration: 1.6, ease: WAYANG_EASE }}
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              className="relative w-1/2 h-full overflow-hidden bg-obsidian shadow-[inset_-18px_0_40px_rgba(0,0,0,0.85)]"
            >
              <img
                src="/images/bg-gebyok.jpg"
                alt=""
                aria-hidden="true"
                className="w-[200%] max-w-none h-full object-cover object-left opacity-55"
              />
              {/* Realistic carved teak shading & inner vertical brass seam */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0D0B]/92 via-[#1A130D]/55 to-[#0F0D0B]/85" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/70 via-transparent to-[#0F0D0B]/90" />
              <img
                src="/images/ornaments/mega-mendung.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 -left-14 w-56 sm:w-72 rotate-[4deg] opacity-50 drop-shadow-[0_0_18px_rgba(212,175,55,0.45)] select-none"
              />
              <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37]/55 to-transparent" />
              <div className="absolute inset-y-0 right-[6px] w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent" />
            </motion.div>

            {/* Right Carved Gebyok Pendopo Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={isSwinging ? { rotateY: 105 } : { rotateY: 0 }}
              transition={{ duration: 1.6, ease: WAYANG_EASE }}
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              className="relative w-1/2 h-full overflow-hidden bg-obsidian shadow-[inset_18px_0_40px_rgba(0,0,0,0.85)]"
            >
              <img
                src="/images/bg-gebyok.jpg"
                alt=""
                aria-hidden="true"
                className="w-[200%] max-w-none h-full object-cover object-right -translate-x-1/2 opacity-55"
              />
              {/* Realistic carved teak shading & inner vertical brass seam */}
              <div className="absolute inset-0 bg-gradient-to-l from-[#0F0D0B]/92 via-[#1A130D]/55 to-[#0F0D0B]/85" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/70 via-transparent to-[#0F0D0B]/90" />
              <img
                src="/images/ornaments/mega-mendung.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-14 -right-14 w-52 sm:w-64 -scale-x-100 -rotate-[6deg] opacity-45 drop-shadow-[0_0_18px_rgba(212,175,55,0.45)] select-none"
              />
              <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#D4AF37]/55 to-transparent" />
              <div className="absolute inset-y-0 left-[6px] w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/20 to-transparent" />
            </motion.div>
          </div>

          {/* Warm Blencong Light Shaft behind center seam */}
          <motion.div
            animate={
              isSwinging
                ? { opacity: 0, scale: 1.5 }
                : { opacity: 0.9, scale: 1 }
            }
            transition={{ duration: 1.0, ease: WAYANG_EASE }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,175,55,0.22)_0%,rgba(107,58,16,0.12)_35%,transparent_68%)]"
            aria-hidden="true"
          />

          {/* Massive Center Gunungan & Unboxed Editorial Cover Content */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={
              isSwinging
                ? { opacity: 0, scale: 1.15, y: -30 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: isSwinging ? 0.7 : 1.0,
              ease: WAYANG_EASE,
            }}
            className="relative z-10 w-full max-w-[420px] px-6 py-6 flex flex-col items-center text-center"
          >
            {/* Top Subtle Monogram Crest */}
            <div className="flex items-center gap-2.5 mb-2">
              <SuryaMajapahitIcon className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-[0.36em] text-gold-champagne/90 font-medium editorial-shadow">
                The Royal Wedding Of
              </span>
              <SuryaMajapahitIcon className="w-5 h-5" />
            </div>

            {/* Massive Transparent Gunungan Floating over Door Seam */}
            <motion.div
              animate={
                isSwinging
                  ? { y: -12 }
                  : { y: [-6, 6, -6] }
              }
              transition={
                isSwinging
                  ? { duration: 0.7, ease: WAYANG_EASE }
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative w-[250px] sm:w-[320px] max-w-[280px] sm:max-w-[350px] aspect-[3/4] max-h-[42dvh] flex items-center justify-center my-1"
            >
              {/* Soft golden sacred halo behind Gunungan */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.32)_0%,rgba(107,58,16,0.1)_50%,transparent_75%)] blur-2xl"
                aria-hidden="true"
              />
              <img
                src="/images/ornament-gunungan.png"
                alt="Gunungan Wayang & Surya Majapahit"
                width={280}
                height={373}
                className="relative z-10 w-full h-full max-w-full max-h-full object-contain drop-shadow-[0_0_26px_rgba(212,175,55,0.55)] select-none"
              />
            </motion.div>

            {/* Couple Display Names */}
            <h1 className="font-display text-2xl sm:text-3xl tracking-wider text-gold-foil leading-tight editorial-shadow">
              <span className="block">Damarwulan</span>
              <span className="block font-serif italic text-lg sm:text-xl text-gold-champagne/90 my-0.5">
                &amp;
              </span>
              <span className="block">Dewi Anjasmara</span>
            </h1>

            <p className="mt-1.5 text-[11px] tracking-[0.3em] uppercase text-sand editorial-shadow">
              {WEDDING_DATA.dateShort} · {WEDDING_DATA.city}
            </p>

            {/* Unboxed Guest Salutation Framed by Gold Hairlines */}
            <div className="mt-5 w-full max-w-[300px] py-3 flex flex-col items-center">
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
              <p className="mt-3 text-[10px] tracking-[0.24em] uppercase text-sand editorial-shadow">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl text-ivory font-semibold tracking-wide break-words editorial-shadow">
                {guestName}
              </p>
              <div className="mt-3 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
            </div>

            {/* Primary Gold-Foil CTA */}
            <button
              type="button"
              onClick={handleOpenClick}
              className="mt-5 btn-gold-foil min-h-[48px] px-9 py-3 rounded-full inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm tracking-[0.16em] uppercase cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <MailOpen className="w-4 h-4" />
              <span>Buka Undangan</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
