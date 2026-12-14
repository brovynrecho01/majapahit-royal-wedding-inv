"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Disc3, QrCode, VolumeX, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import type { AudioPlayerController } from "@/hooks/useAudioPlayer";
import type { RsvpRecord } from "./RsvpSection";
import { SuryaMajapahitIcon } from "./SuryaOrnament";
import { useToast } from "./ToastProvider";

const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TopControlsProps {
  visible: boolean;
  audio: AudioPlayerController;
  guestName: string;
  rsvpRecord: RsvpRecord | null;
}

export function TopControls({
  visible,
  audio,
  guestName,
  rsvpRecord,
}: TopControlsProps) {
  const { showToast } = useToast();
  const [showQrModal, setShowQrModal] = useState(false);

  const handleAudioToggle = async () => {
    await audio.toggle();
    if (!audio.isAvailable) {
      showToast(
        "Audio gamelan siap — letakkan kebo-giro.mp3 di /public/audio/"
      );
    }
  };

  const activeName = rsvpRecord?.name || guestName || "Tamu Undangan";
  const qrPayload = JSON.stringify({
    event: WEDDING_DATA.title,
    date: WEDDING_DATA.dateShort,
    guest: activeName,
    pax: rsvpRecord ? rsvpRecord.guests : 2,
    status: rsvpRecord ? rsvpRecord.status : "Hadir",
    code: `MJP-${activeName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 8) || "TAMU"}-2027`,
  });

  return (
    <>
      {/* Persistent Top-Right Utility Stack */}
      <div
        className={`fixed top-4 right-4 z-40 flex flex-col gap-2.5 transition-all duration-700 ease-wayang ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {/* 1. Spinning Golden Disc Audio Toggle */}
        <button
          type="button"
          onClick={handleAudioToggle}
          aria-label={audio.isPlaying ? "Bisukan musik gamelan" : "Putar musik gamelan"}
          title={audio.isPlaying ? "Matikan Audio" : "Putar Audio Gamelan"}
          className="relative w-11 h-11 rounded-full glass-majapahit border-gold-primary/45 shadow-gold-subtle flex items-center justify-center text-gold-champagne hover:border-gold-champagne transition-colors cursor-pointer"
        >
          {audio.isPlaying ? (
            <Disc3 className="w-5 h-5 text-gold-primary animate-spin-slow" />
          ) : (
            <VolumeX className="w-5 h-5 text-sand" />
          )}
          {audio.isPlaying && (
            <span
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold-primary border border-obsidian"
              aria-hidden="true"
            />
          )}
        </button>

        {/* 2. Guest QR Check-in Modal Button */}
        <button
          type="button"
          onClick={() => setShowQrModal(true)}
          aria-label="Buka QR Check-in Tamu"
          title="QR Check-in Tamu"
          className="w-11 h-11 rounded-full glass-majapahit border-gold-primary/45 shadow-gold-subtle flex items-center justify-center text-gold-champagne hover:border-gold-champagne hover:text-gold-primary transition-colors cursor-pointer"
        >
          <QrCode className="w-5 h-5" />
        </button>
      </div>

      {/* Global Guest QR Check-in Modal */}
      <AnimatePresence>
        {showQrModal && (
          <motion.div
            key="global-qr-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: WAYANG_EASE }}
            onClick={() => setShowQrModal(false)}
            className="fixed inset-0 z-[85] bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="QR Code Check-in Tamu"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.4, ease: WAYANG_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm glass-majapahit rounded-3xl p-6 sm:p-7 text-center shadow-gold-glow"
            >
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                aria-label="Tutup modal QR"
                className="absolute top-4 right-4 w-11 h-11 rounded-full btn-gold-outline flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <SuryaMajapahitIcon className="w-8 h-8 mx-auto mb-2" />
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne">
                Royal Guest Check-in
              </p>
              <h3 className="mt-1 font-display text-xl text-gold-foil">
                {WEDDING_DATA.shortNames}
              </h3>
              <p className="mt-0.5 text-xs text-sand">
                {WEDDING_DATA.dateDisplay}
              </p>

              <div className="my-5 inline-flex p-4 rounded-2xl bg-[#F5EFE6] border-2 border-gold-primary shadow-gold-glow">
                <QRCodeSVG
                  value={qrPayload}
                  size={180}
                  bgColor="#F5EFE6"
                  fgColor="#0F0D0B"
                  level="M"
                />
              </div>

              <p className="text-[11px] uppercase tracking-[0.2em] text-sand">
                Nama Tamu Undangan
              </p>
              <p className="mt-1 font-serif text-lg text-ivory font-semibold">
                {activeName}
              </p>
              {rsvpRecord && (
                <p className="mt-1 text-xs text-gold-champagne">
                  Status: {rsvpRecord.status}
                  {rsvpRecord.status === "Hadir"
                    ? ` · ${rsvpRecord.guests} Orang`
                    : ""}
                </p>
              )}
              <p className="mt-3 text-xs text-sand/85 leading-relaxed">
                Tunjukkan QR ini kepada petugas penyambut tamu di Pendopo Agung
                Kraton Majapahit.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
