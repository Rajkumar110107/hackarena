/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: "#08090b",
          surface: "#0e1116",
          card: "#12161f",
          panel: "#161b24",
          border: "#202633",
          borderLight: "#2e3648",
          text: "#f4f4f5",
          dim: "#8b949e",
          lime: {
            DEFAULT: "#a3e635",
            hover: "#bef264",
            dim: "#4d7c0f",
            glow: "rgba(163, 230, 53, 0.25)",
          },
          yellow: {
            DEFAULT: "#eab308",
            hover: "#facc15",
            dim: "#854d0e",
          },
          orange: {
            DEFAULT: "#f97316",
            hover: "#fb923c",
            dim: "#9a3412",
            glow: "rgba(249, 115, 22, 0.25)",
          },
          danger: "#ef4444",
        },
      },
      boxShadow: {
        "neon-lime": "0 0 20px rgba(163, 230, 53, 0.35)",
        "neon-lime-sm": "0 0 10px rgba(163, 230, 53, 0.2)",
        "neon-orange": "0 0 20px rgba(249, 115, 22, 0.35)",
        "neon-orange-sm": "0 0 10px rgba(249, 115, 22, 0.2)",
        "inner-glow": "inset 0 0 15px rgba(163, 230, 53, 0.1)",
      },
      fontFamily: {
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
