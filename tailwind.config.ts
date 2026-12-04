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
        ink: {
          0: "#000000",
          50: "#080808",
          100: "#111111",
          200: "#1f1f1f",
          400: "#525252",
          600: "#737373",
          800: "#a3a3a3",
          900: "#d4d4d4",
          950: "#ffffff",
        },
        flare: {
          DEFAULT: "var(--accent, #f2681c)",
          hover: "#ff7a33",
          muted: "rgba(242, 104, 28, 0.14)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        display: "-0.03em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-slow": "marquee 48s linear infinite",
        "marquee-reverse-slow": "marquee-reverse 48s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
