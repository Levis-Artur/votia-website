import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        milk: "#fbf7ef",
        cream: "#fffdf8",
        lavender: "#cdb7f6",
        plum: "#43245d",
        sage: "#9caf88",
        moss: "#5f7254",
        rose: "#f2d7d3",
        ink: "#2b2430",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(67, 36, 93, 0.12)",
        lift: "0 18px 48px rgba(67, 36, 93, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
