import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          DEFAULT: "#38bdf8",
          light: "#e0f2fe",
          dark: "#0284c7",
        },
        coral: {
          DEFAULT: "#fb7185",
          light: "#ffe4e6",
          dark: "#e11d48",
        },
        mint: {
          DEFAULT: "#34d399",
          light: "#d1fae5",
          dark: "#059669",
        },
        sun: {
          DEFAULT: "#fbbf24",
          light: "#fef3c7",
          dark: "#d97706",
        },
        surface: "#f8fafc",
      },
      fontFamily: {
        nunito: ["'Nunito'", "'Segoe UI'", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        fadeIn: "fadeIn 0.4s ease-in-out",
        slideUp: "slideUp 0.4s ease-out",
        shimmer: "shimmer 1.5s infinite",
        float: "float 3s ease-in-out infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        spin: "spin 1s linear infinite",
        confetti: "confetti 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        confetti: {
          "0%": { transform: "scale(0) rotate(-10deg)", opacity: "0" },
          "60%": { transform: "scale(1.1) rotate(3deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #38bdf8 0%, #34d399 100%)",
        "coral-gradient": "linear-gradient(135deg, #fb7185 0%, #38bdf8 100%)",
        "shimmer-gradient":
          "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
      },
    },
  },
  plugins: [],
};

export default config;
