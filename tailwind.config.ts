import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        xabedBg: "#0B0D0A",
        xabedCard: "#161915",
        xabedLime: "#C0F000",
        xabedLimeHover: "#A8D400",
        xabedTextMain: "#FFFFFF",
        xabedTextMuted: "#99A1AF",
        xabedBorder: "rgba(255, 255, 255, 0.08)",
        xabedBorderLime: "rgba(192, 240, 0, 0.35)",
        ink: "#0f172a",
        slatecopy: "#475569",
        indigoelectric: "#4f46e5",
        violetglow: "#7c3aed",
        cyanteal: "#06b6d4",
        amberwarm: "#f59e0b",
        ceramic: "#f8fafc",
      },
      boxShadow: {
        glass: "0 18px 60px -30px rgba(51, 65, 85, .24)",
        glow: "0 14px 40px -18px rgba(79, 70, 229, .5)",
        limeGlow: "0 0 25px rgba(192, 240, 0, 0.25)",
        cardDark: "0 10px 30px -10px rgba(0, 0, 0, 0.7)",
      },
      borderRadius: {
        "xabed-arch": "140px 140px 24px 24px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "mesh-light": "radial-gradient(ellipse at 16% 20%, rgba(99,102,241,.12), transparent 34%), radial-gradient(ellipse at 85% 20%, rgba(6,182,212,.12), transparent 32%), radial-gradient(ellipse at 58% 78%, rgba(124,58,237,.07), transparent 40%)",
      },
    },
  },
  plugins: [],
};

export default config;
