"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export type OrnamentVariant = "mega-mendung" | "kembangan-vine" | "wayang-gunungan";

const ORNAMENT_SRC: Record<OrnamentVariant, string> = {
  "mega-mendung": "/images/ornaments/mega-mendung.png",
  "kembangan-vine": "/images/ornaments/kembangan-vine.png",
  "wayang-gunungan": "/images/ornaments/wayang-gunungan-side.png",
};

interface PageOrnamentProps {
  variant: OrnamentVariant;
  /** Positioning, sizing, opacity, and tilt classes */
  className?: string;
  /** Optional subtle vertical parallax travel distance in px (default 36) */
  parallax?: number;
  /** Optional horizontal mirror flip */
  flipX?: boolean;
  /** Optional rotation in degrees */
  rotate?: number;
}

/**
 * Asymmetric, page-scoped gold-foil ornament anchored to a specific section
 * (never symmetrically mirrored across the whole viewport).
 * Uses true alpha-channel transparent PNG cutouts with subtle parallax drift.
 */
export function PageOrnament({
  variant,
  className = "",
  parallax = 36,
  flipX = false,
  rotate = 0,
}: PageOrnamentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none z-0 ${className}`}
    >
      <motion.img
        src={ORNAMENT_SRC[variant]}
        alt=""
        style={{
          y,
          rotate,
          scaleX: flipX ? -1 : 1,
        }}
        className="w-full h-auto object-contain drop-shadow-[0_0_18px_rgba(212,175,55,0.4)]"
      />
    </div>
  );
}

/**
 * Signature Diagonal Crossed Gunungan Kipas (Tancep Kayon) ornament
 * placed exclusively on the Kisah Cinta (Efek Kelir) scrollytelling chapter.
 */
export function CrossedGununganOrnament({
  className = "",
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yFront = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const yBack = useTransform(scrollYProgress, [0, 1], [-24, 36]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none z-0 ${className}`}
    >
      <div className="relative w-full h-full">
        {/* Back crossed shadow gunungan tilted counter-clockwise */}
        <motion.img
          src="/images/ornaments/wayang-gunungan-side.png"
          alt=""
          style={{ y: yBack, rotate: 20, scaleX: -1 }}
          className="absolute inset-0 w-full h-auto object-contain opacity-40 drop-shadow-[0_0_16px_rgba(212,175,55,0.3)]"
        />
        {/* Primary tilted gunungan kipas crossing diagonally */}
        <motion.img
          src="/images/ornaments/wayang-gunungan-side.png"
          alt=""
          style={{ y: yFront, rotate: -24 }}
          className="relative w-full h-auto object-contain opacity-90 drop-shadow-[0_0_24px_rgba(212,175,55,0.48)]"
        />
      </div>
    </div>
  );
}
