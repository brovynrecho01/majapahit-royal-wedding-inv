"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, MessageSquareHeart, Send } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { SectionDivider } from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";
import { useToast } from "./ToastProvider";

interface WishEntry {
  id: string;
  name: string;
  attendance: "Hadir" | "Tidak Hadir";
  message: string;
  timestamp: string;
}

const WISHES_STORAGE_KEY = "majapahit_wishes_v1";
const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WishesSection({ guestName }: { guestName: string }) {
  const { showToast } = useToast();
  const [wishes, setWishes] = useState<WishEntry[]>(WEDDING_DATA.initialWishes);
  const [senderName, setSenderName] = useState(
    guestName && guestName !== "Tamu Undangan" ? guestName : ""
  );
  const [attendance, setAttendance] = useState<"Hadir" | "Tidak Hadir">("Hadir");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (guestName && guestName !== "Tamu Undangan" && !senderName) {
      setSenderName(guestName);
    }
  }, [guestName, senderName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMsg = message.trim();
    if (!cleanedMsg) return;

    const newWish: WishEntry = {
      id: `wish-${Date.now()}`,
      name: senderName.trim() || guestName || "Tamu Undangan",
      attendance,
      message: cleanedMsg,
      timestamp: "Baru saja",
    };

    const nextList = [newWish, ...wishes];
    setWishes(nextList);
    setMessage("");

    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore quota errors
    }

    showToast("Ucapan & doa restu Anda telah ditambahkan");
  };

  return (
    <section
      id="ucapan"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      <PageOrnament
        variant="kembangan-vine"
        rotate={-14}
        flipX
        parallax={30}
        className="top-14 -right-14 sm:-right-8 w-36 sm:w-48 opacity-25 sm:opacity-40"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={3}
        parallax={26}
        className="bottom-10 -left-28 sm:-left-20 w-56 sm:w-72 opacity-25 sm:opacity-40"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <SectionDivider label="Buku Tamu & Doa" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Ucapan &amp; Doa Restu
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[54ch] mx-auto leading-relaxed editorial-shadow">
          Untaian doa dan harapan tulus dari Bapak/Ibu/Saudara/i adalah berkah
          yang senantiasa kami simpan dalam hati.
        </p>

        {/* Unboxed Form with Minimal Glass Inputs */}
        <form onSubmit={handleSubmit} className="mt-12 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wish-name"
                className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow"
              >
                Nama Pengirim
              </label>
              <input
                id="wish-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Nama Anda atau Keluarga"
                className="w-full min-h-[48px] rounded-xl glass-majapahit px-4 py-2.5 text-sm text-ivory placeholder:text-sand/55 focus:outline-none focus:border-gold-primary transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="wish-status"
                className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow"
              >
                Status Kehadiran
              </label>
              <select
                id="wish-status"
                value={attendance}
                onChange={(e) =>
                  setAttendance(e.target.value as "Hadir" | "Tidak Hadir")
                }
                className="w-full min-h-[48px] rounded-xl glass-majapahit px-4 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold-primary transition-colors"
              >
                <option value="Hadir" className="bg-obsidian text-ivory">
                  InshaAllah Hadir
                </option>
                <option value="Tidak Hadir" className="bg-obsidian text-ivory">
                  Berhalangan Hadir
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="wish-message"
              className="block text-[11px] uppercase tracking-[0.22em] text-gold-champagne mb-2 editorial-shadow"
            >
              Untaian Doa &amp; Ucapan
            </label>
            <textarea
              id="wish-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan doa terbaik untuk Damarwulan & Dewi Anjasmara..."
              className="w-full rounded-xl glass-majapahit px-4 py-3 text-sm text-ivory placeholder:text-sand/55 focus:outline-none focus:border-gold-primary transition-colors resize-none"
            />
          </div>

          <div className="pt-1 flex justify-center sm:justify-start">
            <button
              type="submit"
              className="w-full sm:w-auto btn-gold-foil min-h-[46px] px-8 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-[0.14em] cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Ucapan</span>
            </button>
          </div>
        </form>

        {/* Editorial Scrollable Wish Ledger (Hairline-Separated, Zero Boxes) */}
        <div className="mt-14">
          <div className="flex items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold-champagne editorial-shadow">
              <MessageSquareHeart className="w-4 h-4 text-gold-primary" />
              <span>{wishes.length} Ucapan &amp; Doa</span>
            </div>
            <span className="text-[11px] text-sand">Terbaru di atas</span>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />

          <div className="mt-2 max-h-[440px] overflow-y-auto pr-2">
            <AnimatePresence initial={false}>
              {wishes.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: WAYANG_EASE }}
                  className="py-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-base text-gold-champagne font-semibold editorial-shadow">
                      {item.name}
                    </h3>

                    <span
                      className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] ${
                        item.attendance === "Hadir"
                          ? "text-gold-primary"
                          : "text-sand"
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {item.attendance}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-ivory/90 leading-relaxed max-w-[62ch] editorial-shadow">
                    {item.message}
                  </p>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-sand/75">
                    <Clock className="w-3 h-3" />
                    <span>{item.timestamp}</span>
                  </p>

                  {idx < wishes.length - 1 && (
                    <div className="mt-5 h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/30 via-[#D4AF37]/15 to-transparent" />
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
