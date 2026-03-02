/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D0D0D",
        cream: "#F5F0E8",
        accent: "#FF3D00",
        muted: "#8A8A7A",
        "ink-soft": "#1a1a1a",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        serif: ["'Instrument Serif'", "serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
        widest3: "0.2em",
        widest4: "0.15em",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(245,240,232,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.03) 1px, transparent 1px)",
        "radial-accent":
          "radial-gradient(circle, rgba(255,61,0,0.06) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "80px 80px",
      },
      keyframes: {
        scrollPulse: {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(1.2)" },
        },
      },
      animation: {
        "scroll-pulse": "scrollPulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};