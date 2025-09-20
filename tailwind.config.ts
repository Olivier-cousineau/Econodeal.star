import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "1rem"
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(0,0,0,0.45)"
      }
    },
  },
  plugins: [],
} satisfies Config;
