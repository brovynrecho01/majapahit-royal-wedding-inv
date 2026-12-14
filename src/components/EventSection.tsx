"use client";

import React from "react";
import {
  Calendar,
  CalendarPlus,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Radio,
  Sparkles,
  Youtube,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { downloadIcsFile, getGoogleCalendarUrl } from "@/lib/calendar";
import { OrganicSeparator, SectionDivider } from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";
import { useToast } from "./ToastProvider";

export function EventSection() {
  const { showToast } = useToast();

  const handleDownloadIcs = (event: (typeof WEDDING_DATA.events)[number]) => {
    downloadIcsFile(
      {
        title: `${event.title} — ${WEDDING_DATA.shortNames}`,
        description: `${event.title} (${event.javaneseLabel}) Pernikahan ${WEDDING_DATA.title}. Dress code: ${event.dressCode}`,
        location: `${event.venue}, ${event.address}`,
        startISO: event.startISO,
        endISO: event.endISO,
      },
      `undangan-${event.id}-damarwulan-anjasmara.ics`
    );
    showToast(`Jadwal ${event.title} (.ics) berhasil diunduh`);
  };

  return (
    <section
      id="acara"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      {/* Staggered asymmetric Mega Mendung & mid-right Lung-lungan */}
      <PageOrnament
        variant="mega-mendung"
        rotate={5}
        parallax={34}
        className="top-8 -left-28 sm:-left-20 w-64 sm:w-96 opacity-30 sm:opacity-50"
      />
      <PageOrnament
        variant="kembangan-vine"
        rotate={-18}
        flipX
        parallax={30}
        className="top-1/2 -translate-y-1/2 -right-14 sm:-right-8 w-32 sm:w-48 opacity-25 sm:opacity-40"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={-3}
        flipX
        parallax={26}
        className="bottom-12 -right-24 sm:-right-16 w-56 sm:w-80 opacity-30 sm:opacity-45"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* 04. Rangkaian Acara — Unboxed Editorial Layout */}
        <SectionDivider label="Rangkaian Acara" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Waktu &amp; Tempat
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[54ch] mx-auto leading-relaxed editorial-shadow">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-12">
          {/* Desktop vertical gold hairline */}
          <div
            className="hidden md:block pointer-events-none absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 gold-hairline-vertical"
            aria-hidden="true"
          />

          {WEDDING_DATA.events.map((ev, idx) => {
            const gcalUrl = getGoogleCalendarUrl({
              title: `${ev.title} — ${WEDDING_DATA.shortNames}`,
              description: `${ev.title} Pernikahan ${WEDDING_DATA.title}. ${ev.dressCode}`,
              location: `${ev.venue}, ${ev.address}`,
              startISO: ev.startISO,
              endISO: ev.endISO,
            });

            return (
              <React.Fragment key={ev.id}>
                {idx === 1 && (
                  <OrganicSeparator className="md:hidden -my-6" />
                )}

                <article className="flex flex-col items-center text-center justify-between px-1">
                  <div className="flex flex-col items-center">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-champagne/90 editorial-shadow">
                      <Sparkles className="w-3 h-3 text-gold-primary" />
                      {ev.javaneseLabel}
                    </span>

                    <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] text-gold-foil editorial-shadow">
                      {ev.title}
                    </h3>

                    <div className="my-5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />

                    <div className="space-y-4 text-sm editorial-shadow">
                      <div className="flex flex-col items-center gap-1">
                        <Calendar className="w-4 h-4 text-gold-primary mb-0.5" />
                        <span className="font-serif text-base sm:text-lg text-ivory font-semibold">
                          {ev.date}
                        </span>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-gold-champagne">
                        <Clock className="w-4 h-4 text-gold-primary shrink-0" />
                        <span className="tracking-wide">{ev.time}</span>
                      </div>

                      <div className="flex flex-col items-center gap-1 max-w-[34ch]">
                        <MapPin className="w-4 h-4 text-gold-primary mb-0.5" />
                        <p className="text-ivory font-medium">{ev.venue}</p>
                        <p className="text-xs text-sand leading-relaxed">
                          {ev.address}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-[11px] text-sand/90 italic font-serif max-w-[34ch] editorial-shadow">
                      <span className="text-gold-champagne not-italic font-sans uppercase tracking-[0.18em] text-[10px]">
                        Busana:{" "}
                      </span>
                      {ev.dressCode}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 w-full max-w-[290px] flex flex-col gap-2.5">
                    <a
                      href={ev.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-foil min-h-[44px] px-5 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em]"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Navigasi Map</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDownloadIcs(ev)}
                        className="btn-gold-outline min-h-[44px] px-3 py-2 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] font-medium cursor-pointer"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                        <span>Simpan .ICS</span>
                      </button>
                      <a
                        href={gcalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-outline min-h-[44px] px-3 py-2 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] font-medium"
                      >
                        <Calendar className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                        <span>Google Cal</span>
                      </a>
                    </div>
                  </div>
                </article>
              </React.Fragment>
            );
          })}
        </div>

        {/* Organic Separator into Live Streaming */}
        <OrganicSeparator className="my-16" />

        {/* 05. Live Streaming — Open Atmospheric Block */}
        <div
          id="livestream"
          className="text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-champagne opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-primary" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.32em] text-gold-champagne font-semibold editorial-shadow">
              Siaran Langsung · Live Streaming
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl sm:text-3xl text-gold-foil editorial-shadow">
            Saksikan Secara Virtual
          </h3>

          <p className="mt-3 text-xs sm:text-sm text-ivory/80 leading-relaxed max-w-[54ch] editorial-shadow">
            {WEDDING_DATA.livestream.description}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 text-xs text-gold-champagne font-medium editorial-shadow">
            <Radio className="w-3.5 h-3.5 text-gold-primary" />
            <span>
              {WEDDING_DATA.livestream.date} · {WEDDING_DATA.livestream.time}
            </span>
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
            <a
              href={WEDDING_DATA.livestream.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-foil min-h-[44px] w-full sm:w-auto px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em]"
            >
              <Youtube className="w-4 h-4" />
              <span>YouTube Live</span>
            </a>
            <a
              href={WEDDING_DATA.livestream.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline min-h-[44px] w-full sm:w-auto px-7 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em]"
            >
              <Instagram className="w-4 h-4 text-gold-primary" />
              <span>Instagram Live</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
