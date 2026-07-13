import type { Config } from "tailwindcss";

/**
 * BHAVIK.OS design tokens
 * Color roles are semantic, not decorative:
 *  - cyan   → interactive (links, primary actions, focus)
 *  - neon   → system status / terminal semantics only
 *  - violet → ambient depth (gradients, secondary glow)
 * 80% of the field stays neutral so the accents keep their voltage.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050608",
        panel: "#0B0F17",
        elev: "#101623",
        line: "#1C2434",
        ink: "#E8EDF6",
        mute: "#8C96AB",
        dim: "#5C667C",
        cyan: "#41E8FF",
        neon: "#3DFFA2",
        violet: "#9D8CFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "glow-cyan": "0 0 40px rgba(65, 232, 255, 0.16)",
        "glow-neon": "0 0 32px rgba(61, 255, 162, 0.14)",
        "glow-violet": "0 0 48px rgba(157, 140, 255, 0.14)",
      },
      letterSpacing: {
        mega: "0.32em",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
