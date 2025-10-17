import type { Config } from "tailwindcss";
export default {
  darkMode: ["class"],
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(255 255 255 / <alpha-value>)",
        fg: "rgb(15 23 42 / <alpha-value>)",
        brand: "rgb(16 185 129 / <alpha-value>)",
        muted: "rgb(100 116 139 / <alpha-value>)",
      },
      boxShadow: { soft: "0 8px 30px rgba(0,0,0,.08)" },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
    },
  },
  plugins: [],
} satisfies Config;
