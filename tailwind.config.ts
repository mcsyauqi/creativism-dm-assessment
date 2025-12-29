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
        primary: {
          DEFAULT: "#2982BA",
          50: "#E8F4FA",
          100: "#D1E9F5",
          200: "#A3D3EB",
          300: "#75BDE1",
          400: "#47A7D7",
          500: "#2982BA",
          600: "#216895",
          700: "#194E70",
          800: "#10344A",
          900: "#081A25",
        },
        secondary: {
          DEFAULT: "#FFAD00",
          50: "#FFF5E0",
          100: "#FFEBC2",
          200: "#FFD785",
          300: "#FFC347",
          400: "#FFAD00",
          500: "#CC8A00",
          600: "#996800",
          700: "#664500",
          800: "#332300",
          900: "#1A1100",
        },
        grade: {
          beginner: "#EF4444",
          basic: "#F97316",
          intermediate: "#EAB308",
          advanced: "#84CC16",
          expert: "#22C55E",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
