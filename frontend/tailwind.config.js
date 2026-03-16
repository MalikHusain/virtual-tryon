/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#fdf4ff",
          100: "#f5e0fe",
          200: "#ecc5fd",
          300: "#dc97fa",
          400: "#c55cf5",
          500: "#a832e8",
          600: "#8b1ec8",
          700: "#7118a4",
          800: "#5d1886",
          900: "#3d0f59",
        },
        surface: {
          DEFAULT: "#0e0a14",
          card:    "#17111f",
          border:  "#2a1f38",
          muted:   "#6b5a80",
        }
      },
      animation: {
        "fade-up":    "fadeUp 0.5s ease forwards",
        "shimmer":    "shimmer 1.8s infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: 0, transform: "translateY(18px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(168,50,232,0.3)" },
          "50%":      { boxShadow: "0 0 40px rgba(168,50,232,0.7)" },
        },
      },
    },
  },
  plugins: [],
};
