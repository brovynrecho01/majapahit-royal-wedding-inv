import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Amiri,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://damarwulan-anjasmara.wedding"),
  title: "Damarwulan & Dewi Anjasmara — Royal Majapahit Heritage",
  description:
    "Undangan Pernikahan Digital Raden Damarwulan & Dewi Anjasmara — Minggu, 14 Februari 2027 di Pendopo Agung Kraton Majapahit, Trowulan.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Damarwulan & Dewi Anjasmara — Royal Majapahit Heritage",
    description:
      "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda menghadiri pernikahan Raden Damarwulan & Dewi Anjasmara.",
    images: ["/images/hero-couple.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F0D0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      style={{ backgroundColor: "#0F0D0B", color: "#F5EFE6" }}
      className={`${cinzelDecorative.variable} ${playfairDisplay.variable} ${plusJakartaSans.variable} ${amiri.variable} bg-[#0F0D0B]`}
    >
      <body
        suppressHydrationWarning
        style={{ backgroundColor: "#0F0D0B", color: "#F5EFE6" }}
        className="font-sans bg-[#0F0D0B] text-ivory antialiased selection:bg-gold-primary/30 selection:text-ivory overflow-x-hidden"
      >
        {children}
        {/* Global Subtle Film Grain Overlay */}
        <div className="film-grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
