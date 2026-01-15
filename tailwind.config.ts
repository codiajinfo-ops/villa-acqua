import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--color-primary-rgb) / <alpha-value>)",
        "primary-dark": "rgb(var(--color-primary-dark-rgb) / <alpha-value>)",
        "primary-light": "rgb(var(--color-primary-light-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        "bg-dark": "rgb(var(--color-bg-dark-rgb) / <alpha-value>)",
        "surface-dark": "rgb(var(--color-surface-dark-rgb) / <alpha-value>)",
        "bg-light": "rgb(var(--color-bg-light-rgb) / <alpha-value>)",
        "text-primary-light":
          "rgb(var(--color-text-primary-rgb) / <alpha-value>)",
        "text-secondary-light":
          "rgb(var(--color-text-secondary-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-main)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "var(--radius-input)",
        "3xl": "var(--radius-card)",
        full: "var(--radius-button)",
      },
      animation: {
        "slide-left": "slideLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        slideLeft: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
