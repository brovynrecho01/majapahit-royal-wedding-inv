import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0F0D0B",
        velvet: "#181410",
        sogan: "#3D2616",
        gold: {
          primary: "#D4AF37",
          champagne: "#E8D08C",
          muted: "rgba(212, 175, 55, 0.25)",
          deep: "#B88A22",
        },
        ivory: "#F5EFE6",
        sand: "#B8ACA0",
      },
      fontFamily: {
        display: ["var(--font-cinzel-decorative)", "serif"],
        serif: ["var(--font-playfair-display)", "serif"],
        sans: ["var(--font-plus-jakarta-sans)", "sans-serif"],
        arabic: ["var(--font-amiri)", "serif"],
      },
      transitionTimingFunction: {
        wayang: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(135deg, #B88A22 0%, #E8D08C 50%, #C59B27 100%)",
        "sogan-radial":
          "radial-gradient(circle at center, rgba(61, 38, 22, 0.65) 0%, rgba(15, 13, 11, 0) 70%)",
      },
      boxShadow: {
        "gold-glow": "0 0 32px rgba(212, 175, 55, 0.22)",
        "gold-subtle": "0 8px 30px rgba(0, 0, 0, 0.55), 0 0 18px rgba(212, 175, 55, 0.12)",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "breathe-gold": {
          "0%, 100%": {
            filter: "drop-shadow(0 0 16px rgba(212, 175, 55, 0.35))",
            transform: "scale(1)",
          },
          "50%": {
            filter: "drop-shadow(0 0 34px rgba(232, 208, 140, 0.65))",
            transform: "scale(1.02)",
          },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.18)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 8s linear infinite",
        "breathe-gold": "breathe-gold 4.5s cubic-bezier(0.22, 1, 0.36, 1) infinite",
        "pulse-soft": "pulse-soft 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
