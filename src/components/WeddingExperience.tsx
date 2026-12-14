"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { ToastProvider } from "./ToastProvider";
import { OpeningGate } from "./OpeningGate";
import { HeroSection } from "./HeroSection";
import { QuoteSection } from "./QuoteSection";
import { CoupleSection } from "./CoupleSection";
import { EventSection } from "./EventSection";
import { LoveStorySection } from "./LoveStorySection";
import { GallerySection } from "./GallerySection";
import { RsvpSection, type RsvpRecord } from "./RsvpSection";
import { GiftSection } from "./GiftSection";
import { WishesSection } from "./WishesSection";
import { ClosingSection } from "./ClosingSection";
import { FloatingNav } from "./FloatingNav";
import { TopControls } from "./TopControls";
import { SuryaMajapahitIcon } from "./SuryaOrnament";

const AmbientCanvas = dynamic(
  () => import("./AmbientCanvas").then((mod) => mod.AmbientCanvas),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

export function WeddingExperience() {
  const searchParams = useSearchParams();
  const rawGuest = searchParams.get("to")?.trim();
  const guestName = rawGuest && rawGuest.length > 0 ? rawGuest : "Tamu Undangan";

  /**
   * Client hydration guard: prevents browser extensions (such as form autofill
   * injecting `fdprocessedid` attributes into SSR <button>/<input>/<select> nodes
   * before React hydrates) from triggering React hydration mismatch errors.
   */
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [rsvpRecord, setRsvpRecord] = useState<RsvpRecord | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const audio = useAudioPlayer();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Lock body scroll while Opening Gate doors are closed
  useEffect(() => {
    if (!isHydrated) return;
    if (!isOpened) {
      document.body.classList.add("gate-locked");
      window.scrollTo(0, 0);
    } else {
      document.body.classList.remove("gate-locked");
    }
    return () => {
      document.body.classList.remove("gate-locked");
    };
  }, [isOpened, isHydrated]);

  // GSAP smooth wayang scroll reveals once doors swing open
  useEffect(() => {
    if (!isHydrated || !isOpened || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-hero",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.11,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      const sections = gsap.utils.toArray<HTMLElement>(".gsap-reveal");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, mainRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 550);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isOpened, isHydrated]);

  const handleOpenInvitation = () => {
    void audio.playWithFadeIn();
    window.setTimeout(() => {
      setIsOpened(true);
    }, 1550);
  };

  if (!isHydrated) {
    return (
      <div
        style={{ backgroundColor: "#0F0D0B", color: "#F5EFE6" }}
        className="relative min-h-[100dvh] bg-[#0F0D0B] flex flex-col items-center justify-center gap-4 text-center px-6 overflow-hidden"
      >
        <div
          className="fixed inset-0 z-0 bg-cover bg-center opacity-35 pointer-events-none"
          style={{ backgroundImage: "url('/images/bg-gebyok.jpg')" }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/85 via-[#0F0D0B]/70 to-[#0F0D0B]/95" />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-4">
          <SuryaMajapahitIcon className="w-12 h-12 animate-spin-slow opacity-90" />
          <p className="font-display text-sm tracking-[0.3em] uppercase text-gold-champagne">
            Damarwulan &amp; Dewi Anjasmara
          </p>
        </div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <div
        style={{ backgroundColor: "#0F0D0B", color: "#F5EFE6" }}
        className="relative min-h-[100dvh] bg-[#0F0D0B] text-ivory overflow-x-clip"
      >
        {/* Persistent Full-Viewport Pendopo Agung Background Layer */}
        <div
          className="fixed inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('/images/bg-gebyok.jpg')" }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F0D0B]/85 via-[#0F0D0B]/70 to-[#0F0D0B]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(61,38,22,0.22)_0%,rgba(15,13,11,0.76)_85%)]" />
        </div>

        {/* WebGL Custom GLSL Blencong Oil-Lamp Shader + Gold Dust & Jasmine Particles */}
        <AmbientCanvas />

        {/* 00. Theatrical 3D Pendopo Door Swing + Massive Transparent Gunungan Cover */}
        <OpeningGate
          guestName={guestName}
          isOpen={isOpened}
          onOpen={handleOpenInvitation}
        />

        {/* Top-Right Persistent Utility Stack (Audio Disc + QR Modal) */}
        <TopControls
          visible={isOpened}
          audio={audio}
          guestName={guestName}
          rsvpRecord={rsvpRecord}
        />

        {/* Open, De-Boxified Editorial Invitation Flow */}
        <main
          ref={mainRef}
          className="relative z-10 w-full bg-transparent overflow-x-clip"
        >
          {/* 01. Hero & Live Countdown */}
          <HeroSection />

          {/* 02. Ayat & Pengantar */}
          <QuoteSection />

          {/* 03. Profil Mempelai */}
          <CoupleSection />

          {/* 04. Rangkaian Acara & 05. Live Streaming */}
          <EventSection />

          {/* 06. Kisah Cinta (Efek Kelir Scrollytelling) */}
          <LoveStorySection />

          {/* 07. Galeri & Lightbox */}
          <GallerySection />

          {/* 08. RSVP & QR Check-in */}
          <RsvpSection
            guestName={guestName}
            onRsvpChange={(record) => setRsvpRecord(record)}
          />

          {/* 09. Tanda Kasih (Amplop Digital & Daftar Kado) */}
          <GiftSection />

          {/* 10. Ucapan & Doa (Guestbook) */}
          <WishesSection guestName={guestName} />

          {/* 11. IG Story Template & Closing Footer */}
          <ClosingSection guestName={guestName} />
        </main>

        {/* Global Floating Bottom Pill Navigation */}
        <FloatingNav visible={isOpened} />
      </div>
    </ToastProvider>
  );
}
