"use client";

import React from "react";

export function SuryaMajapahitIcon({
  className = "w-10 h-10",
}: {
  className?: string;
}) {
  return (
    <svg
      width={48}
      height={48}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`max-w-[260px] sm:max-w-[340px] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="suryaGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88A22" />
          <stop offset="50%" stopColor="#F5E2A8" />
          <stop offset="100%" stopColor="#C59B27" />
        </linearGradient>
      </defs>
      {/* 8 Major Rays */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 4 L66 30 L60 36 L54 30 Z"
            fill="url(#suryaGold)"
            opacity="0.95"
          />
          <path
            d="M60 12 L62.5 29 L60 32 L57.5 29 Z"
            fill="#0F0D0B"
            opacity="0.28"
          />
        </g>
      ))}
      {/* 8 Minor Rays */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 60 60)`}>
          <path
            d="M60 17 L63.5 34 L60 38 L56.5 34 Z"
            fill="url(#suryaGold)"
            opacity="0.6"
          />
        </g>
      ))}
      {/* Concentric Sacred Rings */}
      <circle
        cx="60"
        cy="60"
        r="24"
        stroke="url(#suryaGold)"
        strokeWidth="1.6"
        fill="#181410"
      />
      <circle
        cx="60"
        cy="60"
        r="19"
        stroke="url(#suryaGold)"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
        opacity="0.8"
      />
      <circle
        cx="60"
        cy="60"
        r="12"
        stroke="url(#suryaGold)"
        strokeWidth="1.4"
        fill="rgba(212, 175, 55, 0.14)"
      />
      <circle cx="60" cy="60" r="5" fill="url(#suryaGold)" />
    </svg>
  );
}

/**
 * Delicate horizontal Javanese lung-lungan / Majapahit filigree ornament
 * used to separate sections organically without CSS boxes.
 */
export function JavaneseFiligree({
  className = "w-44 h-6",
}: {
  className?: string;
}) {
  return (
    <svg
      width={220}
      height={28}
      viewBox="0 0 240 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`max-w-[260px] sm:max-w-[340px] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="filigreeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="25%" stopColor="#D4AF37" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#F5E2A8" stopOpacity="1" />
          <stop offset="75%" stopColor="#D4AF37" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M4 16 H92 M148 16 H236"
        stroke="url(#filigreeGrad)"
        strokeWidth="0.9"
      />
      {/* Left floral scroll */}
      <path
        d="M92 16 C97 10, 105 9, 111 16 C105 23, 97 22, 92 16 Z"
        stroke="url(#filigreeGrad)"
        strokeWidth="1"
        fill="rgba(212,175,55,0.12)"
      />
      {/* Right floral scroll */}
      <path
        d="M148 16 C143 10, 135 9, 129 16 C135 23, 143 22, 148 16 Z"
        stroke="url(#filigreeGrad)"
        strokeWidth="1"
        fill="rgba(212,175,55,0.12)"
      />
      {/* Center Majapahit diamond lotus */}
      <path
        d="M120 4 L128 16 L120 28 L112 16 Z"
        stroke="#E8D08C"
        strokeWidth="1.1"
        fill="rgba(212,175,55,0.22)"
      />
      <circle cx="120" cy="16" r="2.6" fill="#F5E2A8" />
      <circle cx="82" cy="16" r="1.4" fill="#D4AF37" opacity="0.7" />
      <circle cx="158" cy="16" r="1.4" fill="#D4AF37" opacity="0.7" />
    </svg>
  );
}

export function SectionDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center gap-2.5 ${className}`}>
      <div className="flex items-center justify-center w-full max-w-[300px] gap-3">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
        <SuryaMajapahitIcon className="w-7 h-7 shrink-0 opacity-90" />
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      </div>
      {label && (
        <span className="text-[10px] uppercase tracking-[0.34em] text-gold-champagne/85 font-medium editorial-shadow">
          {label}
        </span>
      )}
    </div>
  );
}

export function OrganicSeparator({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center py-2 ${className}`}
      aria-hidden="true"
    >
      <JavaneseFiligree className="w-56 sm:w-64 h-7 opacity-85" />
    </div>
  );
}
