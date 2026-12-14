"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { OrganicSeparator, SectionDivider } from "./SuryaOrnament";
import { CrossedGununganOrnament, PageOrnament } from "./SideOrnaments";

export function LoveStorySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const blencongTop = useTransform(scrollYProgress, [0, 1], ["4%", "92%"]);

  return (
    <section
      id="kisah"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      {/* Exclusive Diagonal Crossed Gunungan Kipas (Tancep Kayon) on Kelir Chapter */}
      <CrossedGununganOrnament className="top-1/2 -translate-y-1/2 -right-24 sm:-right-12 lg:-right-4 w-64 sm:w-80 lg:w-96 opacity-35 sm:opacity-55" />

      {/* Asymmetric Lung-lungan accents on left margin */}
      <PageOrnament
        variant="kembangan-vine"
        rotate={18}
        parallax={32}
        className="top-6 -left-14 sm:-left-8 w-36 sm:w-48 lg:w-56 opacity-30 sm:opacity-45"
      />
      <PageOrnament
        variant="kembangan-vine"
        rotate={-15}
        flipX
        parallax={26}
        className="bottom-10 -left-16 sm:-left-10 w-32 sm:w-44 opacity-25 sm:opacity-40"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <SectionDivider label="Efek Kelir Scrollytelling" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Kisah Cinta
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[54ch] mx-auto leading-relaxed editorial-shadow">
          Laksana lakon wayang di balik kelir yang diterangi cahaya blencong,
          setiap babak pertemuan kami terukir dalam keheningan doa.
        </p>

        {/* Unboxed Vertical Kelir Timeline with Amber Blencong Glow */}
        <div ref={containerRef} className="relative mt-14 pl-9 sm:pl-14">
          {/* Base dim thread */}
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/25 to-transparent"
            aria-hidden="true"
          />

          {/* Illuminated golden progress thread */}
          <motion.div
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-gold-champagne via-gold-primary to-amber-500/75 shadow-[0_0_16px_rgba(212,175,55,0.65)]"
            aria-hidden="true"
          />

          {/* Moving Warm Amber Blencong Lantern Beacon */}
          <motion.div
            style={{ top: blencongTop }}
            className="pointer-events-none absolute left-3 sm:left-5 -translate-x-1/2 -translate-y-1/2 z-10"
            aria-hidden="true"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(232,168,62,0.32)_0%,rgba(107,58,16,0.12)_48%,transparent_72%)] blur-lg" />
              <div className="w-6 h-6 rounded-full bg-obsidian/90 border border-gold-champagne flex items-center justify-center shadow-[0_0_20px_rgba(232,208,140,0.9)]">
                <Flame className="w-3.5 h-3.5 text-gold-champagne" />
              </div>
            </div>
          </motion.div>

          {/* 3 Free-Floating Poetic Chapters (Zero Boxes) */}
          <div className="space-y-12 sm:space-y-14">
            {WEDDING_DATA.loveStory.map((story, idx) => (
              <motion.article
                key={story.chapter}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative py-2"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[10px] uppercase tracking-[0.32em] text-gold-primary font-semibold editorial-shadow">
                    {story.chapter}
                  </span>
                  <span className="text-gold-primary/45">·</span>
                  <span className="text-xs tracking-[0.18em] uppercase text-gold-champagne/90 editorial-shadow">
                    {story.year} — {story.location}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-[26px] text-gold-foil editorial-shadow">
                  {story.title}
                </h3>

                <p className="mt-3 font-serif text-sm sm:text-base text-ivory/90 leading-[1.85] max-w-[58ch] editorial-shadow">
                  {story.excerpt}
                </p>

                {idx < WEDDING_DATA.loveStory.length - 1 && (
                  <div className="mt-10 h-[1px] w-full max-w-xs bg-gradient-to-r from-[#D4AF37]/40 via-[#D4AF37]/15 to-transparent" />
                )}
              </motion.article>
            ))}
          </div>
        </div>

        <OrganicSeparator className="mt-16" />
      </div>
    </section>
  );
}
