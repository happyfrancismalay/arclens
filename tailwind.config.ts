import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ArcLens brand palette
        canvas: "#0d0d0f",
        surface: "#161618",
        elevated: "#1f1f23",
        border: "#2a2a30",
        "border-light": "#3a3a42",
        gold: "#c9a96e",
        "gold-dim": "#8a7050",
        "gold-bright": "#e4c88a",
        accent: "#7c6cff",
        "accent-dim": "#4a3fb5",
        muted: "#6b6b7a",
        subtle: "#9898ab",
        body: "#d4d4e0",
        heading: "#f0f0f8",
        heat1: "#ff6b35",
        heat2: "#f7c59f",
        heat3: "#4ecdc4",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-dm-serif)", "Georgia", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-shine":
          "linear-gradient(135deg, #c9a96e 0%, #e4c88a 50%, #c9a96e 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
