"use client";

import React, { useEffect, useState } from "react";
import {
  CalendarHeart,
  HeartHandshake,
  Home,
  Images,
  MessageSquareHeart,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "mempelai", label: "Mempelai", icon: HeartHandshake },
  { id: "acara", label: "Acara", icon: CalendarHeart },
  { id: "galeri", label: "Galeri", icon: Images },
  { id: "ucapan", label: "Ucapan", icon: MessageSquareHeart },
] as const;

export function FloatingNav({ visible }: { visible: boolean }) {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (intersecting[0]?.target.id) {
          setActiveId(intersecting[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Navigasi Utama Undangan"
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-700 ease-wayang ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <div className="glass-majapahit rounded-full px-2 py-1.5 shadow-gold-subtle flex items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`min-w-[54px] min-h-[44px] px-2.5 py-1.5 rounded-full flex flex-col items-center justify-center gap-0.5 transition-all duration-300 ease-wayang cursor-pointer ${
                isActive
                  ? "bg-gold-primary/20 text-gold-champagne border border-gold-primary/45 shadow-[0_0_16px_rgba(212,175,55,0.2)]"
                  : "text-sand hover:text-ivory border border-transparent"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive ? "text-gold-primary" : "text-current"
                }`}
              />
              <span className="text-[10px] font-medium leading-none tracking-wide">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
