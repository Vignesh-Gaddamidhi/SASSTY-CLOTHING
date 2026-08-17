import type { Config } from "tailwindcss";

const config: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fbf8eb",
          100: "#f5f0ce",
          200: "#ebd89c",
          300: "#e0bd65",
          400: "#d8a33a",
          500: "#D4AF37", // Signature Champagne Gold
          600: "#b58728",
          700: "#916222",
          800: "#774d22",
          900: "#644021"
        },
        obsidian: {
          900: "#0b1120",
          800: "#0f172a",
          700: "#1e293b",
          600: "#334155"
        }
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};

export default config;