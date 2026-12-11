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
        paper: "var(--paper)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        surface: "var(--surface)",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 23, 23, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
