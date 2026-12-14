import React, { Suspense } from "react";
import { WeddingExperience } from "@/components/WeddingExperience";

function LoadingVeil() {
  return (
    <div
      style={{ backgroundColor: "#0F0D0B", color: "#F5EFE6" }}
      className="min-h-[100dvh] bg-[#0F0D0B] flex flex-col items-center justify-center gap-3 text-center px-6"
    >
      <div className="w-10 h-10 rounded-full border-2 border-gold-primary/30 border-t-gold-primary animate-spin" />
      <p className="font-display text-sm tracking-[0.28em] uppercase text-gold-champagne">
        Damarwulan &amp; Dewi Anjasmara
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<LoadingVeil />}>
      <WeddingExperience />
    </Suspense>
  );
}
