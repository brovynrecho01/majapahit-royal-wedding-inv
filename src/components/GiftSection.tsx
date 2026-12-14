"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  CreditCard,
  Gift,
  MapPin,
  QrCode,
  X,
} from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import {
  OrganicSeparator,
  SectionDivider,
  SuryaMajapahitIcon,
} from "./SuryaOrnament";
import { PageOrnament } from "./SideOrnaments";
import { useToast } from "./ToastProvider";

const WAYANG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function GiftSection() {
  const { showToast } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showRegistryModal, setShowRegistryModal] = useState(false);

  const copyText = async (id: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      showToast(`${label} berhasil disalin ke clipboard`);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      showToast(`Salin manual: ${value}`);
    }
  };

  return (
    <section
      id="hadiah"
      className="gsap-reveal relative px-6 sm:px-10 py-20 sm:py-28 overflow-x-clip"
    >
      <PageOrnament
        variant="kembangan-vine"
        rotate={12}
        parallax={30}
        className="top-10 -left-14 sm:-left-8 w-36 sm:w-48 lg:w-56 opacity-25 sm:opacity-45"
      />
      <PageOrnament
        variant="mega-mendung"
        rotate={-5}
        flipX
        parallax={24}
        className="bottom-8 -right-24 sm:-right-16 w-56 sm:w-72 opacity-25 sm:opacity-40"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <SectionDivider label="Tanda Kasih" className="mb-4" />
        <h2 className="text-center font-display text-2xl sm:text-4xl text-gold-foil tracking-wide editorial-shadow">
          Amplop Digital
        </h2>
        <p className="mt-3 text-center text-xs sm:text-sm text-sand max-w-[56ch] mx-auto leading-relaxed editorial-shadow">
          Doa restu Bapak/Ibu/Saudara/i merupakan karunia terindah bagi kami.
          Namun apabila berkenan memberikan tanda kasih, dapat disalurkan secara
          cashless melalui kanal berikut.
        </p>

        {/* Functional Exception: Dark Metallic Bank Cards (BCA & BRI) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {WEDDING_DATA.banks.map((bank) => {
            const isCopied = copiedId === bank.id;
            return (
              <div
                key={bank.id}
                className={`relative rounded-2xl p-6 bg-gradient-to-br ${bank.accent} border border-gold-primary/35 shadow-gold-subtle overflow-hidden flex flex-col justify-between min-h-[206px]`}
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gold-primary/15 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne/80">
                      Transfer Bank
                    </span>
                    <h3 className="font-display text-lg text-gold-foil mt-0.5">
                      {bank.shortName}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gold-primary/15 border border-gold-primary/35 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-gold-champagne" />
                  </div>
                </div>

                <div className="relative z-10 my-5">
                  <p className="text-[11px] text-sand">{bank.bankName}</p>
                  <p className="mt-1 font-mono text-lg sm:text-xl tracking-widest text-ivory font-semibold">
                    {bank.accountNumber}
                  </p>
                  <p className="mt-1 text-xs text-gold-champagne/90">
                    a.n. {bank.holder}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      bank.id,
                      bank.rawNumber,
                      `Nomor rekening ${bank.shortName}`
                    )
                  }
                  className="relative z-10 btn-gold-outline min-h-[44px] w-full px-4 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-gold-primary" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold-primary" />
                      <span>Salin Nomor Rekening</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Unboxed QRIS & Daftar Kado */}
        <div className="mt-12 pt-10 relative">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

          <div className="flex flex-col sm:flex-row items-center gap-7">
            <div className="shrink-0 p-3 rounded-2xl bg-[#F5EFE6] border-2 border-gold-primary shadow-gold-glow">
              <QRCodeSVG
                value="00020101021126610016ID.CO.MAJAPAHIT.WWW011893600014000020270215DAMARWULAN-ANJAS5204581253033605802ID5921DAMARWULAN ANJASMARA6009MOJOKERTO6304A9F2"
                size={128}
                bgColor="#F5EFE6"
                fgColor="#0F0D0B"
                level="M"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-gold-champagne editorial-shadow">
                <QrCode className="w-3.5 h-3.5 text-gold-primary" />
                QRIS Nasional · Semua Bank &amp; E-Wallet
              </span>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl text-gold-foil editorial-shadow">
                Pindai QRIS atau Kirim Kado
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-ivory/80 leading-relaxed editorial-shadow">
                Mendukung pembayaran instan via BCA Mobile, Livin&apos;, BRImo,
                GoPay, OVO, dan Dana. Anda juga dapat melihat daftar kado
                pilihan kami.
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowRegistryModal(true)}
                  className="btn-gold-foil min-h-[44px] px-6 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Gift className="w-4 h-4" />
                  <span>Lihat Daftar Kado</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      "gift-addr",
                      `${WEDDING_DATA.giftAddress.recipient} - ${WEDDING_DATA.giftAddress.address}`,
                      "Alamat pengiriman kado"
                    )
                  }
                  className="btn-gold-outline min-h-[44px] px-5 py-2.5 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.12em] cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-gold-primary" />
                  <span>Salin Alamat Kado</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <OrganicSeparator className="mt-16" />
      </div>

      {/* Daftar Kado Modal */}
      <AnimatePresence>
        {showRegistryModal && (
          <motion.div
            key="gift-registry-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: WAYANG_EASE }}
            onClick={() => setShowRegistryModal(false)}
            className="fixed inset-0 z-[85] bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Daftar Kado Pernikahan"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.4, ease: WAYANG_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[85dvh] overflow-y-auto glass-majapahit rounded-3xl p-6 sm:p-7 shadow-gold-glow"
            >
              <button
                type="button"
                onClick={() => setShowRegistryModal(false)}
                aria-label="Tutup daftar kado"
                className="absolute top-4 right-4 w-11 h-11 rounded-full btn-gold-outline flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-2">
                <SuryaMajapahitIcon className="w-6 h-6" />
                <span className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne">
                  Wishlist Keluarga
                </span>
              </div>

              <h3 className="font-display text-2xl text-gold-foil">
                Daftar Kado
              </h3>
              <p className="mt-1.5 text-xs text-sand leading-relaxed">
                Berikut beberapa inspirasi perlengkapan rumah tangga yang akan
                menemani langkah awal kami.
              </p>

              <div className="mt-5 divide-y divide-gold-primary/20">
                {WEDDING_DATA.giftRegistry.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-gold-primary">
                        {item.category}
                      </span>
                      <h4 className="mt-0.5 font-serif text-sm sm:text-base text-ivory font-semibold">
                        {item.name}
                      </h4>
                      <p className="mt-1 text-xs text-sand">{item.note}</p>
                    </div>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider text-gold-champagne">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gold-primary/25">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-champagne">
                  Alamat Pengiriman Kado
                </p>
                <p className="mt-1 text-sm font-medium text-ivory">
                  {WEDDING_DATA.giftAddress.recipient}
                </p>
                <p className="mt-0.5 text-xs text-sand leading-relaxed">
                  {WEDDING_DATA.giftAddress.address}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      "modal-addr",
                      `${WEDDING_DATA.giftAddress.recipient} (${WEDDING_DATA.giftAddress.phone}) - ${WEDDING_DATA.giftAddress.address}`,
                      "Alamat pengiriman kado"
                    )
                  }
                  className="mt-4 btn-gold-foil min-h-[44px] w-full px-4 py-2 rounded-full inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Alamat Lengkap</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
