/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f6f1e8",
        paper: "#fffaf2",
        sand: "#ebe3d4",
        espresso: "#2b1d14",
        brown: "#5c4230",
        muted: "#7a6a5c",
        terracotta: "#d9633a",
        olive: { DEFAULT: "#3d4a1f", dark: "#2f3a17" },
      },
      fontFamily: {
        sans: ["Manrope", "Arial", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", '"Times New Roman"', "serif"],
      },
      keyframes: {
        sheet: { from: { transform: "translateY(10px)", opacity: "0.6" } },
      },
      animation: { sheet: "sheet 0.2s ease-out" },
    },
  },
  plugins: [],
};