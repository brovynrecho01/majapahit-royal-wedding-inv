"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckCircle2,
  QrCode,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { OrganicSeparator, SectionDivider } from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";
import { useToast } from "./ToastProvider";

export interface RsvpRecord {
  name: string;
  guests: number;
  status: "Hadir" | "Tidak Hadir";
  submittedAt: string;
}

const STORAGE_KEY = "majapahit_rsvp_v1";

interface RsvpSectionProps {
  guestName: string;
  onRsvpChange?: (record: RsvpRecord) => void;
}

export function RsvpSection({ guestName, onRsvpChange }: RsvpSectionProps) {
  const { showToast } = useToast();
  const [name, setName] = useState(
    guestName && guestName !== "Tamu Undangan" ? guestName : ""
  );
  const [guests, setGuests] = useState(2);
  const [status, setStatus] = useState<"Hadir" | "Tidak Hadir">("Hadir");
  const [savedRecord, setSavedRecord] = useState<RsvpRecord | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RsvpRecord;
        setSavedRecord(parsed);
        setName(parsed.name);
        setGuests(parsed.guests);
        setStatus(parsed.status);
        onRsvpChange?.(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!savedRecord && guestName && guestName !== "Tamu Undangan") {
      setName(guestName);
    }
  }, [guestName, savedRecord]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = name.trim() || guestName || "Tamu Undangan";
    const record: RsvpRecord = {
      name: cleanedName,
      guests: status === "Hadir" ? guests : 0,
      status,
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    setSavedRecord(record);
    onRsvpChange?.(record);
    showToast(
      status === "Hadir"
        ? `Konfirmasi kehadiran untuk ${cleanedName} (${guests} tamu) tersimpan`
        : `Terima kasih atas konfirmasinya, ${cleanedName}`
    );
  };

  const displayGuest =
    savedRecord?.name || name.trim() || guestName || "Tamu Undangan";
  const qrPayload = JSON.stringify({
    event: WEDDING_DATA.title,
    date: WEDDING_DATA.dateShort,
    guest: displayGuest,
    pax: savedRecord ? savedRecord.guests : guests,
    status: savedRecord ? savedRecord.status : status,
    code: `MJP-${displayGuest
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 8) || "TAMU"}-2027`,
  });

  return (
    <section
      id="rsvp"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      <PageOrnament
        variant="kembangan-vine"
        rotate={15}
        flipX
        parallax={28}
        className="top-10 -right-14 sm:-right-8 w-32 sm:w-44 opacity-25 sm:opacity-40"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={-4}
        parallax={26}
        className="bottom-4 -left-24 sm:-left-16 w-60 sm:w-80 opacity-30 sm:opacity-45"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <SectionDivider label="Konfirmasi Kehadiran" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          RSVP &amp; QR Check-in
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[54ch] mx-auto leading-relaxed editorial-shadow">
          Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengonfirmasi kehadiran guna
          kelancaran penyambutan di Pendopo Agung.
        </p>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 items-center">
          {/* Desktop vertical hairline separator */}
          <div
            className="hidden md:block pointer-events-none absolute left-[58.33%] top-4 bottom-4 w-[1px] gold-hairline-vertical"
            aria-hidden="true"
          />

          {/* Minimal Glass Inputs (Unboxed Section Layout) */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 flex flex-col gap-5 md:pr-4"
          >
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow"
              >
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full min-h-[48px] rounded-xl glass-majapahit px-4 py-2.5 text-sm text-ivory placeholder:text-sand/55 focus:outline-none focus:border-gold-primary transition-colors"
              />
            </div>

            <div>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow">
                Konfirmasi Kehadiran
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStatus("Hadir")}
                  className={`min-h-[46px] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                    status === "Hadir"
                      ? "bg-gold-primary/20 border border-gold-primary text-gold-champagne shadow-gold-subtle"
                      : "glass-majapahit text-sand hover:border-gold-primary/45"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Hadir</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStatus("Tidak Hadir")}
                  className={`min-h-[46px] rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                    status === "Tidak Hadir"
                      ? "bg-gold-primary/20 border border-gold-primary text-gold-champagne shadow-gold-subtle"
                      : "glass-majapahit text-sand hover:border-gold-primary/45"
                  }`}
                >
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Tidak Hadir</span>
                </button>
              </div>
            </div>

            {status === "Hadir" && (
              <div>
                <span className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow">
                  Jumlah Tamu
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setGuests(count)}
                      className={`flex-1 min-h-[44px] rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                        guests === count
                          ? "bg-gold-primary/25 border border-gold-primary text-gold-champagne"
                          : "glass-majapahit text-sand hover:border-gold-primary/45"
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="w-full btn-gold-foil min-h-[48px] px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-[0.14em] cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>
                  {savedRecord ? "Perbarui Konfirmasi" : "Kirim Konfirmasi RSVP"}
                </span>
              </button>

              {savedRecord && (
                <p className="mt-3 text-center text-xs text-gold-champagne/95 editorial-shadow">
                  Tersimpan: <strong>{savedRecord.name}</strong> ·{" "}
                  {savedRecord.status}
                  {savedRecord.status === "Hadir"
                    ? ` (${savedRecord.guests} orang)`
                    : ""}
                </p>
              )}
            </div>
          </form>

          {/* Open Royal Guest QR Pass */}
          <div className="md:col-span-5 flex flex-col items-center text-center md:pl-4">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold-champagne editorial-shadow">
              <QrCode className="w-3.5 h-3.5 text-gold-primary" />
              <span>Royal Guest Pass</span>
            </div>

            <div className="my-5 p-3.5 rounded-2xl bg-[#F5EFE6] border-2 border-gold-primary shadow-gold-glow">
              <QRCodeSVG
                value={qrPayload}
                size={162}
                bgColor="#F5EFE6"
                fgColor="#0F0D0B"
                level="M"
              />
            </div>

            <p className="text-[10px] uppercase tracking-[0.24em] text-sand editorial-shadow">
              Akses Tamu
            </p>
            <p className="mt-1 font-serif text-lg text-ivory font-semibold break-words editorial-shadow">
              {displayGuest}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold-champagne editorial-shadow">
              <Users className="w-3.5 h-3.5 text-gold-primary" />
              <span>
                {savedRecord
                  ? savedRecord.status === "Hadir"
                    ? `Hadir · ${savedRecord.guests} Tamu`
                    : "Tidak Hadir"
                  : `Estimasi · ${guests} Tamu`}
              </span>
            </div>
            <p className="mt-3 text-xs text-sand/85 leading-relaxed max-w-[30ch] editorial-shadow">
              Tunjukkan QR Code ini di meja penerima tamu untuk check-in yang
              cepat.
            </p>
          </div>
        </div>

        <OrganicSeparator className="mt-16" />
      </div>
    </section>
  );
}
