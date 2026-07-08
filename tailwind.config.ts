import type { Config } from "tailwindcss";

// Token source of truth: DESIGN_PLAN.md §3–6. Accent = "Molten" pair (signed off).
// One accent hue; `accent` on dark surfaces, `accent-deep` on paper. Never a wash.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#0A0A0B",
        graphite: "#141517",
        steel: "#26282C",
        ash: "#8A8F98",
        titanium: "#B9BDC4",
        paper: "#F4F4F2",
        iron: "#3A3D42",
        accent: {
          DEFAULT: "#FF4D00", // oklch(0.668 0.224 37.0) — 5.95:1 on carbon
          deep: "#B93A00", //    oklch(0.530 0.172 38.4) — 5.20:1 on paper
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        display: "-0.035em",
        tightest: "-0.045em",
      },
      maxWidth: {
        container: "1240px",
      },
      transitionTimingFunction: {
        settle: "cubic-bezier(0.16, 1, 0.3, 1)",
        relay: "cubic-bezier(0.7, 0, 0.2, 1)",
      },
      transitionDuration: {
        tick: "150ms",
        move: "400ms",
        scene: "900ms",
      },
    },
  },
  plugins: [],
};

export default config;
