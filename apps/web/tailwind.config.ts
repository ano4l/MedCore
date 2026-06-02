import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F2F6FB",
        ink: "#121318",
        muted: "#858B96",
        line: "#E3E7EE",
        brand: {
          DEFAULT: "#101114",
          soft: "#F1F4F8",
          text: "#101114"
        },
        success: {
          text: "#1A9B6E",
          bg: "#E7F8F0"
        },
        warning: {
          text: "#C57E00",
          bg: "#FDF1DC"
        },
        danger: {
          text: "#E0566B",
          bg: "#FDEAEE"
        }
      },
      boxShadow: {
        shell: "0 20px 60px rgba(16, 17, 20, 0.08)",
        card: "0 1px 2px rgba(16, 17, 20, 0.04), 0 10px 24px rgba(16, 17, 20, 0.07)",
        pop: "0 18px 38px rgba(16, 17, 20, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "Manrope", "Inter", "system-ui", "sans-serif"]
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "soft-pop": {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      },
      animation: {
        "fade-up": "fade-up 220ms ease-out both",
        "soft-pop": "soft-pop 180ms ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
