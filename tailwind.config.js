/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#4f3ff0", dark: "#372dbd", tint: "#eeecff" },
        accent: { DEFAULT: "#ff6b4a", tint: "#ffe6de" },
        ink: { DEFAULT: "#1c1730", soft: "#4a4360" },
        paper: "#fbfaff",
        line: "#e7e3f7",
        muted: "#746e8c",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "-apple-system", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,23,48,0.04), 0 12px 28px -16px rgba(28,23,48,0.18)",
        hero: "0 30px 60px -25px rgba(79,63,240,0.55)",
      },
    },
  },
  plugins: [],
};
