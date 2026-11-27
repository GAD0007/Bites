/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff3f6",
        paper: "#fff9fa",
        sand: "#ffe4ec",
        espresso: "#2b1d14",
        brown: "#5c4230",
        muted: "#7a6a5c",
        terracotta: "#c44f2c",
        olive: { DEFAULT: "#c44f2c", dark: "#a83e20" },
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