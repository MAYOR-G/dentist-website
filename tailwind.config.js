/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        porcelain: "#f8fbfa",
        pearl: "#eef8f5",
        cloud: "#e7f3f5",
        mint: "#c8efe4",
        lagoon: "#4fb7ae",
        ocean: "#1d7688",
        ink: "#13272b",
        graphite: "#314246",
        mist: "#6f8588",
        sand: "#f1e5d2",
        champagne: "#b78a4d",
        coral: "#d97964",
      },
      fontFamily: {
        display: ["Bodoni Moda", "Georgia", "serif"],
        body: ["Jost", "Avenir Next", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(31, 88, 96, 0.13)",
        card: "0 18px 48px rgba(19, 39, 43, 0.09)",
        glow: "0 20px 80px rgba(79, 183, 174, 0.22)",
        insetGlow: "inset 0 1px 0 rgba(255, 255, 255, 0.74)",
      },
      backgroundImage: {
        "clinic-wash":
          "radial-gradient(circle at 12% 4%, rgba(79, 183, 174, 0.15), transparent 34%), radial-gradient(circle at 86% 12%, rgba(183, 138, 77, 0.12), transparent 28%), linear-gradient(135deg, #f8fbfa 0%, #eef8f5 54%, #f1e5d2 100%)",
        "ocean-depth":
          "linear-gradient(135deg, #13272b 0%, #1d7688 62%, #4fb7ae 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        softPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.86" },
          "50%": { transform: "scale(1.04)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        softPulse: "softPulse 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [],
};
