/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#10131F",
        "navy-light": "#171B2B",
        amber: "#C97A2E",
        "amber-light": "#E0985A",
        cream: "#F4EFE3",
        mist: "#9AA1B4",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        pulseGlyph: {
          "0%, 100%": { opacity: 0.35, transform: "translateY(0px)" },
          "50%": { opacity: 1, transform: "translateY(-4px)" },
        },
      },
      animation: {
        pulseGlyph: "pulseGlyph 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
