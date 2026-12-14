"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Instagram, Sparkles, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import {
  OrganicSeparator,
  SectionDivider,
  SuryaMajapahitIcon,
} from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";
import { useToast } from "./ToastProvider";

const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ClosingSection({ guestName }: { guestName: string }) {
  const { showToast } = useToast();
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadStory = async () => {
    setIsExporting(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.fillStyle = "#0F0D0B";
      ctx.fillRect(0, 0, 1080, 1920);

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.crossOrigin = "anonymous";
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = "/images/hero-couple.jpg";
      });

      const targetW = 1080;
      const targetH = 1360;
      const scale = Math.max(targetW / img.width, targetH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (targetW - drawW) / 2;
      const dy = (targetH - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);

      const grad = ctx.createLinearGradient(0, 680, 0, 1920);
      grad.addColorStop(0, "rgba(15,13,11,0)");
      grad.addColorStop(0.45, "rgba(15,13,11,0.86)");
      grad.addColorStop(0.7, "#0F0D0B");
      grad.addColorStop(1, "#0F0D0B");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 680, 1080, 1240);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.55)";
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 984, 1824);
      ctx.strokeStyle = "rgba(212, 175, 55, 0.22)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(66, 66, 948, 1788);

      ctx.textAlign = "center";

      ctx.fillStyle = "#E8D08C";
      ctx.font = "600 26px serif";
      ctx.fillText("THE ROYAL MAJAPAHIT WEDDING", 540, 1265);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "700 72px serif";
      ctx.fillText("Damarwulan", 540, 1375);

      ctx.fillStyle = "#E8D08C";
      ctx.font = "italic 48px serif";
      ctx.fillText("&", 540, 1445);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "700 72px serif";
      ctx.fillText("Dewi Anjasmara", 540, 1525);

      ctx.fillStyle = "#F5EFE6";
      ctx.font = "400 32px sans-serif";
      ctx.fillText(WEDDING_DATA.dateDisplay, 540, 1610);

      ctx.fillStyle = "#B8ACA0";
      ctx.font = "400 26px sans-serif";
      ctx.fillText("Pendopo Agung Kraton Majapahit · Trowulan", 540, 1660);

      ctx.fillStyle = "rgba(212,175,55,0.45)";
      ctx.fillRect(340, 1705, 400, 2);

      ctx.fillStyle = "#E8D08C";
      ctx.font = "italic 30px serif";
      ctx.fillText(`Turut Berbahagia · ${guestName}`, 540, 1765);

      ctx.fillStyle = "#B8ACA0";
      ctx.font = "500 24px sans-serif";
      ctx.fillText(WEDDING_DATA.hashtag, 540, 1820);

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "ig-story-damarwulan-anjasmara.png";
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast("Kartu IG Story (9:16) berhasil diunduh");
    } catch {
      showToast("Gagal membuat gambar IG Story, silakan coba lagi");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <footer className="gsap-reveal relative px-6 sm:px-10 pt-20 pb-36 overflow-x-clip">
      <PageOrnament
        variant="mega-mendung"
        rotate={3}
        flipX
        parallax={24}
        className="top-10 -right-24 sm:-right-16 w-60 sm:w-80 opacity-30 sm:opacity-45"
      />
      <PageOrnament
        variant="kembangan-vine"
        rotate={-16}
        parallax={34}
        className="bottom-16 -left-14 sm:-left-6 w-36 sm:w-52 lg:w-56 opacity-30 sm:opacity-45"
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* 11A. Unboxed IG Story Template Callout */}
        <OrganicSeparator className="mb-12" />

        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.32em] text-gold-champagne editorial-shadow">
          <Sparkles className="w-3.5 h-3.5 text-gold-primary" />
          Bagikan Kebahagiaan
        </span>

        <h2 className="mt-2.5 font-display text-2xl sm:text-3xl text-gold-foil editorial-shadow">
          Template Instagram Story
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-ivory/80 max-w-[50ch] mx-auto leading-relaxed editorial-shadow">
          Abadikan kehadiran dan doa restu Anda dengan kartu eksklusif format
          9:16 bertema Royal Majapahit dan sertakan tagar{" "}
          <span className="text-gold-champagne font-medium">
            {WEDDING_DATA.hashtag}
          </span>
          .
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowStoryModal(true)}
            className="btn-gold-foil min-h-[46px] px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] w-full sm:w-auto cursor-pointer"
          >
            <Instagram className="w-4 h-4" />
            <span>Pratinjau IG Story (9:16)</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadStory}
            disabled={isExporting}
            className="btn-gold-outline min-h-[46px] px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] w-full sm:w-auto cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-gold-primary" />
            <span>{isExporting ? "Menyiapkan..." : "Unduh PNG 9:16"}</span>
          </button>
        </div>

        {/* 11B. Warm Atmospheric Closing Note & Surya Majapahit Footer */}
        <div className="mt-20 flex flex-col items-center">
          <SectionDivider label="Matur Nuwun" className="mb-8" />

          <p className="font-serif italic text-base sm:text-lg text-ivory/90 leading-relaxed max-w-[54ch] editorial-shadow">
            Merupakan kebahagiaan dan kehormatan yang tiada terkira bagi kami
            apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            Atas perhatian dan kehadirannya, kami haturkan terima kasih.
          </p>

          <p className="mt-6 text-xs uppercase tracking-[0.26em] text-sand editorial-shadow">
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>

          <p className="mt-7 font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
            Damarwulan &amp; Dewi Anjasmara
          </p>

          <p className="mt-2.5 text-xs text-sand editorial-shadow">
            Keluarga Besar K.R.T. Hadiwijaya Kusuma &amp; K.R.M.T. Patih
            Logender
          </p>

          <div className="mt-10 h-[1px] w-40 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

          <div className="mt-8 flex flex-col items-center gap-2.5 opacity-85">
            <SuryaMajapahitIcon className="w-11 h-11" />
            <span className="text-[10px] uppercase tracking-[0.34em] text-sand">
              Royal Majapahit Heritage · 2027
            </span>
          </div>
        </div>
      </div>

      {/* 9:16 IG Story Interactive Preview Modal */}
      <AnimatePresence>
        {showStoryModal && (
          <motion.div
            key="ig-story-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: WAYANG_EASE }}
            onClick={() => setShowStoryModal(false)}
            className="fixed inset-0 z-[85] bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Kartu IG Story 9:16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.4, ease: WAYANG_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center gap-4 max-h-[92dvh]"
            >
              <button
                type="button"
                onClick={() => setShowStoryModal(false)}
                aria-label="Tutup pratinjau IG Story"
                className="absolute -top-3 -right-3 z-20 w-11 h-11 rounded-full bg-velvet border border-gold-primary/50 text-gold-champagne flex items-center justify-center hover:bg-gold-primary hover:text-obsidian transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* 9:16 Story Card Preview */}
              <div className="relative h-[68dvh] max-h-[600px] aspect-[9/16] rounded-3xl overflow-hidden border border-gold-primary/50 bg-obsidian shadow-gold-glow flex flex-col justify-end text-center p-5">
                <img
                  src="/images/hero-couple.jpg"
                  alt="Preview IG Story Damarwulan & Dewi Anjasmara"
                  className="absolute inset-0 w-full h-[74%] object-cover object-[50%_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 via-40% to-transparent" />
                <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold-primary/40" />

                <div className="relative z-10 pb-2">
                  <SuryaMajapahitIcon className="w-7 h-7 mx-auto mb-2" />
                  <p className="text-[9px] uppercase tracking-[0.28em] text-gold-champagne">
                    The Royal Majapahit Wedding
                  </p>
                  <h3 className="mt-1 font-display text-xl text-gold-foil leading-tight">
                    Damarwulan &amp; Anjasmara
                  </h3>
                  <p className="mt-1 text-[11px] text-ivory/90">
                    {WEDDING_DATA.dateDisplay}
                  </p>
                  <p className="mt-0.5 text-[10px] text-sand">
                    Pendopo Agung Trowulan
                  </p>
                  <div className="my-2.5 h-[1px] w-20 mx-auto gold-hairline" />
                  <p className="font-serif italic text-xs text-gold-champagne">
                    Turut Berbahagia · {guestName}
                  </p>
                  <p className="mt-1 text-[10px] text-sand">
                    {WEDDING_DATA.hashtag}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadStory}
                disabled={isExporting}
                className="btn-gold-foil min-h-[46px] px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>
                  {isExporting
                    ? "Menyiapkan File..."
                    : "Unduh Kartu IG Story (1080×1920)"}
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
