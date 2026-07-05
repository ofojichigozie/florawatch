/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F5F8F4",
        surface: "#FFFFFF",
        border: "#E1E8DD",
        ink: {
          DEFAULT: "#16231C",
          muted: "#5B6B60",
          faint: "#8A968C",
        },
        primary: {
          DEFAULT: "#1F4D3A",
          hover: "#173C2C",
          soft: "#E7F0E7",
          faint: "#F1F6EF",
        },
        status: {
          healthy: "#2F7D4F",
          needsWater: "#B4841F",
          overwatered: "#3B72A6",
          tempStress: "#C1521F",
          humidityStress: "#7A5CA8",
          critical: "#B3261E",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22, 35, 28, 0.06), 0 1px 12px rgba(22, 35, 28, 0.04)",
      },
      borderRadius: {
        xl: "0.875rem",
      },
    },
  },
  plugins: [],
};
