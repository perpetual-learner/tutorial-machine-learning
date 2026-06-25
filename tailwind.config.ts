import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0B0D",
        carbon: "#121316",
        graphite: "#1B1D21",
        ash: "#8A8F98",
        mist: "#C7CAD1",
        snow: "#F5F5F7",
        cloud: "#F4F4F6",
        current: {
          DEFAULT: "#FF2D2D",
          amber: "#FF6B2C",
          magenta: "#FF2D55",
        },
        electric: "#2FD4FF",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      maxWidth: {
        container: "1240px",
      },
      backgroundImage: {
        "current-gradient":
          "linear-gradient(100deg, #FF2D55 0%, #FF2D2D 45%, #FF6B2C 100%)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 40%, rgba(255,45,45,0.18) 0%, rgba(10,11,13,0) 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sheen: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        sheen: "sheen 6s linear infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
