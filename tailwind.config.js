/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/templates/**/*.html",
    "./app/static/js/**/*.js",
  ],
  safelist: [
    "active",
    "bg-[#0B192C]",
    "bg-amber-500",
    "bg-[#0284C7]",
    "bg-white",
    "text-white",
    "text-slate-700",
    "border-slate-200",
    "scale-125",
    "hidden",
    "flex",
    "opacity-75",
    "cursor-wait",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: "#0E2238",
          900: "#0B192C",
          950: "#060E18",
        },
        oceanCyan: {
          500: "#0284C7",
          600: "#0369A1",
          700: "#075985",
        },
        sandGold: {
          500: "#D97706",
          600: "#B45309",
        },
        mint: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          700: "#047857",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Outfit"', "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        "soft-card": "0 8px 30px rgb(0, 0, 0, 0.06)",
        "soft-lift": "0 14px 35px rgb(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};
